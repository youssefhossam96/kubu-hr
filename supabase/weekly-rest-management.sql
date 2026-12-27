-- KUBU HR: weekly rest-day schedule, accumulation ledger and manager controls.
-- Additive migration: existing profiles and payroll history are preserved.

create table if not exists public.weekly_rest_ledger (
 id bigint generated always as identity primary key,
 user_id uuid not null references public.profiles(id) on delete restrict,
 event_type text not null check (event_type in ('earned','used')),
 event_date date not null,
 week_start date,
 amount numeric(5,2) not null check (amount > 0),
 note text not null default '',
 created_by uuid not null default auth.uid() references public.profiles(id),
 created_at timestamptz not null default now(),
 constraint weekly_rest_week_monday check (week_start is null or extract(isodow from week_start)=1)
);
alter table public.weekly_rest_ledger
 add column if not exists reversed_at timestamptz,
 add column if not exists reversed_by uuid references public.profiles(id),
 add column if not exists reversal_note text;

drop index if exists public.weekly_rest_one_credit_per_workday;
drop index if exists public.weekly_rest_one_use_per_restday;
create unique index if not exists weekly_rest_one_active_event_per_date
 on public.weekly_rest_ledger(user_id,event_date) where reversed_at is null;
create index if not exists weekly_rest_ledger_user_date on public.weekly_rest_ledger(user_id,event_date desc);

create table if not exists public.weekly_rest_overrides (
 id bigint generated always as identity primary key,
 user_id uuid not null references public.profiles(id) on delete restrict,
 week_start date not null check (extract(isodow from week_start)=1),
 rest_date date not null,
 note text not null default '',
 created_by uuid not null default auth.uid() references public.profiles(id),
 created_at timestamptz not null default now(),
 unique(user_id,week_start),
 check (rest_date between week_start and week_start+6)
);

-- Keep an append-only record of every manager schedule change.
create table if not exists public.weekly_rest_override_audit (
 id bigint generated always as identity primary key,
 user_id uuid not null references public.profiles(id) on delete restrict,
 week_start date not null check (extract(isodow from week_start)=1),
 old_rest_date date,
 new_rest_date date not null,
 note text not null default '',
 changed_by uuid not null default auth.uid() references public.profiles(id),
 changed_at timestamptz not null default now(),
 check (new_rest_date between week_start and week_start+6),
 check (old_rest_date is null or old_rest_date between week_start and week_start+6)
);
create index if not exists weekly_rest_override_audit_user_date
 on public.weekly_rest_override_audit(user_id,changed_at desc);

-- Backfill schedule overrides that existed before audit logging was introduced.
insert into public.weekly_rest_override_audit(user_id,week_start,old_rest_date,new_rest_date,note,changed_by,changed_at)
select o.user_id,o.week_start,null,o.rest_date,o.note,o.created_by,o.created_at
from public.weekly_rest_overrides o
where not exists (
 select 1 from public.weekly_rest_override_audit a
 where a.user_id=o.user_id and a.week_start=o.week_start
   and a.new_rest_date=o.rest_date and a.changed_at=o.created_at
);

alter table public.weekly_rest_ledger enable row level security;
alter table public.weekly_rest_overrides enable row level security;
alter table public.weekly_rest_override_audit enable row level security;
drop policy if exists weekly_rest_ledger_read on public.weekly_rest_ledger;
create policy weekly_rest_ledger_read on public.weekly_rest_ledger for select to authenticated
 using (user_id=auth.uid() or public.is_manager());
drop policy if exists weekly_rest_overrides_read on public.weekly_rest_overrides;
drop policy if exists weekly_rest_override_audit_read on public.weekly_rest_override_audit;
create policy weekly_rest_override_audit_read on public.weekly_rest_override_audit for select to authenticated using (user_id=auth.uid() or public.is_manager());
create policy weekly_rest_overrides_read on public.weekly_rest_overrides for select to authenticated
 using (user_id=auth.uid() or public.is_manager());
revoke insert,update,delete on public.weekly_rest_ledger from anon,authenticated;
revoke insert,update,delete on public.weekly_rest_overrides from anon,authenticated;
revoke insert,update,delete on public.weekly_rest_override_audit from anon,authenticated;
grant select on public.weekly_rest_ledger,public.weekly_rest_overrides,public.weekly_rest_override_audit to authenticated;

