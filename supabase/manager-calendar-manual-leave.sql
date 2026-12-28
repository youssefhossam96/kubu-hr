create or replace function public.manager_record_calendar_leave(
  p_employee uuid, p_type text, p_dates date[], p_note text default null
) returns integer
language plpgsql security definer set search_path = ''
as $function$
declare
  v_date date; v_count integer := 0; v_existing public.requests;
  v_profile public.profiles; v_note text := nullif(left(trim(coalesce(p_note,'')),500),'');
begin
  if not public.is_manager() then raise exception 'notAllowed'; end if;
  if p_type not in ('annual','sick','unpaid') then raise exception 'badValue'; end if;
  if p_employee is null or coalesce(cardinality(p_dates),0)=0 then raise exception 'badValue'; end if;
  select * into v_profile from public.profiles where id=p_employee and active=true for update;
  if v_profile.id is null then raise exception 'Employee is not active or does not exist.'; end if;
  for v_date in select distinct dates.d from unnest(p_dates) as dates(d) order by dates.d loop
    if v_date is null then raise exception 'badValue'; end if;
    select * into v_existing from public.requests r
     where r.user_id=p_employee and r.status not in ('Rejected','Cancelled')
       and daterange(r.start_date,coalesce(r.to_date,r.start_date),'[]') @> v_date
     order by case when r.status='Approved' then 0 else 1 end,r.created_at
     limit 1 for update;
    if v_existing.id is not null then
      if v_existing.type=p_type and v_existing.status='Approved' then continue;
      elsif v_existing.type=p_type and v_existing.status='Pending'
        and v_existing.start_date=v_date and coalesce(v_existing.to_date,v_existing.start_date)=v_date then
        if p_type in ('annual','sick') and public.limit_error(p_employee,p_type,v_date,1,v_existing.id) is not null then if p_type='annual' then raise exception 'noAnnual'; else raise exception 'noSick'; end if; end if;
        update public.requests set status='Approved',decided_by=auth.uid(),decided_at=now(),
          manager_comment=concat_ws(E'\n',nullif(manager_comment,''),'Approved from manager calendar'||case when v_note is null then '' else ': '||v_note end),
          employee_seen_at=null where id=v_existing.id;
        v_count:=v_count+1; continue;
      else raise exception 'This date conflicts with an existing % request (#%). Resolve that request first.',v_existing.type,v_existing.id;
      end if;
    end if;
    if p_type='annual' and public.limit_error(p_employee,'annual',v_date,1,null) is not null then raise exception 'noAnnual'; end if;
    if p_type='sick' and public.limit_error(p_employee,'sick',v_date,1,null) is not null then raise exception 'noSick'; end if;
    insert into public.requests(user_id,type,start_date,amount,to_date,status,decided_by,decided_at,manager_comment)
    values(p_employee,p_type,v_date,1,v_date,'Approved',auth.uid(),now(),
      concat_ws(E'\n','Manual calendar entry'||case when v_note is null then '' else ': '||v_note end));
    v_count:=v_count+1;
  end loop;
  return v_count;
end;
$function$;
revoke all on function public.manager_record_calendar_leave(uuid,text,date[],text) from public;
grant execute on function public.manager_record_calendar_leave(uuid,text,date[],text) to authenticated;
