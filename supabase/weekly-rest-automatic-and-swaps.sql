-- KUBU HR: automatic weekly-rest settlement and employee swap approvals.
-- Additive only. Existing employee identities and payroll history remain untouched.

alter table public.weekly_rest_overrides
  add column if not exists accumulate boolean not null default false;

alter table public.weekly_rest_override_audit
  add column if not exists accumulate boolean not null default false,
  add column if not exists action_type text not null default 'schedule_change';

alter table public.weekly_rest_ledger
  add column if not exists source text not null default 'manual';

alter table public.weekly_rest_ledger
  drop constraint if exists weekly_rest_ledger_source_check;
alter table public.weekly_rest_ledger
  add constraint weekly_rest_ledger_source_check
  check (source in ('manual','weekly_entitlement','weekly_schedule'));

drop index if exists public.weekly_rest_one_active_event_per_date;
create unique index weekly_rest_one_active_event_per_date
  on public.weekly_rest_ledger(user_id,event_date,event_type)
  where reversed_at is null;

create unique index if not exists weekly_rest_one_active_entitlement_per_week
  on public.weekly_rest_ledger(user_id,week_start)
  where reversed_at is null and event_type='earned' and week_start is not null;

create index if not exists weekly_rest_ledger_source_week
  on public.weekly_rest_ledger(user_id,week_start,source)
  where reversed_at is null;

-- A manager can ask the system to settle all completed scheduled rest days.
-- Each completed week creates one entitlement. The scheduled day consumes it,
-- unless that week was explicitly marked as accumulated.
create or replace function public.sync_weekly_rest(p_through_date date default null)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_today date := coalesce(p_through_date,(now() at time zone 'Africa/Cairo')::date);
  v_feature_start date := date '2026-12-01';
  v_profile record;
  v_start_date date;
  v_end_date date;
  v_week_start date;
  v_rest_date date;
  v_accumulate boolean;
  v_earned integer := 0;
  v_used integer := 0;
  v_reversed integer := 0;
  v_id bigint;
begin
  if not public.is_manager() then raise exception 'Manager access required.'; end if;
  if v_today > (now() at time zone 'Africa/Cairo')::date then
    raise exception 'Weekly rest cannot be settled for a future date.';
  end if;

  for v_profile in
    select p.id,p.off_day,p.employment_end_date
    from public.profiles p
    where p.payroll_eligible=true
      and (p.active=true or p.employment_end_date is not null)
  loop
    select ep.start_date,ep.end_date
      into v_start_date,v_end_date
    from public.employee_employment_periods ep
    where ep.user_id=v_profile.id
    order by ep.start_date desc
    limit 1;

    v_start_date := greatest(coalesce(v_start_date,v_feature_start),v_feature_start);
    v_end_date := coalesce(v_end_date,v_profile.employment_end_date,v_today);
    if v_end_date < v_start_date then continue; end if;

    v_week_start := date_trunc('week',v_start_date::timestamp)::date;
    if v_week_start < v_start_date then v_week_start := v_week_start + 7; end if;

    while v_week_start <= date_trunc('week',least(v_today,v_end_date)::timestamp)::date loop
      select o.rest_date,coalesce(o.accumulate,false)
        into v_rest_date,v_accumulate
      from public.weekly_rest_overrides o
      where o.user_id=v_profile.id and o.week_start=v_week_start;

      if v_rest_date is null then
        v_rest_date := v_week_start + ((v_profile.off_day+6)%7);
        v_accumulate := false;
      end if;

      if v_rest_date >= v_start_date and v_rest_date <= least(v_today,v_end_date) then
        insert into public.weekly_rest_ledger
          (user_id,event_type,event_date,week_start,amount,note,created_by,source)
        values
          (v_profile.id,'earned',v_rest_date,v_week_start,1,
           'Weekly rest entitlement',auth.uid(),'weekly_entitlement')
        on conflict do nothing;
        if found then v_earned := v_earned + 1; end if;

        if v_accumulate then
          update public.weekly_rest_ledger
             set reversed_at=now(),reversed_by=auth.uid(),
                 reversal_note='Scheduled rest day saved to accumulated balance'
           where user_id=v_profile.id and week_start=v_week_start
             and event_type='used' and source='weekly_schedule'
             and reversed_at is null;
          get diagnostics v_id = row_count;
          v_reversed := v_reversed + v_id::integer;
        else
          update public.weekly_rest_ledger
             set reversed_at=now(),reversed_by=auth.uid(),
                 reversal_note='Scheduled rest day changed'
           where user_id=v_profile.id and week_start=v_week_start
             and event_type='used' and source='weekly_schedule'
             and event_date<>v_rest_date and reversed_at is null;
          get diagnostics v_id = row_count;
          v_reversed := v_reversed + v_id::integer;

          insert into public.weekly_rest_ledger
            (user_id,event_type,event_date,week_start,amount,note,created_by,source)
          values
            (v_profile.id,'used',v_rest_date,v_week_start,1,
             'Scheduled weekly rest day taken automatically',auth.uid(),'weekly_schedule')
          on conflict do nothing;
          if found then v_used := v_used + 1; end if;
        end if;
      end if;
      v_week_start := v_week_start + 7;
    end loop;
  end loop;

  return jsonb_build_object('ok',true,'earned',v_earned,'used',v_used,'reversed',v_reversed,'through_date',v_today);
