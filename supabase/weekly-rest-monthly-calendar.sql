CREATE OR REPLACE FUNCTION public.save_weekly_rest_calendar(p_employee uuid, p_month date, p_rest_dates jsonb, p_annual_dates jsonb DEFAULT '[]'::jsonb, p_note text DEFAULT ''::text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  v_profile public.profiles%rowtype;
  v_month_start date;
  v_month_end date;
  v_first_week date;
  v_last_week date;
  v_week_start date;
  v_today date := (now() at time zone 'Africa/Cairo')::date;
  v_old_rest date;
  v_new_rest date;
  v_old_accumulate boolean;
  v_count integer;
  v_reversed integer;
  v_annual_added integer := 0;
  v_request_id bigint;
  v_date date;
  v_error text;
  v_balance numeric(10,2);
  v_note text := left(trim(coalesce(p_note,'')),500);
  v_employment_start date;
  v_employment_end date;
  v_first_eligible_week date;
begin
  if not public.is_manager() then
    raise exception 'Manager access required.';
  end if;
  if p_employee is null or p_month is null or p_month<>date_trunc('month',p_month::timestamp)::date then
    raise exception 'Choose a valid employee and calendar month.';
  end if;
  if jsonb_typeof(p_rest_dates) is distinct from 'array'
     or jsonb_typeof(coalesce(p_annual_dates,'[]'::jsonb)) is distinct from 'array' then
    raise exception 'Calendar selections must be date lists.';
  end if;

  select * into v_profile
  from public.profiles
  where id=p_employee and payroll_eligible=true and active=true
  for update;
  if not found then raise exception 'Employee not found or inactive.'; end if;

  perform pg_advisory_xact_lock(hashtextextended(p_employee::text,0));

  v_month_start := p_month;
  v_month_end := (p_month + interval '1 month')::date;
  v_first_week := date_trunc('week',v_month_start::timestamp)::date;
  v_last_week := date_trunc('week',(v_month_end-1)::timestamp)::date;

  if exists (
    select 1 from jsonb_array_elements_text(p_rest_dates) d(value)
    where d.value::date < v_month_start or d.value::date >= v_month_end
  ) or exists (
    select 1 from jsonb_array_elements_text(coalesce(p_annual_dates,'[]'::jsonb)) d(value)
    where d.value::date < v_month_start or d.value::date >= v_month_end
  ) then
    raise exception 'Every selected date must belong to the displayed month.';
  end if;

  if (select count(*) from jsonb_array_elements_text(p_rest_dates))
       <> (select count(distinct value::date) from jsonb_array_elements_text(p_rest_dates)) then
    raise exception 'Duplicate weekly-rest dates were submitted.';
  end if;
  if (select count(*) from jsonb_array_elements_text(coalesce(p_annual_dates,'[]'::jsonb)))
       <> (select count(distinct value::date) from jsonb_array_elements_text(coalesce(p_annual_dates,'[]'::jsonb))) then
    raise exception 'Duplicate annual-leave dates were submitted.';
  end if;
  if exists (
    select 1
    from jsonb_array_elements_text(p_rest_dates) d(value)
    group by date_trunc('week',d.value::date::timestamp)::date
    having count(*)>1
  ) then
    raise exception 'Choose only one weekly-rest day in each week. Use annual-leave mode for additional days.';
  end if;

  if exists (
    select 1
    from jsonb_array_elements_text(coalesce(p_annual_dates,'[]'::jsonb)) a(value)
    join jsonb_array_elements_text(p_rest_dates) r(value) on r.value::date=a.value::date
  ) then
    raise exception 'A date cannot be both a weekly-rest day and annual leave.';
  end if;

  for v_week_start in
    select generate_series(v_first_week,v_last_week,interval '7 days')::date
  loop
    v_employment_start := null;
    v_employment_end := null;
    if exists (select 1 from public.employee_employment_periods ep where ep.user_id=p_employee) then
      select ep.start_date,ep.end_date into v_employment_start,v_employment_end
      from public.employee_employment_periods ep
      where ep.user_id=p_employee
        and ep.start_date<=v_week_start+6
        and (ep.end_date is null or ep.end_date>=v_week_start)
      order by ep.start_date desc
      limit 1;
      if v_employment_start is null then
        if exists (select 1 from jsonb_array_elements_text(p_rest_dates) d(value) where date_trunc('week',d.value::date::timestamp)::date=v_week_start) then
          raise exception 'Weekly rest cannot be scheduled outside an employee employment period.';
        end if;
        continue;
      end if;
    else
      v_employment_start := date '2026-12-01';
      v_employment_end := v_profile.employment_end_date;
    end if;
    v_employment_start := greatest(v_employment_start,date '2026-12-01');
    v_first_eligible_week := date_trunc('week',v_employment_start::timestamp)::date;
    if v_first_eligible_week < v_employment_start then v_first_eligible_week := v_first_eligible_week+7; end if;
    if v_week_start < v_first_eligible_week then
      if exists (select 1 from jsonb_array_elements_text(p_rest_dates) d(value) where date_trunc('week',d.value::date::timestamp)::date=v_week_start) then
        raise exception 'Weekly rest cannot be scheduled before the employee eligibility period.';
      end if;
      continue;
    end if;
    select o.rest_date,coalesce(o.accumulate,false)
      into v_old_rest,v_old_accumulate
    from public.weekly_rest_overrides o
    where o.user_id=p_employee and o.week_start=v_week_start
    for update;

    if v_old_rest is null then
      v_old_rest := v_week_start + ((v_profile.off_day+6)%7);
      v_old_accumulate := false;
    end if;
    if v_employment_end is not null and v_old_rest > v_employment_end then
      if exists (select 1 from jsonb_array_elements_text(p_rest_dates) d(value) where date_trunc('week',d.value::date::timestamp)::date=v_week_start) then
        raise exception 'Weekly rest cannot be scheduled after the employee employment period.';
      end if;
      continue;
    end if;

    select min(d.value::date),count(*)
      into v_new_rest,v_count
    from jsonb_array_elements_text(p_rest_dates) d(value)
    where date_trunc('week',d.value::date::timestamp)::date=v_week_start;

    if (v_old_rest>=v_month_start and v_old_rest<v_month_end) or v_count>0 then
      if v_count<>1 or v_new_rest is null then
        raise exception 'Each week represented in the calendar must have exactly one weekly-rest day.';
      end if;
      if v_new_rest<v_week_start or v_new_rest>v_week_start+6 then
        raise exception 'A weekly-rest replacement must remain in the same Monday-to-Sunday week.';
      end if;
      if v_new_rest<v_employment_start or (v_employment_end is not null and v_new_rest>v_employment_end) then
        raise exception 'Weekly-rest dates must fall within the employee employment period.';
      end if;

      if v_new_rest<>v_old_rest then
        -- Reverse only automatic weekly schedule ledger events. Manual accumulated
        -- rest usage and unrelated ledger entries are never touched.
        update public.weekly_rest_ledger
           set reversed_at=now(),reversed_by=auth.uid(),
               reversal_note='Monthly calendar correction: scheduled rest day changed'
         where user_id=p_employee and week_start=v_week_start
           and source in ('weekly_entitlement','weekly_schedule')
           and reversed_at is null;
        get diagnostics v_reversed = row_count;

        select coalesce(sum(case when event_type='earned' then amount else -amount end),0)
          into v_balance
        from public.weekly_rest_ledger
        where user_id=p_employee and reversed_at is null;
        if v_balance<0 then
          raise exception 'This correction would make the accumulated weekly-rest balance negative. Review already-used accumulated days first.';
        end if;

        -- A past replacement is recorded as both earned and taken, preserving
        -- the one-entitlement-per-week accounting and the historical actual date.
        if v_new_rest<=v_today then
          insert into public.weekly_rest_ledger
            (user_id,event_type,event_date,week_start,amount,note,created_by,source)
          values
            (p_employee,'earned',v_new_rest,v_week_start,1,
             'Weekly rest entitlement · monthly calendar correction',auth.uid(),'weekly_entitlement'),
            (p_employee,'used',v_new_rest,v_week_start,1,
             'Scheduled weekly rest day taken · monthly calendar correction',auth.uid(),'weekly_schedule');
        end if;

        insert into public.weekly_rest_override_audit
          (user_id,week_start,old_rest_date,new_rest_date,note,changed_by,accumulate,action_type)
        values
          (p_employee,v_week_start,v_old_rest,v_new_rest,v_note,auth.uid(),false,
           case when v_old_rest<=v_today or v_new_rest<=v_today
             then 'calendar_correction' else 'schedule_change' end);

        insert into public.weekly_rest_overrides
          (user_id,week_start,rest_date,note,created_by,accumulate)
        values (p_employee,v_week_start,v_new_rest,v_note,auth.uid(),false)
        on conflict(user_id,week_start) do update
          set rest_date=excluded.rest_date,note=excluded.note,
              created_by=auth.uid(),created_at=now(),accumulate=false;
      end if;
    end if;
  end loop;

  -- Additional dates are annual leave, never weekly-rest ledger entries.
  for v_date in
    select value::date
    from jsonb_array_elements_text(coalesce(p_annual_dates,'[]'::jsonb))
    order by value
  loop
    if exists (select 1 from public.employee_employment_periods ep where ep.user_id=p_employee) then
      if not exists (
        select 1 from public.employee_employment_periods ep
        where ep.user_id=p_employee
          and greatest(ep.start_date,date '2026-12-01')<=v_date
          and (ep.end_date is null or ep.end_date>=v_date)
      ) then
        raise exception 'Annual leave must fall within an employee employment period.';
      end if;
    elsif v_date<date '2026-12-01' or (v_profile.employment_end_date is not null and v_date>v_profile.employment_end_date) then
      raise exception 'Annual leave must fall within the employee employment period.';
    end if;
    if exists (
      select 1 from public.weekly_rest_overrides o
      where o.user_id=p_employee and o.rest_date=v_date
    ) or (
      v_date = date_trunc('week',v_date::timestamp)::date + ((v_profile.off_day+6)%7)
      and not exists (
        select 1 from public.weekly_rest_overrides o
        where o.user_id=p_employee and o.week_start=date_trunc('week',v_date::timestamp)::date
      )
    ) then
      raise exception 'A weekly-rest date cannot also be deducted from annual leave.';
    end if;

    if exists (
      select 1 from public.weekly_rest_ledger l
      where l.user_id=p_employee and l.event_date=v_date and l.reversed_at is null
    ) then
      raise exception 'This date already has an active weekly-rest ledger entry.';
    end if;

    if exists (
      select 1 from public.requests r
      where r.user_id=p_employee and r.type in ('annual','sick','unpaid','accumulated_rest')
        and r.status not in ('Rejected','Cancelled')
        and r.start_date<=v_date
        and coalesce(r.to_date,r.start_date+(greatest(1,ceil(r.amount)::integer)-1))>=v_date
    ) then
      raise exception 'A leave request already exists for %.',v_date;
    end if;

    v_error := public.limit_error(p_employee,'annual',v_date,1,null);
    if v_error is not null then raise exception '%',v_error; end if;

    insert into public.requests
      (user_id,type,start_date,amount,to_date,status,decided_by,decided_at,manager_comment,employee_seen_at)
    values
      (p_employee,'annual',v_date,1,v_date,'Approved',auth.uid(),now(),
       nullif(v_note,''),null)
    returning id into v_request_id;

    insert into public.employee_notifications
      (employee_id,actor_id,event_type,title_en,title_ar,message_en,message_ar,metadata)
    values
      (p_employee,auth.uid(),'annual_leave_manager_scheduled',
       'Annual leave scheduled by your manager','تم تحديد إجازة سنوية بواسطة المدير',
       'Your manager recorded '||v_date::text||' as one day of annual leave. Your annual balance has been updated.',
       'قام المدير بتسجيل '||v_date::text||' كيوم إجازة سنوية. تم تحديث رصيد إجازاتك السنوية.',
       jsonb_build_object('request_id',v_request_id,'date',v_date,'days',1));

    v_annual_added := v_annual_added+1;
  end loop;

  select coalesce(sum(case when event_type='earned' then amount else -amount end),0)
    into v_balance
  from public.weekly_rest_ledger
  where user_id=p_employee and reversed_at is null;

  return jsonb_build_object(
    'ok',true,
    'employee_id',p_employee,
    'month',p_month,
    'annual_leave_days_added',v_annual_added,
    'weekly_rest_balance',v_balance
  );
end;
$function$;


revoke all on function public.save_weekly_rest_calendar(uuid,date,jsonb,jsonb,text) from public,anon;
grant execute on function public.save_weekly_rest_calendar(uuid,date,jsonb,jsonb,text) to authenticated;
