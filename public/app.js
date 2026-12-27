const sb=supabase.createClient('https://nulhgnhqfkxiksyjiciz.supabase.co','sb_publishable_3B4hjPvAlFf9elO2ArhZwg_h2LY1MEn');
const T={dashboard:['Payroll dashboard','لوحة الرواتب'],user:['Username','اسم المستخدم'],pass:['Password','كلمة المرور'],in:['Sign in','تسجيل الدخول'],out:['Sign out','خروج'],bad:['Wrong username or password.','اسم المستخدم أو كلمة المرور غير صحيحة.'],
annual:['Annual leave','إجازة سنوية'],sick:['Sick leave','إجازة مرضية'],unpaid:['Unpaid leave','إجازة بدون أجر'],late:['Late permission','إذن تأخير'],swap:['Swap day off','تبديل يوم الإجازة'],loan:['Loan','سلفة'],
Pending:['Waiting for manager','في انتظار رد المدير'],Approved:['Approved','تمت الموافقة'],Rejected:['Rejected','مرفوض'],Cancelled:['Cancelled by manager','ألغاه المدير'],Proposed:['Manager suggested a change','المدير اقترح تعديلاً'],Revoked:['Revoked by manager','تم إلغاء الموافقة من المدير'],
ok:['Approve','موافقة'],no:['Reject','رفض'],prop:['Propose date','اقتراح موعد'],yes:['Accept','قبول'],decl:['Decline','رفض'],cancelRequest:['Cancel approved request','إلغاء الطلب المعتمد'],cancelConfirm:['Cancel this approved request? The employee will be notified.','هل تريد إلغاء هذا الطلب المعتمد؟ سيتم إخطار الموظف.'],managerNote:['Manager comment (optional)','تعليق المدير (اختياري)'],approvedLoan:['Approved loan amount (EGP)','قيمة السلفة الموافق عليها (جنيه)'],decisionNotice:['A manager has updated your request','قام المدير بتحديث طلبك'],decisionHelp:['Read the decision and any note below.','راجع القرار وأي ملاحظة بالأسفل.'],markRead:['Got it','تم الاطلاع'],managerMessage:['Manager note','ملاحظة المدير'],requestedAmount:['Requested amount','المبلغ المطلوب'],approvedAmount:['Approved amount','المبلغ الموافق عليه'],
date:['Date','التاريخ'],to:['New day off','يوم الإجازة الجديد'],days:['Days','عدد الأيام'],hours:['Number of hours','عدد الساعات'],amount:['Amount (EGP)','المبلغ (جنيه)'],report:['Medical report photo','صورة التقرير الطبي'],view:['View report','عرض التقرير'],send:['Send','إرسال'],done:['Done','تم'],none:['Nothing yet.','لا يوجد بعد.'],
home:['Requests','الطلبات'],newRequestTab:['New request','طلب جديد'],requestHistoryTab:['Requests history','سجل الطلبات'],notifications:['Notifications','الإشعارات'],enablePush:['Enable push notifications','تفعيل إشعارات الجهاز'],disablePush:['Disable push notifications','إيقاف إشعارات الجهاز'],pushHelp:['Get alerts even when KUBU HR is closed. On iPhone, install KUBU HR to your Home Screen first.','استقبل التنبيهات حتى عند إغلاق التطبيق. على iPhone، أضف KUBU HR إلى الشاشة الرئيسية أولاً.'],pushEnabled:['Push notifications enabled on this device.','تم تفعيل إشعارات الجهاز.'],pushDisabled:['Push notifications disabled on this device.','تم إيقاف إشعارات الجهاز.'],managerNotifications:['Team notifications','إشعارات الفريق'],newEmployeeActivity:['New employee activity','نشاط جديد من الموظفين'],notificationEmpty:['You have no notifications yet.','لا توجد إشعارات حتى الآن.'],markNotificationRead:['Mark as read','تحديد كمقروء'],markAllNotificationsRead:['Mark all as read','تحديد الكل كمقروء'],notificationUnread:['unread','غير مقروء'],pay:['Payslips','المرتبات'],staff:['Staff','الموظفين'],reports:['Reports','التقارير'],account:['Account','الحساب'],
off:['Weekly day off','يوم الإجازة الأسبوعية'],left:['Annual leave left','رصيد الإجازة السنوية'],sickLeft:['Paid sick days left','الإجازة المرضية المدفوعة المتبقية'],lateLeft:['Late hours left','ساعات التأخير المتبقية'],newOff:['Your weekly day off was changed','تم تغيير يوم إجازتك الأسبوعية'],
base:['Base salary','المرتب الأساسي'],extraSick:['Extra sick days','أيام مرضية زائدة'],bonus:['Bonus','مكافأة'],deduction:['Deduction','خصم'],delay:['Late arrival','تأخير حضور'],disciplinaryDays:['Deduction days','عدد أيام الخصم'],freeHoursLeft:['Free late hours remaining this month','ساعات التأخير المجانية المتبقية هذا الشهر'],lateRuleFree:['Within the free 4-hour allowance — no deduction','ضمن الأربع ساعات المجانية — بدون خصم'],lateRuleHalf:['Up to 1 hour late: half-day deduction','حتى ساعة تأخير: خصم نصف يوم'],lateRuleFull:['More than 1 hour late: full-day deduction','أكثر من ساعة تأخير: خصم يوم كامل'],dayDeduction:['Daily rate (salary ÷ 30)','قيمة اليوم (المرتب ÷ ٣٠)'],overtime:['Overtime','إضافي'],paid_salary:['Already paid','تم صرفه'],net:['Net pay','صافي المرتب'],
reason:['Reason','السبب'],add:['Add','إضافة'],del:['Delete','حذف'],close:['Close month','إغلاق الشهر'],reopen:['Reopen','إعادة فتح'],paid:['Mark as paid','تسجيل الصرف'],isPaid:['Paid','تم الصرف'],closed:['Closed','مغلق'],dl:['Download','تحميل'],sure:['Are you sure?','هل أنت متأكد؟'],
staffCreate:['Add new employee','إضافة موظف جديد'],staffCreateHint:['Create a login and payroll profile for a new team member.','إنشاء حساب وملف رواتب لموظف جديد.'],staffUsername:['Username (login)','اسم المستخدم للدخول'],staffInitialPassword:['Initial password','كلمة المرور الأولية'],staffTerminate:['Terminate employee','إنهاء خدمة الموظف'],staffTerminateHint:['This disables sign-in and removes the employee from active payroll. Historical records are retained.','سيتم إيقاف تسجيل الدخول واستبعاد الموظف من الرواتب النشطة مع الاحتفاظ بالسجلات السابقة.'],staffTerminateReason:['Termination reason','سبب إنهاء الخدمة'],staffTerminationDate:['Termination date','تاريخ انتهاء الخدمة'],staffCreateSuccess:['Employee created successfully. Share the initial password securely.','تم إنشاء الموظف بنجاح. أرسل كلمة المرور الأولية بطريقة آمنة.'],staffTerminateSuccess:['Employee access disabled. Historical records were retained.','تم إيقاف حساب الموظف مع الاحتفاظ بسجلاته السابقة.'],staffReactivate:['Reactivate employee','إعادة تفعيل الموظف'],staffReactivateHint:['Enter the new employment start date. Previous employment records will be retained.','أدخل تاريخ بداية العمل الجديد. سيتم الاحتفاظ بفترات العمل السابقة.'],staffReactivateSuccess:['Employee reactivated successfully. The new employment period was recorded.','تمت إعادة تفعيل الموظف وتسجيل فترة العمل الجديدة.'],employmentPeriods:['Employment periods','فترات العمل'],staffIntro:['Manage your team in one place','إدارة فريق العمل من مكان واحد'],staffByRole:['Active headcount by role','عدد الموظفين النشطين حسب الوظيفة'],staffSearch:['Search name, role or username…','ابحث بالاسم أو الوظيفة أو اسم المستخدم…'],staffAll:['All employees','كل الموظفين'],staffActive:['Active','النشطون'],staffInactive:['Inactive','غير النشطين'],staffDirectory:['Employee directory','دليل الموظفين'],staffTeam:['Team overview','نظرة عامة على الفريق'],staffEdit:['Employee details','بيانات الموظف'],staffPay:['Salary & changes','الراتب والتغييرات'],staffProfile:['Edit employee data & leave settings','تعديل بيانات الموظف والإجازات'],staffEffective:['Current effective salary','الراتب الحالي المطبق'],staffLogin:['Login username','اسم المستخدم'],staffNoResults:['No employees match your search.','لا يوجد موظفون مطابقون للبحث.'],staffCount:['employees','موظف'],roles:['Roles','الوظائف'],addRole:['Add new role','إضافة وظيفة جديدة'],roleName:['New role name','اسم الوظيفة الجديدة'],roleExists:['This role already exists.','هذه الوظيفة موجودة بالفعل.'],roleSaved:['Role added. Employee role counts will update when saved.','تمت إضافة الوظيفة. سيتم تحديث أعداد الوظائف عند حفظ بيانات الموظف.'],staffInactiveTag:['Inactive','غير نشط'],staffActiveTag:['Active','نشط'],name:['Full name','الاسم بالكامل'],salary:['Monthly salary (EGP)','المرتب الشهري'],allow:['Annual leave days','أيام الإجازة السنوية'],usedA:['Annual days already used this year','أيام سنوية مستخدمة هذا العام'],usedS:['Sick days already used this year','أيام مرضية مستخدمة هذا العام'],payDay:['Payment day','يوم الصرف'],paymentDate:['Payment date','تاريخ الصرف'],earnings:['Earnings','المستحقات'],deductions:['Deductions','الخصومات'],totalDeductions:['Total deductions','إجمالي الخصومات'],totalEarnings:['Total earned salary','إجمالي الراتب المستحق'],noDeductions:['No deductions this month','لا توجد خصومات هذا الشهر'],active:['Active','نشط'],save:['Save','حفظ'],
day:['Daily','يومي'],week:['Weekly','أسبوعي'],month:['Monthly','شهري'],year:['Yearly','سنوي'],
salaryIncrease:['Salary increase','زيادة الراتب'],currentSalary:['Current salary','الراتب الحالي'],newSalary:['New monthly salary (EGP)','الراتب الشهري الجديد (جنيه)'],effectiveMonth:['Starting month','شهر بدء التطبيق'],applyIncrease:['Apply salary increase','تطبيق زيادة الراتب'],newPass:['New password (8+ characters)','كلمة مرور جديدة (8 أحرف على الأقل)'],change:['Change password','تغيير كلمة المرور'],backup:['Download backup','تحميل نسخة احتياطية'],history:['Change history','سجل التغييرات'],histTab:['History','السجل التاريخي'],hourlyRate:['Hourly rate (EGP)','سعر الساعة (جنيه)'],calculatedTotal:['Calculated overtime amount','قيمة الإضافي المحسوبة'],bonusPaidAlready:['Has this bonus already been paid?','هل تم صرف هذه المكافأة بالفعل؟'],notPaid:['No — add it to this payslip','لا — تُضاف إلى قسيمة المرتب'],paidAlready:['Yes — already paid, do not add again','نعم — تم صرفها، لا تُضاف مرة أخرى'],readOnly:['Read only','للعرض فقط'],takeHome:['Take-home pay','صافي المبلغ المستحق'],noPayslip:['No payslip for this month','لا توجد قسيمة مرتب لهذا الشهر'],noPayslipHelp:['Choose another month to view an available payslip.','اختر شهراً آخر لعرض قسيمة مرتب متاحة.'],records:['records','سجلات'],archived:['Archived','مؤرشف'],monthlySnapshotHelp:['Monthly record archived from the original workbook. Raw spreadsheet data is hidden for clarity.','سجل شهري محفوظ من ملف الإكسل الأصلي. تم إخفاء البيانات الخام لتسهيل القراءة.'],sourceRow:['Workbook row','رقم الصف في الملف'],startDate:['Start date','تاريخ بداية العمل'],endDate:['End date','تاريخ نهاية العمل'],startSalary:['Starting salary','المرتب عند التعيين'],record:['Record','سجل'],employee:['Employee','الموظف'],selectMonth:['Select month','اختر الشهر'],dailyHistory:['Daily history','السجل اليومي'],monthlyHistory:['Monthly history','السجل الشهري'],employmentHistory:['Employment history','السجل الوظيفي'],noHistory:['No historical records for this selection.','لا توجد سجلات تاريخية لهذا الاختيار.'],historicalPayslip:['Historical payslip','قسيمة المرتب السابقة'],historicalOnly:['Archived workbook data (read-only)','بيانات مؤرشفة من ملف الإكسل (للقراءة فقط)'],
noLate:['Late hours limit is 4 per month.','الحد 4 ساعات تأخير في الشهر.'],noLoan:['Loan limit is 2,000 per month.','حد السلفة 2000 في الشهر.'],noAnnual:['Not enough annual leave.','الرصيد لا يكفي.'],badSwap:['Pick your day off, at least 2 days ahead.','اختر يوم إجازتك قبلها بيومين على الأقل.'],monthClosed:['That month is closed.','هذا الشهر مغلق.'],pendingRequests:['Decide this month\'s requests first.','راجع طلبات الشهر أولاً.'],futureMonth:['That month has not started.','الشهر لم يبدأ بعد.'],cannotReopen:['Already paid, cannot reopen.','تم الصرف ولا يمكن الفتح.'],inactive:['Account is disabled.','الحساب موقوف.']};
let lang=localStorage.lang||'en',me,tab='home',requestView='new',D={},month,rp={p:'month'},slips={},hUser='',hMonth='',pUser='',pSearch='',staffSearch='',staffStatus='active';
const L=k=>T[k]?T[k][lang==='ar'?1:0]:k;
const moneyDetail=(item,detail)=>{
 if(!detail)return '';
 const ar=lang==='ar',num=n=>new Intl.NumberFormat(ar?'ar-EG':'en-EG',{maximumFractionDigits:2}).format(Number(n)||0),parts=String(detail).split(' · ');
 const months={Jan:['January','يناير'],Feb:['February','فبراير'],Mar:['March','مارس'],Apr:['April','أبريل'],May:['May','مايو'],Jun:['June','يونيو'],Jul:['July','يوليو'],Aug:['August','أغسطس'],Sep:['September','سبتمبر'],Oct:['October','أكتوبر'],Nov:['November','نوفمبر'],Dec:['December','ديسمبر']};
 const dateText=raw=>{const z=raw.split(' '),year=ar?String(z[2]||'').replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[Number(d)]):(z[2]||'');if(z.length===3&&months[z[1]])return ar?num(z[0])+' '+months[z[1]][1]+' '+year:num(z[0])+' '+months[z[1]][0]+' '+z[2];if(z.length===2&&months[z[0]])return months[z[0]][ar?1:0]+' '+(ar?String(z[1]).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[Number(d)]):z[1]);return raw};
 const date=parts.shift()||'',reason=parts.shift()||'',dateLabel=ar?'التاريخ':'Date',reasonLabel=ar?'السبب':'Reason',items=[];
 if(item==='base'&&date.endsWith(' days prorated')){
  items.push((ar?'أساس الاحتساب':'Proration basis')+': '+date.replace(' days prorated',ar?' يوم محسوب':' days'));
 }else if(item==='base'&&reason.startsWith('Salary increased from')){
  const z=reason.split('Salary increased from EGP ')[1]||'',w=z.split(' to EGP '),last=(w[1]||'').split(' · ');
  items.push((ar?'شهر بدء التطبيق':'Effective month')+': '+dateText(date));
  if(w.length>1){items.push((ar?'الراتب السابق':'Previous salary')+': '+num(w[0])+' EGP');items.push((ar?'الراتب الجديد':'New salary')+': '+num((last[0]||'').replace(/[^0-9.]/g,''))+' EGP');const explanation=parts.join(' · ').trim();if(explanation)items.push(reasonLabel+': '+explanation);}
 }else{
  if(date)items.push(dateLabel+': '+dateText(date));
  if(reason)items.push(reasonLabel+': '+reason);
  const rest=parts.join(' · ');
  if(item==='deduction'){const m=rest.match(/[0-9.]+/);if(m)items.push((ar?'مدة الخصم':'Deduction duration')+': '+num(m[0])+' '+(ar?'يوم':'day(s)'));}
  else if(item==='delay'){
   const m=rest.match(/[0-9.]+/);if(m)items.push((ar?'مدة التأخير':'Late duration')+': '+num(m[0])+' '+(ar?'ساعة':'hour(s)'));
   items.push((ar?'طريقة الاحتساب':'Calculation')+': '+(rest.includes('full-day')?(ar?'خصم يوم كامل':'Full-day deduction'):rest.includes('half-day')?(ar?'خصم نصف يوم':'Half-day deduction'):rest.includes('allowance')?(ar?'ضمن الساعات المجانية الشهرية':'Within monthly free-hours allowance'):(ar?'خصم تأخير':'Late deduction')));
  }else if(item==='overtime'){
   const m=rest.match(/([0-9.]+) h × EGP ([0-9.]+)\/hour/i);
   if(m){items.push((ar?'الساعات الإضافية':'Extra hours')+': '+num(m[1])+' '+(ar?'ساعة':'h'));items.push((ar?'سعر الساعة':'Hourly rate')+': '+num(m[2])+' EGP');}
  }else if(rest)items.push(rest);
 }
 return items.length?' — '+items.join(' — '):'';
};

