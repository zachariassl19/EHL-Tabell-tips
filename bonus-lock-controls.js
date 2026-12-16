(()=>{'use strict';
if(typeof renderAdminBonus!=='function')return;
const old=renderAdminBonus;const messages={};
async function notifyOpening(pkg,id){const res=await fetch('https://bioqeczhqedlhbvprxci.supabase.co/functions/v1/ehl-push',{method:'POST',headers:{'content-type':'application/json','x-session-token':localStorage.getItem('ehlToken')||''},body:JSON.stringify({action:'admin_notify_bonus_open',package:pkg,...(id?{task_id:Number(id)}:{})})});const data=await res.json();if(!res.ok)throw Error(data.error||'Kunne ikke sende varsel');if(!data.recipients)return 'Ingen mottakere. Ingen nye varsler sendt.';return 'Varsel sendt til '+data.recipients+' deltaker(e) / '+data.sent+' enhet(er)'+(data.failed?' · '+data.failed+' feilet':'');}
window.ehlNotifyBonusOpening=notifyOpening;
const style=document.createElement('style');style.textContent='.bonusLockTools{border-top:1px solid #354257;margin-top:15px;padding-top:12px}.bonusLockTools button{margin:5px 5px 5px 0;width:auto}.bonusLockTools select,.bonusLockTools input{max-width:100%;box-sizing:border-box;background:#111d2d;color:#fff;border:1px solid #354257;border-radius:8px;padding:10px}.bonusLockTools label{display:block;margin:8px 0}.bonusLockWarning{color:#ffbe81;font-size:12px}';document.head.append(style);
function make(tag,text){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n}
const local=EHL.localTime;
renderAdminBonus=function(){
 old();
 if(!D?.user?.is_admin)return;
 document.querySelectorAll('#adminBonus .monthlyAdminCard').forEach((card,i)=>{
  const pkg=card.dataset.package;if(!pkg)return;
  const tasks=(D.bonusTasks||[]).filter(t=>t.source_rule?.package===pkg);
  if(!tasks.length)return;
  const body=card.querySelector('.monthlyAdminBody');if(!body)return;
  const wrap=make('section');wrap.className='bonusLockTools';
  wrap.append(make('h4','🔐 Låsing av oppgaver'));
  const pick=make('select');pick.append(new Option('Hele pakken',''));
  tasks.forEach(t=>{const o=new Option(t.title+(t.status==='settled'?' · Avgjort 🔒':''),String(t.id));o.disabled=t.status==='settled';pick.append(o)});
  const label=make('label','Velg hva du vil styre');label.append(pick);wrap.append(label);
  const date=make('input');date.type='datetime-local';date.value=local(tasks[0].deadline);
  const dl=make('label','Egen svarfrist');dl.append(date);wrap.append(dl);
  const warning=make('p','⚠️ Åpning etter kampstart kan gi deltakere tilgang til kjent resultat.');warning.className='bonusLockWarning';wrap.append(warning);
  const notify=make('input');notify.type='checkbox';notify.style.cssText='width:auto;margin:0 8px 0 0;vertical-align:middle';const notifyLabel=make('label');notifyLabel.append(notify,document.createTextNode('Send varsel til deltakerne ved åpning'));wrap.append(notifyLabel);
  const status=make('p',messages[pkg]||'');status.className='monthlyAdminMsg';status.setAttribute('role','status');
  const review=make('p');review.className='monthlyAdminSmall';wrap.append(review);
  const affected=()=>tasks.filter(t=>t.status!=='settled'&&(!pick.value||String(t.id)===pick.value));
  function sync(){
   const rows=affected(),dates=new Set(rows.map(t=>t.deadline));
   date.value=dates.size===1?local(rows[0]?.deadline):'';
   review.textContent=(dates.size>1?'Flere frister · ':'')+rows.map(t=>t.title+' · '+(fmt(t.deadline)||'Ingen frist')).join(' / ')+
    (!pick.value&&rows.length<tasks.length?' · Forblir låst – '+tasks.filter(t=>t.status==='settled').map(t=>t.title).join(', '):'');
   wrap.querySelectorAll('button').forEach(b=>b.disabled=!rows.length);
  }
  pick.onchange=sync;
  async function run(mode){
   if(!affected().length)return;
   if(mode==='deadline'&&!date.value){status.textContent='Velg dato og klokkeslett.';return}
   const reason=mode==='open'?prompt('Åpne i 90 minutter · '+pkg+' · '+affected().length+' spørsmål. Begrunn åpningen')?.trim():mode;
   if(!reason)return;
   let iso;try{if(mode==='deadline')iso=EHL.osloIso(date.value)}catch(e){status.textContent=e.message;return}


   const payload={package:pkg,mode,reason,versions:affected().map(t=>[t.id,t.updated_at]),...(pick.value?{task_id:Number(pick.value)}:{}),...(mode==='deadline'?{deadline:iso}:{}),...(mode==='open'?{minutes:90}:{})};
   const buttons=Array.from(wrap.querySelectorAll('button'));buttons.forEach(b=>b.disabled=true);status.textContent='Lagrer…';
   try{const result=await call('admin_bonus_lock_control',payload);let msg='✓ Lagret · '+affected().map(t=>t.title+' · '+fmt(result.deadline)).join(' / ');if(mode==='open'&&notify.checked){try{msg+=' · '+await notifyOpening(pkg,pick.value)}catch(err){msg+=' · Åpnet, men varsel feilet: '+err.message}}messages[pkg]=msg;status.textContent=msg;D=await call('bootstrap');renderAdminBonus();renderBonus()}
   catch(e){status.textContent='Feil: '+(e.message||'Kunne ikke lagre')}finally{buttons.forEach(b=>b.disabled=false)}
  }
  for(const [name,mode] of [['Åpne i 90 minutter','open'],['Lås nå','lock'],['Lagre egen frist','deadline'],['Lås ved første kampstart','first_game']]){
   const b=make('button',name);b.type='button';b.className='secondary';b.onclick=()=>run(mode);wrap.append(b);
  }
  wrap.append(status);body.prepend(wrap);sync();
 });
};
if(D?.user?.is_admin)renderAdminBonus();
})();