end;
$function$;

revoke all on function public.sync_weekly_rest(date) from public,anon;
grant execute on function public.sync_weekly_rest(date) to authenticated;

-- Manager actions: one-week override, accumulation, accumulated rest usage,
-- and audited reversal. Individual "worked rest day" marking is no longer needed.
create or replace function public.manage_weekly_rest(
 p_action text,p_employee uuid,p_date date default null,p_week_start date default null,
 p_note text default '',p_days integer default 1,p_target_id bigint default null
) returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
 v_balance numeric(10,2);
 v_profile public.profiles%rowtype;
 v_target public.weekly_rest_ledger%rowtype;
 v_row_id bigint;
 v_expected_rest date;
 v_old_rest date;
 v_inserted integer;
begin
 if not public.is_manager() then raise exception 'Manager access required.'; end if;
 if p_employee is null then raise exception 'Choose an employee.'; end if;
 select * into v_profile from public.profiles where id=p_employee and payroll_eligible=true for update;
 if not found then raise exception 'Employee not found or not eligible.'; end if;

 if p_action in ('override','accumulate') then
   if p_week_start is null or p_date is null or extract(isodow from p_week_start)<>1
      or p_date<p_week_start or p_date>p_week_start+6 then
     raise exception 'Choose a Monday week start and a rest day within that week.';
   end if;
   select rest_date into v_old_rest from public.weekly_rest_overrides
    where user_id=p_employee and week_start=p_week_start for update;
   v_expected_rest := coalesce(v_old_rest,p_week_start+((v_profile.off_day+6)%7));

   if p_action='accumulate' then
     if p_date<>v_expected_rest then raise exception 'Choose the currently scheduled rest day to accumulate.'; end if;
     insert into public.weekly_rest_override_audit
       (user_id,week_start,old_rest_date,new_rest_date,note,changed_by,accumulate,action_type)
     values(p_employee,p_week_start,v_expected_rest,v_expected_rest,left(coalesce(p_note,''),500),auth.uid(),true,'accumulate');
     insert into public.weekly_rest_overrides
       (user_id,week_start,rest_date,note,created_by,accumulate)
     values(p_employee,p_week_start,v_expected_rest,left(coalesce(p_note,''),500),auth.uid(),true)
     on conflict(user_id,week_start) do update
       set rest_date=excluded.rest_date,note=excluded.note,created_by=auth.uid(),created_at=now(),accumulate=true
     returning id into v_row_id;
   else
     if p_date < (now() at time zone 'Africa/Cairo')::date and p_date<>v_expected_rest then
       raise exception 'A replacement rest day cannot be set in the past.';
     end if;
     if v_expected_rest <= (now() at time zone 'Africa/Cairo')::date and p_date<>v_expected_rest then
       raise exception 'This scheduled rest day has already passed. Use the accumulate action if it should be saved.';
     end if;
     insert into public.weekly_rest_override_audit
       (user_id,week_start,old_rest_date,new_rest_date,note,changed_by,accumulate,action_type)
     values(p_employee,p_week_start,v_expected_rest,p_date,left(coalesce(p_note,''),500),auth.uid(),false,'schedule_change');
     insert into public.weekly_rest_overrides
       (user_id,week_start,rest_date,note,created_by,accumulate)
     values(p_employee,p_week_start,p_date,left(coalesce(p_note,''),500),auth.uid(),false)
     on conflict(user_id,week_start) do update
       set rest_date=excluded.rest_date,note=excluded.note,created_by=auth.uid(),created_at=now(),accumulate=false
     returning id into v_row_id;
   end if;
   return jsonb_build_object('ok',true,'id',v_row_id);

 elsif p_action='credit' then
   raise exception 'Weekly entitlements are credited automatically; manual worked-day credits are disabled.';

 elsif p_action='use' then
   if p_date is null or p_days is null or p_days<1 or p_days>30 then raise exception 'Choose a start date and between 1 and 30 days.'; end if;
   if exists (
     select 1 from generate_series(0,p_days-1) g(day_no)
     join public.profiles p on p.id=p_employee
     left join public.weekly_rest_overrides o on o.user_id=p_employee
       and o.week_start=date_trunc('week',(p_date+g.day_no)::timestamp)::date
     where p_date+g.day_no=coalesce(o.rest_date,
       date_trunc('week',(p_date+g.day_no)::timestamp)::date+((p.off_day+6)%7))
   ) then raise exception 'A scheduled weekly rest day is handled automatically. Do not record it as accumulated-rest usage.'; end if;
   select coalesce(sum(case when event_type='earned' then amount else -amount end),0)
     into v_balance from public.weekly_rest_ledger where user_id=p_employee and reversed_at is null;
   if v_balance<p_days then raise exception 'Not enough accumulated weekly-rest balance. Available: % day(s).',v_balance; end if;
   insert into public.weekly_rest_ledger(user_id,event_type,event_date,week_start,amount,note,created_by,source)
   select p_employee,'used',p_date+g.day_no,p_week_start,1,left(coalesce(p_note,''),500),auth.uid(),'manual'
   from generate_series(0,p_days-1) as g(day_no)
   on conflict do nothing;
   get diagnostics v_inserted = row_count;
   if v_inserted<>p_days then raise exception 'One or more selected dates already have a weekly-rest record. No changes were saved.'; end if;
   return jsonb_build_object('ok',true,'days',v_inserted,'balance',v_balance-v_inserted);

 elsif p_action='reverse' then
   if p_target_id is null then raise exception 'Choose a weekly-rest record to cancel.'; end if;
   select * into v_target from public.weekly_rest_ledger where id=p_target_id and user_id=p_employee for update;
   if not found then raise exception 'Weekly-rest record not found.'; end if;
   if v_target.reversed_at is not null then raise exception 'This weekly-rest record has already been cancelled.'; end if;
   select coalesce(sum(case when event_type='earned' then amount else -amount end),0)
     into v_balance from public.weekly_rest_ledger where user_id=p_employee and reversed_at is null;
   if v_target.event_type='earned' and v_balance-v_target.amount<0 then
     raise exception 'This credit has already been used. Cancel the related rest days first.';
   end if;
   update public.weekly_rest_ledger set reversed_at=now(),reversed_by=auth.uid(),reversal_note=left(coalesce(p_note,''),500)
    where id=p_target_id;
   return jsonb_build_object('ok',true,'balance',v_balance+case when v_target.event_type='used' then v_target.amount else -v_target.amount end);
 else
   raise exception 'Unsupported weekly-rest action.';
 end if;
