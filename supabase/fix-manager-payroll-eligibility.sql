-- KUBU HR: correct manager-only accounts.
-- Run once in Supabase SQL Editor. This does not change Auth users or UUIDs.

alter table public.profiles
  alter column payroll_eligible set default false;

-- These two accounts are manager-only, not payroll employees.
update public.profiles
set payroll_eligible = false,
    job_title = 'Manager'
where username in ('youssef.hamdy', 'mohamed.sabry');

-- Ahmed Sabry is both a manager and a paid employee.
update public.profiles
set payroll_eligible = true,
    job_title = 'Manager'
where username = 'ahmed.sabry';

-- Verify the three manager accounts.
select username, full_name, is_manager, payroll_eligible, salary, job_title
from public.profiles
where username in ('youssef.hamdy', 'mohamed.sabry', 'ahmed.sabry')
order by username;
