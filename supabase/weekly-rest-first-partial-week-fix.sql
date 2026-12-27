-- Count the first partial feature week when its scheduled rest day falls on/after
-- the employee's eligible start date. The date guard prevents pre-employment credits.
create or replace function public.sync_weekly_rest(p_through_date date default null::date)
returns jsonb
language plpgsql
security definer
set search_path to ''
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

-- Backfill Khaled ElShahat's missing first eligible December rest day.
insert into public.weekly_rest_ledger
  (user_id,event_type,event_date,week_start,amount,note,created_by,source)
values
  ('1cb65922-39aa-4cea-8db3-f6e8e5fcade0','earned','2026-12-04','2026-11-30',1,
   'Weekly rest entitlement (historical first-week correction)','6147e1c9-5149-4e2e-9e03-60f8ec9b6e69','weekly_entitlement'),
  ('1cb65922-39aa-4cea-8db3-f6e8e5fcade0','used','2026-12-04','2026-11-30',1,
   'Scheduled weekly rest day taken automatically (historical correction)','6147e1c9-5149-4e2e-9e03-60f8ec9b6e69','weekly_schedule')
on conflict do nothing;