end;
$function$;

revoke all on function public.manage_weekly_rest(text,uuid,date,date,text,integer,bigint) from public,anon;
grant execute on function public.manage_weekly_rest(text,uuid,date,date,text,integer,bigint) to authenticated;

-- Employee swap requests must match the actual scheduled rest date and stay
-- within the same Monday-Sunday week.
create or replace function public.submit_request(
 p_type text,p_date date,p_amount numeric,p_to date default null,p_report text default null
) returns bigint
language plpgsql
security definer
set search_path = ''
as $function$
declare
 me public.profiles;
 cairo_today date := (now() at time zone 'Africa/Cairo')::date;
 err text;
 new_id bigint;
 v_week_start date;
 v_scheduled_rest date;
begin
 select * into me from public.profiles where id=auth.uid() for update;
 if me.id is null then raise exception 'notSignedIn'; end if;
 if not me.active then raise exception 'inactive'; end if;
 if p_type='loan' then p_date:=cairo_today; end if;
 if p_date is null or p_amount is null or p_amount<=0 then raise exception 'badValue'; end if;
 if p_type in ('annual','sick','unpaid') and p_amount<>trunc(p_amount) then raise exception 'badValue'; end if;
 if p_type='late' and p_amount not in (0.5,1) then raise exception 'badValue'; end if;
 if p_type='swap' then
   p_amount:=1;
   v_week_start:=date_trunc('week',p_date::timestamp)::date;
   select o.rest_date into v_scheduled_rest
     from public.weekly_rest_overrides o
     where o.user_id=me.id and o.week_start=v_week_start;
   v_scheduled_rest:=coalesce(v_scheduled_rest,v_week_start+((me.off_day+6)%7));
   if p_to is null or p_to=p_date or p_date<>v_scheduled_rest
      or p_to<v_week_start or p_to>v_week_start+6
      or p_date<cairo_today+2 or p_to<=cairo_today then
     raise exception 'badSwap';
   end if;
 end if;
 if p_report is not null and not exists(
   select 1 from storage.objects where bucket_id='reports' and name=p_report
     and split_part(name,'/',1)=auth.uid()::text
 ) then raise exception 'badReport'; end if;
 err:=public.limit_error(me.id,p_type,p_date,p_amount,null);
 if err is not null then raise exception '%',err; end if;
 insert into public.requests(user_id,type,start_date,amount,to_date,report_path)
 values(me.id,p_type,p_date,p_amount,case when p_type='swap' then p_to end,
        case when p_type='sick' then p_report end)
 returning id into new_id;
 return new_id;
