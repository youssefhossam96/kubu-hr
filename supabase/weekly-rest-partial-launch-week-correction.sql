-- Correct automatic weekly-rest entries created on the feature launch partial week.
-- KUBU HR's first eligible full week starts Monday 2026-12-07. A rest date
-- on Tuesday 2026-12-01 belongs to the partial launch week and is not earned.
-- Reverse (never delete) both the earned and taken entries and record the correction.

do $$
declare
  v_manager uuid;
  v_user record;
  v_earned integer;
  v_used integer;
begin
  select id into v_manager
  from public.profiles
  where is_manager=true and full_name='Youssef Hamdy'
  order by id
  limit 1;

  if v_manager is null then
    raise exception 'Could not identify the manager for the weekly-rest correction audit.';
  end if;

  for v_user in
    select l.user_id
    from public.weekly_rest_ledger l
    where l.week_start=date '2026-11-30'
      and l.event_date=date '2026-12-01'
      and l.reversed_at is null
      and l.source in ('weekly_entitlement','weekly_schedule')
    group by l.user_id
    having count(*) filter (where l.event_type='earned' and l.source='weekly_entitlement')=1
       and count(*) filter (where l.event_type='used' and l.source='weekly_schedule')=1
  loop
    insert into public.weekly_rest_override_audit
      (user_id,week_start,old_rest_date,new_rest_date,note,changed_by,accumulate,action_type)
    select v_user.user_id,date '2026-11-30',date '2026-12-01',date '2026-12-01',
      'Correction: first KUBU HR feature week was partial; first eligible full week began 2026-12-07.',
      v_manager,false,'calendar_correction'
    where not exists (
      select 1 from public.weekly_rest_override_audit a
      where a.user_id=v_user.user_id
        and a.week_start=date '2026-11-30'
        and a.action_type='calendar_correction'
        and a.note='Correction: first KUBU HR feature week was partial; first eligible full week began 2026-12-07.'
    );

    update public.weekly_rest_ledger
       set reversed_at=now(),
           reversed_by=v_manager,
           reversal_note='Correction: first KUBU HR feature week was partial; first eligible full week began 2026-12-07.'
     where user_id=v_user.user_id
       and week_start=date '2026-11-30'
       and event_date=date '2026-12-01'
       and reversed_at is null
       and ((event_type='earned' and source='weekly_entitlement')
         or (event_type='used' and source='weekly_schedule'));
  end loop;
end;
$$;
