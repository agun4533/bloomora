const $q=s=>document.querySelector(s), esc=v=>String(v??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const localISO=(add=0)=>{const d=new Date();d.setDate(d.getDate()+add);return new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)};
const DAYS=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
// 2. tanda deadline
window.dueTag=d=>!d?"":d<localISO()?'<em class="due late">Overdue</em>':d===localISO()?'<em class="due now">Today</em>':d===localISO(1)?'<em class="due soon">Tomorrow</em>':"";
// 1. edit data: [nama, label, jenis]
const FIELDS={subjects:[["name","Subject name"],["teacher","Teacher (optional)","opt"]],schedules:[["day","Choose day",DAYS.slice(1)],["time","Time","time"],["subject","Subject"]],assignments:[["title","Assignment title"],["subject","Subject","opt"],["due_date","Deadline","date"]],grades:[["subject","Subject"],["assessment","Assessment","opt"],["score","Score (0–100)","score"]],transactions:[["type","Type",["income","expense"]],["amount","Amount (Rp)","rp"],["category","Category"],["description","Description (optional)","opt"],["transaction_date","Date","date"]],savings_goals:[["title","Goal name"],["target_amount","Target amount (Rp)","rp"],["saved_amount","Already saved (Rp)","rp0"]],notes:[["title","Note title"],["content","Note","area"]]};
const LABEL={income:"Income",expense:"Expense"};
document.body.insertAdjacentHTML("beforeend",'<dialog id="editDialog"><form><b>Edit</b><div id="editFields"></div><div class="dlg"><button type="button" class="btn" id="editCancel">Cancel</button><button class="btn primary">Save</button></div></form></dialog>');
$q("#editCancel").onclick=()=>$q("#editDialog").close();
window.editDialog=(table,rec)=>new Promise(res=>{const dlg=$q("#editDialog"),form=dlg.querySelector("form");let out=null;
$q("#editFields").innerHTML=FIELDS[table].map(([n,label,k])=>{const v=rec[n]??"";const req=["opt","date"].includes(k)&&n!=="transaction_date"?"":"required";let f;if(Array.isArray(k))f=`<select name="${n}">${k.map(o=>`<option value="${o}" ${o===v?"selected":""}>${LABEL[o]||o}</option>`).join("")}</select>`;else if(k==="area")f=`<textarea name="${n}" required>${esc(v)}</textarea>`;else{const type=k==="date"||k==="time"?k:k==="score"?'number" min="0" max="100" step="0.01':"text";const money=k==="rp"||k==="rp0";f=`<input name="${n}" type="${type}" ${money?'inputmode="numeric"':""} value="${esc(money?Number(v).toLocaleString("id-ID"):v)}" ${req}>`}return `<label class="field-wrap">${label}${f}</label>`}).join("");
form.onsubmit=e=>{e.preventDefault();out=Object.fromEntries(new FormData(form));dlg.close()};dlg.onclose=()=>res(out);dlg.showModal()});
// 3. ringkasan bulanan & 4. jadwal hari ini & 5. pengingat backup
$q("#page-overview .stat-grid").insertAdjacentHTML("beforebegin",'<button id="backupHint" class="btn hidden" data-go="settings">⚠ Time to back up your data</button><article class="panel"><h3>Today\'s schedule</h3><div id="todaySchedule" class="list-area"></div></article>');
$q("#page-finance .finance-stats").insertAdjacentHTML("afterend",'<article class="panel"><h3>Monthly summary</h3><input type="month" id="monthPick" aria-label="Month"><div id="monthSummary" class="list-area"></div></article>');
$q("#monthPick").value=localISO().slice(0,7);
let data;
function month(){const m=$q("#monthPick").value,list=data.transactions.filter(t=>String(t.transaction_date).startsWith(m)),by={};let inc=0,out=0;for(const t of list){if(t.type==="income")inc+=Number(t.amount);else{out+=Number(t.amount);by[t.category]=(by[t.category]||0)+Number(t.amount)}}const rp=n=>"Rp "+n.toLocaleString("id-ID");
$q("#monthSummary").innerHTML=`<div class="sum"><span>Income</span><b class="income">${rp(inc)}</b></div><div class="sum"><span>Expense</span><b class="expense">${rp(out)}</b></div>`+Object.entries(by).sort((a,b)=>b[1]-a[1]).map(([c,v])=>`<div class="data-row"><div class="row-main"><b>${esc(c)} · ${rp(v)}</b><div class="progress"><span style="width:${v/out*100}%"></span></div></div></div>`).join("")}
$q("#monthPick").onchange=month;
window.afterRender=(cache,userId)=>{data=cache;month();
const now=cache.schedules.filter(x=>x.day===DAYS[new Date().getDay()]).sort((a,b)=>String(a.time).localeCompare(String(b.time),undefined,{numeric:true}));
$q("#todaySchedule").innerHTML=now.length?now.map(x=>`<div class="data-row"><span>${esc(x.time)}</span><div class="row-main"><b>${esc(x.subject)}</b></div></div>`).join(""):'<small>No classes today</small>';
const all=Object.values(cache).flat(),oldest=all.map(x=>x.created_at).sort()[0];let last;try{last=localStorage.getItem("bloomora_backup_"+userId)}catch{}
$q("#backupHint").classList.toggle("hidden",!(oldest&&Date.now()-new Date(last||oldest)>7*864e5));
document.querySelectorAll("[data-delete]").forEach(d=>{if(d.previousElementSibling?.dataset.edit)return;const b=document.createElement("button");b.className="icon-btn";b.textContent="✎";b.setAttribute("aria-label","Edit");b.dataset.edit=d.dataset.delete;b.dataset.table=d.dataset.table;d.before(b)})};
// 6. mode gelap
$q("#langSelect").closest(".settings-row").insertAdjacentHTML("afterend",'<div class="settings-row"><span>Dark mode</span><select id="themeSelect"><option value="auto">Automatic</option><option value="light">Off</option><option value="dark">On</option></select></div>');
const dark=matchMedia("(prefers-color-scheme: dark)");let theme="auto";try{theme=localStorage.getItem("bloomora_theme")||"auto"}catch{}
const paint=()=>{const on=theme==="dark"||theme==="auto"&&dark.matches;document.documentElement.dataset.theme=on?"dark":"light";$q('meta[name="theme-color"]').content=on?"#17151d":"#f8f5fc"};
$q("#themeSelect").value=theme;$q("#themeSelect").onchange=e=>{theme=e.target.value;try{localStorage.setItem("bloomora_theme",theme)}catch{}paint()};dark.onchange=paint;paint();
