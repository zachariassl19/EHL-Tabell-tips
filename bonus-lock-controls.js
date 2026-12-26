(()=>{'use strict';
if(typeof renderAdminBonus!=='function')return;
const old=renderAdminBonus;const messages={};
async function notifyOpening(pkg,id){const res=await fetch('https://bioqeczhqedlhbvprxci.supabase.co/functions/v1/ehl-push',{method:'POST',headers:{'content-type':'application/json','x-session-token':localStorage.getItem('ehlToken')||''},body:JSON.stringify({action:'admin_notify_bonus_open',package:pkg,...(id?{task_id:Number(id)}:{})})});const data=await res.json();if(!res.ok)throw Error(data.error||'Kunne ikke sende varsel');return 'Varsel sendt til '+data.recipients+' deltaker(e) / '+data.sent+' enhet(er)'+(data.failed?' · '+data.failed+' feilet':'');}
window.ehlNotifyBonusOpening=notifyOpening;
const style=document.createElement('style');style.textContent='.bonusLockTools{border-top:1px solid #354257;margin-top:15px;padding-top:12px}.bonusLockTools button{margin:5px 5px 5px 0;width:auto}.bonusLockTools select,.bonusLockTools input{max-width:100%;box-sizing:border-box;background:#111d2d;color:#fff;border:1px solid #354257;border-radius:8px;padding:10px}.bonusLockTools label{display:block;margin:8px 0}.bonusLockWarning{color:#ffbe81;font-size:12px}';document.head.append(style);
function make(tag,text){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n}
function local(iso){if(!iso)return '';const d=new Date(iso);return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,16)}
renderAdminBonus=function(){
 old();
 if(!D?.user?.is_admin)return;
 document.querySelectorAll('#adminBonus .monthlyAdminCard').forEach((card,i)=>{
  const pkg=['2026-11','2026-12','2027-01','2027-02','2027-03'][i];if(!pkg)return;
  const tasks=(D.bonusTasks||[]).filter(t=>t.source_rule?.package===pkg);
  if(!tasks.length)return;
  const body=card.querySelector('.monthlyAdminBody');if(!body)return;
  const wrap=make('section');wrap.className='bonusLockTools';
  wrap.append(make('h4','🔐 Låsing av oppgaver'));
  const pick=make('select');pick.append(new Option('Hele pakken',''));
  tasks.forEach(t=>pick.append(new Option(t.title,String(t.id))));
  const label=make('label','Velg hva du vil styre');label.append(pick);wrap.append(label);
  const date=make('input');date.type='datetime-local';date.value=local(tasks[0].deadline);
  const dl=make('label','Egen svarfrist');dl.append(date);wrap.append(dl);
  const warning=make('p','⚠️ Åpning etter kampstart kan gi deltakere tilgang til kjent resultat.');warning.className='bonusLockWarning';wrap.append(warning);
  const notify=make('input');notify.type='checkbox';notify.style.cssText='width:auto;margin:0 8px 0 0;vertical-align:middle';const notifyLabel=make('label');notifyLabel.append(notify,document.createTextNode('Send varsel til deltakerne ved åpning'));wrap.append(notifyLabel);
  const status=make('p',messages[pkg]||'');status.className='monthlyAdminMsg';status.setAttribute('role','status');
  const selected=()=>tasks.filter(t=>!pick.value||String(t.id)===pick.value);
  function refreshDate(){
   const dates=new Set(selected().map(t=>t.deadline));
   date.value=dates.size===1?local(selected()[0].deadline):'';
   const locked=selected().filter(t=>t.status==='settled'||t.actual_value!=null);
   warning.textContent=[dates.size>1?'Flere frister.':'',locked.length?'Forblir låst: '+locked.map(t=>t.title).join(', ')+'.':'','Åpning etter kampstart kan gi tilgang til kjente resultater.'].join(' ');
  }
  pick.onchange=refreshDate;refreshDate();
  async function run(mode){
   if(mode==='deadline'&&!Number.isFinite(Date.parse(date.value))){status.textContent='Velg dato og klokkeslett først.';return}
   if(mode==='open'&&!confirm('Åpne igjen? Etter kampstart kan resultatet allerede være kjent.'))return;
   const payload={package:pkg,mode,...(pick.value?{task_id:Number(pick.value)}:{}),...(mode==='deadline'?{deadline:new Date(date.value).toISOString()}:{}),...(mode==='open'?{minutes:90}:{})};
   const buttons=Array.from(wrap.querySelectorAll('button'));buttons.forEach(b=>b.disabled=true);status.textContent='Lagrer…';
   try{const result=await call('admin_bonus_lock_control',payload);let msg='✓ Oppdatert '+selected().filter(t=>result.ids.includes(t.id)).map(t=>t.title).join(', ')+'. Frist: '+fmt(result.deadline);if(mode==='open'&&notify.checked){try{msg+=' · '+await notifyOpening(pkg,pick.value)}catch(err){msg+=' · Åpnet, men varsel feilet: '+err.message}}messages[pkg]=msg;status.textContent=msg;D=await call('bootstrap');renderAdminBonus();renderBonus()}
   catch(e){status.textContent='Feil: '+(e.message||'Kunne ikke lagre')}finally{buttons.forEach(b=>b.disabled=false)}
  }
  for(const [name,mode] of [['Åpne i 90 minutter','open'],['Lås nå','lock'],['Lagre egen frist','deadline'],['Lås ved første kampstart','first_game']]){
   const b=make('button',name);b.type='button';b.className='secondary';b.onclick=()=>run(mode);wrap.append(b);
  }
  wrap.append(status);body.append(wrap);
 });
};
if(D?.user?.is_admin)renderAdminBonus();
})();