const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const today=()=>new Date().toLocaleDateString('en-CA',{timeZone:'Africa/Cairo'});
month=today().slice(0,7);rp.d=today();
const dayName=i=>new Date(Date.UTC(2023,0,1+i)).toLocaleDateString(lang==='ar'?'ar-EG':'en-GB',{weekday:'long',timeZone:'UTC'});
let messageTimer=null;
const say=k=>{
 const el=$('msg');if(!el)return;
 if(messageTimer){clearTimeout(messageTimer);messageTimer=null;}
 const message=k?L(k):'';
 el.textContent=message;
 const success=k==='done'||message==='Done'||message===L('staffCreateSuccess')||message===L('staffTerminateSuccess')||message===L('staffReactivateSuccess')||message===L('roleSaved');
 el.dataset.state=!message?'':(success?'success':'info');
 el.classList.toggle('visible',!!message);
 if(message)messageTimer=setTimeout(()=>{el.textContent='';el.dataset.state='';el.classList.remove('visible');messageTimer=null},success?3600:6500);
};
const btn=(a,label,id='',x='')=>`<button type="button" data-a="${a}" data-id="${id}" data-x="${x}">${L(label)}</button>`;
const inp=(n,l,type='text',v='',x='')=>`<label>${L(l)}<input name="${n}" type="${type}" value="${esc(v)}" ${x}></label>`;
const sel=(n,opts,v,x='')=>`<select name="${n}" ${x}>${opts.map(([k,t])=>`<option value="${k}" ${String(k)===String(v)?'selected':''}>${esc(t)}</option>`).join('')}</select>`;
const q=async p=>{const {data,error}=await p;if(error)throw error;return data};
const person=id=>D.people.find(p=>p.id===id)||{};
const staff=()=>D.people.filter(p=>p.payroll_eligible&&p.active);

