alter table public.requests drop constraint if exists requests_type_check;
alter table public.requests add constraint requests_type_check
check (type = any (array['annual','sick','unpaid','late','swap','loan','accumulated_rest']::text[]));
