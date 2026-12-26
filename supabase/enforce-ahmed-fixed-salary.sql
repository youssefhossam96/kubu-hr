-- KUBU HR: enforce Ahmed Sabry's fixed-salary-only policy at database level.
-- Safe to run once; recreates the triggers if rerun.

create or replace function public.kubu_enforce_ahmed_fixed_salary()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_username text;
begin
  select username into v_username
  from public.profiles
  where id = new.user_id;

  if v_username = 'ahmed.sabry' then
    raise exception 'Ahmed Sabry is fixed-salary only; variable payroll adjustments are not allowed.';
  end if;

  return new;
end;
$$;

drop trigger if exists kubu_ahmed_no_variable_adjustments on public.adjustments;
create trigger kubu_ahmed_no_variable_adjustments
before insert or update on public.adjustments
for each row execute function public.kubu_enforce_ahmed_fixed_salary();

create or replace function public.kubu_block_ahmed_loan_requests()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_username text;
begin
  select username into v_username
  from public.profiles
  where id = new.user_id;

  if v_username = 'ahmed.sabry' and new.type = 'loan' then
    raise exception 'Ahmed Sabry is not eligible to submit loan requests.';
  end if;

  return new;
end;
$$;

drop trigger if exists kubu_ahmed_no_loan_requests on public.requests;
create trigger kubu_ahmed_no_loan_requests
before insert or update on public.requests
for each row execute function public.kubu_block_ahmed_loan_requests();

-- Verify Ahmed remains a manager and payroll-eligible with his fixed base salary.
select username, is_manager, payroll_eligible, salary, job_title
from public.profiles
where username = 'ahmed.sabry';
