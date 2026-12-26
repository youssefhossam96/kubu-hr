const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');

const app = fs.readFileSync(path.join(__dirname, '../public/app.js'), 'utf8');

test('application JavaScript parses without syntax errors', () => {
  assert.doesNotThrow(() => new Function(app));
});

test('salary increase accepts a valid YYYY-MM starting month', () => {
  assert.match(app, /if\(!\/\^\\d\{4\}-\\d\{2\}\$\/\.test\(effective\)\)/);
  assert.equal(/^\d{4}-\d{2}$/.test('2026-12'), true);
  assert.equal(/^\d{4}-\d{2}$/.test('26-12'), false);
});

test('overtime calculation uses salary effective in the selected month', () => {
  assert.match(app, /personSalary=effectiveSalary\(person\(form\.dataset\.id\),effectiveMonth\)/);
  assert.match(app, /hourly_rate:overtime\?effectiveSalary\(employee,String\(v\.date\)\.slice\(0,7\)\)\/100:null/);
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
  assert.match(app, /me\.is_manager\?\['home','pay','staff','history','reports','account'\]:\['home','pay','history','account'\]/);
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
    documentElement: {},
    addEventListener() {},
    getElementById(id) { return id === 'app' ? appNode : msgNode; },
    createElement(tag) {
      if (tag === 'canvas') return { width: 0, height: 0, getContext() { return fakeCtx; }, toBlob(cb) { cb(new Blob(['test'])); } };
      return anchor;
    }
  };
  const context = {
    document, localStorage: { lang: 'en' }, URL: { createObjectURL() { return 'blob:test'; } },
    Blob, Intl, Date, Number, String, Math, Object, Array, Promise, console,
    supabase: { createClient() { return { auth: { async getSession() { return { data: { session: null } }; } } }; } }
  };
  vm.createContext(context);
  vm.runInContext(app, context, { timeout: 3000 });
  context.__drawn = drawn;
  return context;
}
