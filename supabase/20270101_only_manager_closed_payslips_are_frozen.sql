create or replace function public.payslip(p_user uuid, p_month date)
returns table(item text, detail text, value numeric)
language sql
stable
set search_path to ''
as $function$
  select x.item, x.detail, x.value
  from public.closed_months c,
       jsonb_to_recordset(c.lines) as x(item text, detail text, value numeric)
  where c.user_id = p_user
    and c.month = date_trunc('month', p_month::timestamp)::date
    and c.closed_by is not null
  union all
  select * from public.payslip_live(p_user, p_month)
  where not exists (
    select 1 from public.closed_months c
    where c.user_id = p_user
      and c.month = date_trunc('month', p_month::timestamp)::date
      and c.closed_by is not null
  )
$function$;
