const sb=supabase.createClient('https://nulhgnhqfkxiksyjiciz.supabase.co','sb_publishable_3B4hjPvAlFf9elO2ArhZwg_h2LY1MEn');
const T={user:['Username','اسم المستخدم'],pass:['Password','كلمة المرور'],in:['Sign in','تسجيل الدخول'],out:['Sign out','خروج'],bad:['Wrong username or password.','اسم المستخدم أو كلمة المرور غير صحيحة.'],
annual:['Annual leave','إجازة سنوية'],sick:['Sick leave','إجازة مرضية'],unpaid:['Unpaid leave','إجازة بدون أجر'],late:['Late permission','إذن تأخير'],swap:['Swap day off','تبديل يوم الإجازة'],loan:['Loan','سلفة'],
Pending:['Waiting','في الانتظار'],Approved:['Approved','تمت الموافقة'],Rejected:['Rejected','مرفوض'],Proposed:['Other date proposed','تم اقتراح موعد آخر'],
ok:['Approve','موافقة'],no:['Reject','رفض'],prop:['Propose date','اقتراح موعد'],yes:['Accept','قبول'],decl:['Decline','رفض'],
date:['Date','التاريخ'],to:['New day off','يوم الإجازة الجديد'],days:['Days','عدد الأيام'],hours:['Hours (0.5 or 1)','الساعات (0.5 أو 1)'],amount:['Amount (EGP)','المبلغ (جنيه)'],report:['Medical report photo','صورة التقرير الطبي'],view:['View report','عرض التقرير'],send:['Send','إرسال'],done:['Done','تم'],none:['Nothing yet.','لا يوجد بعد.'],
home:['Requests','الطلبات'],pay:['Payslips','المرتبات'],staff:['Staff','الموظفين'],reports:['Reports','التقارير'],account:['Account','الحساب'],
off:['Weekly day off','يوم الإجازة الأسبوعية'],left:['Annual leave left','رصيد الإجازة السنوية'],sickLeft:['Paid sick days left','الإجازة المرضية المدفوعة المتبقية'],lateLeft:['Late hours left','ساعات التأخير المتبقية'],newOff:['Your weekly day off was changed','تم تغيير يوم إجازتك الأسبوعية'],
base:['Base salary','المرتب الأساسي'],extraSick:['Extra sick days','أيام مرضية زائدة'],bonus:['Bonus','مكافأة'],deduction:['Deduction','خصم'],delay:['Delay deduction','خصم تأخير'],overtime:['Overtime','إضافي'],paid_salary:['Already paid','تم صرفه'],net:['Net pay','صافي المرتب'],
reason:['Reason','السبب'],add:['Add','إضافة'],del:['Delete','حذف'],close:['Close month','إغلاق الشهر'],reopen:['Reopen','إعادة فتح'],paid:['Mark as paid','تسجيل الصرف'],isPaid:['Paid','تم الصرف'],closed:['Closed','مغلق'],dl:['Download','تحميل'],sure:['Are you sure?','هل أنت متأكد؟'],
name:['Full name','الاسم بالكامل'],salary:['Monthly salary (EGP)','المرتب الشهري'],allow:['Annual leave days','أيام الإجازة السنوية'],usedA:['Annual days already used this year','أيام سنوية مستخدمة هذا العام'],usedS:['Sick days already used this year','أيام مرضية مستخدمة هذا العام'],payDay:['Payment day','يوم الصرف'],active:['Active','نشط'],save:['Save','حفظ'],
day:['Daily','يومي'],week:['Weekly','أسبوعي'],month:['Monthly','شهري'],year:['Yearly','سنوي'],
newPass:['New password (8+ characters)','كلمة مرور جديدة (8 أحرف على الأقل)'],change:['Change password','تغيير كلمة المرور'],backup:['Download backup','تحميل نسخة احتياطية'],history:['Change history','سجل التغييرات'],histTab:['History','السجل التاريخي'],employee:['Employee','الموظف'],selectMonth:['Select month','اختر الشهر'],dailyHistory:['Daily history','السجل اليومي'],monthlyHistory:['Monthly history','السجل الشهري'],employmentHistory:['Employment history','السجل الوظيفي'],noHistory:['No historical records for this selection.','لا توجد سجلات تاريخية لهذا الاختيار.'],historicalPayslip:['Historical payslip','قسيمة المرتب السابقة'],historicalOnly:['Archived workbook data (read-only)','بيانات مؤرشفة من ملف الإكسل (للقراءة فقط)'],
noLate:['Late hours limit is 4 per month.','الحد 4 ساعات تأخير في الشهر.'],noLoan:['Loan limit is 2,000 per month.','حد السلفة 2000 في الشهر.'],noAnnual:['Not enough annual leave.','الرصيد لا يكفي.'],badSwap:['Pick your day off, at least 2 days ahead.','اختر يوم إجازتك قبلها بيومين على الأقل.'],monthClosed:['That month is closed.','هذا الشهر مغلق.'],pendingRequests:['Decide this month\'s requests first.','راجع طلبات الشهر أولاً.'],futureMonth:['That month has not started.','الشهر لم يبدأ بعد.'],cannotReopen:['Already paid, cannot reopen.','تم الصرف ولا يمكن الفتح.'],inactive:['Account is disabled.','الحساب موقوف.']};
let lang=localStorage.lang||'en',me,tab='home',D={},month,rp={p:'month'},slips={},hUser='',hMonth='';
const L=k=>T[k]?T[k][lang==='ar'?1:0]:k;
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const today=()=>new Date().toLocaleDateString('en-CA',{timeZone:'Africa/Cairo'});
month=today().slice(0,7);rp.d=today();
const dayName=i=>new Date(Date.UTC(2023,0,1+i)).toLocaleDateString(lang==='ar'?'ar-EG':'en-GB',{weekday:'long',timeZone:'UTC'});
const say=k=>{$('msg').textContent=k?L(k):''};
const btn=(a,label,id='',x='')=>`<button type="button" data-a="${a}" data-id="${id}" data-x="${x}">${L(label)}</button>`;
const inp=(n,l,type='text',v='',x='')=>`<label>${L(l)}<input name="${n}" type="${type}" value="${esc(v)}" ${x}></label>`;
const sel=(n,opts,v,x='')=>`<select name="${n}" ${x}>${opts.map(([k,t])=>`<option value="${k}" ${String(k)===String(v)?'selected':''}>${esc(t)}</option>`).join('')}</select>`;
const q=async p=>{const {data,error}=await p;if(error)throw error;return data};
const person=id=>D.people.find(p=>p.id===id)||{};
const staff=()=>D.people.filter(p=>p.payroll_eligible&&p.active);

