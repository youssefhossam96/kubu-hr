create or replace function public.cancel_approved_request(p_id bigint, p_comment text default null)
returns void
language plpgsql
security definer
set search_path = ''
as $function$
declare
  r public.requests;
  cairo_today date := (now() at time zone 'Africa/Cairo')::date;
begin
  if not public.is_manager() then raise exception 'notAllowed'; end if;
  select * into r from public.requests where id=p_id for update;
  if r.id is null or r.status<>'Approved' or r.type not in ('loan','annual','unpaid') then
    raise exception 'notCancellable';
  end if;

  -- Unpaid leave may be revoked even after its date has started, provided
  -- payroll for that employee/month is still open. This supports correcting
  -- manager-entered calendar leave without rewriting the request history.
  if r.type='unpaid' then
    if exists(select 1 from public.closed_months cm
      where cm.user_id=r.user_id
        and cm.month=date_trunc('month',r.start_date::timestamp)::date) then
      raise exception 'payrollAlreadyClosed';
    end if;
  elsif r.start_date < cairo_today then
    raise exception 'alreadyStarted';
  end if;

  if r.type='loan' and exists(select 1 from public.closed_months cm
    where cm.user_id=r.user_id
      and cm.month=date_trunc('month',r.start_date::timestamp)::date) then
    raise exception 'payrollAlreadyClosed';
  end if;

  update public.requests
     set status='Cancelled',
         manager_comment=coalesce(nullif(left(trim(coalesce(p_comment,'')),1000),''),
                                  manager_comment),
         decided_by=auth.uid(),
         decided_at=now(),
         employee_seen_at=null
   where id=p_id;
end;
$function$;

revoke all on function public.cancel_approved_request(bigint,text) from public,anon;
grant execute on function public.cancel_approved_request(bigint,text) to authenticated;
