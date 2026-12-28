create or replace function public.limit_error(p_user uuid,p_type text,p_date date,p_amount numeric,p_skip bigint)
returns text language plpgsql stable security definer set search_path to ''
as $function$
declare total numeric; p public.profiles;
begin
 select * into p from public.profiles where id=p_user;
 select coalesce(sum(case when p_type='loan' and status='Approved' and new_amount is not null then new_amount else amount end),0)
 into total from public.requests where user_id=p_user and type=p_type
 and status not in ('Rejected','Cancelled') and id is distinct from p_skip
 and date_trunc(case when p_type in ('annual','sick') then 'year' else 'month' end,start_date::timestamp)
 =date_trunc(case when p_type in ('annual','sick') then 'year' else 'month' end,p_date::timestamp);
 if p_type='late' and total+p_amount>4 then return 'noLate'; end if;
 if p_type='loan' and total+p_amount>2000 then return 'noLoan'; end if;
 if p_type='annual' then
  if p.used_before_year=extract(year from p_date) then total:=total+p.annual_used_before; end if;
  if total+p_amount>p.annual_days then return 'noAnnual'; end if;
 end if;
 if p_type='sick' then
  if p.used_before_year=extract(year from p_date) then total:=total+p.sick_used_before; end if;
  if total+p_amount>5 then return 'noSick'; end if;
 end if;
 return null;
end;
$function$;