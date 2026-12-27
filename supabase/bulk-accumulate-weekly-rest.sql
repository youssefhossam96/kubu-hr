create or replace function public.accumulate_all_weekly_rest(p_employee uuid, p_through_date date default null::date)
returns jsonb
language plpgsql
security definer
set search_path to ''
as $$
declare
  v_today date := coalesce(p_through_date,(now() at time zone 'Africa/Cairo')::date);
  v_profile record;
  v_item record;
  v_rest_date date;
  v_existing boolean;
  v_count integer := 0;
  v_reversed integer := 0;
  v_rows integer := 0;
begin
  if not public.is_manager() then raise exception 'Manager access required.'; end if;
  if p_employee is null then raise exception 'Choose an employee.'; end if;
  if v_today > (now() at time zone 'Africa/Cairo')::date then
    raise exception 'Cannot accumulate future weekly-rest days.';
  end if;
  select p.id,p.off_day into v_profile from public.profiles p
  where p.id=p_employee and p.active=true for update;
  if not found then raise exception 'Active employee not found.'; end if;
  for v_item in
    select distinct l.week_start from public.weekly_rest_ledger l
    where l.user_id=p_employee and l.event_type='earned'
      and l.source='weekly_entitlement' and l.reversed_at is null
      and l.event_date<=v_today order by l.week_start
  loop
    select o.rest_date,coalesce(o.accumulate,false) into v_rest_date,v_existing
    from public.weekly_rest_overrides o
    where o.user_id=p_employee and o.week_start=v_item.week_start for update;
    if v_rest_date is null then
      v_rest_date := v_item.week_start + ((v_profile.off_day+6)%7);
      v_existing := false;
    end if;
    if not coalesce(v_existing,false) then
      update public.weekly_rest_ledger set reversed_at=now(),reversed_by=auth.uid(),
        reversal_note='Bulk accumulation: scheduled rest day saved to balance'
      where user_id=p_employee and week_start=v_item.week_start
        and event_type='used' and source='weekly_schedule' and reversed_at is null;
      get diagnostics v_rows = row_count;
      v_reversed := v_reversed + v_rows;
      insert into public.weekly_rest_override_audit
        (user_id,week_start,old_rest_date,new_rest_date,note,changed_by,accumulate,action_type)
      values (p_employee,v_item.week_start,v_rest_date,v_rest_date,
        'Bulk accumulation of all available weekly-rest days',auth.uid(),true,'accumulate');
      insert into public.weekly_rest_overrides
        (user_id,week_start,rest_date,note,created_by,accumulate)
      values (p_employee,v_item.week_start,v_rest_date,
        'Bulk accumulation of available weekly-rest days',auth.uid(),true)
      on conflict(user_id,week_start) do update
        set accumulate=true,note=excluded.note,created_by=auth.uid(),created_at=now();
      v_count := v_count + 1;
    end if;
  end loop;
  return jsonb_build_object('ok',true,'weeks_accumulated',v_count,'scheduled_deductions_reversed',v_reversed);
end;
$$;
revoke all on function public.accumulate_all_weekly_rest(uuid,date) from public,anon;
grant execute on function public.accumulate_all_weekly_rest(uuid,date) to authenticated;