(()=>{
'use strict';


function easterTask(){
  return (D?.bonusTasks||[]).find(t=>t.code==='easter_egg_360');
}
function solved(){
  if(D?.user?.is_admin)return stage===route.length;
  const t=easterTask();
  return !!(t&&(D?.bonusPicks||[]).some(p=>p.task_id===t.id&&Number(p.points)===3));
}
function showSolved(){
  document.getElementById('easterSolvedModal')?.remove();
  const modal=document.createElement('div');modal.id='easterSolvedModal';
  modal.style.cssText='position:fixed;inset:0;z-index:5000;background:rgba(2,5,10,.92);display:grid;place-items:center;padding:18px';
  modal.innerHTML='<div style="width:min(520px,100%);padding:28px;border-radius:24px;border:1px solid #735025;background:radial-gradient(circle at 50% 0,rgba(255,122,0,.20),transparent 55%),#0d131d;text-align:center;box-shadow:0 30px 100px rgba(0,0,0,.6)"><div style="font-size:62px">🥚</div><div class="ey">FUNNET</div><h2 style="font-size:30px;margin:8px 0">Du fant easter egget!</h2><p style="color:#cbd5e1">Ikke verst. Det var ikke meningen at denne skulle være enkel.</p><div class="eggReward" style="font-size:34px;font-weight:950;color:#ffb56e;margin:16px 0">+3 poeng</div><button class="primary" type="button">Ta meg tilbake</button></div>';
  if(D?.user?.is_admin){modal.querySelector('.ey').textContent='FUNNET · TEST';modal.querySelector('.eggReward').textContent='+3 testpoeng (0 registrert)';}
  modal.querySelector('button').onclick=()=>modal.remove();
  modal.onclick=e=>{if(e.target===modal)modal.remove()};
  document.body.append(modal);
}

const route=[
['tips','#ranking tbody tr:nth-child(5) .tablePlace','#64748b',9,'Start der du spådde fremtiden. Se mellom plasseringene.'],
['bonus','#bonusView h2','#a58d72',11,'Kalenderen har flere muligheter enn du tror.'],
['nm','#nmLocked h2','#77818e',8,'Den største pokalen venter på sin tur.'],
['live','#liveView .tiny','#8996a5',10,'Det som skjer på isen akkurat nå har også små detaljer.'],
['leaderboard','#leaderboardView .prize p','#b29b72',8,'Se hva som står på spill for den som vinner.'],
['rules','#rules .rule:nth-of-type(3) span','#8490a2',11,'Ikke alle riktige svar gir samme uttelling.'],
['live','#liveView h2','#778899',8,'Isen kaller igjen.'],
['tips','#tipsView .tiny','#8e9aa9',9,'Vend tilbake til spådommene før sesongen.'],
['rules','#easterScoreRow','#8d806d',10,'En linje i regnskapet skjuler noe ekstra.'],
['rules','#easterHintText','#b88d51',12,'Hemmeligheten er nær. Les hintet en siste gang.']
];
let stage=null,who=null,busy=false,loading=false,openHint=false;
function eligible(){return typeof D!=='undefined'&&D?.user&&!document.getElementById('app')?.classList.contains('hidden')}
function decorateRules(){
 const btn=document.getElementById('easterHintBtn'),hint=document.getElementById('easterHintText'),row=document.getElementById('easterScoreRow');
 if(!btn||!hint||!row)return;
 row.onclick=null;row.style.cursor='';
 if(solved()||stage===route.length){btn.textContent=D.user.is_admin?'Test på nytt':'Funnet ✓';btn.disabled=!D.user.is_admin;hint.classList.remove('hidden');hint.textContent=D.user.is_admin?'🥚 Test fullført. Ingen poeng registrert.':'🥚 Funnet. Du har sikret deg de 3 skjulte poengene.';btn.onclick=D.user.is_admin?e=>{e.stopPropagation();stage=0;openHint=false;decorateRules();place()}:null;return}
 btn.disabled=false;btn.textContent=openHint?'Skjul hint':'Hint';
 hint.classList.toggle('hidden',!openHint);
 const msg=route[stage]?.[4]||'Leter etter neste spor…';
 // Keep the egg node intact when updating the hint.
 if(hint.dataset.msg!==msg){const egg=hint.querySelector('.secret-egg-v3');hint.textContent=msg;hint.dataset.msg=msg;if(egg&&egg.dataset.stage===String(stage))hint.append(egg)}
 btn.onclick=e=>{e.stopPropagation();openHint=!openHint;decorateRules();place()};
}
function place(){
 if(!eligible()){document.querySelectorAll('.secret-egg-v3').forEach(x=>x.remove());return}
 decorateRules();
 const r=route[stage];if(!r||solved()){document.querySelectorAll('.secret-egg-v3').forEach(x=>x.remove());return}
 const [view,selector,color,size]=r;
 const section=document.getElementById(view+'View');
 let target=document.querySelector(selector);
 if(stage===9&&(!target||!openHint||!target.getClientRects().length)){document.querySelectorAll('.secret-egg-v3').forEach(x=>x.remove());return}
 if(!target||!target.getClientRects().length)target=section?.querySelector('.card h2, .card h3, .card p');
 const current=document.querySelector('.secret-egg-v3');
 if(current&&current.dataset.stage===String(stage)&&current.parentElement===target&&section&&!section.classList.contains('hidden'))return;
 document.querySelectorAll('.secret-egg-v3').forEach(x=>x.remove());
 if(!target||!section||section.classList.contains('hidden')||!target.getClientRects().length)return;
 const b=document.createElement('button');b.type='button';b.className='secret-egg-v3';b.dataset.stage=String(stage);b.setAttribute('aria-label','Skjult egg');b.style.cssText='display:inline-flex;vertical-align:middle;align-items:center;justify-content:center;width:22px;height:22px;padding:0;margin:0 2px;border:0;background:transparent;box-shadow:none;min-width:0;min-height:0;cursor:pointer;opacity:.83';
 b.innerHTML='<svg aria-hidden="true" width="'+size+'" height="'+(size+3)+'" viewBox="0 0 20 24"><path fill="'+color+'" d="M10 1C5 1 1 11 1 16a9 8 0 0 0 18 0C19 11 15 1 10 1Z"/><path d="M4 15l4 2 4-3 4 2" stroke="'+color+'" stroke-opacity=".5" fill="none"/></svg>';
 b.onclick=async e=>{e.preventDefault();e.stopPropagation();if(!e.isTrusted||busy||b.dataset.stage!==String(stage))return;busy=true;const before=stage;try{const event=before===9?'v3_claim':'v3_tab_'+route[before][0];const res=D.user.is_admin?{stage:before+1,solved:before===route.length-1}:await call('easter_step',{event});if(res.solved){stage=route.length;b.remove();showSolved();confetti();if(!D.user.is_admin){try{D=await call('bootstrap');renderLb();renderRules()}catch(err){console.error('Easter egg score refresh',err)}}}else if(Number.isInteger(res.stage)&&res.stage>before){stage=res.stage;b.remove();toast(route[stage]?.[4]);decorateRules()}}catch(err){console.error('Easter egg step',err);toast('Kunne ikke lagre egget. Prøv igjen.')}finally{busy=false;place()}};
 target.append(b);
 if(stage===9){b.style.pointerEvents='auto';b.style.touchAction='manipulation';b.style.position='relative';b.style.zIndex='1';}
}
function toast(msg){document.getElementById('eggToast')?.remove();const t=document.createElement('div');t.id='eggToast';t.style.cssText='position:fixed;bottom:72px;left:50%;transform:translateX(-50%);width:min(320px,85vw);z-index:4900;padding:14px;background:#192330;color:#e9e2d8;border:1px solid #465265;border-radius:12px;box-shadow:0 6px 30px #0008;font-size:13px';t.textContent=msg||'';document.body.append(t);setTimeout(()=>t.remove(),6500)}
function confetti(){const m=document.getElementById('easterSolvedModal');if(!m||matchMedia('(prefers-reduced-motion: reduce)').matches)return;for(let i=0;i<42;i++){const p=document.createElement('i');p.style.cssText='position:absolute;pointer-events:none;top:-15px;left:'+Math.random()*100+'%;width:6px;height:10px;background:'+['#eeb053','#ff8b35','#d7e0ef','#496994'][i%4];m.append(p);p.animate([{transform:'translateY(0) rotate(0deg)',opacity:1},{transform:'translateY(100vh) rotate(540deg)',opacity:0}],{duration:1500+Math.random()*1800,fill:'forwards'}).onfinish=()=>p.remove()}}
async function refresh(){if(!eligible()){who=null;stage=null;place();return}const id=D.user.slug;if(who!==id){who=id;stage=null;openHint=false;document.querySelectorAll('.secret-egg-v3').forEach(x=>x.remove())}if(stage===null&&!loading){loading=true;try{const r=D.user.is_admin?{stage:0,solved:false}:await call('easter_step',{event:'status'});if(who===id){stage=r.solved?route.length:r.stage??null}}catch{}finally{loading=false}}place()}
setInterval(refresh,700);
document.addEventListener('click',e=>{const b=e.target.closest?.('.secret-egg-v3');if(b&&b.dataset.stage==='9'&&stage===9&&e.isTrusted){b.onclick(e);return}if(e.target.closest?.('.tab[data-view]'))setTimeout(refresh,50)},true);
})();