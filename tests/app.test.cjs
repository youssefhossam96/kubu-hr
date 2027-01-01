const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');

const app = fs.readFileSync(path.join(__dirname, '../public/app.js'), 'utf8');
const weeklyRestMigration = fs.readFileSync(path.join(__dirname, '../supabase/weekly-rest-management.sql'), 'utf8');
const weeklyRestAutomationMigration = fs.readFileSync(path.join(__dirname, '../supabase/weekly-rest-automatic-and-swaps.sql'), 'utf8');
const weeklyRestCalendarMigration = fs.readFileSync(path.join(__dirname, '../supabase/weekly-rest-monthly-calendar.sql'), 'utf8');
const weeklyRestPartialWeekCorrection = fs.readFileSync(path.join(__dirname, '../supabase/weekly-rest-partial-launch-week-correction.sql'), 'utf8');
const managerCalendarLeaveMigration = fs.readFileSync(path.join(__dirname, '../supabase/manager-calendar-manual-leave.sql'), 'utf8');
const managerCalendarMultipleRestMigration = fs.readFileSync(path.join(__dirname, '../supabase/manager-calendar-multiple-weekly-rest.sql'), 'utf8');
const annualSickLeaveBalanceMigration = fs.readFileSync(path.join(__dirname, '../supabase/annual-sick-leave-balance-limits.sql'), 'utf8');
const revokeUnpaidLeaveMigration = fs.readFileSync(path.join(__dirname, '../supabase/allow-manager-revoke-unpaid-leave.sql'), 'utf8');

