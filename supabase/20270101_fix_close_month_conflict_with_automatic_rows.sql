create or replace function public.close_month(p_user uuid, p_month date)
returns void
language plpgsql
security definer
set search_path to ''
as $function$
declare
  m date := date_trunc('month', p_month::timestamp)::date;
  cycle_start date;
  cycle_end date;
  pay_day integer;
  employment_end_date date;
  cairo_today date := (now() at time zone 'Africa/Cairo')::date;
begin
  if not public.is_manager() or p_user = auth.uid() then
    raise exception 'notAllowed';
  end if;

  select coalesce(p.pay_day,1), p.employment_end_date
    into pay_day, employment_end_date
  from public.profiles p
  where p.id = p_user
  for update;

  if not found then
    raise exception 'employeeNotFound';
  end if;

  cycle_start := make_date(
    extract(year from m)::integer,
    extract(month from m)::integer,
    least(greatest(pay_day,1), extract(day from (date_trunc('month',m)+interval '1 month - 1 day'))::integer)
  );

  cycle_end := (date_trunc('month',m)+interval '1 month')::date;
  cycle_end := make_date(
    extract(year from cycle_end)::integer,
    extract(month from cycle_end)::integer,
    least(greatest(pay_day,1), extract(day from (date_trunc('month',cycle_end)+interval '1 month - 1 day'))::integer)
  );

  if m > cairo_today then
    raise exception 'futureMonth';
  end if;

  if cairo_today < cycle_end
     and not (
       employment_end_date is not null
       and employment_end_date < cycle_end
       and cairo_today >= employment_end_date
     ) then
    raise exception 'beforePayday';
  end if;

  if exists (
    select 1
    from public.requests r
    where r.user_id = p_user
      and r.type <> 'swap'
      and r.status in ('Pending','Proposed')
      and r.start_date >= cycle_start
      and r.start_date < cycle_end
  ) then
    raise exception 'pendingRequests';
  end if;

  if exists (
    select 1 from public.closed_months cm
    where cm.user_id = p_user and cm.month = m and cm.closed_by is not null
  ) then
    raise exception 'alreadyClosed';
  end if;

  insert into public.closed_months (user_id,month,lines,net,closed_by,closed_at,closure_source)
  select p_user,m,jsonb_agg(to_jsonb(l)),sum(l.value),auth.uid(),now(),'manager'
  from public.payslip_live(p_user,m) l
  on conflict (user_id,month) do update
    set lines = excluded.lines,
        net = excluded.net,
        closed_by = excluded.closed_by,
        closed_at = excluded.closed_at,
        closure_source = 'manager'
    where public.closed_months.closed_by is null;
end
$function$;

grant execute on function public.close_month(uuid,date) to authenticated;