drop function if exists public.manage_weekly_rest(text,uuid,date,date,text);
drop function if exists public.manage_weekly_rest(text,uuid,date,date,text,integer);
drop function if exists public.manage_weekly_rest(text,uuid,date,date,text,integer,bigint);
create function public.manage_weekly_rest(
 p_action text,p_employee uuid,p_date date default null,p_week_start date default null,
 p_note text default '',p_days integer default 1,p_target_id bigint default null
) returns jsonb language plpgsql security definer set search_path=public as $$
declare
 v_balance numeric(10,2);
 v_profile public.profiles%rowtype;
 v_target public.weekly_rest_ledger%rowtype;
 v_row_id bigint;
 v_expected_rest date;
 v_inserted integer;
begin
 if not public.is_manager() then raise exception 'Manager access required.'; end if;
 if p_employee is null then raise exception 'Choose an employee.'; end if;
 select * into v_profile from public.profiles where id=p_employee and payroll_eligible=true for update;
 if not found then raise exception 'Employee not found or not eligible.'; end if;

 if p_action='override' then
   if p_week_start is null or p_date is null or extract(isodow from p_week_start)<>1 or p_date<p_week_start or p_date>p_week_start+6 then
     raise exception 'Choose a Monday week start and a rest day within that week.';
   end if;
   select rest_date into v_expected_rest from public.weekly_rest_overrides
    where user_id=p_employee and week_start=p_week_start for update;
   insert into public.weekly_rest_override_audit(user_id,week_start,old_rest_date,new_rest_date,note,changed_by)
   values(p_employee,p_week_start,v_expected_rest,p_date,left(coalesce(p_note,''),500),auth.uid());
   insert into public.weekly_rest_overrides(user_id,week_start,rest_date,note,created_by)
   values(p_employee,p_week_start,p_date,left(coalesce(p_note,''),500),auth.uid())
   on conflict(user_id,week_start) do update set rest_date=excluded.rest_date,note=excluded.note,created_by=auth.uid(),created_at=now()
   returning id into v_row_id;
   return jsonb_build_object('ok',true,'id',v_row_id);

 elsif p_action='credit' then
   if p_date is null or p_week_start is null or extract(isodow from p_week_start)<>1 or p_date<p_week_start or p_date>p_week_start+6 then
     raise exception 'Choose the Monday week start and the worked rest day within that week.';
   end if;
   if p_date>(now() at time zone 'Africa/Cairo')::date then
     raise exception 'A weekly-rest credit can only be recorded after the employee has worked that rest day.';
   end if;
   select rest_date into v_expected_rest from public.weekly_rest_overrides where user_id=p_employee and week_start=p_week_start;
   if v_expected_rest is null then v_expected_rest := p_week_start + ((v_profile.off_day+6)%7); end if;
   if p_date<>v_expected_rest then
     raise exception 'This date is not the employee scheduled weekly rest day for that week. Change the weekly schedule first if needed.';
   end if;
   insert into public.weekly_rest_ledger(user_id,event_type,event_date,week_start,amount,note,created_by)
   values(p_employee,'earned',p_date,p_week_start,1,left(coalesce(p_note,''),500),auth.uid())
   on conflict do nothing returning id into v_row_id;
   if v_row_id is null then raise exception 'A weekly-rest credit is already recorded for this employee and date.'; end if;
   return jsonb_build_object('ok',true,'id',v_row_id);

 elsif p_action='use' then
   if p_date is null or p_days is null or p_days<1 or p_days>30 then raise exception 'Choose a start date and between 1 and 30 days.'; end if;
   select coalesce(sum(case when event_type='earned' then amount else -amount end),0)
     into v_balance from public.weekly_rest_ledger where user_id=p_employee and reversed_at is null;
   if v_balance<p_days then raise exception 'Not enough accumulated weekly-rest balance. Available: % day(s).',v_balance; end if;
   insert into public.weekly_rest_ledger(user_id,event_type,event_date,week_start,amount,note,created_by)
   select p_employee,'used',p_date+g.day_no,p_week_start,1,left(coalesce(p_note,''),500),auth.uid()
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
     raise exception 'This credit has already been used. Cancel the related accumulated-rest days first.';
   end if;
   update public.weekly_rest_ledger set reversed_at=now(),reversed_by=auth.uid(),reversal_note=left(coalesce(p_note,''),500)
    where id=p_target_id;
   return jsonb_build_object('ok',true,'balance',v_balance+case when v_target.event_type='used' then v_target.amount else -v_target.amount end);
 else
   raise exception 'Unsupported weekly-rest action.';
 end if;
end $$;

revoke all on function public.manage_weekly_rest(text,uuid,date,date,text,integer,bigint) from public,anon;
grant execute on function public.manage_weekly_rest(text,uuid,date,date,text,integer,bigint) to authenticated;