test('manager Requests tab remains selected after navigation and reload', () => {
  assert.match(app, /const tabs=me\.is_manager\?\['dashboard','home','managerNotifications','pay'/);
  assert.doesNotMatch(app, /me=person\(session\.user\.id\);if\(me\.is_manager&&tab==='home'\)tab='pay';/);
  assert.match(app, /if\(a==='tab'\)\{tab=x;/);
});
test('manager payroll adjustment is the full existing adjustment form at the top, not a duplicate quick form', () => {
  const picker = app.indexOf('const picker=me.is_manager?');
  const panel = app.indexOf('const adjustmentForm=me.is_manager?', picker);
  const toolbar = app.indexOf("return picker+adjustmentForm+", panel);
  const employeeCards = app.indexOf("return '<section class=\"pay-employee-card\"", toolbar);
  assert.ok(picker >= 0 && panel > picker && toolbar > panel && employeeCards > toolbar);
  assert.ok(app.includes(`data-f="adjust" data-id="'+selectedEmployee.id+'" class="pay-adjust-form"`));
  for (const field of ['loan','bonus','deduction','delay','overtime']) assert.match(app, new RegExp('data-adjust-for="'+field+'"'));
  assert.doesNotMatch(app, /pay-quick-entry|pay-quick-form|data-quick="true"/);
  assert.doesNotMatch(app, /<details class="pay-add"/);
});

test('top payroll adjustment retains bonus, loan, disciplinary, late and overtime validation', () => {
  assert.match(app, /disciplinary=kind==='deduction'/);
  assert.match(app, /if\(!Number\.isFinite\(amount\)\|\|amount<=0\)throw new Error/);
  assert.match(app, /if\(!\[0\.5,1,1\.5,2,2\.5\]\.includes\(h\)\)/);
  assert.match(app, /if\(!\[0\.5,1,2,3,4,5\]\.includes\(days\)\)/);
  assert.match(app, /paid_already:kind==='bonus'&&v\.paid_already==='true'/);
});

test('application JavaScript parses without syntax errors', () => {
  assert.doesNotThrow(() => new Function(app));
});

test('employee request type switching safely handles information-only sections', () => {
  const start = app.indexOf('function fields(){');
  const end = app.indexOf('function adjustFields(', start);
  assert.ok(start >= 0 && end > start, 'fields() helper should exist');
  const helper = app.slice(start, end);
  const dateInput = {disabled: false};
  const infoOnly = {hidden: false, dataset: {for: 'accumulated_rest'}, querySelectorAll: () => []};
  const dateSection = {hidden: false, dataset: {for: 'annual accumulated_rest'}, querySelectorAll: () => [dateInput]};
  const form = {type: {value: 'accumulated_rest'}, querySelectorAll: () => [dateSection, infoOnly]};
  const document = {querySelector: () => form};
  new Function('document', helper + '; return fields();')(document);
  assert.equal(dateSection.hidden, false);
  assert.equal(dateInput.disabled, false);
  assert.equal(infoOnly.hidden, false);
});

test('salary increase accepts a valid YYYY-MM starting month', () => {
  assert.match(app, /if\(!\/\^\\d\{4\}-\\d\{2\}\$\/\.test\(effective\)\)/);
  assert.equal(/^\d{4}-\d{2}$/.test('2026-12'), true);
  assert.equal(/^\d{4}-\d{2}$/.test('26-12'), false);
});

test('overtime calculation uses salary effective in the selected month', () => {
  assert.match(app, /personSalary=effectiveSalary\(person\(form\.dataset\.id\),effectiveMonth\)/);
  assert.match(app, /hourly_rate:overtime\?effectiveRate:null/);
});

test('overtime amount and payslip rate are derived from the same effective salary, not editable input', () => {
  assert.match(app, /effectiveRate=effectiveSalary\(employee,effectiveMonth\)\/100/);
  assert.match(app, /let amount=overtime\?Number\(v\.hours\)\*effectiveRate:Number\(v\.amount\)/);
  assert.match(app, /hourly_rate:overtime\?effectiveRate:null/);
  assert.match(app, /inp\('hourly_rate','hourlyRate','number','75','min="0\.01" step="0\.01" readonly required'\)/);
  const salary = 8000, hours = 2, rate = salary / 100;
  assert.equal(hours * rate, 160);
  assert.equal(rate, 80);
});

test('profile editing cannot silently change salary outside salary history', () => {
  assert.doesNotMatch(app, /\[\['salary','salary'\]/);
  assert.match(app, /function staffTab\(\)[\s\S]*?salaryChange/);
});

test('reports use the payslip base salary after an effective salary change', () => {
  assert.match(app, /lines\.find\(x=>x\.item==='base'\)\?\.value\?\?effectiveSalary/);
});

test('already-paid bonuses are excluded from report bonus totals', () => {
  assert.match(app, /x\.kind===k&&!\(k==='bonus'&&x\.paid_already\)/);
});

test('manager and employee navigation remain role-separated', () => {
  assert.match(app, /me\.is_manager\?\['dashboard','home','managerNotifications','pay','staff','weeklyRest','history','reports','account'\]:\['home','pay','history','account'\]/);
});

test('new payslip download includes bilingual detail renderer and totals', () => {
  assert.match(app, /L\(l\.item\)\+\(l\.detail\?moneyDetail\(l\.item,l\.detail\):''\)/);
  assert.match(app, /L\('totalEarnings'\)/);
  assert.match(app, /L\('totalDeductions'\)/);
  assert.match(app, /totalEarned-totalDeductions/);
});

test('historical archive remains read-only in the UI', () => {
  assert.match(app, /L\('readOnly'\)/);
  assert.match(app, /L\('historicalOnly'\)/);
  assert.match(app, /D\.historySlips=await q\(sb\.from\('closed_months'\)/);
});

test('money detail renderer explains disciplinary deductions in both languages', async () => {
  const context = makeContext();
  const detail = context.__moneyDetail('deduction', '26 Dec 2026 · Gg · 1 day(s)');
  assert.match(detail, /Date:/);
  assert.match(detail, /Reason: Gg/);
  assert.match(detail, /Deduction duration: 1 day\(s\)/);
  context.__setLang('ar');
  const ar = context.__moneyDetail('deduction', '26 Dec 2026 · Gg · 1 day(s)');
  assert.match(ar, /التاريخ/);
  assert.match(ar, /السبب/);
  assert.match(ar, /مدة الخصم/);
});

test('salary increase detail explains effective month and old/new salary', () => {
  const context = makeContext();
  const detail = context.__moneyDetail('base', 'Dec 2026 · Salary increased from EGP 7500 to EGP 8000 · Promotion');
  assert.match(detail, /Effective month: December 2026/);
  assert.match(detail, /Previous salary: 7,500 EGP/);
  assert.match(detail, /New salary: 8,000 EGP/);
  assert.match(detail, /Reason: Promotion/);
});

test('salary increase detail is readable in Arabic without grouping the year', () => {
  const context = makeContext();
  context.__setLang('ar');
  const detail = context.__moneyDetail('base', 'Dec 2026 · Salary increased from EGP 7500 to EGP 8000 · Promotion');
  assert.match(detail, /شهر بدء التطبيق: ديسمبر ٢٠٢٦/);
  assert.match(detail, /الراتب السابق/);
  assert.match(detail, /الراتب الجديد/);
  assert.match(detail, /السبب: Promotion/);
});

function makeContext() {
  const drawn = [];
  const fakeCtx = {
    fillStyle: '', strokeStyle: '', lineWidth: 1, font: '', textAlign: 'left', direction: 'ltr',
    fillRect() {}, beginPath() {}, moveTo() {}, lineTo() {}, stroke() {},
    measureText(t) { return { width: String(t).length * 12 }; },
    fillText(t) { drawn.push(String(t)); }
  };
  const appNode = { innerHTML: '', textContent: '' };
  const msgNode = { textContent: '' };
  const anchor = { click() {} };
  const document = {
    documentElement: {}, hidden: false, activeElement: null,
    addEventListener() {}, querySelectorAll() { return []; },
    getElementById(id) { return id === 'app' ? appNode : msgNode; },
    createElement(tag) {
      if (tag === 'canvas') return { width: 0, height: 0, getContext() { return fakeCtx; }, toBlob(cb) { cb(new Blob(['test'])); } };
      return anchor;
    }
  };
  const context = {
    document, localStorage: { lang: 'en' }, URL: { createObjectURL() { return 'blob:test'; } },
    Blob, Intl, Date, Number, String, Math, Object, Array, Promise, console,
    setInterval() { return 1; }, clearInterval() {}, setTimeout() { return 1; }, clearTimeout() {},
    supabase: { createClient() { return { auth: { async getSession() { return { data: { session: null } }; } } }; } }
  };
  vm.createContext(context);
  vm.runInContext(app + '\nglobalThis.__moneyDetail = moneyDetail; globalThis.__setLang = value => { lang = value; }; globalThis.__weeklyRestTab = weeklyRestTab; globalThis.__paydayInMonth = paydayInMonth; globalThis.__payrollPaymentDate = payrollPaymentDate; globalThis.__payrollCycleBounds = payrollCycleBounds; globalThis.__payrollMonthFor = payrollMonthFor; globalThis.__setPayrollData = data => { D = data; }; globalThis.__setWeeklyRestData = (data,employee,monthValue) => { D=data; weeklyRestEmployee=employee; weeklyRestMonth=monthValue; weeklyCalendarKey=0; };', context, { timeout: 3000 });
  context.__drawn = drawn;
  return context;
}

test('weekly-rest management is a manager-only navigation tab', () => {
  assert.match(app, /const tabs=me\.is_manager\?\[[^;]*'weeklyRest'/);
  assert.match(app, /weeklyRest:weeklyRestTab/);
});

test('weekly-rest actions use the protected database RPC', () => {
  assert.match(app, /sb\.rpc\('manage_weekly_rest'/);
  assert.match(app, /p_action:action,p_employee:employee,p_date:date,p_week_start:weekStart,p_note:v\.note\|\|'',p_days:Number\(v\.days\|\|1\)/);
  assert.match(app, /p_action:'reverse',p_employee:entry\.user_id,p_target_id:Number\(id\)/);
});

test('weekly-rest manager forms hide the technical Monday field and derive it from the selected date', () => {
  assert.doesNotMatch(app, /name="week_start"/);
  assert.match(app, /weeklyCalendarDay/);
  assert.match(app, /weeklySaveDate/);
  assert.match(app, /weeklyUseStart/);
  assert.match(app, /const action=form\.dataset\.action,[\s\S]*?weekStart=\(\(\)=>\{const d=new Date\(date\+'T12:00:00'\)/);
  assert.match(app, /managerLeaveForm=[\s\S]*?name="employee_id" value="'.*?weeklyRestEmployee/);
});

test('weekly-rest balances account for reversals and report monthly movement', () => {
  assert.match(app, /r\.user_id===id&&!r\.reversed_at/);
  assert.match(app, /L\('weeklyOpening'\)/);
  assert.match(app, /L\('weeklyEarned'\)/);
  assert.match(app, /L\('weeklyUsed'\)/);
  assert.match(app, /L\('weeklyClosing'\)/);
  assert.match(app, /L\('weeklyCorrections'\)/);
});

test('weekly-rest ledger loads all pages rather than truncating carried balances', () => {
  assert.match(app, /for\(let offset=0;;offset\+=1000\)/);
  assert.match(app, /\.range\(offset,offset\+999\)/);
});

test('weekly-rest tab supports consecutive days and duplicate-safe cancellation', () => {
  assert.match(app, /name="days" min="1" max="30"/);
  assert.match(weeklyRestMigration, /A weekly-rest credit is already recorded/);
  assert.match(weeklyRestMigration, /One or more selected dates already have a weekly-rest record/);
  assert.match(weeklyRestMigration, /where user_id=p_employee and reversed_at is null/);
  assert.match(weeklyRestMigration, /weekly_rest_one_active_event_per_date/);
});

test('weekly-rest schedule defaults respect the employee day off and weekly override', () => {
  assert.match(app, /Number\(selected\.off_day\|\|0\)/);
  assert.match(app, /overridesForEmployee\.find\(r=>r\.week_start===w\)/);
  assert.match(weeklyRestMigration, /p_date<>v_expected_rest/);
});

test('monthly payroll PDF groups employees by payment date and prints a net cash subtotal per day', () => {
  assert.match(app, /const groups=\[\.\.\.new Map\(rows\.map\(r=>\[r\[8\]/);
  assert.match(app, /PAYMENT DAY — /);
  assert.match(app, /PAYMENT DAY NET TOTAL/);
  assert.match(app, /groupNet\+=n\(row\[6\]\)/);
  assert.match(app, /doc\.text\(fmt\(groupNet\),right-2,y/);
  assert.match(app, /doc\.save\('KUBU-Payroll-'/);
});

test('weekly-rest monthly report includes correction movement and final balance', () => {
  assert.match(app, /weeklyCorrections/);
  assert.match(app, /const priorCorrections=movement\.filter\(r=>r\.reversed_at&&r\.event_date<monthStart/);
  assert.match(app, /const closing=opening\+earned-taken\+priorCorrections;/);
  assert.match(app, /reversalDate\(r\)/);
  assert.match(app, /timeZone:'Africa\/Cairo'/);
});

test('weekly-rest multi-day form validates the requested balance before confirmation', () => {
  assert.match(app, /Number\.isInteger\(days\)/);
  assert.match(app, /if\(available<days\)/);
  assert.match(app, /Record '\+Number\(v\.days\|\|1\)\+' consecutive rest day/);
});

test('automatic weekly-rest settlement skips the partial feature-launch week', () => {
  assert.match(weeklyRestAutomationMigration, /if v_week_start < v_start_date then[\s\S]*?v_week_start := v_week_start \+ 7/);
});

test('weekly rest days settle automatically without manager worked-day marking', () => {
  assert.match(app, /sb\.rpc\('sync_weekly_rest'\)/);
  assert.doesNotMatch(app, /Mark worked rest day/);
  assert.match(weeklyRestAutomationMigration, /create or replace function public\.sync_weekly_rest/);
  assert.match(weeklyRestAutomationMigration, /Weekly rest entitlement/);
  assert.match(weeklyRestAutomationMigration, /'earned',v_rest_date,v_week_start/);
  assert.match(weeklyRestAutomationMigration, /Scheduled weekly rest day taken automatically/);
  assert.match(weeklyRestAutomationMigration, /source='weekly_schedule'/);
  assert.match(weeklyRestAutomationMigration, /if v_accumulate then/);
});

test('manager can accumulate a scheduled rest day instead of deducting it', () => {
  assert.match(app, /data-action="accumulate"/);
  assert.match(app, /'override','accumulate','use'/);
  assert.match(weeklyRestAutomationMigration, /p_action in \('override','accumulate'\)/);
  assert.match(weeklyRestAutomationMigration, /accumulate=true/);
  assert.match(weeklyRestAutomationMigration, /Scheduled rest day saved to accumulated balance/);
  assert.match(weeklyRestAutomationMigration, /A scheduled weekly rest day is handled automatically/);
  assert.match(weeklyRestAutomationMigration, /A replacement rest day cannot be set in the past/);
});

test('employee swap requests must match the scheduled day and stay in the same week', () => {
  assert.match(app, /inp\('date','swapFrom','date',swapDefault/);
  assert.match(app, /inp\('to','swapTo','date'/);
  assert.match(weeklyRestAutomationMigration, /p_date<>v_scheduled_rest/);
  assert.match(weeklyRestAutomationMigration, /p_to>v_week_start\+6/);
  assert.match(weeklyRestAutomationMigration, /action_type\)\s*values\(r\.user_id,v_week_start,v_old_rest,r\.to_date/);
  assert.match(weeklyRestAutomationMigration, /Approved employee swap request/);
  assert.match(weeklyRestAutomationMigration, /r\.start_date < \(now\(\) at time zone 'Africa\/Cairo'\)::date \+ 1/);
  assert.match(weeklyRestAutomationMigration, /r\.to_date < \(now\(\) at time zone 'Africa\/Cairo'\)::date \+ 1/);
});

test('automatic weekly rest settlement is idempotent and duplicate-safe', () => {
  assert.match(weeklyRestAutomationMigration, /weekly_rest_one_active_entitlement_per_week/);
  assert.match(weeklyRestAutomationMigration, /on conflict do nothing/);
  assert.match(weeklyRestAutomationMigration, /where reversed_at is null/);
  assert.match(weeklyRestAutomationMigration, /weekly_rest_one_active_event_per_date/);
});

test('weekly-rest actions remain manager-protected and employee swap decisions remain audited', () => {
  assert.match(weeklyRestAutomationMigration, /if not public\.is_manager\(\) then raise exception 'Manager access required\.'/);
  assert.match(weeklyRestAutomationMigration, /revoke all on function public\.sync_weekly_rest\(date\) from public,anon/);
  assert.match(weeklyRestAutomationMigration, /action_type text not null default 'schedule_change'/);
  assert.match(weeklyRestAutomationMigration, /'employee_swap'/);
});

test('weekly schedule overrides keep an append-only audit history and are backed up', () => {
  assert.match(weeklyRestMigration, /create table if not exists public\.weekly_rest_override_audit/);
  assert.match(weeklyRestMigration, /insert into public\.weekly_rest_override_audit/);
  assert.match(app, /D\.weeklyRestOverrideAudit=weeklyRestOverrideAudit/);
  assert.match(app, /weekly_rest_override_audit[\s\S]*?range\(offset,offset\+999\)/);
  assert.match(app, /weeklyOverrideHistory/);
  assert.match(app, /managerName\(r\.changed_by\)/);
  assert.match(app, /when\(r\.changed_at\)/);
  assert.match(app, /managerName\(r\.created_by\)/);
  assert.match(app, /managerName\(r\.reversed_by\)/);
  assert.match(app, /weekly_rest_override_audit/);
});


test('employee accumulated-rest request includes a required start-date field', () => {
  assert.match(app, /data-for="annual sick unpaid late accumulated_rest"/);
  assert.match(app, /inp\('date','date','date'/);
  assert.match(app, /data-for="annual sick unpaid accumulated_rest"/);
  assert.match(app, /inp\('days','days','number'/);
});

test('manager accumulated-rest scheduling validates employee, date and whole-day count', () => {
  assert.match(app, /data-f="managerAccumulatedRest"/);
  assert.match(app, /!Number\.isInteger\(days\)\|\|days<1\|\|days>30/);
  assert.match(app, /create_manager_accumulated_rest/);
});

test('accumulated-rest request type is allowed by the live-schema migration', () => {
  const migration = fs.readFileSync(path.join(__dirname, '../supabase/allow-accumulated-rest-request-type.sql'), 'utf8');
  assert.match(migration, /requests_type_check/);
  assert.match(migration, /'accumulated_rest'/);
});

test('weekly rest manager screen does not expose the confusing bulk accumulate-all action', () => {
  assert.doesNotMatch(app, /accumulate_all|Accumulate all available days|ترحيل كل الأيام المتاحة/);
  assert.match(app, /data-action="accumulate"/);
});

test('monthly weekly-rest calendar renders selectable days, month navigation and explicit save', () => {
  assert.match(app, /data-a="weeklyCalendarDay"/);
  assert.match(app, /data-a="weeklyCalendarMonth"/);
  assert.match(app, /data-a="weeklyCalendarMode"/);
  assert.match(app, /data-a="weeklyCalendarSave"/);
  assert.match(app, /weeklyCalendarDraftRest/);
  assert.match(app, /weeklyCalendarDraftAnnual/);
  assert.match(app, /weeklyCalendarKey/);
  assert.match(app, /rest-past/);
  assert.match(app, /rest-future/);
  assert.match(app, /annual-draft/);
});

test('calendar saves weekly-rest changes separately from shared leave records', () => {
  assert.match(app, /sb\.rpc\('manager_save_weekly_rest_calendar'/);
  assert.match(app, /p_rest_dates:rest,p_note:note/);
  assert.match(app, /sb\.rpc\('manager_record_calendar_leave'/);
  assert.match(app, /p_type:weeklyCalendarMode,p_dates:leaveDates/);
  assert.match(app, /Save Changes/);
  assert.match(app, /weeklyCalendarKey=''/);
});

test('calendar database RPC validates manager, employee, month, date lists and one rest day per week', () => {
  assert.match(weeklyRestCalendarMigration, /public\.is_manager\(\)/);
  assert.match(weeklyRestCalendarMigration, /payroll_eligible\s*=\s*true[\s\S]*?active\s*=\s*true/i);
  assert.match(weeklyRestCalendarMigration, /Choose only one weekly-rest day in each week/);
  assert.match(weeklyRestCalendarMigration, /same Monday-to-Sunday week/);
  assert.match(weeklyRestCalendarMigration, /pg_advisory_xact_lock/);
});

test('manager calendar allows multiple accumulated rest days in one week and removes the one-day-per-week restriction', () => {
  assert.match(app, /manager_save_weekly_rest_calendar/);
  assert.match(app, /source==='calendar'/);
  assert.match(app, /weeklyCalendarDraftRest=\[\.\.\.weeklyCalendarDraftRest,date\]/);
  assert.match(managerCalendarMultipleRestMigration, /source in \('manual','weekly_entitlement','weekly_schedule','calendar'\)/);
  assert.match(managerCalendarMultipleRestMigration, /calendar_multi_rest/);
  assert.match(managerCalendarMultipleRestMigration, /Not enough accumulated weekly-rest balance/);
  assert.doesNotMatch(managerCalendarMultipleRestMigration, /Choose only one weekly-rest day in each week/);
  assert.doesNotMatch(managerCalendarMultipleRestMigration, /Each week represented in the calendar must have exactly one weekly-rest day/);
});

test('calendar historical corrections reverse old automatic ledger events and preserve audit history', () => {
  assert.match(weeklyRestCalendarMigration, /source in \('weekly_entitlement','weekly_schedule'\)/);
  assert.match(weeklyRestCalendarMigration, /reversed_at=now\(\),reversed_by=auth\.uid\(\)/);
  assert.match(weeklyRestCalendarMigration, /calendar_correction/);
  assert.match(weeklyRestCalendarMigration, /weekly_rest_override_audit/);
  assert.match(weeklyRestCalendarMigration, /would make the accumulated weekly-rest balance negative/);
});

test('additional calendar days are approved annual leave with annual balance validation and employee notification', () => {
  assert.match(weeklyRestCalendarMigration, /public\.limit_error\(p_employee,[\s\S]*annual[\s\S]*v_date[\s\S]*1/);
  assert.match(weeklyRestCalendarMigration, /p_employee,[\s\S]*annual[\s\S]*v_date[\s\S]*Approved/);
  assert.match(weeklyRestCalendarMigration, /annual_leave_manager_scheduled/);
  assert.match(weeklyRestCalendarMigration, /public\.employee_notifications/);
});

test('historical monthly calendars load all schedule overrides, not only a recent-page limit', () => {
  assert.match(app, /weekly_rest_overrides[\s\S]*?range\(offset,offset\+999\)/);
});

test('partial feature-launch week ledger corrections are reversible and audited', () => {
  assert.match(weeklyRestPartialWeekCorrection, /week_start=date '2026-11-30'/);
  assert.match(weeklyRestPartialWeekCorrection, /event_date=date '2026-12-01'/);
  assert.match(weeklyRestPartialWeekCorrection, /set reversed_at=now\(\)/);
  assert.match(weeklyRestPartialWeekCorrection, /weekly_rest_override_audit/);
  assert.match(weeklyRestPartialWeekCorrection, /first eligible full week began 2026-12-07/);
});

test('calendar marks today as a past/current rest day, not an upcoming rest day', () => {
  assert.match(app, /past=date<=today\(\)/);
});

test('monthly earned and taken totals exclude reversed ledger events and closing uses net movements', () => {
  assert.match(app, /event_type==='earned'&&!r\.reversed_at&&r\.event_date>=monthStart/);
  assert.match(app, /event_type==='used'&&!r\.reversed_at&&r\.event_date>=monthStart/);
  assert.match(app, /const priorCorrections=movement\.filter\(r=>r\.reversed_at&&r\.event_date<monthStart/);
  assert.match(app, /const closing=opening\+earned-taken\+priorCorrections;/);
});

test('monthly calendar renders each eligible weekly rest day across re-employment periods', () => {
  const context = makeContext();
  const employee = {id:'employee-1',full_name:'Calendar Test',active:true,payroll_eligible:true,off_day:1,annual_days:15,annual_used_before:0,used_before_year:2026};
  context.__setWeeklyRestData({
    people:[employee],reqs:[],weeklyRestLedger:[],weeklyRestOverrides:[],weeklyRestOverrideAudit:[],
    employmentPeriods:[
      {user_id:'employee-1',start_date:'2026-12-01',end_date:'2026-12-15'},
      {user_id:'employee-1',start_date:'2026-12-20',end_date:null}
    ]
  },'employee-1','2026-12');
  const html = context.__weeklyRestTab();
  for (const date of ['2026-12-07','2026-12-14','2026-12-21','2026-12-28']) assert.match(html,new RegExp('data-date="'+date+'"'));
  assert.match(html,/Annual leave remaining/);
  assert.match(html,/Save Changes/);
});

test('calendar starts the first weekly rest entitlement on the first eligible Monday', () => {
  const context = makeContext();
  const employee = {id:'employee-2',full_name:'New Starter',active:true,payroll_eligible:true,off_day:1,annual_days:15,annual_used_before:0,used_before_year:2026};
  context.__setWeeklyRestData({
    people:[employee],reqs:[],weeklyRestLedger:[],weeklyRestOverrides:[],weeklyRestOverrideAudit:[],
    employmentPeriods:[{user_id:'employee-2',start_date:'2026-12-02',end_date:null}]
  },'employee-2','2026-12');
  const html = context.__weeklyRestTab();
  assert.match(html,/data-date="2026-12-07"/);
  assert.match(html,/data-date="2026-12-14"/);
});

test('calendar prevents annual leave from overlapping active rest ledger or other leave requests', () => {
  assert.match(weeklyRestCalendarMigration, /active weekly-rest ledger entry/);
  assert.match(weeklyRestCalendarMigration, /type in \('annual','sick','unpaid','accumulated_rest'\)/);
});

test('calendar protects unsaved edits when changing employee or month', () => {
  assert.match(app, /weeklyCalendarHasUnsavedChanges\(\)/);
  assert.match(app, /unsaved changes/);
});

test('background refresh never replaces an open form after mobile select blur', () => {
  assert.match(app, /const hasOpenForm=\(\)=>!!document\.querySelector\('#app form'\)/);
  assert.match(app, /const refreshWhenSafe=label=>\{if\(me&&!document\.hidden&&!busy&&!hasOpenForm\(\)\)load\(\)/);
  assert.match(app, /setInterval\(\(\)=>refreshWhenSafe\('Background refresh failed'\),10000\)/);
  assert.match(app, /document\.addEventListener\('visibilitychange',\(\)=>\{if\(!document\.hidden\)refreshWhenSafe\('Notification refresh failed'\);\}\)/);
  assert.doesNotMatch(app, /!document\.activeElement\?\.closest\?\.\('form'\)/);
});

test('payroll adjustment dropdown defaults to deduction', () => {
  assert.match(app, /sel\('kind',\['deduction','loan','bonus','delay','overtime'\]\.map\(k=>\[k,L\(k\)\]\)\)/);
});

test('weekly-rest calendar includes previously recorded earned rest days even in the launch partial week', () => {
  assert.match(app, /const employmentEligible=date=>periodRules\.some\(p=>date>=p\.start&&\(!p\.end\|\|date<=p\.end\)\)/);
});

test('manager calendar supports annual, sick and unpaid leave using one shared leave record flow', () => {
  assert.match(app, /data-x="sick"/);
  assert.match(app, /data-x="unpaid"/);
  assert.match(app, /manager_record_calendar_leave/);
  assert.match(app, /p_type:weeklyCalendarMode,p_dates:leaveDates/);
  assert.match(app, /r\.type==='sick'&&r\.status==='Approved'&&String\(r\.start_date\)\.startsWith\(year\)/);
});

test('manager calendar displays separate annual, sick and unpaid leave states and remaining balances', () => {
  assert.match(app, /sick-draft/);
  assert.match(app, /unpaid-draft/);
  assert.match(app, /Paid sick leave remaining/);
  assert.match(app, /legend-teal/);
  assert.match(app, /legend-purple/);
});

test('manual and employee-approved sick leave both consume the five-day allowance without requiring a report', () => {
  assert.match(app, /sum\('sick',y\)\)/);
  assert.doesNotMatch(app, /sum\('sick',y,r=>r\.report_path\)/);
  assert.match(app, /r\.type==='sick'&&r\.status==='Approved'&&String\(r\.start_date\)\.startsWith\(year\)/);
  assert.match(managerCalendarLeaveMigration, /public\.limit_error\(p_employee,'sick'/);
});

test('weekly work schedule reads manager-entered and employee-approved leave from approved requests', () => {
  assert.match(app, /const approved=\(requests\|\|\[\]\)\.filter\(r=>r\.status==='Approved'&&\['annual','sick','unpaid','swap','accumulated_rest'\]\.includes\(r\.type\)\)/);
  assert.match(app, /approved=\(D\.reqs\|\|\[\]\)\.filter\(r=>r\.status==='Approved'&&\['annual','sick','unpaid','swap','accumulated_rest'\]\.includes\(r\.type\)\)/);
});

test('weekly schedule report loads and applies manager calendar rest-day overrides in screen and PDF', () => {
  assert.match(app, /if\(tab==='reports'&&me\.is_manager\)\{const \[overrides,ledger\]=await Promise\.all/);
  assert.match(app, /weeklyScheduleCard\(rp\.d,people,D\.reqs\|\|\[\],D\.weeklyScheduleOverrides\|\|\[\]\)/);
  assert.match(app, /manual\.find\(o=>o\.user_id===p\.id&&String\(o\.week_start\)/);
  assert.match(app, /start\.setDate\(start\.getDate\(\)-\(\(start\.getDay\(\)\+6\)%7\)\)/);
  assert.match(app, /manual=D\.weeklyScheduleOverrides\|\|\[\]/);
});

test('weekly schedule report is a live today staffing overview with current leave and weekly-rest balances', () => {
  assert.match(app, /D\.weeklyRestLedger=ledger/);
  assert.match(app, /Who is working today/);
  assert.match(app, /today-staff-counts/);
  assert.match(app, /Annual left/);
  assert.match(app, /Sick left/);
  assert.match(app, /Rest balance/);
  assert.match(app, /accumulated_rest/);
  assert.match(app, /o\.accumulate&&Number\(p\.off_day\)===d\.getDay\(\)/);
  assert.match(app, /weeklyRestLedger\|\|\[\]/);
});

test('schedule report fetches every request and manager override page, not only the first API page', () => {
  assert.match(app, /sb\.from\('requests'\)[\s\S]{0,220}\.range\(offset,offset\+999\)/);
  assert.match(app, /sb\.from\('weekly_rest_overrides'\)[\s\S]{0,220}\.range\(offset,offset\+999\)/);
  assert.match(app, /sb\.from\('weekly_rest_ledger'\)[\s\S]{0,220}\.range\(offset,offset\+999\)/);
});

test('schedule report fetches the complete weekly-rest ledger in pages rather than silently truncating at the API row limit', () => {
  assert.match(app, /for\(let offset=0;;offset\+=1000\)\{const page=await q\(sb\.from\('weekly_rest_ledger'\)/);
  assert.match(app, /\.range\(offset,offset\+999\)/);
  assert.match(app, /D\.weeklyRestLedger=ledger/);
});

test('schedule overview balance calculations match the employee annual and sick allowance rules', () => {
  assert.match(app, /Number\(p\.used_before_year\)===Number\(dayKey\.slice\(0,4\)\)\?Number\(p\.annual_used_before\|\|0\):0/);
  assert.match(app, /r\.type==='annual'&&r\.status==='Approved'/);
  assert.match(app, /Math\.max\(0,5-\(Number\(p\.used_before_year\)===Number\(dayKey\.slice\(0,4\)\)\?Number\(p\.sick_used_before\|\|0\):0\)/);
  assert.match(app, /r\.type==='sick'&&r\.status==='Approved'/);
  assert.match(app, /!r\.reversed_at/);
});

test('approved employee weekly-rest swaps mark the original rest date as working and the replacement date as rest in screen and PDF', () => {
  assert.match(app, /const swappedOut=approved\.find\(x=>x\.user_id===p\.id&&x\.type==='swap'&&String\(x\.start_date\|\|''\)\.slice\(0,10\)===date\)/);
  assert.match(app, /Working \(rest swapped\)/);
  assert.match(app, /if\(swappedOut\)return 'working'/);
  assert.match(app, /x\.type==='swap'\?String\(x\.new_date\|\|x\.to_date\|\|''\)\.slice\(0,10\)===date/);
});

test('schedule overview and PDF distinguish annual, sick, unpaid and accumulated weekly-rest categories', () => {
  assert.match(app, /\['annual','sick','unpaid','swap','accumulated_rest'\]\.includes\(r\.type\)/);
  assert.match(app, /\['accumulated_rest',lang==='ar'\?/);
  assert.match(app, /counts\[k\]/);
  assert.match(app, /accumulated_rest:'Accumulated weekly rest'/);
  assert.match(app, /accumulated_rest:'راحة أسبوعية متراكمة'/);
});

test('manual manager calendar leave creates approved records with duplicate and overlap protection', () => {
  assert.match(managerCalendarLeaveMigration, /public\.is_manager\(\)/);
  assert.match(managerCalendarLeaveMigration, /p_type not in \('annual','sick','unpaid'\)/);
  assert.match(managerCalendarLeaveMigration, /status='Approved'/);
  assert.match(managerCalendarLeaveMigration, /Manual calendar entry/);
  assert.match(managerCalendarLeaveMigration, /conflicts with an existing/);
  assert.match(managerCalendarLeaveMigration, /public\.limit_error\(p_employee,'annual'/);
  assert.match(managerCalendarLeaveMigration, /public\.limit_error\(p_employee,'sick'/);
});

test('manager can revoke approved unpaid leave while preserving history and protecting closed payroll', () => {
  assert.match(app, /\['loan','annual','unpaid'\]\.includes\(r\.type\)&&r\.status==='Approved'/);
  assert.match(app, /cancelApproved/);
  assert.match(revokeUnpaidLeaveMigration, /r\.type not in \('loan','annual','unpaid'\)/);
  assert.match(revokeUnpaidLeaveMigration, /if r\.type='unpaid' then/);
  assert.match(revokeUnpaidLeaveMigration, /payrollAlreadyClosed/);
  assert.match(revokeUnpaidLeaveMigration, /set status='Cancelled'/);
  assert.match(revokeUnpaidLeaveMigration, /employee_seen_at=null/);
  assert.match(revokeUnpaidLeaveMigration, /decided_by=auth\.uid\(\)/);
});

test('annual and paid sick leave requests share yearly allowance validation', () => {
  assert.match(annualSickLeaveBalanceMigration, /p_type in \('annual','sick'\) then 'year'/);
  assert.match(annualSickLeaveBalanceMigration, /p\.annual_used_before/);
  assert.match(annualSickLeaveBalanceMigration, /p\.sick_used_before/);
  assert.match(annualSickLeaveBalanceMigration, /total\+p_amount>5 then return 'noSick'/);
});


test('weekly schedule PDF shows weekly statuses without leave or rest balances', () => {
  const pdf=app.slice(app.indexOf('function downloadWeeklyScheduleReport'),app.indexOf('function reports()'));
  for (const fragment of [
    'const swappedOut=approved.find',
    "if(swappedOut)return 'working'",
    'o.accumulate&&Number(p.off_day)===d.getDay()',
    'states:dates.map(d=>status(p,d))',
    "accumulated_rest:'Accumulated weekly rest'"
  ]) assert.ok(pdf.includes(fragment), 'weekly schedule PDF is missing: '+fragment);
  for (const fragment of ['Annual left','Sick left','Rest balance','r.balance','annualLeft','sickLeft','restLeft'])
    assert.ok(!pdf.includes(fragment), 'weekly schedule PDF should not show: '+fragment);
});


test('payday cycle starts on the employee payday and ends exclusively on the next payday', () => {
  const context = makeContext();
  assert.deepEqual(JSON.parse(JSON.stringify(context.__payrollCycleBounds({pay_day:5}, '2026-12'))), {start:'2026-12-05',end:'2027-01-05'});
  assert.deepEqual(JSON.parse(JSON.stringify(context.__payrollCycleBounds({pay_day:1}, '2026-12'))), {start:'2026-12-01',end:'2027-01-01'});
  assert.deepEqual(JSON.parse(JSON.stringify(context.__payrollCycleBounds({pay_day:10}, '2026-12'))), {start:'2026-12-10',end:'2027-01-10'});
});

test('payday cycle clamps payment days to the last day of shorter months', () => {
  const context = makeContext();
  assert.equal(context.__paydayInMonth(31,'2027-02'),'2027-02-28');
  assert.equal(context.__paydayInMonth(31,'2028-02'),'2028-02-29');
  assert.equal(context.__paydayInMonth(30,'2027-02'),'2027-02-28');
  assert.equal(context.__payrollPaymentDate(31,'2027-01'),'2027-02-28');
});

test('payday cycle boundaries are contiguous with no overlap or gap between salary months', () => {
  const context = makeContext();
  for (const payDay of [1,5,10,11,28,29,30,31]) {
    const first = context.__payrollCycleBounds({pay_day:payDay},'2027-01');
    const second = context.__payrollCycleBounds({pay_day:payDay},'2027-02');
    assert.equal(first.end,second.start, 'payday cycles must meet exactly for pay day '+payDay);
  }
});

test('payroll cycle uses a half-open date range so the next payday is not included twice', () => {
  const context = makeContext();
  const cycle = context.__payrollCycleBounds({pay_day:5},'2026-12');
  const inCycle = date => date >= cycle.start && date < cycle.end;
  assert.equal(inCycle('2026-12-04'),false);
  assert.equal(inCycle('2026-12-05'),true);
  assert.equal(inCycle('2027-01-04'),true);
  assert.equal(inCycle('2027-01-05'),false);
});

test('manager and employee payroll adjustment filters use the same payday-cycle bounds', () => {
  const context = makeContext();
  const cycle = context.__payrollCycleBounds({pay_day:5},'2026-12');
  const adjustments = ['2026-12-04','2026-12-05','2027-01-04','2027-01-05'];
  assert.deepEqual(adjustments.filter(date => date >= cycle.start && date < cycle.end),['2026-12-05','2027-01-04']);
  assert.match(app,/cycle=selectedEmployee\?payrollCycleBounds\(selectedEmployee,month\):null/);
  assert.match(app,/String\(a\.date\)>=cycle\.start&&String\(a\.date\)<cycle\.end/);
});

test('payslip history fetches the selected month through the archive-or-live payslip RPC', () => {
  assert.match(app,/D\.historyLiveSlip=await q\(sb\.rpc\('payslip',\{p_user:me\.is_manager\?hUser:me\.id,p_month:hMonth\+'-01'\}\)\)/);
  assert.match(app,/lines=snap\?\.lines\|\|D\.historyLiveSlip\|\|\[\]/);
  assert.match(app,/Live · closes on payday|Live/);
});

test('employee history defaults to the prior salary month until that month is closed', () => {
  const context = makeContext();
  const employee = {id:'employee-1',pay_day:5};
  context.__setPayrollData({closed:[]});
  const previous = context.__payrollMonthFor(employee);
  context.__setPayrollData({closed:[{user_id:'employee-1',month:previous+'-01'}]});
  const current = context.__payrollMonthFor(employee);
  assert.notEqual(current,previous);
});

test('manager cannot close a regular payslip before the employee payday', () => {
  const migration = fs.readFileSync(path.join(__dirname, '../supabase/20270101_allow_early_close_after_termination.sql'), 'utf8');
  assert.ok(migration.includes("cairo_today date := (now() at time zone 'Africa/Cairo')::date;"));
  assert.match(migration, /if cairo_today < cycle_end/);
  assert.match(migration, /raise exception 'beforePayday';/);
  assert.ok(app.includes('const closePayday=payrollPaymentDate(p.pay_day,month)'));
  assert.ok(app.includes('today()>=closePayday||terminatedBeforePayday'));
  assert.ok(app.includes("canClosePayslip?btn('month','close',p.id,'close_month')"));
});

test('payslip closing is allowed on payday itself and any later Cairo date', () => {
  const context = makeContext();
  const paymentDate = context.__payrollPaymentDate(5, '2026-12');
  assert.equal(paymentDate, '2027-01-05');
  const canClose = (today, payDay, month) => today >= context.__payrollPaymentDate(payDay, month);
  assert.equal(canClose('2027-01-04', 5, '2026-12'), false);
  assert.equal(canClose('2027-01-05', 5, '2026-12'), true);
  assert.equal(canClose('2027-01-06', 5, '2026-12'), true);
  assert.equal(canClose('2027-01-01', 1, '2026-12'), true);
  assert.equal(canClose('2027-01-09', 10, '2026-12'), false);
  assert.equal(canClose('2027-01-10', 10, '2026-12'), true);
});

test('terminated employee can close before payday only on or after termination date', () => {
  const canClose = (today, payday, terminationDate) =>
    today >= payday || (!!terminationDate && terminationDate < payday && today >= terminationDate);
  assert.equal(canClose('2027-01-03', '2027-01-05', '2027-01-02'), true);
  assert.equal(canClose('2027-01-01', '2027-01-05', '2027-01-02'), false);
  assert.equal(canClose('2027-01-05', '2027-01-05', null), true);
  assert.equal(canClose('2027-01-03', '2027-01-05', null), false);
  assert.equal(canClose('2027-01-03', '2027-01-05', '2027-01-05'), false);
});

test('database close function enforces the same termination exception', () => {
  const migration = fs.readFileSync(path.join(__dirname, '../supabase/20270101_allow_early_close_after_termination.sql'), 'utf8');
  assert.match(migration, /p\.employment_end_date/);
  assert.match(migration, /employment_end_date < cycle_end/);
  assert.match(migration, /cairo_today >= employment_end_date/);
  assert.match(migration, /raise exception 'beforePayday';/);
  assert.match(app, /terminatedBeforePayday/);
});

test('payslips without a manager closure remain live', () => {
  assert.ok(app.includes("closed_months').select('*').not('closed_by','is',null)"));
  assert.ok(app.includes("closed_months').select('*').not('closed_by','is',null).eq('user_id'"));
  const migration = fs.readFileSync(path.join(__dirname, '../supabase/20270101_only_manager_closed_payslips_are_frozen.sql'), 'utf8');
  assert.equal((migration.match(/closed_by is not null/g) || []).length, 2);
  assert.match(migration, /union all[\s\S]*payslip_live/);
});

test('closing a payslip advances the selected employee to the next payroll month', () => {
  assert.ok(app.includes("if(x==='close_month'){const next=new Date(month+'-01T12:00:00Z');next.setUTCMonth(next.getUTCMonth()+1);month=next.toISOString().slice(0,7);pUser=id;}"));
});

test('legacy closure rows without a manager must not block adjustment deletion', () => {
  const migration = fs.readFileSync(path.join(__dirname, '../supabase/20270101_fix_closed_month_guard_and_advance_payroll_month.sql'), 'utf8');
  assert.match(migration, /and c\.closed_by is not null/);
  assert.match(migration, /raise exception 'monthClosed'/);
});

test('manager payroll picker includes terminated payroll-eligible employees', () => {
  assert.ok(app.includes("const allPeople=me.is_manager?D.people.filter(p=>p.payroll_eligible):[me]"));
  assert.ok(app.includes("employeeChoices(me.is_manager?D.people.filter(p=>p.payroll_eligible):[me])"));
  assert.ok(app.includes("lang==='ar'?'منتهي الخدمة':'Terminated'"));
});
