const NOMINAL=[1000,2000,5000,10000,20000,50000,100000];
const fmt=n=>n.toLocaleString("id-ID"), digits=v=>Number(String(v).replace(/\D/g,""));
// titik ribuan otomatis
document.addEventListener("input",e=>{const i=e.target;if(i.inputMode==="numeric")i.value=digits(i.value)?fmt(digits(i.value)):i.value.replace(/\D/g,"")});
// tombol nominal yang bisa ditumpuk
function pad(input){const d=document.createElement("div");d.className="pad";d.innerHTML=NOMINAL.map(n=>`<button type="button" data-n="${n}">+${n/1000}rb</button>`).join("")+'<button type="button" data-n="0">C</button>';d.onclick=e=>{const n=e.target.dataset.n;if(n===undefined)return;const v=+n?digits(input.value)+ +n:0;input.value=v?fmt(v):""};input.after(d)}
pad(document.querySelector("#transactionForm [name=amount]"));
document.body.insertAdjacentHTML("beforeend",'<dialog id="amountDialog"><form method="dialog"><b>Add saving</b><input inputmode="numeric" placeholder="0" aria-label="Rp"><div class="dlg"><button value="no" class="btn">Cancel</button><button value="ok" class="btn primary">Save</button></div></form></dialog>');
const dlg=document.querySelector("#amountDialog"), dlgInput=dlg.querySelector("input");pad(dlgInput);
// Enter = Save
dlgInput.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();dlg.close("ok")}};
window.askAmount=()=>new Promise(res=>{dlgInput.value="";dlg.returnValue="";dlg.onclose=()=>res(dlg.returnValue==="ok"?digits(dlgInput.value):null);dlg.showModal()});
// grafik sisa uang
let tx=[],mode="day";
document.querySelector("#page-overview .stat-grid").insertAdjacentHTML("afterend",'<article class="panel"><h3>Money left</h3><div class="tabs"><button data-m="day">Daily</button><button data-m="week">Weekly</button><button data-m="month">Monthly</button><button data-m="year">Yearly</button></div><b id="chartValue"></b><div id="chart"></div></article>');
const iso=d=>new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10);
function periods(){const n=new Date(),y=n.getFullYear(),m=n.getMonth(),day=n.getDate(),loc="id-ID",out=[];const count={day:7,week:8,month:6,year:5}[mode];for(let k=count-1;k>=0;k--){let end,label;if(mode==="day"){end=new Date(y,m,day-k);label=end.getDate()+"/"+(end.getMonth()+1)}else if(mode==="week"){end=new Date(y,m,day+(7-n.getDay())%7-7*k);label=end.getDate()+"/"+(end.getMonth()+1)}else if(mode==="month"){end=new Date(y,m-k+1,0);label=end.toLocaleDateString(loc,{month:"short"})}else{end=new Date(y-k,11,31);label=String(y-k)}out.push({end:iso(end),label})}return out}
function draw(){const data=periods().map(p=>({...p,v:tx.filter(t=>t.transaction_date<=p.end).reduce((s,t)=>s+(t.type==="income"?1:-1)*Number(t.amount),0)}));const max=Math.max(1,...data.map(d=>Math.abs(d.v)));const rp=v=>(v<0?"−":"")+"Rp "+fmt(Math.abs(v));const el=document.querySelector("#chart");el.innerHTML=data.map((d,i)=>`<button data-i="${i}" aria-label="${d.label}: ${rp(d.v)}"><i class="${d.v<0?"neg":""}" style="height:${Math.abs(d.v)/max*100}px"></i><small>${d.label}</small></button>`).join("");const value=document.querySelector("#chartValue");value.textContent=rp(data.at(-1).v);el.onclick=e=>{const b=e.target.closest("button");if(b)value.textContent=data[b.dataset.i].label+" · "+rp(data[b.dataset.i].v)};document.querySelectorAll(".tabs button").forEach(b=>b.classList.toggle("on",b.dataset.m===mode))}
document.querySelector(".tabs").onclick=e=>{if(e.target.dataset.m){mode=e.target.dataset.m;draw()}};
window.drawChart=list=>{tx=list;draw()};