async function load(){
 const {data:{session}}=await sb.auth.getSession();
 if(!session){me=null;return render()}
 const [people,reqs,adj,closed]=await Promise.all([
  q(sb.from('profiles').select('*').order('full_name')),q(sb.from('requests').select('*').order('id',{ascending:false})),
  q(sb.from('adjustments').select('*').order('date',{ascending:false})),q(sb.from('closed_months').select('*'))]);
 D={people,reqs,adj,closed};me=person(session.user.id);
 if(!me.active){await sb.auth.signOut();me=null;render();return say('inactive')}
 slips={};
 if(tab==='pay'){const list=me.is_manager?staff():[me];
  await Promise.all(list.map(async p=>slips[p.id]=await q(sb.rpc('payslip',{p_user:p.id,p_month:month+'-01'}))))}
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
 const mine=r.user_id===me.id;let act='';
 if(me.is_manager&&!mine&&r.status==='Pending'){act=btn('decide','ok',r.id,'Approved')+btn('decide','no',r.id,'Rejected');
  if(!['loan','swap'].includes(r.type))act+=`<form data-f="propose" data-id="${r.id}">${inp('date','date','date','','required')}${r.type==='late'?'':inp('n','days','number',r.amount,'min="1" required')}<button>${L('prop')}</button></form>`}
 if(mine&&r.status==='Proposed')act=btn('reply','yes',r.id,1)+btn('reply','decl',r.id,0);
 return `<section><b>${L(r.type)}</b>${me.is_manager?' · '+esc(person(r.user_id).full_name):''}<br><bdi>${r.start_date}</bdi> ${r.to_date?'→ <bdi>'+r.to_date+'</bdi>':`(${r.amount})`}${r.status==='Proposed'?` → <bdi>${r.new_date}</bdi> (${r.new_amount})`:''}<br>${L(r.status)}<br>${r.report_path?btn('report','view',r.id):''}${act}</section>`;
}
const list=a=>a.map(reqCard).join('')||`<p>${L('none')}</p>`;
function employeePanel(){
 const fixedManager=me.username==='ahmed.sabry';
 const y=today().slice(0,4),sum=(t,p,f=()=>1)=>D.reqs.filter(r=>r.user_id===me.id&&r.type===t&&r.status!=='Rejected'&&r.start_date.startsWith(p)&&f(r)).reduce((s,r)=>s+ +r.amount,0),before=k=>String(me.used_before_year)===y?+me[k]:0;
 return `${me.off_notice?`<section>🔔 ${L('newOff')}<br>${btn('ack','done')}</section>`:''}<section>${L('off')}: <b>${dayName(me.off_day)}</b><br>${L('left')}: <b>${me.annual_days-before('annual_used_before')-sum('annual',y)}</b><br>${L('sickLeft')}: <b>${Math.max(0,5-before('sick_used_before')-sum('sick',y,r=>r.report_path))}</b><br>${L('lateLeft')}: <b>${4-sum('late',today().slice(0,7))}</b></section>
 <form data-f="ask">${sel('type',['annual','sick','unpaid','late','swap',...(fixedManager?[]:['loan'])].map(k=>[k,L(k)]),'annual')}
 <div data-for="annual sick unpaid late swap">${inp('date','date','date','','required')}</div><div data-for="annual sick unpaid">${inp('days','days','number',1,'min="1" required')}</div><div data-for="late">${inp('hours','hours','number',1,'min="0.5" max="1" step="0.5" required')}</div><div data-for="swap">${inp('to','to','date','','required')}</div><div data-for="loan">${inp('money','amount','number','','min="1" max="2000" required')}</div><div data-for="sick">${inp('file','report','file','','accept="image/*"')}</div><button>${L('send')}</button></form>${list(D.reqs.filter(r=>r.user_id===me.id))}`;
}
function home(){
 if(me.is_manager){const w=D.reqs.filter(r=>r.status==='Pending');return `<h2>🔔 ${L('Pending')}: ${w.length}</h2>${list(w)}<h2>${L('home')}</h2>${list(D.reqs.filter(r=>r.status!=='Pending').slice(0,40))}`}
 return employeePanel();
}
function pay(){
 const people=me.is_manager?staff():[me];
 return `<input type="month" data-c="month" value="${month}">`+people.map(p=>{
  const lines=slips[p.id]||[],c=D.closed.find(c=>c.user_id===p.id&&c.month.startsWith(month)),net=lines.reduce((s,l)=>s+ +l.value,0);
  const fixedManager=p.username==='ahmed.sabry';
  const adj=fixedManager?[]:D.adj.filter(a=>a.user_id===p.id&&a.date.startsWith(month));
  return `<section><b>${esc(p.full_name)}</b> · ${L('payDay')}: ${p.pay_day}<br>${lines.map(l=>`${L(l.item)} ${esc(l.detail)}: <bdi dir="ltr">${l.value}</bdi>`).join('<br>')}<br><b>${L('net')}: <bdi dir="ltr">${net}</bdi></b><br>${c?L(c.paid_at?'isPaid':'closed')+'<br>':''}${btn('dl','dl',p.id)}
  ${!me.is_manager?'':c?(c.paid_at?'':btn('month','paid',p.id,'mark_paid')+btn('month','reopen',p.id,'reopen_month')):`${btn('month','close',p.id,'close_month')}${fixedManager?'<p>Fixed monthly salary only. Variable payroll adjustments are disabled for this account.</p>':adj.map(a=>`<div>${L(a.kind)} ${a.amount}: ${esc(a.reason)} ${btn('del','del',a.id)}</div>`).join('')+(fixedManager?'':`<form data-f="adjust" data-id="${p.id}">${sel('kind',['bonus','deduction','delay','overtime','paid_salary'].map(k=>[k,L(k)]))}${inp('date','date','date',today(),'required')}${inp('amount','amount','number','','min="1" required')}${inp('reason','reason','text','','required')}<button>${L('add')}</button></form>`)}`}</section>`}).join('');
}
function staffTab(){return staff().map(p=>`<details><summary><b>${esc(p.full_name)}</b> · ${esc(p.job_title||'')} (${esc(p.username)})</summary><form data-f="staff" data-id="${p.id}">${inp('full_name','name','text',p.full_name,'required')}${inp('job_title','job_title','text',p.job_title||'')}${[['salary','salary'],['annual_days','allow'],['annual_used_before','usedA'],['sick_used_before','usedS'],['pay_day','payDay']].map(([k,l])=>inp(k,l,'number',p[k],'min="0" required')).join('')}<label>${L('off')}${sel('off_day',[0,1,2,3,4,5,6].map(i=>[i,dayName(i)]),p.off_day)}</label><label>${L('active')}${sel('active',[[true,'✓'],[false,'✗']],p.active)}</label><button>${L('save')}</button></form></details>`).join('')}
function historyTab(){
 const p=person(me.is_manager?hUser:me.id), monthRows=(D.historySlips||[]).filter(x=>x.month&&x.month.slice(0,7)===hMonth), snap=monthRows[0], lines=snap?.lines||[];
 const daily=me.is_manager?(D.legacyDaily||[]).filter(x=>String(x.employee_name||'').toLowerCase()===String(p.full_name||'').toLowerCase()&&(String(x.date_text||'').includes(hMonth)||String(x.raw_data||'').includes(hMonth))):[];
 const monthly=me.is_manager?(D.legacyMonthly||[]).filter(x=>x.employee_name===p.full_name&&x.month_date?.slice(0,7)===hMonth):[];
 const employment=me.is_manager?(D.legacyEmployment||[]).filter(x=>x.employee_name===p.full_name):[];
 const archived=arr=>arr.map(x=>'<section><b>'+esc(x.date_text||x.month_date||x.source_sheet||'')+'</b><br>'+esc(x.transaction_type||x.role||'')+(x.amount!=null?' · <bdi>'+esc(x.amount)+'</bdi>':'')+'<br>'+esc(x.comment||JSON.stringify(x.raw_data||{}))+'</section>').join('')||'<p>'+L('noHistory')+'</p>';
 let out='<section>'; if(me.is_manager)out+='<label>'+L('employee')+sel('hUser',staff().map(x=>[x.id,x.full_name]),hUser,'data-c="hUser"')+'</label>'; else out+='<b>'+esc(me.full_name)+'</b>'; out+='<label>'+L('selectMonth')+'<input type="month" data-c="hMonth" value="'+esc(hMonth)+'"></label></section>';
 out+='<h3>'+L('historicalPayslip')+'</h3>'; out+=snap?'<section><b>'+esc(p.full_name)+'</b> · '+esc(hMonth)+'<br>'+lines.map(l=>esc(L(l.item))+' '+esc(l.detail||'')+': <bdi>'+esc(l.value)+'</bdi>').join('<br>')+'<hr><b>'+L('net')+': <bdi>'+esc(snap.net)+'</bdi></b></section>':'<p>'+L('noHistory')+'</p>';
 if(me.is_manager){out+='<h3>'+L('dailyHistory')+'</h3>'+archived(daily)+'<h3>'+L('monthlyHistory')+'</h3>'+archived(monthly)+'<h3>'+L('employmentHistory')+'</h3>'; out+=employment.map(x=>'<section><b>'+esc(x.employee_name)+'</b><br>'+esc(x.role||'')+' · '+esc(x.employment_status||'')+'<br>'+esc(x.start_date_text||'')+' → '+esc(x.end_date_text||'')+'<br>Start salary: <bdi>'+esc(x.start_salary??'—')+'</bdi></section>').join('')||'<p>'+L('noHistory')+'</p>';out+='<p><small>'+L('historicalOnly')+'</small></p>';}
 return out;
}
function reports(){
 const d=new Date(rp.d),iso=x=>x.toISOString().slice(0,10);let a=rp.d,b=rp.d;
 if(rp.p==='week'){d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+1)%7);a=iso(d);d.setUTCDate(d.getUTCDate()+6);b=iso(d)}
 if(rp.p==='month'){a=rp.d.slice(0,7)+'-01';b=rp.d.slice(0,7)+'-31'}
 if(rp.p==='year'){a=rp.d.slice(0,4)+'-01-01';b=rp.d.slice(0,4)+'-12-31'}
 const inR=x=>x>=a&&x<=b,tot=v=>v.reduce((s,r)=>s+ +r.amount,0);
 return sel('p',['day','week','month','year'].map(k=>[k,L(k)]),rp.p,'data-c="p"')+`<input type="date" data-c="d" value="${rp.d}">`+staff().map(p=>`<section><b>${esc(p.full_name)}</b><br>${['annual','sick','unpaid','late','swap','loan'].map(t=>`${L(t)}: ${tot(D.reqs.filter(r=>r.user_id===p.id&&r.type===t&&r.status==='Approved'&&inR(r.start_date)))}`).join('<br>')}<br>${['bonus','deduction','delay','overtime','paid_salary'].map(k=>`${L(k)}: ${tot(D.adj.filter(x=>x.user_id===p.id&&x.kind===k&&inR(x.date)))}`).join('<br>')}</section>`).join('');
}
function account(){
 return `<form data-f="password">${inp('pw','newPass','password','','minlength="8" required')}<button>${L('change')}</button></form>`+(me.is_manager?`${btn('backup','backup')}<h2>${L('history')}</h2>`+(D.log||[]).map(l=>{const n=l.new_row||l.old_row,o=l.old_row||{};const diff=Object.keys(n).filter(k=>String(n[k])!==String(o[k])).map(k=>`${k}: ${l.old_row&&l.new_row?o[k]+' → ':''}${n[k]}`).filter(s=>!/(^|_)id:|lines|_by|_at/.test(s));return `<section><bdi dir="ltr">${l.done_at.slice(0,16).replace('T',' ')} UTC · ${esc(person(l.done_by).full_name)} · ${l.table_name} ${l.action} · ${esc(person(n.user_id||n.id).full_name)}<br>${esc(diff.join(', '))}</bdi></section>`}).join(''):'');
}
function fields(){const f=document.querySelector('[data-f=ask]');if(!f)return;const t=f.type.value;f.querySelectorAll('[data-for]').forEach(e=>{const on=e.dataset.for.split(' ').includes(t);e.hidden=!on;e.querySelector('input').disabled=!on})}
function render(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 const sw=`<button type="button" data-a="lang">${lang==='ar'?'English':'العربية'}</button>`;
 if(!me){$('app').innerHTML=sw+`<form data-f="login">${inp('u','user','text','','required autocapitalize="none" autocomplete="username"')}${inp('p','pass','password','','required autocomplete="current-password"')}<button>${L('in')}</button></form>`;return}
 const tabs=me.is_manager?['home','pay','staff','history','reports','account']:['home','pay','history','account'];
 $('app').innerHTML=sw+btn('out','out')+`<p><b>${esc(me.full_name)}</b></p><nav>${tabs.map(t=>`<button data-a="tab" data-x="${t}" class="${t===tab?'on':''}">${L(t)}</button>`).join('')}</nav>`+({home,pay,staff:staffTab,history:historyTab,reports,account})[tab]();
 fields();
}
function save(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click()}
function download(id){
 const p=person(id),lines=slips[id],rows=[`Kubu - ${p.full_name} - ${month}`,...lines.map(l=>`${L(l.item)} ${l.detail||''}: \u200E${l.value}`),`${L('net')}: ${lines.reduce((s,l)=>s+ +l.value,0)} EGP`];
 const c=document.createElement('canvas');c.width=900;c.height=180+rows.length*50;const g=c.getContext('2d'),ar=lang==='ar';
 g.fillStyle='#fff';g.fillRect(0,0,900,c.height);g.fillStyle='#d93a34';g.fillRect(0,0,900,100);g.fillStyle='#fff';g.font='bold 56px Cairo';g.textAlign='center';g.fillText('KUBU',450,72);
 g.direction=ar?'rtl':'ltr';g.textAlign=ar?'right':'left';g.fillStyle='#2b0d0b';g.font='28px Cairo';rows.forEach((t,i)=>g.fillText(t,ar?860:40,160+i*50,820));
 c.toBlob(b=>save(b,`payslip-${p.username}-${month}.png`));
}
async function upload(file){
 const img=await createImageBitmap(file),k=Math.min(1,1600/Math.max(img.width,img.height)),c=document.createElement('canvas');
 c.width=img.width*k;c.height=img.height*k;c.getContext('2d').drawImage(img,0,0,c.width,c.height);
 const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.8)),path=`${me.id}/${Date.now()}.jpg`;
 await q(sb.storage.from('reports').upload(path,blob,{contentType:'image/jpeg'}));return path;
}
let busy=false;
async function run(fn){
 if(busy)return;busy=true;say('');
 try{const m=await fn();await load();if(m)say(m)}
 catch(e){say(/Invalid login/.test(e.message)?'bad':e.message)}
 busy=false;
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-a]');if(!b)return;const {a,id,x}=b.dataset;
 if(a==='lang'){lang=lang==='ar'?'en':'ar';localStorage.lang=lang;return render()}
 if(a==='dl')return download(id);
 if(a==='report'){const w=open();return q(sb.storage.from('reports').createSignedUrl(D.reqs.find(r=>r.id==id).report_path,60)).then(d=>w.location=d.signedUrl).catch(e=>say(e.message))}
 if((a==='del'||a==='month')&&!confirm(L('sure')))return;
 run(async()=>{
  if(a==='tab')tab=x;
  if(a==='out'){await sb.auth.signOut();tab='home'}
  if(a==='decide')await q(sb.rpc('decide_request',{p_id:+id,p_status:x}));
  if(a==='reply')await q(sb.rpc('reply_request',{p_id:+id,p_accept:x==='1'}));
  if(a==='ack')await q(sb.rpc('ack_off_notice'));
  if(a==='del')await q(sb.from('adjustments').delete().eq('id',id));
  if(a==='month')await q(sb.rpc(x,{p_user:id,p_month:month+'-01'}));
  if(a==='backup'){const out={};for(const t of ['profiles','requests','adjustments','closed_months','audit_log','legacy_import_batches','legacy_employee_rows','legacy_daily_updates','legacy_monthly_snapshots']){out[t]=[];for(let i=0;;i+=1000){const d=await q(sb.from(t).select('*').range(i,i+999));out[t].push(...d);if(d.length<1000)break}}
   save(new Blob([JSON.stringify(out,null,1)],{type:'application/json'}),`kubu-backup-${today()}.json`)}
 });
});
document.addEventListener('submit',e=>{
 e.preventDefault();const form=e.target,{f,id}=form.dataset,v=Object.fromEntries(new FormData(form));
 run(async()=>{
  if(f==='login')await q(sb.auth.signInWithPassword({email:v.u.trim().toLowerCase()+'@kubu.example',password:v.p}));
  if(f==='ask'){const path=v.file&&v.file.size?await upload(v.file):null;
   await q(sb.rpc('submit_request',{p_type:v.type,p_date:v.date||today(),p_amount:+(v.type==='late'?v.hours:v.type==='loan'?v.money:v.type==='swap'?1:v.days),p_to:v.to||null,p_report:path}))}
  if(f==='propose')await q(sb.rpc('decide_request',{p_id:+id,p_status:'Proposed',p_new_date:v.date,p_new_amount:v.n?+v.n:null}));
  if(f==='adjust'){if(D.people.find(p=>p.id===id)?.username==='ahmed.sabry')throw new Error('Ahmed Sabry is fixed-salary only; variable payroll adjustments are disabled.');await q(sb.from('adjustments').insert({user_id:id,...v,amount:+v.amount}));}
  if(f==='staff'){const old=person(id),year=+today().slice(0,4),reset=+old.used_before_year!==year;await q(sb.from('profiles').update({...v,active:v.active==='true',annual_used_before:reset?0:+v.annual_used_before,sick_used_before:reset?0:+v.sick_used_before,used_before_year:year,off_notice:+v.off_day!==old.off_day||old.off_notice}).eq('id',id).select().single())}
  if(f==='password')await q(sb.auth.updateUser({password:v.pw}));
  return 'done';
 });
});
document.addEventListener('change',e=>{
 const c=e.target.dataset.c;if(e.target.name==='type')return fields();if(!c||!e.target.value)return;
 if(c==='month'){month=e.target.value;return run(async()=>{})}
 rp[c]=e.target.value;render();
});
load().catch(e=>{render();say(e.message)});