async function load(){
 const {data:{session}}=await sb.auth.getSession();
 if(!session){me=null;return render()}
 const [people,reqs,adj,closed,salaryChanges,roles,employmentPeriods]=await Promise.all([
  q(sb.from('profiles').select('*').order('full_name')),q(sb.from('requests').select('id,user_id,type,start_date,amount,to_date,report_path,status,new_date,new_amount,created_at,legacy_source_key,manager_comment,decided_at,employee_seen_at').order('id',{ascending:false})),
  q(sb.from('adjustments').select('*').order('date',{ascending:false})),q(sb.from('closed_months').select('*')),q(sb.from('salary_changes').select('*').order('effective_month',{ascending:true})),q(sb.from('job_roles').select('*').order('name')),q(sb.from('employee_employment_periods').select('*').order('start_date',{ascending:false}))]);
 D={people,reqs,adj,closed,salaryChanges,roles,employmentPeriods};me=person(session.user.id);D.notifications=me.is_manager?[]:await q(sb.from('employee_notifications').select('*').order('created_at',{ascending:false}).limit(100));D.managerNotifications=me.is_manager?await q(sb.from('manager_notifications').select('*').order('created_at',{ascending:false}).limit(150)):[];
 if(tab==='dashboard'&&me.is_manager){try{D.payrollDashboard=await q(sb.rpc('payroll_dashboard'))}catch(e){D.payrollDashboard={runs:[],error:String(e.message||e)}}}
 if(!me.active){await sb.auth.signOut();me=null;render();return say('inactive')}
 slips={};
 if(tab==='reports'&&me.is_manager){D.reportSlips={};await Promise.all(staff().map(async p=>D.reportSlips[p.id]=await q(sb.rpc('payslip',{p_user:p.id,p_month:rp.d.slice(0,7)+'-01'}))))}
 if(tab==='pay'){const list=me.is_manager?staff():[me];
  if(!pUser||!list.some(p=>p.id===pUser))pUser=list[0]?.id||'';
  await Promise.all(list.filter(p=>p.id===pUser).map(async p=>slips[p.id]=await q(sb.rpc('payslip',{p_user:p.id,p_month:month+'-01'}))))}
 if(tab==='history'){
  if(!hUser)hUser=me.is_manager?(staff()[0]?.id||''):me.id;
  if(!hMonth)hMonth=closed.filter(c=>c.user_id===(me.is_manager?hUser:me.id)).map(c=>c.month.slice(0,7)).sort().at(-1)||month;
  D.historySlips=await q(sb.from('closed_months').select('*').eq('user_id',me.is_manager?hUser:me.id).order('month',{ascending:false}));
  if(me.is_manager){const [daily,monthly,employment]=await Promise.all([q(sb.from('legacy_daily_updates').select('*').order('source_row')),q(sb.from('legacy_monthly_snapshots').select('*').order('month_date',{ascending:false})),q(sb.from('legacy_employee_rows').select('*').order('source_row'))]);D.legacyDaily=daily;D.legacyMonthly=monthly;D.legacyEmployment=employment;}
 }
 if(tab==='account'&&me.is_manager)D.log=await q(sb.from('audit_log').select('*').order('id',{ascending:false}).limit(40));
 render();
}
function reqCard(r){
 const mine=r.user_id===me.id;let act='';const ar=lang==='ar';
 if(me.is_manager&&!mine&&r.status==='Pending'){
  act=`<form class="request-decision" data-f="decision" data-id="${r.id}"><label>${L('managerNote')}<textarea name="comment" maxlength="1000" rows="2" placeholder="${ar?'اكتب سبب الرفض أو أي توضيح للموظف...':'Explain the decision or leave a helpful note…'}"></textarea></label>${r.type==='loan'?`<label>${L('approvedLoan')}<input name="approved_amount" type="number" min="1" max="${Number(r.amount)}" step="1" value="${Number(r.amount)}" required></label>`:''}<div class="decision-actions">${btn('decide','ok',r.id,'Approved')}${btn('decide','no',r.id,'Rejected')}</div></form>`;
  if(!['loan','swap'].includes(r.type))act+=`<form class="request-proposal" data-f="propose" data-id="${r.id}"><b>${r.type==='annual'?(ar?'اقتراح إجازة سنوية بديلة':'Suggest alternative annual leave'):''}</b>${inp('date',r.type==='annual'?(ar?'تاريخ بداية الإجازة المقترح':'Proposed leave start date'):'date','date','','required')}${r.type==='late'?'':inp('n',r.type==='annual'?(ar?'عدد أيام الإجازة المقترح':'Proposed leave days'):'days','number',r.amount,`min="1" max="${r.type==='annual'?Number(r.amount):''}" required`)}<label>${L('managerNote')}<textarea name="comment" maxlength="1000" rows="2"></textarea></label><button>${r.type==='annual'?(ar?'إرسال اقتراح الإجازة':'Send leave proposal'):L('prop')}</button></form>`;
 }
 if(mine&&r.status==='Proposed')act=btn('reply','yes',r.id,1)+btn('reply','decl',r.id,0);

 if(me.is_manager&&!mine&&['loan','annual'].includes(r.type)&&r.status==='Approved')act+=btn('cancelApproved','cancelRequest',r.id);
 const statusClass=String(r.status||'').toLowerCase(),typeIcons={annual:'🌴',sick:'🩺',unpaid:'📅',late:'⏰',swap:'🔄',loan:'💰'};
 const dateLine=r.to_date?'<bdi>'+r.start_date+'</bdi> → <bdi>'+r.to_date+'</bdi>':'<bdi>'+r.start_date+'</bdi>';
 const amountLine=r.type==='loan'?`💵 ${L('requestedAmount')}: ${Number(r.amount||0).toLocaleString()} EGP${r.status==='Approved'&&r.new_amount!=null?` · ${L('approvedAmount')}: ${Number(r.new_amount).toLocaleString()} EGP`:''}`:(r.type==='swap'?'':(ar?'الكمية':'Amount')+': '+r.amount);
 const note=r.manager_comment?`<div class="request-manager-note"><b>💬 ${L('managerMessage')}</b><p>${esc(r.manager_comment)}</p></div>`:'';
 return `<article class="request-card ${statusClass}"><div class="request-card-top"><span class="request-type-icon">${typeIcons[r.type]||'📄'}</span><div class="request-card-title"><b>${L(r.type)}</b>${me.is_manager?' · '+esc(person(r.user_id).full_name):''}<small>${ar?'رقم الطلب':'Request'} #${r.id}</small></div><span class="request-status ${statusClass}">${L(r.status)}</span></div><div class="request-card-details"><span>📅 ${dateLine}</span><span>${amountLine}</span>${r.status==='Proposed'?'<span>↪ '+(ar?'المقترح':'Proposed')+': <bdi>'+r.new_date+'</bdi> ('+r.new_amount+')</span>':''}</div>${note}<div class="request-card-actions">${r.report_path?btn('report','view',r.id):''}${act}</div></article>`;
}
const list=a=>a.map(reqCard).join('')||`<p>${L('none')}</p>`;
function employeePanel(){
 const ar=lang==='ar';
 const notifications=D.reqs.filter(r=>r.user_id===me.id&&r.status!=='Pending'&&!r.employee_seen_at);
 const notificationHtml=notifications.length?`<section class="employee-decision-alert"><div class="employee-alert-heading"><span>🔔</span><div><b>${L('decisionNotice')}</b><small>${L('decisionHelp')}</small></div><strong>${notifications.length}</strong></div>${notifications.map(r=>`<div class="employee-alert-item"><div><b>${L(r.type)} · #${r.id}</b><span class="request-status ${String(r.status).toLowerCase()}">${L(r.status)}</span></div>${r.status==='Proposed'?`<p>↪ ${ar?'الموعد المقترح':'Suggested date'}: <bdi>${r.new_date}</bdi>${r.new_amount!=null?' · '+(ar?'الكمية':'Amount')+': '+r.new_amount:''}</p>`:''}${r.type==='loan'&&r.status==='Approved'&&r.new_amount!=null?`<p>${L('approvedAmount')}: <b>${Number(r.new_amount).toLocaleString()} EGP</b> (${L('requestedAmount')}: ${Number(r.amount).toLocaleString()} EGP)</p>`:''}${r.manager_comment?`<p class="employee-alert-note">💬 ${esc(r.manager_comment)}</p>`:''}<div>${btn('seen','markRead',r.id)}</div></div>`).join('')}</section>`:'';
 const fixedManager=me.username==='ahmed.sabry';
 const y=today().slice(0,4),sum=(t,p,f=()=>1)=>D.reqs.filter(r=>r.user_id===me.id&&r.type===t&&!['Rejected','Cancelled'].includes(r.status)&&r.start_date.startsWith(p)&&f(r)).reduce((s,r)=>s+ +r.amount,0),before=k=>String(me.used_before_year)===y?+me[k]:0;
 const mine=D.reqs.filter(r=>r.user_id===me.id);const unread=(D.notifications||[]).filter(n=>!n.read_at).length;const subnav=`<nav class="employee-request-tabs"><button type="button" data-a="requestView" data-x="new" class="${requestView==='new'?'on':''}">${L('newRequestTab')}</button><button type="button" data-a="requestView" data-x="history" class="${requestView==='history'?'on':''}">${L('requestHistoryTab')}</button><button type="button" data-a="requestView" data-x="notifications" class="${requestView==='notifications'?'on':''}">${L('notifications')}${unread?' ('+unread+')':''}</button></nav>`;const requestForm=`<section class="employee-request-balance">${L('off')}: <b>${dayName(me.off_day)}</b><br>${L('left')}: <b>${me.annual_days-before('annual_used_before')-sum('annual',y)}</b><br>${L('sickLeft')}: <b>${Math.max(0,5-before('sick_used_before')-sum('sick',y,r=>r.report_path))}</b><br>${L('lateLeft')}: <b>${4-sum('late',today().slice(0,7))}</b></section><form data-f="ask">${sel('type',['annual','sick','unpaid','late','swap',...(fixedManager?[]:['loan'])].map(k=>[k,L(k)]),'annual')}<div data-for="annual sick unpaid late swap">${inp('date','date','date','','required')}</div><div data-for="annual sick unpaid">${inp('days','days','number',1,'min="1" required')}</div><div data-for="late">${inp('hours','hours','number',1,'min="0.5" max="1" step="0.5" required')}</div><div data-for="swap">${inp('to','to','date','','required')}</div><div data-for="loan">${inp('money','amount','number','','min="1" max="2000" required')}</div><div data-for="sick">${inp('file','report','file','','accept="image/*"')}</div><button>${L('send')}</button></form>`;const notices=D.notifications||[];const notificationView=`<style>.employee-notifications{display:grid;gap:10px}.employee-notification{background:#fff;border:1px solid #ead7d3;border-radius:15px;padding:14px;box-shadow:0 2px 8px #321b1808}.employee-notification.unread{border-inline-start:4px solid #c9342e;background:#fffaf8}.employee-notification.read{opacity:.82}.employee-notification-top{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}.employee-notification-top b{font-size:15px;line-height:1.4}.employee-notification time{font-size:11px;color:#79635f;white-space:nowrap}.employee-notification p{margin:8px 0 10px;color:#594743;line-height:1.55;overflow-wrap:anywhere}.employee-notification button{font-size:12px;padding:7px 11px}.employee-request-tabs{display:flex;flex-wrap:wrap;gap:8px}.employee-request-tabs button{min-width:0;flex:1 1 auto}</style><section class="employee-notifications"><div class="request-section-heading"><span>🔔</span><div><b>${L('notifications')}</b><small>${unread} ${L('notificationUnread')}</small></div>${unread?btn('notificationsReadAll','markAllNotificationsRead'):''}</div>${notices.length?notices.map(n=>`<article class="employee-notification ${n.read_at?'read':'unread'}"><div class="employee-notification-top"><b>${esc(lang==='ar'?n.title_ar:n.title_en)}</b><time>${new Date(n.created_at).toLocaleString(lang==='ar'?'ar-EG':'en-GB',{dateStyle:'medium',timeStyle:'short'})}</time></div><p>${esc(lang==='ar'?n.message_ar:n.message_en)}</p>${!n.read_at?btn('notificationRead','markNotificationRead',n.id):''}</article>`).join(''):`<div class="request-empty compact"><span>🔔</span><b>${L('notificationEmpty')}</b></div>`}</section>`;return `${requestView==='notifications'?'':notificationHtml}${me.off_notice?`<section>🔔 ${L('newOff')}<br>${btn('ack','done')}</section>`:''}${subnav}${requestView==='new'?requestForm:requestView==='history'?`<section class="employee-request-history"><div class="request-section-heading"><span>📋</span><div><b>${L('requestHistoryTab')}</b><small>${mine.length} ${lang==='ar'?'طلبات':'requests'}</small></div></div>${list(mine)}</section>`:notificationView}`;
}
function managerNotifications(){
 const rows=D.managerNotifications||[],unread=rows.filter(n=>!n.read_at).length,ar=lang==='ar';
 return `<style>.employee-notifications{display:grid;gap:10px}.employee-notification{background:#fff;border:1px solid #ead7d3;border-radius:15px;padding:14px;box-shadow:0 2px 8px #321b1808}.employee-notification.unread{border-inline-start:4px solid #c9342e;background:#fffaf8}.employee-notification.read{opacity:.82}.employee-notification-top{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}.employee-notification-top b{font-size:15px;line-height:1.4}.employee-notification time{font-size:11px;color:#79635f;white-space:nowrap}.employee-notification p{margin:8px 0 10px;color:#594743;line-height:1.55;overflow-wrap:anywhere}</style><section class="employee-notifications"><div class="request-section-heading"><span>🔔</span><div><b>${L('newEmployeeActivity')}</b><small>${unread} ${L('notificationUnread')}</small></div>${unread?btn('managerNotificationsReadAll','markAllNotificationsRead'):''}</div>${rows.length?rows.map(n=>{const p=person(n.employee_id);return `<article class="employee-notification ${n.read_at?'read':'unread'}"><div class="employee-notification-top"><b>${esc(ar?n.title_ar:n.title_en)}</b><time>${new Date(n.created_at).toLocaleString(ar?'ar-EG':'en-GB',{dateStyle:'medium',timeStyle:'short'})}</time></div><p>${esc(ar?n.message_ar:n.message_en)}${p.full_name?' · '+esc(p.full_name):''}</p>${!n.read_at?btn('managerNotificationRead','markNotificationRead',n.id):''}</article>`}).join(''):`<div class="request-empty compact"><span>🔔</span><b>${L('notificationEmpty')}</b></div>`}</section>`;
}
function payrollControl(){
 const ar=lang==='ar',todayKey=today(),monthKey=todayKey.slice(0,7);
 const prior=new Date(todayKey+'T12:00:00');prior.setDate(1);prior.setMonth(prior.getMonth()-1);const salaryMonth=prior.toLocaleDateString('en-CA',{timeZone:'Africa/Cairo'}).slice(0,7);
 const dateFmt=x=>x?new Date(x+'T12:00:00').toLocaleDateString(ar?'ar-EG':'en-GB',{day:'numeric',month:'short'}):'—';
 const cash=x=>new Intl.NumberFormat(ar?'ar-EG':'en-EG',{maximumFractionDigits:0}).format(Number(x)||0)+' EGP';
 const people=staff(),closed=D.closed||[],periods=D.employmentPeriods||[];
 const dateFor=(p,base)=>{const [y,m]=base.split('-').map(Number),first=new Date(Date.UTC(y,m-1,1)),last=new Date(Date.UTC(y,m,0)).getUTCDate(),day=Math.min(Math.max(1,Number(p.pay_day)||1),last);return first.getUTCFullYear()+'-'+String(first.getUTCMonth()+1).padStart(2,'0')+'-'+String(day).padStart(2,'0')};
 const addDays=(iso,n)=>{const d=new Date(iso+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)};
 const salaryMonthForDue=date=>{const d=new Date(date+'T12:00:00Z');d.setUTCDate(1);d.setUTCMonth(d.getUTCMonth()-1);return d.toISOString().slice(0,7)};
 const employedInMonth=(p,ym)=>{const [y,m]=ym.split('-').map(Number),start=ym+'-01',end=new Date(Date.UTC(y,m,0)).toISOString().slice(0,10),rows=periods.filter(ep=>ep.user_id===p.id);return !rows.length||rows.some(ep=>ep.start_date<=end&&(!ep.end_date||ep.end_date>=start))};
 const currentDue=people.map(p=>({p,date:dateFor(p,monthKey),slip:closed.find(c=>c.user_id===p.id&&String(c.month).slice(0,7)===salaryMonth)}));
 const nextDue=currentDue.map(x=>{let date=x.date;if(date<=todayKey){const d=new Date(todayKey+'T12:00:00Z');d.setUTCDate(1);d.setUTCMonth(d.getUTCMonth()+1);date=dateFor(x.p,d.toISOString().slice(0,7));}return {...x,date,slip:closed.find(c=>c.user_id===x.p.id&&String(c.month).slice(0,7)===salaryMonthForDue(date))}});
 const until=addDays(todayKey,7);
 const todayDue=currentDue.filter(x=>x.date===todayKey&&!x.slip&&employedInMonth(x.p,salaryMonth)),upcoming=nextDue.filter(x=>x.date>todayKey&&x.date<=until),overdue=currentDue.filter(x=>x.date<todayKey&&!x.slip&&employedInMonth(x.p,salaryMonth));
 const runs=D.payrollDashboard?.runs||[],problems=runs.filter(x=>['error','skipped_pending'].includes(x.status));
 const metric=(icon,label,value,sub,cls='')=>'<div class="pc-metric '+cls+'"><span>'+icon+'</span><div><small>'+label+'</small><strong>'+value+'</strong><em>'+sub+'</em></div></div>';
 const row=x=>'<div class="pc-row"><div class="pc-avatar">'+esc((x.p.full_name||'?').trim().slice(0,1).toUpperCase())+'</div><div class="pc-row-main"><b>'+esc(x.p.full_name)+'</b><small>'+(ar?'يوم الصرف':'Pay day')+' '+Number(x.p.pay_day||1)+' · '+dateFmt(x.date)+'</small></div><span class="pc-pill '+(x.slip?.paid_at?'ok':x.slip?'wait':'due')+'">'+(x.slip?(x.slip.paid_at?(ar?'تم الصرف':'Paid'):(ar?'مغلق · لم يُصرف':'Closed · unpaid')):(ar?'بانتظار الإغلاق':'Awaiting closure'))+'</span></div>';
 let html='<section class="payroll-hero"><div class="pc-hero-top"><div><span class="pc-eyebrow">KUBU · PAYROLL CONTROL</span><h2>'+(ar?'مركز متابعة الرواتب':'Payroll command centre')+'</h2><p>'+(ar?'نظرة مباشرة على مواعيد الصرف والإغلاق وحالة المدفوعات.':'A live overview of payment dates, automatic closures and outstanding salaries.')+'</p></div><div class="pc-hero-icon">₭</div></div><div class="pc-hero-foot"><span>◉ '+(ar?'الشهر الجاري':'Current month')+'</span><b>'+dateFmt(todayKey)+' · '+esc(salaryMonth)+'</b></div></section>';
 html+='<div class="pc-metrics">'+metric('📅',ar?'مستحق اليوم':'Due today',todayDue.length,ar?'موظف بموعد صرف اليوم':'Employees scheduled today','accent')+metric('⏳',ar?'خلال 7 أيام':'Next 7 days',upcoming.length,ar?'مواعيد صرف قادمة':'Upcoming payment dates')+'</div>';
 html+='<section class="pc-panel"><div class="pc-panel-head"><div><h3>'+(ar?'المتابعة المطلوبة':'Needs attention')+'</h3><small>'+(ar?'حالات تحتاج مراجعة':'Items that may need your action')+'</small></div><span class="pc-count '+(overdue.length||problems.length?'alert':'')+'">'+(overdue.length+problems.length)+'</span></div>';
 if(overdue.length)html+='<div class="pc-alert"><b>⚠️ '+(ar?'مواعيد صرف فائتة دون قسيمة مغلقة':'Past payment dates without a closed payslip')+'</b>'+overdue.map(row).join('')+'</div>';
 if(problems.length)html+=problems.map(x=>'<div class="pc-issue"><b>'+(x.status==='error'?'⚠️':'⏸️')+' '+esc(x.full_name)+' · '+esc(x.status)+'</b><small>'+esc(x.detail||'')+'</small></div>').join('');
 if(!overdue.length&&!problems.length)html+='<div class="pc-clear">✓ '+(ar?'لا توجد حالات متأخرة أو أخطاء مسجلة.':'No overdue payrolls or automation errors recorded.')+'</div>';
 html+='</section><section class="pc-panel"><div class="pc-panel-head"><div><h3>'+(ar?'مواعيد الصرف القادمة':'Upcoming payment schedule')+'</h3><small>'+(ar?'اليوم والأيام السبعة التالية':'Today and the next seven days')+'</small></div><span class="pc-count">'+(todayDue.length+upcoming.length)+'</span></div>';
 html+=(todayDue.length?'<div class="pc-group-label">'+(ar?'مستحق اليوم':'DUE TODAY')+'</div>'+todayDue.map(row).join(''):'')+(upcoming.length?'<div class="pc-group-label">'+(ar?'القادم':'COMING UP')+'</div>'+upcoming.map(row).join(''):'');
 if(!todayDue.length&&!upcoming.length)html+='<div class="pc-clear">'+(ar?'لا توجد مواعيد صرف خلال الأيام السبعة القادمة.':'No scheduled payment dates in the next seven days.')+'</div>';
 html+='</section><section class="pc-panel"><div class="pc-panel-head"><div><h3>'+(ar?'آخر نشاط للأتمتة':'Automation activity')+'</h3><small>'+(ar?'آخر محاولات إغلاق الرواتب':'Latest automatic closure attempts')+'</small></div><span class="pc-live">● '+(ar?'مفعّل':'ACTIVE')+'</span></div>';
 html+=runs.length?runs.slice(0,8).map(x=>'<div class="pc-row"><div class="pc-avatar">'+(x.status==='closed'?'✓':x.status==='error'?'!':'…')+'</div><div class="pc-row-main"><b>'+esc(x.full_name||'Employee')+'</b><small>'+esc(String(x.payroll_month||'').slice(0,7))+' · '+dateFmt(String(x.updated_at||'').slice(0,10))+'</small></div><span class="pc-pill '+(x.status==='closed'?'ok':x.status==='error'?'bad':'wait')+'">'+esc(x.status)+'</span></div>'+(x.status==='error'||x.status==='skipped_pending'?'<p class="pc-detail">'+esc(x.detail||'')+'</p>':'')).join(''):'<div class="pc-clear">'+(ar?'لم تُسجّل محاولات بعد. ستظهر هنا بعد أول موعد صرف.':'No automation runs recorded yet. Activity will appear after the first payment date.')+'</div>';
 html+='</section><p class="pc-footnote">🔐 '+(ar?'الإغلاق التلقائي لا يعني أن الموظف استلم المبلغ. أكّد الصرف من صفحة المرتبات.':'Automatic closure does not mean the employee has received the money. Confirm payment from Payslips.')+'</p>';
 return '<div class="payroll-control">'+html+'</div>';
}
function dashboard(){return payrollControl()}
function home(){
 if(me.is_manager){
  const pending=D.reqs.filter(r=>r.status==='Pending'),proposed=D.reqs.filter(r=>r.status==='Proposed'),processed=D.reqs.filter(r=>!['Pending','Proposed'].includes(r.status)),ar=lang==='ar';
  const heading=(icon,title,count,sub)=>'<div class="request-section-heading"><span>'+icon+'</span><div><b>'+title+'</b><small>'+sub+'</small></div><strong>'+count+'</strong></div>';
  const empty=(title,sub,compact)=>'<div class="request-empty'+(compact?' compact':'')+'"><span>🎉</span><b>'+title+'</b><p>'+sub+'</p></div>';
  return '<div class="requests-workspace"><div class="requests-hero"><div><small>'+(ar?'مساحة إدارة الطلبات':'KUBU · TEAM INBOX')+'</small><h2>'+(ar?'طلبات الموظفين':'Team requests')+'</h2><p>'+(ar?'تابع الطلبات وراجعها واتخذ الإجراء المناسب بسهولة.':'Review employee requests, respond quickly and keep every decision organised.')+'</p></div><div class="requests-total"><b>'+D.reqs.length+'</b><small>'+(ar?'إجمالي الطلبات':'total requests')+'</small></div></div><div class="request-summary"><div><span>🟠</span><b>'+pending.length+'</b><small>'+(ar?'تحتاج موافقتك':'Awaiting review')+'</small></div><div><span>🟣</span><b>'+proposed.length+'</b><small>'+(ar?'بانتظار رد الموظف':'Awaiting employee')+'</small></div><div><span>🟢</span><b>'+processed.length+'</b><small>'+(ar?'تم اتخاذ قرار':'Completed')+'</small></div></div><section class="request-group">'+heading('🔔',ar?'تحتاج إلى إجراء':'Needs your attention',pending.length,ar?'طلبات جديدة تنتظر المراجعة':'New requests waiting for your decision')+(pending.length?list(pending):empty(ar?'أنت على اطلاع بكل شيء':'You are all caught up',ar?'لا توجد طلبات جديدة تحتاج إلى موافقتك.':'No new requests need your approval right now.',false))+'</section><section class="request-group">'+heading('💬',ar?'بانتظار رد الموظف':'Waiting for employee',proposed.length,ar?'تم اقتراح موعد أو تعديل':'A proposed change needs an employee response')+(proposed.length?list(proposed):empty(ar?'لا توجد طلبات معلقة هنا.':'Nothing waiting for a response.','',true))+'</section><section class="request-group">'+heading('📚',ar?'سجل الطلبات':'Request history',processed.length,ar?'الطلبات التي تم اعتمادها أو رفضها':'Approved and rejected requests')+(processed.length?list(processed.slice(0,50)):empty(ar?'لا يوجد سجل بعد.':'No request history yet.','',true))+'</section></div>';
 }
 return employeePanel();
}
function employeeChoices(rows){
 const filtered=rows.filter(p=>String(p.full_name||'').toLowerCase().includes(pSearch.toLowerCase())||String(p.job_title||'').toLowerCase().includes(pSearch.toLowerCase()));
 if(!filtered.length)return '<p class="employee-no-results">'+(lang==='ar'?'لا يوجد موظف بهذا الاسم':'No employees found. Try another name.')+'</p>';
 return filtered.map(p=>'<button type="button" class="employee-choice '+(p.id===pUser?'selected':'')+'" style="display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:68px;padding:12px 14px;margin:0 0 8px;background:'+(p.id===pUser?'#fff0ed':'#ffffff')+';color:#321b18;border:2px solid '+(p.id===pUser?'#c9342e':'#ead7d3')+';border-radius:14px;text-align:start;box-shadow:none;white-space:normal" data-a="selectEmployee" data-id="'+p.id+'"><span style="display:block;flex:1;min-width:0;white-space:normal"><b style="display:block;font-size:17px;line-height:1.35;font-weight:700;overflow-wrap:anywhere">'+esc(p.full_name)+'</b><small style="display:block;margin-top:3px;font-size:13px;line-height:1.3;color:#79635f">'+esc(p.job_title||'')+'</small></span><span aria-hidden="true" style="display:block;flex:none;font-size:20px;font-weight:700;color:#9f211d">'+(p.id===pUser?'✓':'›')+'</span></button>').join('');
}
function pay(){
 const allPeople=me.is_manager?staff():[me],people=allPeople.filter(p=>p.id===pUser),year=today().slice(0,4),monthAdj=D.adj.filter(a=>String(a.date).slice(0,7)===month);
 const nfmt=n=>new Intl.NumberFormat(lang==='ar'?'ar-EG':'en-EG',{maximumFractionDigits:2}).format(Number(n)||0);
 const money=n=>nfmt(n)+' EGP';
 const balance=p=>{
  const before=Number(p.used_before_year)===Number(year),annualBefore=before?Number(p.annual_used_before)||0:0,sickBefore=before?Number(p.sick_used_before)||0:0;
  const annualUsed=D.reqs.filter(r=>r.user_id===p.id&&r.type==='annual'&&r.status==='Approved'&&String(r.start_date).startsWith(year)).reduce((n,r)=>n+Number(r.amount||0),0);
  const sickUsed=D.reqs.filter(r=>r.user_id===p.id&&r.type==='sick'&&r.status==='Approved'&&r.report_path&&String(r.start_date).startsWith(year)).reduce((n,r)=>n+Number(r.amount||0),0);
  const freeUsed=monthAdj.filter(a=>a.user_id===p.id&&a.kind==='delay'&&Number(a.hours)<=1&&Number(a.amount)<=0.01).reduce((n,a)=>n+Number(a.hours||0),0);
  return {annual:Math.max(0,Number(p.annual_days||0)-annualBefore-annualUsed),annualTotal:Number(p.annual_days||0),annualUsed:annualBefore+annualUsed,sick:Math.max(0,5-sickBefore-sickUsed),sickUsed:sickBefore+sickUsed,free:Math.max(0,4-freeUsed),freeUsed};
 };
 const picker=me.is_manager?'<section class="employee-picker"><div class="employee-picker-heading"><div><h2>'+(lang==='ar'?'اختر الموظف':'Choose an employee')+'</h2><small>'+(lang==='ar'?'ابحث بالاسم أو اختر من القائمة':'Search by name or tap an employee below')+'</small></div><span class="employee-count">'+allPeople.length+' '+(lang==='ar'?'موظف':'employees')+'</span></div><input id="payEmployeeSearch" type="search" autocomplete="off" placeholder="'+(lang==='ar'?'ابحث عن اسم الموظف...':'Search employee name...')+'" value="'+esc(pSearch)+'"><div class="employee-picker-grid" id="payEmployeeResults">'+employeeChoices(allPeople)+'</div></section>':'';
 return picker+'<div class="pay-toolbar"><label>'+L('selectMonth')+'<input type="month" data-c="month" value="'+month+'"></label><div class="pay-legend">📅 '+year+' · '+(lang==='ar'?'أرصدة الإجازات':'Leave balances')+'</div></div>'+people.map(p=>{
  const lines=slips[p.id]||[],c=D.closed.find(c=>c.user_id===p.id&&c.month.startsWith(month)),net=lines.reduce((n,l)=>n+Number(l.value||0),0),fixedManager=p.username==='ahmed.sabry',b=balance(p);
  const adj=fixedManager?[]:monthAdj.filter(a=>a.user_id===p.id);
  const status=c?'<span class="pay-status">'+(c.paid_at?'✓ '+L('isPaid'):'🔒 '+L('closed'))+'</span>':'<span class="pay-status open">● '+(lang==='ar'?'مفتوح':'Open')+'</span>';
  const stat=(emoji,label,value,sub,cls='')=>'<div class="pay-stat '+cls+'"><span>'+emoji+'</span><div><small>'+label+'</small><strong>'+value+'</strong><em>'+sub+'</em></div></div>';
  const leave='<div class="pay-balance-grid">'+
   stat('🏖️',L('left'),nfmt(b.annual)+' '+(lang==='ar'?'يوم':'days'),(lang==='ar'?'المستخدم':'Used')+': '+nfmt(b.annualUsed)+' / '+nfmt(b.annualTotal))+
   stat('🩺',L('sickLeft'),nfmt(b.sick)+' '+(lang==='ar'?'يوم':'days'),(lang==='ar'?'المستخدم':'Used')+': '+nfmt(b.sickUsed)+' / 5')+
   stat('⏱️',L('freeHoursLeft'),nfmt(b.free)+' h',(lang==='ar'?'المستخدم':'Used')+': '+nfmt(b.freeUsed)+' / 4')+
   '</div>';
  const earningLines=lines.filter(l=>Number(l.value)>0),deductionLines=lines.filter(l=>Number(l.value)<0),earningTotal=earningLines.reduce((n,l)=>n+(Number(l.value)||0),0),deductionTotal=deductionLines.reduce((n,l)=>n+Math.abs(Number(l.value)||0),0);
  const renderLines=arr=>arr.map(l=>'<div class="pay-line"><span>'+esc(L(l.item))+(l.detail?esc(moneyDetail(l.item,l.detail)):'')+'</span><b dir="ltr">'+money(Math.abs(Number(l.value)||0))+'</b></div>').join('');
  const payslip='<div class="pay-subsection"><h3>'+L('earnings')+'</h3>'+(renderLines(earningLines)||'<p class="pay-empty">0 EGP</p>')+'<div class="pay-line pay-earning-total"><b>'+L('totalEarnings')+'</b><b dir="ltr">'+money(earningTotal)+'</b></div></div><div class="pay-subsection"><h3>'+L('deductions')+'</h3>'+(renderLines(deductionLines)||'<p class="pay-empty">'+L('noDeductions')+'</p>')+'<div class="pay-line pay-deduction-total"><b>'+L('totalDeductions')+'</b><b dir="ltr">'+money(deductionTotal)+'</b></div></div>';
  const adjustmentList=adj.map(a=>'<div class="pay-adjust-row"><div><b>'+esc(L(a.kind))+(a.kind==='delay'?' · '+nfmt(a.hours)+' h':' · '+money(a.amount))+'</b><small>'+esc(a.reason||'')+(a.kind==='bonus'&&a.paid_already?' · '+L('paidAlready'):'')+(a.kind==='overtime'&&a.hours?' · '+nfmt(a.hours)+' h × '+nfmt(a.hourly_rate)+' EGP/h':'')+(a.kind==='deduction'&&a.deduction_days?' · '+a.deduction_days+' '+(lang==='ar'?'يوم':'day(s)'):'')+'</small></div>'+btn('del','del',a.id)+'</div>').join('');
  const controls=!me.is_manager?'':c?(c.paid_at?'':btn('month','paid',p.id,'mark_paid')):'';
  const form=me.is_manager&&!c?'<details class="pay-add"><summary>＋ '+(lang==='ar'?'إضافة تعديل للمرتب':'Add payroll adjustment')+'</summary><form data-f="adjust" data-id="'+p.id+'">'+sel('kind',['loan','bonus','deduction','delay','overtime'].map(k=>[k,L(k)])) +inp('date','date','date',today(),'required')+'<div data-adjust-for="overtime" hidden>'+inp('hours','hours','number','','min="0.25" step="0.25"')+inp('hourly_rate','hourlyRate','number','75','min="0.01" step="0.01"')+'<p>'+L('calculatedTotal')+': <b data-overtime-total>0 EGP</b></p></div><div data-adjust-for="loan" hidden>'+inp('amount','loanAmount','number','','min="1" step="0.01" required')+'<p class="pay-info">'+(lang==='ar'?'سيُخصم المبلغ من صافي راتب هذا الشهر.':'This amount will be deducted from this month’s net pay.')+'</p></div><div data-adjust-for="bonus" hidden>'+inp('amount','amount','number','','min="1" required')+'<label>'+L('bonusPaidAlready')+sel('paid_already',[[false,L('notPaid')],[true,L('paidAlready')]],false)+'</label></div><div data-adjust-for="delay" hidden>'+sel('hours',[[0.5,'Half an hour'],[1,'1 hour'],[1.5,'More than 1 hour (1.5 hours)'],[2,'2 hours'],[2.5,'More than 2 hours']],0.5)+'<p data-late-preview></p></div><div data-adjust-for="deduction" hidden><label>'+L('disciplinaryDays')+sel('deduction_days',[[0.5,'½ day'],[1,'1 day'],[2,'2 days'],[3,'3 days'],[4,'4 days'],[5,'5 days']],1)+'</label><p data-deduction-preview></p></div><div data-adjust-for="other">'+inp('amount','amount','number','','min="1"')+'</div>'+inp('reason','reason','text','','required')+'<button>'+L('add')+'</button></form></details>':'';
  const [payYear,payMonth]=month.split('-').map(Number),paymentMonth=new Date(payYear,payMonth,1),payDate=new Date(paymentMonth.getFullYear(),paymentMonth.getMonth(),Math.min(Number(p.pay_day)||1,new Date(paymentMonth.getFullYear(),paymentMonth.getMonth()+1,0).getDate())),payDateText=payDate.toLocaleDateString(lang==='ar'?'ar-EG':'en-GB',{day:'numeric',month:'long',year:'numeric'});
  return '<section class="pay-employee-card"><div class="pay-employee-head"><div><h2>'+esc(p.full_name)+'</h2><small>'+esc(p.job_title||'')+' · '+L('paymentDate')+': '+esc(payDateText)+'</small></div>'+status+'</div>'+leave+'<details class="pay-payslip" open><summary>💰 '+(lang==='ar'?'تفاصيل المرتب':'Payslip details')+'</summary><div class="pay-lines">'+payslip+'</div><div class="pay-net"><span>'+L('net')+'</span><strong>'+money(net)+'</strong></div></details><div class="pay-actions">'+btn('dl','dl',p.id)+controls+'</div>'+(me.is_manager&&!c?'<div class="pay-adjustments"><h3>'+(lang==='ar'?'التعديلات المسجلة':'Recorded adjustments')+'</h3>'+(adjustmentList||'<p class="pay-empty">'+(lang==='ar'?'لا توجد تعديلات مسجلة':'No adjustments recorded')+'</p>')+'</div>'+form:'')+'</section>';
 }).join('');
}
function effectiveSalary(p,forMonth){
 const changes=(D.salaryChanges||[]).filter(x=>x.user_id===p.id&&String(x.effective_month).slice(0,7)<=forMonth).sort((a,b)=>String(b.effective_month).localeCompare(String(a.effective_month)));
 return changes.length?Number(changes[0].new_salary):Number(p.salary)||0;
}
function roleSelect(value,name='job_title'){const roles=[...new Set([...(D.roles||[]).map(r=>r.name),...D.people.map(p=>p.job_title).filter(Boolean)])].sort((a,b)=>a.localeCompare(b));return '<label>'+L('roles')+sel(name,roles.map(r=>[r,r]),value||roles[0]||'')+'</label>';}
function staffTab(){
 const all=D.people.filter(p=>p.payroll_eligible),active=all.filter(p=>p.active),inactive=all.filter(p=>!p.active),norm=x=>String(x||'').toLocaleLowerCase();
 const roleCounts=Object.entries(active.reduce((acc,p)=>{const role=String(p.job_title||'Other').trim()||'Other';acc[role]=(acc[role]||0)+1;return acc;},{})).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));
 const filtered=all.filter(p=>(staffStatus==='all'||(staffStatus==='active'?p.active:!p.active))&&[p.full_name,p.job_title,p.username].some(v=>norm(v).includes(norm(staffSearch))));
 const fmt=n=>new Intl.NumberFormat(lang==='ar'?'ar-EG':'en-EG',{maximumFractionDigits:2}).format(Number(n)||0);
 const stat=(icon,label,value,sub)=>'<div class="staff-stat"><span>'+icon+'</span><div><small>'+label+'</small><b>'+value+'</b><em>'+sub+'</em></div></div>';
 const createForm='<details class="staff-create-panel"><summary>＋ '+L('staffCreate')+'</summary><p class="staff-muted">'+L('staffCreateHint')+'</p><form data-f="createEmployee">'+inp('full_name','name','text','','required')+inp('username','staffUsername','text','','required autocapitalize="none"')+roleSelect('')+inp('start_date','startDate','date',today(),'required')+inp('salary','salary','number','','min="1" step="0.01" required')+inp('password','staffInitialPassword','password','','minlength="8" required')+inp('pay_day','payDay','number','1','min="1" max="31" required')+inp('annual_days','allow','number','15','min="0" max="60" required')+'<label>'+L('off')+sel('off_day',[0,1,2,3,4,5,6].map(i=>[i,dayName(i)]),5)+'</label><button>'+L('staffCreate')+'</button></form></details>';
 const style='<style>.staff-dashboard{display:grid;gap:14px}.staff-welcome{display:flex;align-items:center;justify-content:space-between;gap:12px;background:linear-gradient(130deg,#fff0eb,#fff);padding:18px;border:1px solid #efd1cb;border-radius:18px}.staff-welcome h2{margin:0;font-size:23px}.staff-eyebrow{font-size:11px;letter-spacing:1.5px;font-weight:700;color:#a32a24}.staff-welcome-icon{width:48px;height:48px;display:grid;place-items:center;border-radius:15px;background:#ffe5df;font-size:25px}.staff-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.staff-role-panel{background:#fff;border:1px solid #f0d8d3;border-radius:16px;padding:13px}.staff-role-heading{font-size:13px;font-weight:700;color:#795f5b;margin:0 0 10px}.staff-role-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.staff-role-chip{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 11px;background:#fff4f1;border:1px solid #f3ddd8;border-radius:12px;min-width:0}.staff-role-chip span{font-size:12px;line-height:1.3;overflow-wrap:anywhere}.staff-role-chip b{font-size:17px;color:#a32a24;flex:none}.staff-stat{display:flex;align-items:center;gap:8px;padding:10px 8px;border:1px solid #f0d8d3;border-radius:14px;background:#fff;min-width:0}.staff-stat>span{font-size:20px}.staff-stat small,.staff-stat b,.staff-stat em{display:block}.staff-stat small{font-size:10px;color:#795f5b}.staff-stat b{font-size:20px;line-height:1.3}.staff-stat em{font-size:10px;color:#795f5b;font-style:normal}.staff-create-panel,.staff-directory{background:#fff;border:1px solid #f0d8d3;border-radius:18px;padding:14px;margin:0}.staff-create-panel>summary{font-weight:700;color:#a32a24;font-size:17px;cursor:pointer}.staff-create-panel form{padding:10px 0 0;border:0;box-shadow:none;margin:0}.staff-directory-heading{display:flex;justify-content:space-between;align-items:center}.staff-directory-heading h3{margin:0;font-size:20px}.staff-directory-heading small{font-size:12px;color:#795f5b}#staffSearch{width:100%;margin:10px 0;padding:12px;border:1px solid #efd1cb;border-radius:13px}.staff-filters{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin:0 0 12px}.staff-filters button{width:100%;margin:0;padding:8px 3px;min-height:42px;font-size:12px;background:#fff3f0;color:#502521;border:1px solid #efd1cb;box-shadow:none}.staff-filters button.selected{background:#a52a24;color:#fff}.staff-results{display:grid;gap:9px}.staff-card{display:block;margin:0;padding:0;border:1px solid #efd8d3;border-radius:15px;overflow:hidden;background:#fff;box-shadow:none}.staff-card[hidden]{display:none}.staff-card>summary{display:flex;align-items:center;gap:9px;list-style:none;padding:11px;cursor:pointer}.staff-card>summary::-webkit-details-marker{display:none}.staff-avatar{width:42px;height:42px;flex:none;border-radius:13px;display:grid;place-items:center;background:#ffebe6;color:#a32a24;font-weight:700;font-size:14px}.staff-card-main{flex:1;min-width:0}.staff-card-main b,.staff-card-main small,.staff-card-side b,.staff-card-side small{display:block}.staff-card-main b{font-size:15px;line-height:1.3;overflow-wrap:anywhere}.staff-card-main small{font-size:11px;color:#795f5b;overflow-wrap:anywhere}.staff-card-side{text-align:end;flex:none}.staff-card-side b{font-size:13px;white-space:nowrap}.staff-card-side small{font-size:10px;font-weight:700}.staff-active{color:#267347}.staff-inactive{color:#a35b22}.staff-chevron{color:#a32a24;font-size:20px}.staff-card-body{padding:10px 11px;border-top:1px solid #f0d8d3;background:#fffdfc}.staff-quickfacts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.staff-quickfacts>div{padding:8px 6px;background:#fff3f0;border-radius:10px;min-width:0}.staff-quickfacts small,.staff-quickfacts b{display:block;overflow-wrap:anywhere}.staff-quickfacts small{font-size:10px;color:#795f5b}.staff-quickfacts b{font-size:13px}.staff-subdetails{margin:9px 0;padding:0;border:1px solid #f0d8d3;border-radius:12px;background:#fff;box-shadow:none}.staff-subdetails>summary{padding:10px;font-weight:700;font-size:13px;color:#a32a24;cursor:pointer}.staff-edit-profile{border:2px solid #d9a49a;background:#fff8f6}.staff-edit-profile>summary{font-size:14px;padding:12px}.staff-edit-profile>.staff-muted{padding:0 10px 8px;margin:0}.staff-edit-profile form{margin:0;padding:10px;border:0;border-top:1px solid #f0d8d3;border-radius:0;box-shadow:none}.staff-salary-box{padding:10px;background:#fff6f3;border-radius:12px}.staff-salary-box>small{display:block;color:#795f5b}.staff-salary-box>strong{font-size:23px;color:#205c39}.staff-change-list>div{display:grid;padding:8px 0;border-bottom:1px solid #f0d8d3;font-size:12px}.staff-change-list span,.staff-muted{color:#795f5b;font-size:12px}.staff-danger{background:#8d211d!important;border-color:#8d211d!important}.staff-empty{text-align:center;padding:20px;color:#795f5b;background:#fff7f5;border-radius:12px}@media(max-width:420px){.staff-stats{gap:5px}.staff-stat{display:block;padding:8px 5px}.staff-stat>span{font-size:17px}.staff-stat b{font-size:18px}.staff-card>summary{gap:6px;padding:9px 7px}.staff-avatar{width:36px;height:36px}.staff-card-main b{font-size:13px}.staff-card-side b{font-size:11px}}</style>';
 const cards=filtered.map(p=>{
  const current=effectiveSalary(p,month),changes=(D.salaryChanges||[]).filter(x=>x.user_id===p.id).sort((a,b)=>String(b.effective_month).localeCompare(String(a.effective_month)));
  const initials=String(p.full_name||'?').trim().split(/\s+/).slice(0,2).map(x=>x[0]||'').join('').toUpperCase(),status=p.active?L('staffActiveTag'):L('staffInactiveTag');
  const periods=(D.employmentPeriods||[]).filter(x=>x.user_id===p.id);const periodRows=periods.length?'<div class="staff-change-list"><b>'+L('employmentPeriods')+'</b>'+periods.map(x=>'<div><span>'+esc(x.start_date)+' → '+esc(x.end_date|| (lang==='ar'?'حتى الآن':'Present'))+'</span></div>').join('')+'</div>':'';const changeRows=changes.length?'<div class="staff-change-list">'+changes.slice(0,4).map(x=>'<div><span>'+esc(String(x.effective_month).slice(0,7))+' · '+esc(x.reason||'')+'</span><b>'+fmt(x.old_salary)+' → '+fmt(x.new_salary)+' EGP</b></div>').join('')+'</div>':'<p class="staff-muted">'+(lang==='ar'?'لا توجد زيادات مسجلة':'No salary changes recorded')+'</p>';
  const terminate=p.active?'<details class="staff-subdetails"><summary>⛔ '+L('staffTerminate')+'</summary><form data-f="terminateEmployee" data-id="'+p.id+'"><p class="staff-muted">'+L('staffTerminateHint')+'</p>'+inp('termination_date','staffTerminationDate','date',today(),'required')+inp('reason','staffTerminateReason','text','','required')+'<button class="staff-danger">'+L('staffTerminate')+'</button></form></details>':'<details class="staff-subdetails"><summary>↻ '+L('staffReactivate')+'</summary><form data-f="reactivateEmployee" data-id="'+p.id+'"><p class="staff-muted">'+L('staffReactivateHint')+'</p>'+inp('start_date','startDate','date',today(),'required')+'<button>'+L('staffReactivate')+'</button></form></details>';
  return '<details class="staff-card"><summary><span class="staff-avatar">'+esc(initials)+'</span><span class="staff-card-main"><b>'+esc(p.full_name)+'</b><small>'+esc(p.job_title||'—')+' · @'+esc(p.username||'')+'</small></span><span class="staff-card-side"><b>'+fmt(current)+' EGP</b><small class="'+(p.active?'staff-active':'staff-inactive')+'">'+status+'</small></span><span class="staff-chevron">⌄</span></summary><div class="staff-card-body"><div class="staff-quickfacts"><div><small>'+L('staffLogin')+'</small><bdi>'+esc(p.username||'—')+'</bdi></div><div><small>'+L('payDay')+'</small><b>'+fmt(p.pay_day)+'</b></div><div><small>'+L('allow')+'</small><b>'+fmt(p.annual_days)+' '+(lang==='ar'?'يوم':'days')+'</b></div></div><details class="staff-subdetails staff-edit-profile"><summary>✏️ '+L('staffProfile')+'</summary><p class="staff-muted">'+(lang==='ar'?'تعديل الاسم والوظيفة ويوم الإجازة الأسبوعية ورصيد الإجازة السنوية والمستخدم والإجازات المرضية ويوم صرف الراتب.':'Edit name, role, weekly day off, annual leave allowance and used days, sick leave used, and payment day.')+'</p><form data-f="staff" data-id="'+p.id+'">'+inp('full_name','name','text',p.full_name,'required') +roleSelect(p.job_title)+[ ['annual_days','allow'],['annual_used_before','usedA'],['sick_used_before','usedS'],['pay_day','payDay']].map(([k,l])=>inp(k,l,'number',p[k],'min="0" required')).join()+'<label>'+L('off')+sel('off_day',[0,1,2,3,4,5,6].map(i=>[i,dayName(i)]),p.off_day)+'</label><button>'+L('save')+'</button></form></details><details class="staff-subdetails"><summary>💰 '+L('staffPay')+' / '+L('salaryIncrease')+'</summary><section class="staff-salary-box"><small>'+L('staffEffective')+' · '+esc(month)+'</small><strong>'+fmt(current)+' EGP</strong><h4>'+L('salaryIncrease')+'</h4><form data-f="salaryChange" data-id="'+p.id+'">'+inp('new_salary','newSalary','number','','min="'+(current+0.01)+'" step="0.01" required')+inp('effective_month','effectiveMonth','month',month,'required')+inp('reason','reason','text','','required')+'<button>'+L('applyIncrease')+'</button></form></section></details><details class="staff-subdetails"><summary>📈 '+L('history')+'</summary>'+changeRows+periodRows+'</details>'+terminate+'</div></details>';
 }).join('');
 const rolePanel='<section class="staff-role-panel"><div class="staff-role-heading">'+L('staffByRole')+'</div><div class="staff-role-grid">'+(roleCounts.map(([role,count])=>'<div class="staff-role-chip"><span>'+esc(role)+'</span><b>'+count+'</b></div>').join('')||'<p class="staff-muted">0</p>')+'</div></section>';
 const roleManager='<details class="staff-create-panel"><summary>＋ '+L('addRole')+'</summary><form data-f="createRole">'+inp('name','roleName','text','','required maxlength="60"')+'<button>'+L('addRole')+'</button></form></details>';
 const upcoming=(D.salaryChanges||[]).filter(x=>String(x.effective_month).slice(0,7)>month).sort((a,b)=>String(a.effective_month).localeCompare(String(b.effective_month)));
 const pendingSalaryPanel='<section class="staff-directory"><div class="staff-directory-heading"><div><h3>⏳ '+(lang==='ar'?'زيادات الرواتب القادمة':'Upcoming salary changes')+'</h3><small>'+(lang==='ar'?'التغييرات المسجلة التي لم يبدأ تطبيقها':'Recorded changes not yet effective')+'</small></div><b>'+upcoming.length+'</b></div>'+(upcoming.length?'<div class="staff-change-list">'+upcoming.map(x=>{const emp=person(x.user_id);return '<div><span><b>'+esc(emp.full_name||'Employee')+'</b><br>'+esc(String(x.effective_month).slice(0,7))+' · '+esc(x.reason||'')+'</span><b>'+fmt(x.old_salary)+' → '+fmt(x.new_salary)+' EGP</b></div>';}).join('')+'</div>':'<p class="staff-muted">'+(lang==='ar'?'لا توجد زيادات قادمة':'No upcoming salary changes')+'</p>')+'</section>';
 return style+'<div class="staff-dashboard"><section class="staff-welcome"><div><span class="staff-eyebrow">KUBU · PEOPLE</span><h2>'+L('staffDirectory')+'</h2><p>'+L('staffIntro')+'</p></div><span class="staff-welcome-icon">👥</span></section>'+pendingSalaryPanel+'<div class="staff-stats">'+stat('👥',L('staffTeam'),all.length,active.length+' '+L('staffActiveTag'))+stat('🟢',L('staffActiveTag'),active.length,lang==='ar'?'حسابات نشطة':'Active accounts')+stat('⚪',L('staffInactiveTag'),inactive.length,lang==='ar'?'حسابات موقوفة':'Inactive accounts')+'</div>'+rolePanel+roleManager+createForm+'<section class="staff-directory"><div class="staff-directory-heading"><div><h3>'+L('staffDirectory')+'</h3><small>'+filtered.length+' / '+all.length+' '+L('staffCount')+'</small></div><span>🔎</span></div><input id="staffSearch" type="search" value="'+esc(staffSearch)+'" placeholder="'+L('staffSearch')+'" autocomplete="off"><div class="staff-filters"><button type="button" data-a="staffFilter" data-x="active" class="'+(staffStatus==='active'?'selected':'')+'">'+L('staffActive')+' <b>'+active.length+'</b></button><button type="button" data-a="staffFilter" data-x="all" class="'+(staffStatus==='all'?'selected':'')+'">'+L('staffAll')+' <b>'+all.length+'</b></button><button type="button" data-a="staffFilter" data-x="inactive" class="'+(staffStatus==='inactive'?'selected':'')+'">'+L('staffInactive')+' <b>'+inactive.length+'</b></button></div><div id="staffResults" class="staff-results">'+(cards||'<div class="staff-empty">🧑‍🍳<b>'+L('staffNoResults')+'</b></div>')+'</div></section></div>';
}
function historyTab(){
 const p=person(me.is_manager?hUser:me.id),monthRows=(D.historySlips||[]).filter(x=>x.month&&x.month.slice(0,7)===hMonth),snap=monthRows[0],lines=snap?.lines||[];
 const same=n=>String(n||'').trim().toLowerCase()===String(p.full_name||'').trim().toLowerCase();
 const daily=me.is_manager?(D.legacyDaily||[]).filter(x=>same(x.employee_name)&&String(x.date_text||'').startsWith(hMonth)):[],
 monthly=me.is_manager?(D.legacyMonthly||[]).filter(x=>same(x.employee_name)&&x.month_date?.slice(0,7)===hMonth):[],
 employment=me.is_manager?(D.legacyEmployment||[]).filter(x=>same(x.employee_name)):[],
 money=n=>new Intl.NumberFormat(lang==='ar'?'ar-EG':'en-EG',{maximumFractionDigits:2}).format(Number(n)||0)+' EGP',
 date=d=>d?new Date(d+'T12:00:00').toLocaleDateString(lang==='ar'?'ar-EG':'en-GB',{day:'numeric',month:'short',year:'numeric'}):'—',
 typeName=t=>({'Bonus':'bonus','Deduction':'deduction','Loan':'loan','Paid Salary':'paid_salary','Extra Hours':'overtime','Overtime':'overtime','Planned Vacation':'annual','Sick Leave':'sick'}[t]||t||L('record')),
 archiveCard=x=>'<article class="history-row"><div><b>'+esc(date(x.date_text))+'</b><span class="history-type">'+esc(typeName(x.transaction_type))+'</span></div><strong>'+money(x.amount)+'</strong>'+(x.comment?'<p>'+esc(x.comment)+'</p>':'')+'</article>';
 let out='<div class="history-toolbar">';
 if(me.is_manager)out+='<label>'+L('employee')+sel('hUser',staff().map(x=>[x.id,x.full_name]),hUser,'data-c="hUser"')+'</label>';
 else out+='<div class="history-person"><span class="history-avatar">👤</span><div><b>'+esc(me.full_name)+'</b><small>'+esc(me.job_title||'')+'</small></div></div>';
 out+='<label>'+L('selectMonth')+'<input type="month" data-c="hMonth" value="'+esc(hMonth)+'"></label></div>';
 out+='<div class="history-section-title"><span>💰</span><div><h2>'+L('historicalPayslip')+'</h2><small>'+esc(hMonth)+'</small></div></div>';
 if(snap){
  out+='<section class="payslip-card"><div class="payslip-top"><div><small>'+L('employee')+'</small><h3>'+esc(p.full_name)+'</h3></div><span class="read-only-tag">🔒 '+L('readOnly')+'</span></div><div class="payslip-lines">'+lines.map(l=>'<div class="payslip-line"><span>'+esc(L(l.item))+(l.detail?' · '+esc(l.detail):'')+'</span><b class="'+(Number(l.value)<0?'negative':'')+'">'+money(l.value)+'</b></div>').join('')+'</div><div class="take-home"><span>'+L('takeHome')+'</span><strong>'+money(snap.net)+'</strong></div><p class="history-note">'+L('historicalOnly')+'</p></section>';
 }else out+='<section class="empty-history"><span>📄</span><b>'+L('noPayslip')+'</b><p>'+L('noPayslipHelp')+'</p></section>';
 if(me.is_manager){
  out+='<div class="history-section-title"><span>🗓️</span><div><h2>'+L('dailyHistory')+'</h2><small>'+daily.length+' '+L('records')+'</small></div></div>';
  out+=daily.length?'<section class="history-list">'+daily.map(archiveCard).join('')+'</section>':'<section class="empty-history"><span>🗂️</span><b>'+L('noHistory')+'</b></section>';
  out+='<div class="history-section-title"><span>📊</span><div><h2>'+L('monthlyHistory')+'</h2><small>'+monthly.length+' '+L('records')+'</small></div></div>';
  out+=monthly.length?monthly.map(x=>'<section class="snapshot-card"><div><b>'+esc(x.source_sheet||date(x.month_date))+'</b><span class="read-only-tag">🔒 '+L('archived')+'</span></div><p>'+L('monthlySnapshotHelp')+'</p><small>'+L('sourceRow')+': '+esc(x.source_row)+'</small></section>').join(''):'<section class="empty-history"><span>📊</span><b>'+L('noHistory')+'</b></section>';
  out+='<div class="history-section-title"><span>🧑‍🍳</span><div><h2>'+L('employmentHistory')+'</h2><small>'+employment.length+' '+L('records')+'</small></div></div>';
  out+=employment.length?employment.map(x=>'<section class="employment-card"><div class="employment-heading"><b>'+esc(x.employee_name)+'</b><span class="employment-status">'+esc(x.employment_status||'—')+'</span></div><p>'+esc(x.role||'—')+'</p><div class="employment-dates"><div><small>'+L('startDate')+'</small><b>'+esc(date(x.start_date_text))+'</b></div><div><small>'+L('endDate')+'</small><b>'+esc(date(x.end_date_text))+'</b></div></div><div class="employment-salary"><small>'+L('startSalary')+'</small><b>'+money(x.start_salary)+'</b></div></section>').join(''):'<section class="empty-history"><span>🧑‍🍳</span><b>'+L('noHistory')+'</b></section>';
  out+='<p class="history-footer">🔒 '+L('historicalOnly')+'</p>';
 }
 return '<div class="history-page">'+out+'</div>';
}
function downloadPayrollReport(){
 const month=rp.d.slice(0,7),people=staff(),adj=(D.adj||[]).filter(x=>String(x.date||'').slice(0,7)===month),n=v=>Number(v)||0;
 const fmt=v=>new Intl.NumberFormat('en-EG',{minimumFractionDigits:2,maximumFractionDigits:2}).format(n(v));
 const rows=people.map(p=>{const pa=adj.filter(x=>x.user_id===p.id),lines=D.reportSlips?.[p.id]||[],amount=k=>pa.filter(x=>x.kind===k&&!(k==='bonus'&&x.paid_already)).reduce((v,x)=>v+n(x.amount),0),base=n(lines.find(x=>x.item==='base')?.value??effectiveSalary(p,month)),bonus=amount('bonus'),overtime=amount('overtime'),deductions=amount('deduction')+amount('delay'),loans=amount('loan'),net=lines.reduce((v,x)=>v+n(x.value),0),day=Number(p.pay_day)||1,last=new Date(+month.slice(0,4),+month.slice(5,7),0).getDate(),payDate=new Date(+month.slice(0,4),+month.slice(5,7)-1,Math.min(day,last));return[p.full_name,base,bonus,overtime,deductions,loans,net,payDate.toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'})]});
 rows.sort((a,b)=>a[7].split('/').reverse().join('-').localeCompare(b[7].split('/').reverse().join('-'))||String(a[0]).localeCompare(String(b[0])));
 const load=()=>new Promise((resolve,reject)=>{if(window.jspdf?.jsPDF)return resolve();const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/jspdf@2.5.2/dist/jspdf.umd.min.js';s.onload=()=>window.jspdf?.jsPDF?resolve():reject(new Error('PDF library unavailable'));s.onerror=()=>reject(new Error('Could not load PDF generator'));document.head.appendChild(s)});
 load().then(()=>{
  const {jsPDF}=window.jspdf,doc=new jsPDF({orientation:'landscape',unit:'mm',format:'a4'}),W=doc.internal.pageSize.getWidth(),H=doc.internal.pageSize.getHeight(),left=12,right=W-12,cols=[10,54,28,25,25,27,22,30,29],headers=['#','Employee','Base salary','Bonuses','Overtime','Deductions','Loans','Net pay','Payment date'];
  const drawHeader=()=>{doc.setFillColor(49,19,16);doc.rect(0,0,W,30,'F');doc.setTextColor(255,255,255);doc.setFont('helvetica','bold');doc.setFontSize(17);doc.text('KUBU | Monthly Payroll Overview',left,13);doc.setFont('helvetica','normal');doc.setFontSize(9);doc.text('Payroll month: '+month+'     Generated: '+new Date().toLocaleDateString('en-GB'),left,22);doc.setFillColor(217,58,52);doc.rect(left,35,right-left,10,'F');doc.setFont('helvetica','bold');doc.setFontSize(7.5);doc.setTextColor(255,255,255);let x=left;headers.forEach((h,i)=>{doc.text(h,x+2,41.5);x+=cols[i]});return 51};
  let y=drawHeader(),totals=Array(6).fill(0);
  rows.forEach((row,i)=>{if(y>H-22){doc.addPage();y=drawHeader()}const h=10;if(i%2===0){doc.setFillColor(250,245,243);doc.rect(left,y-6,right-left,h,'F')}let x=left;const vals=[String(i+1),String(row[0]||''),...row.slice(1,7).map(fmt),row[7]];vals.forEach((v,j)=>{if(j>=2&&j<=7)doc.setTextColor(j===7?7:j===5||j===6?174:32,j===7?89:j===5||j===6?42:92,j===7?133:j===5||j===6?24:61);else doc.setTextColor(43,30,27);doc.setFont('helvetica',j===7?'bold':'normal');doc.setFontSize(7.2);const max=cols[j]-4;const txt=doc.splitTextToSize(String(v),max)[0]||'';doc.text(txt,x+2,y, {maxWidth:max});x+=cols[j]});doc.setDrawColor(232,220,216);doc.line(left,y+3,right,y+3);y+=h;[1,2,3,4,5,6].forEach((k,j)=>totals[j]+=n(row[k]))});
  if(y>H-20){doc.addPage();y=drawHeader()}doc.setFillColor(230,237,247);doc.rect(left,y-6,right-left,11,'F');doc.setFont('helvetica','bold');doc.setFontSize(8);doc.setTextColor(30,48,75);doc.text('TOTAL',left+2,y);let x=left+cols[0]+cols[1];totals.forEach((v,i)=>{doc.text(fmt(v),x+2,y,{maxWidth:cols[i+2]-4});x+=cols[i+2]});doc.setFont('helvetica','normal');doc.setFontSize(7);doc.setTextColor(95,95,95);doc.text('Paid bonuses are excluded. Deductions include disciplinary deductions and lateness.',left,H-8);
  doc.save('KUBU-Payroll-'+month+'.pdf');
 }).catch(e=>{alert('Could not create the PDF. Please check your internet connection and try again.');console.error(e)});
}
function isWeeklyScheduleEmployee(p){
 const name=String(p.full_name||'').trim().toLocaleLowerCase().replace(/\\s+/g,' ');
 const role=String(p.job_title||'').trim().toLocaleLowerCase();
 if(['ahmed sabry','youssef dmerdo'].includes(name))return false;
 if(p.is_manager===true||p.role==='manager')return false;
 if(/manager|designer|مدير|مصمم/.test(role))return false;
 return true;
}
function weeklyScheduleCard(selectedDate,people,requests){
 people=(people||[]).filter(isWeeklyScheduleEmployee);
 const selected=new Date(selectedDate+'T12:00:00'),start=new Date(selected);start.setDate(start.getDate()-start.getDay());
 const dates=Array.from({length:7},(_,i)=>{const d=new Date(start);d.setDate(start.getDate()+i);return d.toISOString().slice(0,10)});
 const approved=(requests||[]).filter(r=>r.status==='Approved'&&['annual','sick','unpaid','swap'].includes(r.type));
 const range=r=>{const from=String(r.start_date||'').slice(0,10);let to=String(r.to_date||'').slice(0,10);if(!to&&from&&r.type!=='swap'){const d=new Date(from+'T12:00:00');d.setDate(d.getDate()+Math.max(0,Math.ceil(Number(r.amount)||1)-1));to=d.toISOString().slice(0,10)}return {from,to:to||from}};
 const status=(p,date)=>{const r=approved.find(x=>x.user_id===p.id&&(x.type==='swap'?String(x.new_date||x.to_date||x.start_date||'').slice(0,10)===date:(range(x).from&&date>=range(x).from&&date<=range(x).to)));if(r){const labels={annual:lang==='ar'?'إجازة سنوية':'Annual leave',sick:lang==='ar'?'إجازة مرضية':'Sick leave',unpaid:lang==='ar'?'إجازة بدون أجر':'Unpaid leave',swap:lang==='ar'?'تبديل إجازة أسبوعية':'Swapped day off'};return {key:r.type==='swap'?'off':'leave',label:labels[r.type]}}if(Number(p.off_day)===new Date(date+'T12:00:00').getDay())return {key:'off',label:lang==='ar'?'إجازة أسبوعية':'Weekly off'};return {key:'work',label:lang==='ar'?'عمل':'Working'}};
 const labels=dates.map(d=>new Date(d+'T12:00:00').toLocaleDateString(lang==='ar'?'ar-EG':'en-GB',{weekday:'long',day:'2-digit',month:'short',year:'numeric'}));
 const rows=people.map(p=>'<tr><th>'+esc(p.full_name)+'</th>'+dates.map(d=>{const v=status(p,d);return '<td><span class="schedule-status '+v.key+'">'+v.label+'</span></td>'}).join('')+'</tr>').join('');
 return '<section class="report-card weekly-schedule-card"><button type="button" data-a="downloadWeeklySchedule">⬇ '+(lang==='ar'?'تحميل جدول العمل الأسبوعي PDF':'Download weekly schedule PDF')+'</button><h3>'+(lang==='ar'?'جدول العمل الأسبوعي':'Weekly work schedule')+' · '+dates[0]+' — '+dates[6]+'</h3><p class="schedule-legend"><span class="work">● '+(lang==='ar'?'عمل':'Working')+'</span> <span class="off">● '+(lang==='ar'?'إجازة أسبوعية / تبديل':'Weekly off / swap')+'</span> <span class="leave">● '+(lang==='ar'?'إجازة سنوية أو مرضية أو بدون أجر':'Annual, sick or unpaid leave')+'</span></p><div class="schedule-table-wrap"><table class="schedule-table"><thead><tr><th>'+(lang==='ar'?'الموظف':'Employee')+'</th>'+labels.map(x=>'<th>'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+(rows||'<tr><td colspan="8">'+L('none')+'</td></tr>')+'</tbody></table></div><p>'+(lang==='ar'?'يتم تحديث الجدول تلقائياً عند تغيير بيانات الموظفين أو الإجازات المعتمدة.':'Automatically refreshed when employee schedules or approved leave requests change.')+'</p><style>.weekly-schedule-card .schedule-table-wrap{overflow-x:auto}.weekly-schedule-card .schedule-table{width:100%;border-collapse:collapse;min-width:900px;font-size:12px}.weekly-schedule-card .schedule-table th,.weekly-schedule-card .schedule-table td{padding:9px 7px;border-bottom:1px solid #ead7d3;text-align:center;white-space:nowrap}.weekly-schedule-card .schedule-table th:first-child{text-align:start;position:sticky;inset-inline-start:0;background:#faf5f3}.weekly-schedule-card .schedule-status{display:inline-block;border-radius:8px;padding:5px 7px;font-size:11px;font-weight:700}.weekly-schedule-card .schedule-status.work{background:#e8f4eb;color:#24633b}.weekly-schedule-card .schedule-status.off{background:#fff0e9;color:#9c422b}.weekly-schedule-card .schedule-status.leave{background:#eaf2fa;color:#285d89}.weekly-schedule-card .schedule-legend{display:flex;flex-wrap:wrap;gap:14px;font-size:12px}</style></section>';
}
function downloadWeeklyScheduleReport(){
 const selected=new Date(rp.d+'T12:00:00'),start=new Date(selected);start.setDate(start.getDate()-start.getDay());
 const dates=Array.from({length:7},(_,i)=>{const d=new Date(start);d.setDate(start.getDate()+i);return d.toISOString().slice(0,10)});
 const ar=lang==='ar',people=staff().filter(isWeeklyScheduleEmployee).slice().sort((a,b)=>String(a.full_name).localeCompare(String(b.full_name))),approved=(D.reqs||[]).filter(r=>r.status==='Approved'&&['annual','sick','unpaid','swap'].includes(r.type));
 const w=ar?{title:'جدول العمل الأسبوعي',employee:'الموظف',workdays:'أيام العمل',working:'عمل',off:'إجازة أسبوعية',swap:'إجازة أسبوعية / تبديل',annual:'إجازة سنوية',sick:'إجازة مرضية',unpaid:'إجازة بدون أجر',legend:'دليل الحالات',week:'الأسبوع',generated:'تاريخ الإنشاء',total:'الإجمالي',workTotal:'أيام العمل',offTotal:'الإجازة الأسبوعية',annualTotal:'الإجازة السنوية',sickTotal:'الإجازة المرضية',unpaidTotal:'إجازة بدون أجر'}:{title:'Weekly Work Schedule',employee:'Employee',workdays:'Work days',working:'Working',off:'Weekly off',swap:'Weekly off / swap',annual:'Annual leave',sick:'Sick leave',unpaid:'Unpaid leave',legend:'Legend',week:'Week',generated:'Generated',total:'TOTAL',workTotal:'Working days',offTotal:'Weekly off',annualTotal:'Annual leave',sickTotal:'Sick leave',unpaidTotal:'Unpaid leave'};
 const range=r=>{const from=String(r.start_date||'').slice(0,10);let to=String(r.to_date||'').slice(0,10);if(!to&&from&&r.type!=='swap'){const d=new Date(from+'T12:00:00');d.setDate(d.getDate()+Math.max(0,Math.ceil(Number(r.amount)||1)-1));to=d.toISOString().slice(0,10)}return {from,to:to||from}};
 const status=(p,date)=>{const r=approved.find(x=>x.user_id===p.id&&(x.type==='swap'?String(x.new_date||x.to_date||x.start_date||'').slice(0,10)===date:(range(x).from&&date>=range(x).from&&date<=range(x).to)));if(r)return r.type==='swap'?'swap':r.type;return Number(p.off_day)===new Date(date+'T12:00:00').getDay()?'off':'working'};
 const label=k=>w[k]||k,days=dates.map(d=>new Date(d+'T12:00:00').toLocaleDateString(ar?'ar-EG':'en-GB',{weekday:'short',day:'2-digit',month:'short'}));
 const rows=people.map(p=>({name:p.full_name,states:dates.map(d=>status(p,d))}));
 const pageW=1600,pageH=1131,left=20,tableY=225,rowH=66,cols=[200,...Array(7).fill(165),205],maxRows=9;
 const pages=[];for(let i=0;i<Math.max(1,rows.length);i+=maxRows)pages.push(rows.slice(i,i+maxRows));
 let totals={working:0,off:0,annual:0,sick:0,unpaid:0};rows.forEach(r=>r.states.forEach(k=>{if(k==='swap')totals.off++;else if(totals[k]!==undefined)totals[k]++}));
 const renderPage=(pageRows,pageIndex)=>{const c=document.createElement('canvas');c.width=pageW;c.height=pageH;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,pageW,pageH);g.fillStyle='#311310';g.fillRect(0,0,pageW,170);g.fillStyle='#fff';g.textAlign=ar?'right':'left';g.direction=ar?'rtl':'ltr';g.font='bold 46px Arial';g.fillText('KUBU | '+w.title,ar?pageW-42:42,70);g.font='22px Arial';g.fillText(w.week+': '+dates[0]+' — '+dates[6]+'     '+w.generated+': '+new Date().toLocaleDateString(ar?'ar-EG':'en-GB'),ar?pageW-42:42,122);
 g.fillStyle='#d93a34';g.fillRect(left,tableY,pageW-left*2,54);g.fillStyle='#fff';g.font='bold 19px Arial';g.textAlign='center';g.direction='ltr';let x=left;[w.employee,...days,w.workdays].forEach((h,i)=>{g.fillText(h,x+cols[i]/2,tableY+34,cols[i]-8);x+=cols[i]});
 pageRows.forEach((r,i)=>{const y=tableY+54+i*rowH;if(i%2===0){g.fillStyle='#faf5f3';g.fillRect(left,y,pageW-left*2,rowH)}let xx=left;g.fillStyle='#2b1e1b';g.font='bold 18px Arial';g.textAlign=ar?'right':'left';g.direction=ar?'rtl':'ltr';g.fillText(String(r.name||''),ar?xx+cols[0]-12:xx+12,y+40,cols[0]-24);xx+=cols[0];r.states.forEach(k=>{g.fillStyle=k==='working'?'#24633b':k==='off'||k==='swap'?'#9c422b':'#285d89';g.font='bold 16px Arial';g.textAlign='center';g.direction='ltr';g.fillText(label(k),xx+cols[1]/2,y+40,cols[1]-8);xx+=cols[1]});g.fillStyle='#2b1e1b';g.font='bold 19px Arial';g.textAlign='center';g.fillText(String(r.states.filter(k=>k==='working').length),xx+cols[8]/2,y+40)});
 if(pageIndex===pages.length-1){const y=tableY+54+pageRows.length*rowH+42;g.fillStyle='#311310';g.font='bold 18px Arial';g.textAlign=ar?'right':'left';g.direction=ar?'rtl':'ltr';g.fillText(w.legend+': '+[label('working'),label('off'),label('annual'),label('sick'),label('unpaid')].join('  •  '),ar?pageW-30:30,y);g.font='17px Arial';g.fillText(w.total+':  '+w.workTotal+': '+totals.working+'  |  '+w.offTotal+': '+totals.off+'  |  '+w.annualTotal+': '+totals.annual+'  |  '+w.sickTotal+': '+totals.sick+'  |  '+w.unpaidTotal+': '+totals.unpaid,ar?pageW-30:30,y+38)}
 return c};
 const load=()=>new Promise((resolve,reject)=>{if(window.jspdf?.jsPDF)return resolve();const el=document.createElement('script');el.src='https://cdn.jsdelivr.net/npm/jspdf@2.5.2/dist/jspdf.umd.min.js';el.onload=()=>window.jspdf?.jsPDF?resolve():reject(new Error('PDF library unavailable'));el.onerror=()=>reject(new Error('Could not load PDF generator'));document.head.appendChild(el)});
 load().then(()=>{const {jsPDF}=window.jspdf,doc=new jsPDF({orientation:'landscape',unit:'mm',format:'a4'});pages.forEach((part,i)=>{if(i)doc.addPage();doc.addImage(renderPage(part,i).toDataURL('image/png'),'PNG',0,0,doc.internal.pageSize.getWidth(),doc.internal.pageSize.getHeight())});doc.save('KUBU-Weekly-Work-Schedule-'+dates[0]+(ar?'-AR':'-EN')+'.pdf')}).catch(e=>{alert(ar?'تعذر إنشاء ملف PDF. يرجى التحقق من اتصال الإنترنت والمحاولة مرة أخرى.':'Could not create the PDF. Please check your internet connection and try again.');console.error(e)});
}
function reports(){
 const d=new Date(rp.d+'T12:00:00'),iso=x=>x.toISOString().slice(0,10);let a=rp.d,b=rp.d;
 if(rp.p==='week'){d.setDate(d.getDate()-((d.getDay()+6)%7));a=iso(d);d.setDate(d.getDate()+6);b=iso(d)}
 if(rp.p==='month'){a=rp.d.slice(0,7)+'-01';b=rp.d.slice(0,7)+'-31'}
 if(rp.p==='year'){a=rp.d.slice(0,4)+'-01-01';b=rp.d.slice(0,4)+'-12-31'}
 const inR=x=>String(x||'').slice(0,10)>=a&&String(x||'').slice(0,10)<=b;
 const n=v=>Number(v)||0,fmt=v=>new Intl.NumberFormat(lang==='ar'?'ar-EG':'en-EG',{maximumFractionDigits:2}).format(v||0),money=v=>fmt(v)+' EGP';
 const people=staff(),adj=D.adj.filter(x=>inR(x.date)),req=D.reqs.filter(x=>inR(x.start_date));
 const sum=(arr,k)=>arr.filter(x=>x.kind===k&&!(k==='bonus'&&x.paid_already)).reduce((v,x)=>v+n(x.amount),0);
 const approved=req.filter(x=>x.status==='Approved'),pending=req.filter(x=>x.status==='Pending');
 
 const by=people.map(p=>{
  const pa=adj.filter(x=>x.user_id===p.id),pr=req.filter(x=>x.user_id===p.id),lines=(D.reportSlips?.[p.id]||[]);
  const total=lines.reduce((v,x)=>v+n(x.value),0);
  const amt=k=>sum(pa.filter(x=>x.user_id===p.id),k);
  return {p:{...p,salary:n(lines.find(x=>x.item==='base')?.value??effectiveSalary(p,rp.d.slice(0,7)))},pa,pr,total,bonus:amt('bonus'),deduction:amt('deduction')+amt('delay'),overtime:amt('overtime'),loans:amt('loan'),late:pa.filter(x=>x.kind==='delay').reduce((v,x)=>v+n(x.hours),0),annual:pr.filter(x=>x.type==='annual'&&x.status==='Approved').reduce((v,x)=>v+n(x.amount),0),sick:pr.filter(x=>x.type==='sick'&&x.status==='Approved').reduce((v,x)=>v+n(x.amount),0)};
 });
 const kpi=(label,value,sub,icon)=>'<div class="report-kpi"><span>'+icon+'</span><small>'+label+'</small><strong>'+value+'</strong><em>'+sub+'</em></div>';
 const card=(title,body)=>'<section class="report-card"><h3>'+title+'</h3>'+body+'</section>';
 const row=(label,value)=>'<div class="report-row"><span>'+label+'</span><b>'+value+'</b></div>';
 const breakdown=by.map(x=>'<details class="report-employee"><summary><b>'+esc(x.p.full_name)+'</b><span>'+money(x.total)+'</span></summary><div class="report-employee-body">'+row(L('base'),money(x.p.salary))+row(L('bonus'),money(x.bonus))+row(L('deduction'),money(x.deduction))+row(L('overtime'),money(x.overtime))+row(L('loan'),money(x.loans))+row(lang==='ar'?'ساعات التأخير':'Late hours',fmt(x.late)+' h')+row(lang==='ar'?'إجازات سنوية':'Annual leave',fmt(x.annual)+' days')+row(lang==='ar'?'إجازات مرضية':'Sick leave',fmt(x.sick)+' days')+'</div></details>').join('');
 const totalNet=by.reduce((v,x)=>v+x.total,0),bonus=sum(adj,'bonus'),deduction=sum(adj,'deduction')+sum(adj,'delay'),overtime=sum(adj,'overtime');
 const requests='<div class="report-row"><span>'+L('Pending')+'</span><b>'+pending.length+'</b></div>'+['Approved','Rejected','Pending'].map(st=>'<div class="report-row"><span>'+L(st)+'</span><b>'+req.filter(x=>x.status===st).length+'</b></div>').join('');
 const adjSummary=['bonus','deduction','delay','overtime'].map(k=>row(L(k),money(sum(adj,k)))).join('');
 const period=sel('p',['day','week','month','year'].map(k=>[k,L(k)]),rp.p,'data-c="p"')+'<label>'+L('date')+'<input type="date" data-c="d" value="'+rp.d+'"></label>';
 return '<div class="reports-dashboard"><section class="report-filter"><h2>'+(lang==='ar'?'لوحة التقارير':'Reports dashboard')+'</h2>'+period+'<small>'+a+' → '+b+'</small>'+(rp.p==='month'?'<button type="button" data-a="downloadPayroll">⬇ Download monthly payroll report</button>':'')+'<button type="button" data-a="toggleWeeklySchedule">📅 '+(lang==='ar'?'جدول العمل الأسبوعي':'Weekly work schedule')+'</button>'+'</section><div class="report-kpi-grid">'+kpi(lang==='ar'?'إجمالي صافي المرتبات':'Total net payroll',money(totalNet),people.length+' '+(lang==='ar'?'موظف':'employees'),'💰')+kpi(L('bonus'),money(bonus),lang==='ar'?'إجمالي المكافآت':'Total bonuses','🎁')+kpi(L('deduction'),money(deduction),lang==='ar'?'الخصومات والتأخيرات':'Deductions and lateness','➖')+kpi(L('overtime'),money(overtime),lang==='ar'?'الإضافي':'Extra hours','⏱️')+'</div>'+(rp.schedule?weeklyScheduleCard(rp.d,people,D.reqs||[]):'')+card(lang==='ar'?'ملخص التعديلات':'Adjustment summary',adjSummary)+card(lang==='ar'?'الطلبات والإجازات':'Requests and leave',requests)+card(lang==='ar'?'تفاصيل كل موظف':'Employee payroll breakdown',breakdown||'<p>'+L('none')+'</p>')+'</div>';
}

const KUBU_PUSH_VAPID_PUBLIC_KEY='BIFCfL9gL932uUZpd2XfAHblEAtTiKGOMhxHkd2uDxzsAkHNifbfd7DQHaFvppNR+W3oXh57yROteHdU43mTDAo=';
function pushApplicationKey(value){const padding='='.repeat((4-value.length%4)%4),raw=atob((value+padding).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from(raw,c=>c.charCodeAt(0));}
async function enablePush(){
 if(!('serviceWorker' in navigator)||!('PushManager' in window)||!('Notification' in window))throw new Error(lang==='ar'?'هذا المتصفح لا يدعم إشعارات الجهاز.':'This browser does not support push notifications.');
 let permission=Notification.permission;
 if(permission==='default')permission=await Notification.requestPermission();
 if(permission!=='granted')throw new Error(lang==='ar'?'يرجى السماح بالإشعارات من إعدادات المتصفح.':'Please allow notifications in your browser settings.');
 const registration=await navigator.serviceWorker.register('/sw.js',{scope:'/'});
 await navigator.serviceWorker.ready;
 let subscription=await registration.pushManager.getSubscription();
 if(!subscription)subscription=await registration.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:pushApplicationKey(KUBU_PUSH_VAPID_PUBLIC_KEY)});
 const json=subscription.toJSON(),keys=json.keys||{};
 if(!json.endpoint||!keys.p256dh||!keys.auth)throw new Error('The browser returned an incomplete push subscription.');
 await q(sb.from('employee_push_subscriptions').upsert({user_id:me.id,endpoint:json.endpoint,p256dh:keys.p256dh,auth:keys.auth,user_agent:navigator.userAgent,enabled:true,updated_at:new Date().toISOString()},{onConflict:'endpoint'}));
}
async function disablePush(){
 if(!('serviceWorker' in navigator))return;
 const registration=await navigator.serviceWorker.getRegistration('/');
 const subscription=registration?await registration.pushManager.getSubscription():null;
 if(subscription){const endpoint=subscription.endpoint;await q(sb.from('employee_push_subscriptions').delete().eq('endpoint',endpoint).eq('user_id',me.id));await subscription.unsubscribe();}
}

function account(){
 return `<section><h3>🔔 ${lang==='ar'?'إشعارات الجهاز':'Device notifications'}</h3><p>${L('pushHelp')}</p><button type="button" data-a="enablePush">${L('enablePush')}</button><button type="button" data-a="disablePush">${L('disablePush')}</button></section><form data-f="password">${inp('pw','newPass','password','','minlength="8" required')}<button>${L('change')}</button></form>`+(me.is_manager?`${btn('backup','backup')}<h2>${L('history')}</h2>`+(D.log||[]).map(l=>{const n=l.new_row||l.old_row,o=l.old_row||{};const diff=Object.keys(n).filter(k=>String(n[k])!==String(o[k])).map(k=>`${k}: ${l.old_row&&l.new_row?o[k]+' → ':''}${n[k]}`).filter(s=>!/(^|_)id:|lines|_by|_at/.test(s));return `<section><bdi dir="ltr">${l.done_at.slice(0,16).replace('T',' ')} UTC · ${esc(person(l.done_by).full_name)} · ${l.table_name} ${l.action} · ${esc(person(n.user_id||n.id).full_name)}<br>${esc(diff.join(', '))}</bdi></section>`}).join(''):'');
}
function fields(){const f=document.querySelector('[data-f=ask]');if(!f)return;const t=f.type.value;f.querySelectorAll('[data-for]').forEach(e=>{const on=e.dataset.for.split(' ').includes(t);e.hidden=!on;e.querySelector('input').disabled=!on})}
function adjustFields(form){
 const kind=form.elements.kind.value;
 form.querySelectorAll('[data-adjust-for]').forEach(el=>{
  const key=el.dataset.adjustFor,show=key==='other'?!['overtime','bonus','delay','deduction'].includes(kind):key===kind;
  el.hidden=!show;el.querySelectorAll('input,select').forEach(i=>i.disabled=!show);
 });
 const hours=Number(form.elements.hours?.value)||0,effectiveMonth=(form.elements.date?.value||today()).slice(0,7),personSalary=effectiveSalary(person(form.dataset.id),effectiveMonth),rate=personSalary/100;
 if(form.elements.hourly_rate)form.elements.hourly_rate.value=rate.toFixed(2);
 const out=form.querySelector('[data-overtime-total]');
 if(out)out.textContent=(hours*rate).toLocaleString(lang==='ar'?'ar-EG':'en-EG',{maximumFractionDigits:2})+' EGP';
 const id=form.dataset.id,personRow=person(id),date=form.elements.date?.value||today(),monthKey=date.slice(0,7);
 const prior=(D.adj||[]).filter(a=>a.user_id===id&&a.kind==='delay'&&String(a.date).slice(0,7)===monthKey&&a.date<=date&&Number(a.hours)<=1&&Number(a.amount)<=0.01).reduce((n,a)=>n+(Number(a.hours)||0),0);
 const remaining=Math.max(0,4-prior),lateHours=Number(form.elements.hours?.value)||0;
 const lateOut=form.querySelector('[data-late-preview]');
 if(lateOut){const free=lateHours<=1&&lateHours<=remaining,full=lateHours>2;lateOut.textContent=(L('freeHoursLeft')+': '+remaining.toFixed(2)+' h. ')+(lateHours>0?(free?L('lateRuleFree'):(full?L('lateRuleFull'):L('lateRuleHalf'))):'');}
 const days=Number(form.elements.deduction_days?.value)||0,disc=form.querySelector('[data-deduction-preview]');
 if(disc)disc.textContent=L('dayDeduction')+': '+Math.round(personSalary/30*days)+' EGP';
}
function render(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 const sw=`<button type="button" data-a="lang">${lang==='ar'?'English':'العربية'}</button>`;
 if(!me){$('app').innerHTML=sw+`<form data-f="login">${inp('u','user','text','','required autocapitalize="none" autocomplete="username"')}${inp('p','pass','password','','required autocomplete="current-password"')}<button>${L('in')}</button></form>`;return}
 const tabs=me.is_manager?['dashboard','home','managerNotifications','pay','staff','history','reports','account']:['home','pay','history','account'];
 $('app').innerHTML=sw+btn('out','out')+`<p><b>${esc(me.full_name)}</b></p><nav>${tabs.map(t=>`<button data-a="tab" data-x="${t}" class="${t===tab?'on':''}">${L(t==='history'?'histTab':t==='dashboard'?'dashboard':t)}${t==='managerNotifications'&&(D.managerNotifications||[]).some(n=>!n.read_at)?' ('+(D.managerNotifications||[]).filter(n=>!n.read_at).length+')':''}</button>`).join('')}</nav>`+({dashboard,home,managerNotifications,pay,staff:staffTab,history:historyTab,reports,account})[tab]();
 fields();
 const af=document.querySelector('form[data-f=adjust]');if(af)adjustFields(af);
}
function save(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click()}
function download(id){
 const p=person(id),closed=D.closed.find(c=>c.user_id===id&&String(c.month).slice(0,7)===month),lines=closed?.lines||slips[id]||[];
 const money=v=>new Intl.NumberFormat(lang==='ar'?'ar-EG':'en-EG',{maximumFractionDigits:2}).format(Number(v)||0)+' EGP';
 const [payYear,payMonth]=month.split('-').map(Number),paymentMonth=new Date(payYear,payMonth,1),paymentDate=new Date(paymentMonth.getFullYear(),paymentMonth.getMonth(),Math.min(Number(p.pay_day)||1,new Date(paymentMonth.getFullYear(),paymentMonth.getMonth()+1,0).getDate())).toLocaleDateString(lang==='ar'?'ar-EG':'en-GB',{day:'numeric',month:'long',year:'numeric'});
 const title='KUBU · '+p.full_name+' · '+month,meta=[p.job_title||'',(lang==='ar'?'تاريخ الصرف':'Payment date')+': '+paymentDate,(lang==='ar'?'الحالة':'Status')+': '+(closed?(closed.paid_at?(lang==='ar'?'تم الصرف':'Paid'):(lang==='ar'?'مغلق':'Closed')):(lang==='ar'?'مفتوح':'Open'))];
 const earningEntries=lines.filter(l=>Number(l.value)>0).map(l=>({label:L(l.item)+(l.detail?moneyDetail(l.item,l.detail):''),value:Number(l.value)||0}));
 const deductionEntries=lines.filter(l=>Number(l.value)<0).map(l=>({label:L(l.item)+(l.detail?moneyDetail(l.item,l.detail):''),value:Math.abs(Number(l.value)||0)}));
 const entries=[{label:L('earnings'),section:true},...earningEntries,{label:L('totalEarnings'),value:earningEntries.reduce((n,x)=>n+x.value,0),total:true},{label:L('deductions'),section:true},...(deductionEntries.length?deductionEntries:[{label:L('noDeductions'),value:0}]),{label:L('totalDeductions'),value:deductionEntries.reduce((n,x)=>n+x.value,0),total:true}];
 const totalEarned=earningEntries.reduce((n,x)=>n+x.value,0),totalDeductions=deductionEntries.reduce((n,x)=>n+x.value,0),net=totalEarned-totalDeductions;
 const width=1200,pad=72,lineH=48,wrap=(ctx,text,max)=>{const words=String(text??'').split(/\s+/),out=[];let line='';for(const w of words){const test=line?line+' '+w:w;if(ctx.measureText(test).width>max&&line){out.push(line);line=w}else line=test}if(line)out.push(line);return out};
 const c=document.createElement('canvas'),g=c.getContext('2d');g.font='28px Arial';
 const prepared=entries.map(x=>({label:wrap(g,x.label,760),value:x.value,section:x.section,total:x.total}));
 const contentStart=235+55+meta.length*42+18+48;
 const contentHeight=prepared.reduce((v,x)=>v+(x.section?48:Math.max(1,x.label.length)*lineH+52),0);
 const height=contentStart+contentHeight+150;
 c.width=width;c.height=height;g.fillStyle='#fff';g.fillRect(0,0,width,height);
 g.fillStyle='#c9342e';g.fillRect(0,0,width,170);g.fillStyle='#fff';g.font='bold 64px Arial';g.textAlign='center';g.fillText('KUBU',width/2,78);g.font='bold 34px Arial';g.fillText(lang==='ar'?'قسيمة المرتب':'EMPLOYEE PAYSLIP',width/2,132);
 let y=235;g.textAlign=lang==='ar'?'right':'left';g.direction=lang==='ar'?'rtl':'ltr';g.fillStyle='#321b18';g.font='bold 36px Arial';g.fillText(title,lang==='ar'?width-pad:pad,y);y+=55;g.font='26px Arial';meta.forEach(t=>{g.fillText(t,lang==='ar'?width-pad:pad,y);y+=42});
 y+=18;g.strokeStyle='#ead7d3';g.lineWidth=2;g.beginPath();g.moveTo(pad,y);g.lineTo(width-pad,y);g.stroke();y+=48;
 prepared.forEach(x=>{if(x.section){g.fillStyle='#f8efec';g.fillRect(pad,y-30,width-pad*2,52);g.fillStyle='#9f211d';g.font='bold 28px Arial';g.textAlign=lang==='ar'?'right':'left';g.direction=lang==='ar'?'rtl':'ltr';g.fillText(x.label[0],lang==='ar'?width-pad-12:pad+12,y+5);y+=48;return;}g.fillStyle='#594743';g.font='27px Arial';g.textAlign=lang==='ar'?'right':'left';g.direction=lang==='ar'?'rtl':'ltr';x.label.forEach(t=>{g.fillText(t,lang==='ar'?width-pad:pad,y);y+=lineH});g.fillStyle='#321b18';g.font='bold 28px Arial';g.textAlign=lang==='ar'?'left':'right';g.direction='ltr';g.fillText(money(x.value),lang==='ar'?pad:width-pad,y-lineH);g.textAlign=lang==='ar'?'right':'left';g.direction=lang==='ar'?'rtl':'ltr';y+=24;g.strokeStyle='#eee2df';g.beginPath();g.moveTo(pad,y);g.lineTo(width-pad,y);g.stroke();y+=28});
 g.fillStyle='#eaf5ed';g.fillRect(0,y,width,100);g.fillStyle='#205c39';g.font='bold 38px Arial';g.textAlign=lang==='ar'?'right':'left';g.direction=lang==='ar'?'rtl':'ltr';g.fillText((lang==='ar'?'صافي المرتب':'NET PAY'),lang==='ar'?width-pad:pad,y+64);g.textAlign=lang==='ar'?'left':'right';g.direction='ltr';g.fillText(money(net),lang==='ar'?pad:width-pad,y+64);
 c.toBlob(b=>save(b,'KUBU-payslip-'+p.username+'-'+month+'.png'),'image/png');
}
async function upload(file){
 const img=await createImageBitmap(file),k=Math.min(1,1600/Math.max(img.width,img.height)),c=document.createElement('canvas');
 c.width=img.width*k;c.height=img.height*k;c.getContext('2d').drawImage(img,0,0,c.width,c.height);
 const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.8)),path=`${me.id}/${Date.now()}.jpg`;
 await q(sb.storage.from('reports').upload(path,blob,{contentType:'image/jpeg'}));return path;
}
let busy=false;
async function run(fn){
 if(busy)return;busy=true;
 const root=$('app');if(root)root.setAttribute('aria-busy','true');
 say('');
 try{const m=await fn();await load();if(m)say(m)}
 catch(e){say(/Invalid login/.test(e.message)?'bad':(e?.message||'Something went wrong. Please try again.'));const msg=$('msg');if(msg)msg.dataset.state='error'}
 finally{busy=false;const current=$('app');if(current)current.removeAttribute('aria-busy')}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-a]');if(!b)return;const {a,id,x}=b.dataset;
 if(a==='revoke'&&!confirm(lang==='ar'?'هل أنت متأكد من إلغاء الموافقة على هذه السلفة؟':'Revoke approval for this loan request?'))return;
 if(a==='lang'){lang=lang==='ar'?'en':'ar';localStorage.lang=lang;return render()}
 if(a==='selectEmployee'){pUser=id;return run(async()=>{})}
 if(a==='staffFilter'){staffStatus=x;return render()}
 if(a==='enablePush')return run(async()=>{await enablePush();return L('pushEnabled')});
 if(a==='disablePush')return run(async()=>{await disablePush();return L('pushDisabled')});
 if(a==='dl')return download(id);
 if(a==='downloadPayroll')return downloadPayrollReport();
 if(a==='downloadWeeklySchedule')return downloadWeeklyScheduleReport();
 if(a==='toggleWeeklySchedule'){rp.schedule=!rp.schedule;return render()}
 if(a==='report'){const w=open();return q(sb.storage.from('reports').createSignedUrl(D.reqs.find(r=>r.id==id).report_path,60)).then(d=>w.location=d.signedUrl).catch(e=>say(e.message))}
 if((a==='del'||a==='month')&&!confirm(L('sure')))return;

 run(async()=>{
  if(a==='tab')tab=x;
  if(a==='requestView')requestView=x;
  if(a==='out'){await sb.auth.signOut();tab='home'}
  if(a==='decide'){const form=b.closest('form[data-f=decision]'),comment=form?.elements.comment?.value||'',amount=form?.elements.approved_amount?.value;await q(sb.rpc('decide_request',{p_id:+id,p_status:x,p_new_date:null,p_new_amount:amount?Number(amount):null,p_comment:comment}));}
  if(a==='seen')await q(sb.rpc('mark_request_seen',{p_id:+id}));

  if(a==='cancelApproved'){if(!confirm(L('cancelConfirm')))return;const comment=prompt(lang==='ar'?'سبب الإلغاء (اختياري)':'Cancellation reason (optional)')||null;await q(sb.rpc('cancel_approved_request',{p_id:+id,p_comment:comment}));}
  if(a==='reply')await q(sb.rpc('reply_request',{p_id:+id,p_accept:x==='1'}));
  if(a==='ack')await q(sb.rpc('ack_off_notice'));
  if(a==='notificationRead')await q(sb.from('employee_notifications').update({read_at:new Date().toISOString()}).eq('id',id).eq('employee_id',me.id).is('read_at',null));
  if(a==='notificationsReadAll')await q(sb.from('employee_notifications').update({read_at:new Date().toISOString()}).eq('employee_id',me.id).is('read_at',null));
  if(a==='managerNotificationRead')await q(sb.from('manager_notifications').update({read_at:new Date().toISOString()}).eq('id',id).eq('manager_id',me.id).is('read_at',null));
  if(a==='managerNotificationsReadAll')await q(sb.from('manager_notifications').update({read_at:new Date().toISOString()}).eq('manager_id',me.id).is('read_at',null));
  if(a==='del')await q(sb.from('adjustments').delete().eq('id',id));
  if(a==='month')await q(sb.rpc(x,{p_user:id,p_month:month+'-01'}));
  if(a==='backup'){const out={};for(const t of ['profiles','requests','adjustments','salary_changes','closed_months','audit_log','legacy_import_batches','legacy_employee_rows','legacy_daily_updates','legacy_monthly_snapshots']){out[t]=[];for(let i=0;;i+=1000){const d=await q(sb.from(t).select('*').range(i,i+999));out[t].push(...d);if(d.length<1000)break}}
   save(new Blob([JSON.stringify(out,null,1)],{type:'application/json'}),`kubu-backup-${today()}.json`)}
 });
});
document.addEventListener('submit',e=>{
 e.preventDefault();const form=e.target,{f,id}=form.dataset,v=Object.fromEntries(new FormData(form));
 run(async()=>{
  if(f==='login')await q(sb.auth.signInWithPassword({email:v.u.trim().toLowerCase()+'@kubu.example',password:v.p}));
  if(f==='ask'){const path=v.file&&v.file.size?await upload(v.file):null;
   await q(sb.rpc('submit_request',{p_type:v.type,p_date:v.date||today(),p_amount:+(v.type==='late'?v.hours:v.type==='loan'?v.money:v.type==='swap'?1:v.days),p_to:v.to||null,p_report:path}))}
  if(f==='propose')await q(sb.rpc('decide_request',{p_id:+id,p_status:'Proposed',p_new_date:v.date,p_new_amount:v.n?+v.n:null,p_comment:v.comment||null}));
  if(f==='adjust'){
   const employee=D.people.find(p=>p.id===id);
   
   const kind=v.kind,overtime=kind==='overtime',late=kind==='delay',disciplinary=kind==='deduction',loan=kind==='loan';
   let amount=overtime?Number(v.hours)*Number(v.hourly_rate):Number(v.amount);
   const prior=(D.adj||[]).filter(a=>a.user_id===id&&a.kind==='delay'&&String(a.date).slice(0,7)===String(v.date).slice(0,7)&&a.date<=v.date&&Number(a.hours)<=1&&Number(a.amount)<=0.01).reduce((n,a)=>n+(Number(a.hours)||0),0);
   if(late){const h=Number(v.hours),remaining=Math.max(0,4-prior);if(![0.5,1,1.5,2,2.5].includes(h))throw new Error('Choose a valid late-arrival duration.');const free=h<=1&&h<=remaining;amount=free?0.01:Math.round(effectiveSalary(employee,String(v.date).slice(0,7))/30*(h>2?1:0.5));}
   if(disciplinary){const days=Number(v.deduction_days);if(![0.5,1,2,3,4,5].includes(days))throw new Error('Choose a valid disciplinary deduction.');amount=Math.round(effectiveSalary(employee,String(v.date).slice(0,7))/30*days);}
   if(!Number.isFinite(amount)||amount<=0)throw new Error('Enter valid payroll values.');
   await q(sb.from('adjustments').insert({user_id:id,date:v.date,kind,amount,reason:v.reason||(loan?'Manager-added loan':overtime?'Overtime':late?'Late arrival':'Disciplinary deduction'),hours:(overtime||late)?Number(v.hours):null,hourly_rate:overtime?effectiveSalary(employee,String(v.date).slice(0,7))/100:null,deduction_days:disciplinary?Number(v.deduction_days):null,paid_already:kind==='bonus'&&v.paid_already==='true'}));
  }
  if(f==='createRole'){const name=String(v.name||'').trim().replace(/\s+/g,' ');if(!name)throw new Error('Enter a role name.');if((D.roles||[]).some(r=>r.name.toLowerCase()===name.toLowerCase()))throw new Error(L('roleExists'));await q(sb.from('job_roles').insert({name,created_by:me.id}));return L('roleSaved');}
  if(f==='staff'){const old=person(id),year=+today().slice(0,4),reset=+old.used_before_year!==year;const updates={full_name:String(v.full_name||old.full_name).trim(),job_title:String(v.job_title||old.job_title||'').trim(),annual_days:Number(v.annual_days??old.annual_days),annual_used_before:reset?0:Number(v.annual_used_before??old.annual_used_before),sick_used_before:reset?0:Number(v.sick_used_before??old.sick_used_before),pay_day:Number(v.pay_day??old.pay_day),off_day:Number(v.off_day??old.off_day),used_before_year:year,off_notice:Number(v.off_day??old.off_day)!==Number(old.off_day)||!!old.off_notice,active:old.active};if(!updates.full_name||!updates.job_title)throw new Error('Employee name and role are required.');if(!Number.isFinite(updates.annual_days)||updates.annual_days<0||!Number.isFinite(updates.pay_day)||updates.pay_day<1||updates.pay_day>31)throw new Error('Check the employee leave allowance and payment day.');await q(sb.from('profiles').update(updates).eq('id',id).select().single())}
  if(f==='createEmployee'){
   const startDate=String(v.start_date||'');
   if(!/^\d{4}-\d{2}-\d{2}$/.test(startDate)||Number.isNaN(Date.parse(startDate))||new Date(startDate+'T00:00:00Z').toISOString().slice(0,10)!==startDate)throw new Error('Enter a valid employment start date.');
   const {data,error}=await sb.functions.invoke('manage-employee',{body:{action:'create',username:v.username,full_name:v.full_name,job_title:v.job_title,password:v.password,salary:Number(v.salary),pay_day:Number(v.pay_day||1),annual_days:Number(v.annual_days||15),off_day:Number(v.off_day??5),start_date:startDate}});
   if(error){
    let detail=error.message||'Employee creation failed.';
    try{const payload=await error.context.clone().json();if(payload?.error)detail=payload.error}catch{}
    throw new Error(detail);
   }
   if(data?.error)throw new Error(data.error);
   await load();say(L('staffCreateSuccess'));return;
  }
  if(f==='reactivateEmployee'){
   const start=String(v.start_date||'');if(!/^\d{4}-\d{2}-\d{2}$/.test(start))throw new Error('Enter a valid new employment start date.');
   const employee=person(id);if(employee.active)throw new Error('This employee is already active.');
   await q(sb.from('employee_employment_periods').insert({user_id:id,start_date:start,created_by:me.id}));
   await q(sb.from('profiles').update({active:true,employment_end_date:null,termination_reason:null}).eq('id',id));
   await load();say(L('staffReactivateSuccess'));return;
  }
  if(f==='terminateEmployee'){
   if(!confirm(lang==='ar'?'هل أنت متأكد من إنهاء خدمة هذا الموظف؟ سيتم إيقاف حسابه مع الاحتفاظ بسجلاته.':'Terminate this employee? Their login will be disabled and historical records retained.'))return;
   const {data,error}=await sb.functions.invoke('manage-employee',{body:{action:'terminate',employee_id:id,termination_date:v.termination_date,reason:v.reason}});
   if(error)throw error;if(data?.error)throw new Error(data.error);
   const openPeriod=(D.employmentPeriods||[]).find(x=>x.user_id===id&&!x.end_date);if(openPeriod)await q(sb.from('employee_employment_periods').update({end_date:v.termination_date}).eq('id',openPeriod.id));
   await load();say(L('staffTerminateSuccess'));return;
  }
  if(f==='salaryChange'){
   const employee=person(id),effective=String(v.effective_month||'');
   if(!/^\d{4}-\d{2}$/.test(effective))throw new Error('Choose the month when the increase starts.');
   const exists=(D.salaryChanges||[]).some(x=>x.user_id===id&&String(x.effective_month).slice(0,7)===effective);
   if(exists)throw new Error('A salary change already exists for this employee and month.');
   const oldSalary=effectiveSalary(employee,effective),newSalary=Number(v.new_salary);
   if(!Number.isFinite(newSalary)||newSalary<=oldSalary)throw new Error('The new salary must be higher than the current salary for the selected month.');
   if(!String(v.reason||'').trim())throw new Error('Please enter the reason for the salary increase.');
   await q(sb.from('salary_changes').insert({user_id:id,effective_month:effective+'-01',old_salary:oldSalary,new_salary:newSalary,reason:v.reason.trim()}));
  }
  if(f==='password')await q(sb.auth.updateUser({password:v.pw}));
  return 'done';
 });
});
function handleControlChange(e){
 const el=e.target.closest&&e.target.closest('[data-c]');const c=el?.dataset.c||e.target.name;
 if(e.target.name==='type')return fields();
 if(e.target.name==='kind'||e.target.name==='deduction_days'||e.target.name==='date'||e.target.name==='hours'){const f=e.target.closest('form[data-f=adjust]');if(f)adjustFields(f);if(e.target.name==='kind')return;}
 // Form dropdowns (staff settings and payroll adjustment type) must retain
 // their current form values; rerendering here would destroy the open form.
 if(e.target.closest&&e.target.closest('form'))return;
 if(!c)return;
 const value=el?el.value:e.target.value;
 if(c==='month'){if(!value)return;month=value;return run(async()=>{})}
 if(c==='hMonth'){hMonth=value||'';return run(async()=>{})}
 if(c==='hUser'){if(!value)return;hUser=value;hMonth='';return run(async()=>{})}
 rp[c]=value;if(tab==='reports')return run(async()=>{});render();
}
document.addEventListener('change',handleControlChange,true);
document.addEventListener('input',e=>{if(e.target.id==='staffSearch'){staffSearch=e.target.value;const box=$('staffResults');if(box){const host=e.target.closest('.staff-directory');const details=[...host.querySelectorAll('.staff-card')];const term=staffSearch.toLocaleLowerCase();details.forEach(d=>{d.hidden=!d.innerText.toLocaleLowerCase().includes(term)});const count=details.filter(d=>!d.hidden).length;let empty=host.querySelector('.staff-empty');if(!count&&!empty){empty=document.createElement('div');empty.className='staff-empty';empty.textContent=L('staffNoResults');box.appendChild(empty)}else if(count&&empty)empty.remove()}}if(e.target.id==='payEmployeeSearch'){pSearch=e.target.value;const box=$('payEmployeeResults');if(box)box.innerHTML=employeeChoices(me.is_manager?staff():[me]);return;}const f=e.target.closest&&e.target.closest('form[data-f=adjust]');if(f&&['hours','hourly_rate','date'].includes(e.target.name))adjustFields(f)});
load().catch(e=>{render();say(e.message)});
// Keep employee request decisions fresh while the app is open.
setInterval(()=>{if(me&&!document.hidden&&!busy)load().catch(e=>console.warn('Background refresh failed',e));},10000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&me&&!busy)load().catch(e=>console.warn('Notification refresh failed',e));});
