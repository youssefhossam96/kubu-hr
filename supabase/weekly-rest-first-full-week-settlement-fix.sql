-- Fix production weekly-rest settlement to skip the partial feature-launch week.
-- The first eligible full week starts on 2026-12-07, not Monday 2026-11-30.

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

    -- A week is eligible only when its full Monday-to-Sunday period begins
    -- on or after the later of employment start and feature launch.
    v_week_start := date_trunc('week',v_start_date::timestamp)::date;
    if v_week_start < v_start_date then
      v_week_start := v_week_start + 7;
    end if;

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

-- Reverse any active partial-week rows re-created before this function fix.
do $$
declare
  v_manager uuid;
  v_user record;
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
