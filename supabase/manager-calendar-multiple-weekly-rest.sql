-- Manager calendar: allow multiple accumulated weekly-rest days in any week.
-- Uses the existing append-only ledger; no employee or payroll history is rewritten.
alter table public.weekly_rest_ledger drop constraint if exists weekly_rest_ledger_source_check;
alter table public.weekly_rest_ledger add constraint weekly_rest_ledger_source_check
  check (source in ('manual','weekly_entitlement','weekly_schedule','calendar'));

create or replace function public.manager_save_weekly_rest_calendar(
  p_employee uuid,
  p_month date,
  p_rest_dates jsonb,
  p_note text default ''
) returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_profile public.profiles%rowtype;
  v_month_end date;
  v_first_week date;
  v_last_week date;
  v_week date;
  v_today date := (now() at time zone 'Africa/Cairo')::date;
  v_employment_start date;
  v_employment_end date;
  v_first_eligible_week date;
  v_default_rest date;
  v_calendar_rest date;
  v_count integer;
  v_balance numeric(10,2);
  v_used integer := 0;
  v_earned integer := 0;
  v_required_uses integer := 0;
  v_note text := left(trim(coalesce(p_note,'')),500);
begin
  if not public.is_manager() then raise exception 'Manager access required.'; end if;
  if p_employee is null or p_month is null or p_month<>date_trunc('month',p_month::timestamp)::date then
    raise exception 'Choose a valid employee and calendar month.';
  end if;
  if jsonb_typeof(p_rest_dates) is distinct from 'array' then
    raise exception 'Calendar selections must be a date list.';
  end if;
  select * into v_profile from public.profiles
   where id=p_employee and payroll_eligible=true and active=true for update;
  if not found then raise exception 'Employee not found or inactive.'; end if;
  perform pg_advisory_xact_lock(hashtextextended(p_employee::text,0));

  v_month_end := (p_month + interval '1 month')::date;
  v_first_week := date_trunc('week',p_month::timestamp)::date;
  v_last_week := date_trunc('week',(v_month_end-1)::timestamp)::date;

  if exists(select 1 from jsonb_array_elements_text(p_rest_dates) d(value)
            where d.value::date<p_month or d.value::date>=v_month_end) then
    raise exception 'Every selected rest date must belong to the displayed month.';
  end if;
  if (select count(*) from jsonb_array_elements_text(p_rest_dates))
     <> (select count(distinct value::date) from jsonb_array_elements_text(p_rest_dates)) then
    raise exception 'Duplicate weekly-rest dates were submitted.';
  end if;

  if exists(select 1 from jsonb_array_elements_text(p_rest_dates) d(value)
    where exists(select 1 from public.employee_employment_periods ep
      where ep.user_id=p_employee)
      and not exists(select 1 from public.employee_employment_periods ep
        where ep.user_id=p_employee and ep.start_date<=d.value::date
          and (ep.end_date is null or ep.end_date>=d.value::date))
  ) then raise exception 'Rest dates must fall within an employee employment period.'; end if;

  if not exists(select 1 from public.employee_employment_periods ep where ep.user_id=p_employee)
     and exists(select 1 from jsonb_array_elements_text(p_rest_dates) d(value)
       where d.value::date<date '2026-12-01'
          or (v_profile.employment_end_date is not null and d.value::date>v_profile.employment_end_date)) then
    raise exception 'Rest dates must fall within the employee employment period.';
  end if;

  if exists(select 1 from jsonb_array_elements_text(p_rest_dates) d(value)
    where exists(select 1 from public.requests r
      where r.user_id=p_employee and r.type in ('annual','sick','unpaid','accumulated_rest')
        and r.status not in ('Rejected','Cancelled')
        and r.start_date<=d.value::date
        and coalesce(r.to_date,r.start_date+(greatest(1,ceil(r.amount)::integer)-1))>=d.value::date)
  ) then raise exception 'A selected date already has a leave request.'; end if;

  -- Remove only prior calendar selections and automatic weekly-schedule usage
  -- in the displayed month. All reversals remain visible in the ledger.
  update public.weekly_rest_ledger
     set reversed_at=now(),reversed_by=auth.uid(),
         reversal_note='Manager calendar selection replaced'
   where user_id=p_employee and reversed_at is null and event_type='used'
     and ((source='calendar' and event_date>=p_month and event_date<v_month_end)
       or (source='weekly_schedule' and week_start between v_first_week and v_last_week));

  -- Keep one weekly entitlement per eligible week, but allow any number of
  -- rest dates in a week when the employee has earned accumulated balance.
  for v_week in select generate_series(v_first_week,v_last_week,interval '7 days')::date loop
    v_employment_start:=null; v_employment_end:=null;
    if exists(select 1 from public.employee_employment_periods ep where ep.user_id=p_employee) then
      select ep.start_date,ep.end_date into v_employment_start,v_employment_end
       from public.employee_employment_periods ep
       where ep.user_id=p_employee and ep.start_date<=v_week+6
         and (ep.end_date is null or ep.end_date>=v_week)
       order by ep.start_date desc limit 1;
      if v_employment_start is null then continue; end if;
    else
      v_employment_start:=date '2026-12-01';
      v_employment_end:=v_profile.employment_end_date;
    end if;
    v_employment_start:=greatest(v_employment_start,date '2026-12-01');
    v_first_eligible_week:=date_trunc('week',v_employment_start::timestamp)::date;
    if v_first_eligible_week<v_employment_start then v_first_eligible_week:=v_first_eligible_week+7; end if;
    v_default_rest:=v_week+((v_profile.off_day+6)%7);
    if v_week>=v_first_eligible_week
       and v_default_rest>=v_employment_start
       and (v_employment_end is null or v_default_rest<=v_employment_end)
       and v_default_rest<=v_today then
      insert into public.weekly_rest_ledger(user_id,event_type,event_date,week_start,amount,note,created_by,source)
      values(p_employee,'earned',v_default_rest,v_week,1,'Weekly rest entitlement · manager calendar',auth.uid(),'weekly_entitlement')
      on conflict do nothing;
      if found then v_earned:=v_earned+1; end if;
    end if;

    select min(d.value::date),count(*) into v_calendar_rest,v_count
      from jsonb_array_elements_text(p_rest_dates) d(value)
      where date_trunc('week',d.value::date::timestamp)::date=v_week;
    if v_calendar_rest is null then v_calendar_rest:=v_default_rest; end if;

    insert into public.weekly_rest_override_audit
      (user_id,week_start,old_rest_date,new_rest_date,note,changed_by,accumulate,action_type)
    select p_employee,v_week,o.rest_date,v_calendar_rest,v_note,auth.uid(),(v_count>1 or v_calendar_rest<=v_today),'calendar_multi_rest'
      from (select rest_date from public.weekly_rest_overrides
            where user_id=p_employee and week_start=v_week) o
    where not exists(select 1 from public.weekly_rest_overrides x
      where x.user_id=p_employee and x.week_start=v_week
        and x.rest_date=v_calendar_rest and x.accumulate=true);
    insert into public.weekly_rest_overrides(user_id,week_start,rest_date,note,created_by,accumulate)
    values(p_employee,v_week,v_calendar_rest,v_note,auth.uid(),(v_count>1 or v_calendar_rest<=v_today))
    on conflict(user_id,week_start) do update
      set rest_date=excluded.rest_date,note=excluded.note,
          created_by=auth.uid(),created_at=now(),accumulate=excluded.accumulate;
  end loop;

  select coalesce(sum(case when event_type='earned' then amount else -amount end),0)
    into v_balance from public.weekly_rest_ledger
    where user_id=p_employee and reversed_at is null;
  select count(*) into v_required_uses
    from jsonb_array_elements_text(p_rest_dates) d(value)
   where not exists(select 1 from public.weekly_rest_ledger l where l.user_id=p_employee and l.event_type='used' and l.event_date=d.value::date and l.reversed_at is null)
     and not (d.value::date>v_today and
     (select count(*) from jsonb_array_elements_text(p_rest_dates) x(value)
       where date_trunc('week',x.value::date::timestamp)=date_trunc('week',d.value::date::timestamp))=1);
  if v_balance<v_required_uses then
    raise exception 'Not enough accumulated weekly-rest balance. Available: % day(s); accumulated days selected: %.',v_balance,v_required_uses;
  end if;

  insert into public.weekly_rest_ledger(user_id,event_type,event_date,week_start,amount,note,created_by,source)
  select p_employee,'used',d.value::date,date_trunc('week',d.value::date::timestamp)::date,
         1,coalesce(nullif(v_note,''),'Manager calendar rest day'),auth.uid(),'calendar'
    from jsonb_array_elements_text(p_rest_dates) d(value)
   where not exists(select 1 from public.weekly_rest_ledger l where l.user_id=p_employee and l.event_type='used' and l.event_date=d.value::date and l.reversed_at is null)
     and not (d.value::date>v_today and
     (select count(*) from jsonb_array_elements_text(p_rest_dates) x(value)
       where date_trunc('week',x.value::date::timestamp)=date_trunc('week',d.value::date::timestamp))=1)
   order by d.value::date;
  get diagnostics v_used=row_count;

  select coalesce(sum(case when event_type='earned' then amount else -amount end),0)
    into v_balance from public.weekly_rest_ledger
    where user_id=p_employee and reversed_at is null;
  return jsonb_build_object('ok',true,'employee_id',p_employee,'month',p_month,
    'rest_days_scheduled',v_used,'weekly_rest_balance',v_balance,'new_entitlements',v_earned);
end;
$function$;

revoke all on function public.manager_save_weekly_rest_calendar(uuid,date,jsonb,text) from public,anon;
grant execute on function public.manager_save_weekly_rest_calendar(uuid,date,jsonb,text) to authenticated;