end;
$function$;

revoke all on function public.submit_request(text,date,numeric,date,text) from public,anon;
grant execute on function public.submit_request(text,date,numeric,date,text) to authenticated;

-- Approving a swap changes only that week's schedule and is fully audited.
create or replace function public.decide_request(
 p_id bigint,p_status text,p_new_date date default null,p_new_amount numeric default null,p_comment text default null
) returns void
language plpgsql
security definer
set search_path = ''
as $function$
declare
 r public.requests;
 err text;
 v_off_day integer;
 v_week_start date;
 v_old_rest date;
begin
 if not public.is_manager() then raise exception 'notAllowed'; end if;
 select * into r from public.requests where id=p_id for update;
 if r.id is null or r.status<>'Pending' then raise exception 'alreadyDecided'; end if;
 if r.user_id=auth.uid() then raise exception 'notAllowed'; end if;

 if p_status='Proposed' then
   if r.type in ('loan','swap') or p_new_date is null then raise exception 'badValue'; end if;
   if r.type='late' then p_new_amount:=r.amount; end if;
   if p_new_amount is null or p_new_amount<=0
      or (r.type<>'late' and p_new_amount<>trunc(p_new_amount))
      or (r.type='annual' and p_new_amount>r.amount) then raise exception 'badValue'; end if;
   err:=public.limit_error(r.user_id,r.type,p_new_date,p_new_amount,r.id);
   if err is not null then raise exception '%',err; end if;
 elsif p_status='Approved' then
   p_new_date:=null;
   if r.type='loan' then
     if p_new_amount is null then p_new_amount:=r.amount; end if;
     if p_new_amount<=0 or p_new_amount>r.amount then raise exception 'badValue'; end if;
   else p_new_amount:=null; end if;
   if r.type='swap' then
     v_week_start:=date_trunc('week',r.start_date::timestamp)::date;
     select p.off_day into v_off_day from public.profiles p where p.id=r.user_id for update;
     select o.rest_date into v_old_rest from public.weekly_rest_overrides o
       where o.user_id=r.user_id and o.week_start=v_week_start for update;
     v_old_rest:=coalesce(v_old_rest,v_week_start+((v_off_day+6)%7));
     if r.start_date<>v_old_rest or r.to_date is null
        or r.start_date < (now() at time zone 'Africa/Cairo')::date + 1
        or r.to_date < (now() at time zone 'Africa/Cairo')::date + 1
        or r.to_date<v_week_start or r.to_date>v_week_start+6 or r.to_date=r.start_date then
       raise exception 'The requested weekly-rest swap is no longer valid. Ask the employee to submit it again.';
     end if;
     insert into public.weekly_rest_override_audit
       (user_id,week_start,old_rest_date,new_rest_date,note,changed_by,accumulate,action_type)
     values(r.user_id,v_week_start,v_old_rest,r.to_date,'Employee swap request #'||r.id,auth.uid(),false,'employee_swap');
     insert into public.weekly_rest_overrides
       (user_id,week_start,rest_date,note,created_by,accumulate)
     values(r.user_id,v_week_start,r.to_date,'Approved employee swap request #'||r.id,auth.uid(),false)
     on conflict(user_id,week_start) do update
       set rest_date=excluded.rest_date,note=excluded.note,created_by=auth.uid(),created_at=now(),accumulate=false;
   end if;
 elsif p_status='Rejected' then
   p_new_date:=null; p_new_amount:=null;
 else
   raise exception 'badValue';
 end if;

 update public.requests set status=p_status,new_date=p_new_date,new_amount=p_new_amount,
   decided_by=auth.uid(),decided_at=now(),
   manager_comment=nullif(left(trim(coalesce(p_comment,'')),1000),''),
   employee_seen_at=null
 where id=p_id;
end;
$function$;

revoke all on function public.decide_request(bigint,text,date,numeric,text) from public,anon;
grant execute on function public.decide_request(bigint,text,date,numeric,text) to authenticated;
