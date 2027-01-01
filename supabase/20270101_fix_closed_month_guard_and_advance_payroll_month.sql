create or replace function public.guard_closed()
returns trigger
language plpgsql
security definer
set search_path to ''
as $function$
declare r jsonb; rows jsonb[];
begin
  if tg_op = 'INSERT' then rows := array[to_jsonb(new)];
  elsif tg_op = 'DELETE' then rows := array[to_jsonb(old)];
  else rows := array[to_jsonb(old), to_jsonb(new)];
  end if;

  foreach r in array rows loop
    perform 1 from public.profiles where id = (r->>'user_id')::uuid for share;
    if coalesce(r->>'type','') <> 'swap' and exists (
      select 1 from public.closed_months c
      where c.user_id = (r->>'user_id')::uuid
        and c.month = date_trunc('month', coalesce(r->>'start_date', r->>'date')::timestamp)::date
        and c.closed_by is not null
    ) then
      raise exception 'monthClosed';
    end if;
  end loop;

  if tg_op = 'INSERT' and not (select active from public.profiles where id = (rows[1]->>'user_id')::uuid) then
    raise exception 'inactive';
  end if;

  if tg_op = 'DELETE' then return old; end if;
  return new;
end
$function$;
