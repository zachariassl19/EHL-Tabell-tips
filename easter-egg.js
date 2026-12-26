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
 const modal=document.createElement('dialog');modal.id='easterSolvedModal';modal.setAttribute('aria-label','Du fant easter egget!');
 const style=document.createElement('style');style.textContent=`
 #easterSolvedModal{position:fixed;inset:0;margin:auto;width:min(520px,92vw);max-height:94dvh;overflow:visible;padding:clamp(12px,3vw,24px);border:1px solid #b38a42;border-radius:26px;background:radial-gradient(ellipse at top,#60451d,#101725 65%);color:#fff;text-align:center;box-shadow:0 0 80px #c99c4355}
 #easterSolvedModal::backdrop{background:#050810ed}
 #easterSolvedModal .eggScene{position:relative;height:clamp(165px,32dvh,240px);margin:auto;width:100%;overflow:hidden;isolation:isolate}
 #easterSolvedModal .eggShell{position:absolute;width:94px;height:132px;left:calc(50% - 47px);top:calc(50% - 42px);background:linear-gradient(135deg,#fff5c2,#dca94a 55%,#93601e);border-radius:50% 50% 46% 46% / 65% 65% 35% 35%;box-shadow:inset -8px -8px 20px #6b451c55}
 #easterSolvedModal .eggTop{clip-path:polygon(0 0,100% 0,100% 52%,76% 46%,59% 57%,41% 47%,22% 56%,0 49%);animation:eggTopHatch 5.8s ease-in-out both}
 #easterSolvedModal .eggBottom{clip-path:polygon(0 49%,22% 56%,41% 47%,59% 57%,76% 46%,100% 52%,100% 100%,0 100%);animation:eggBottomHatch 5.8s ease-in-out both}
 #easterSolvedModal .eggShell{transform-origin:50% 90%}
 #easterSolvedModal .eggGlow{position:absolute;inset:0;pointer-events:none;background:repeating-conic-gradient(from 0deg,transparent 0deg 12deg,#ffdb7540 15deg 18deg,transparent 23deg 36deg);mask-image:radial-gradient(ellipse,#000,transparent 70%);animation:eggGlow 6.5s ease-out both}
 #easterSolvedModal .eggReward{position:absolute;left:0;right:0;top:calc(50% - 20px);font-size:42px;font-weight:950;color:#fff0b5;text-shadow:0 0 12px #fff7c9,0 0 35px #ffb53d,0 0 65px #ffd66c;animation:eggRewardRise 6.5s ease-out both}
 #easterSolvedModal .eggReveal{animation:eggReveal 7s both} #easterSolvedModal .eggReveal p{margin:8px 0} #easterSolvedModal .eggReveal h2{font-size:clamp(21px,4vw,30px)!important}
 @keyframes eggTopHatch{0%,8%{transform:rotate(0)}15%,29%{transform:rotate(-7deg)}22%,36%{transform:rotate(7deg)}43%{transform:rotate(-4deg)}49%{transform:rotate(4deg)}55%{transform:rotate(0)}65%{transform:translate(-5px,-8px) rotate(-5deg)}100%{transform:translate(-62px,-35px) rotate(-35deg);opacity:0}}
 @keyframes eggBottomHatch{0%,8%{transform:rotate(0)}15%,29%{transform:rotate(-7deg)}22%,36%{transform:rotate(7deg)}43%{transform:rotate(-4deg)}49%{transform:rotate(4deg)}55%,65%{transform:rotate(0)}100%{transform:translate(62px,10px) rotate(22deg);opacity:0}}
 @keyframes eggGlow{0%,52%{opacity:0;transform:scale(.2) rotate(0deg)}72%{opacity:.85;transform:scale(1) rotate(10deg)}100%{opacity:1;transform:scale(1.3) rotate(25deg)}}
 @keyframes eggRewardRise{0%,55%{opacity:0;transform:translateY(28px) scale(.4)}65%{opacity:1;transform:translateY(15px) scale(.6)}100%{opacity:1;transform:translateY(-22px) scale(1.18)}}
 @keyframes eggReveal{0%,80%{opacity:0;visibility:hidden;transform:translateY(8px)}100%{opacity:1;visibility:visible;transform:none}}
 @media(prefers-reduced-motion:reduce){#easterSolvedModal *{animation-duration:.01ms!important}}
 `;modal.append(style);
 const body=document.createElement('div');body.innerHTML='<div class="eggScene"><div class="eggGlow"></div><div class="eggShell eggBottom"></div><div class="eggShell eggTop"></div><div class="eggReward">+3</div></div><div class="eggReveal"><div class="ey">FUNNET</div><h2 style="font-size:30px;margin:8px 0">Du fant easter egget!</h2><p>Du har løst alle de skjulte sporene.</p><p class="eggResult" style="color:#ffe4a0;font-weight:900">+3 poeng</p><button class="primary" type="button">Ta meg tilbake</button></div>';modal.append(body);
 if(D?.user?.is_admin){modal.querySelector('.ey').textContent='FUNNET · TEST';modal.querySelector('.eggResult').textContent='+3 testpoeng (0 registrert)'}
 modal.querySelector('button').onclick=()=>modal.close();modal.addEventListener('close',()=>modal.remove());document.body.append(modal);modal.showModal();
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
['nm','#easterNmTrophy','#b88d51',12,'Du er nesten i mål. En kongepokal løftes ikke på første forsøk.']
];
let stage=null,who=null,busy=false,loading=false,openHint=false,trophyClicks=0;
function eligible(){return typeof D!=='undefined'&&D?.user&&!document.getElementById('app')?.classList.contains('hidden')}
function decorateRules(){
 const btn=document.getElementById('easterHintBtn'),hint=document.getElementById('easterHintText'),row=document.getElementById('easterScoreRow');
 if(!btn||!hint||!row)return;
 row.onclick=null;row.style.cursor='';
 if(solved()||stage===route.length){btn.textContent=D.user.is_admin?'Test på nytt':'Funnet ✓';btn.disabled=!D.user.is_admin;hint.classList.remove('hidden');delete hint.dataset.msg;hint.textContent=D.user.is_admin?'🥚 Test fullført. Ingen poeng registrert.':'🥚 Funnet. Du har sikret deg de 3 skjulte poengene.';btn.onclick=D.user.is_admin?e=>{e.stopPropagation();stage=0;trophyClicks=0;openHint=false;decorateRules();place()}:null;return}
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
 if(stage===9){document.querySelectorAll('.secret-egg-v3').forEach(x=>x.remove());return}
 if(!target||!target.getClientRects().length)target=section?.querySelector('.card h2, .card h3, .card p');
 const current=document.querySelector('.secret-egg-v3');
 if(current&&current.dataset.stage===String(stage)&&current.parentElement===target&&section&&!section.classList.contains('hidden'))return;
 document.querySelectorAll('.secret-egg-v3').forEach(x=>x.remove());
 if(!target||!section||section.classList.contains('hidden')||!target.getClientRects().length)return;
 const b=document.createElement('button');b.type='button';b.className='secret-egg-v3';b.dataset.stage=String(stage);b.setAttribute('aria-label','Skjult egg');b.style.cssText='display:inline-flex;vertical-align:middle;align-items:center;justify-content:center;width:22px;height:22px;padding:0;margin:0 2px;border:0;background:transparent;box-shadow:none;min-width:0;min-height:0;cursor:pointer;opacity:.83';
 b.innerHTML='<svg aria-hidden="true" width="'+size+'" height="'+(size+3)+'" viewBox="0 0 20 24"><path fill="'+color+'" d="M10 1C5 1 1 11 1 16a9 8 0 0 0 18 0C19 11 15 1 10 1Z"/><path d="M4 15l4 2 4-3 4 2" stroke="'+color+'" stroke-opacity=".5" fill="none"/></svg>';
 b.onclick=async e=>{e.preventDefault();e.stopPropagation();if(!e.isTrusted||busy||b.dataset.stage!==String(stage))return;busy=true;const before=stage;try{const event=before===9?'v3_claim':'v3_tab_'+route[before][0];const res=D.user.is_admin?{stage:before+1,solved:before===route.length-1}:await call('easter_step',{event});if(res.solved){stage=route.length;b.remove();showSolved();confetti();if(!D.user.is_admin){try{D=await call('bootstrap');renderLb();renderRules()}catch(err){console.error('Easter egg score refresh',err)}}}else if(Number.isInteger(res.stage)&&res.stage>before){stage=res.stage;b.remove();toast(route[stage]?.[4]);decorateRules()}}catch(err){console.error('Easter egg step',err);toast('Kunne ikke lagre egget. Prøv igjen.')}finally{busy=false;place()}};
 target.append(b);
 
}
function toast(msg){document.getElementById('eggToast')?.remove();const t=document.createElement('div');t.id='eggToast';t.style.cssText='position:fixed;bottom:72px;left:50%;transform:translateX(-50%);width:min(320px,85vw);z-index:4900;padding:14px;background:#192330;color:#e9e2d8;border:1px solid #465265;border-radius:12px;box-shadow:0 6px 30px #0008;font-size:13px';t.textContent=msg||'';t.style.cssText='padding:12px;color:#ffe0ac;font-size:15px';t.setAttribute('role','status');(document.querySelector('.view:not(.hidden)')||document.body).prepend(t);setTimeout(()=>t.remove(),6500)}
function confetti(){
 const m=document.getElementById('easterSolvedModal');if(!m||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const c=document.createElement('canvas');c.setAttribute('aria-hidden','true');c.style.cssText='position:fixed;inset:0;width:100vw;height:100dvh;pointer-events:none;z-index:99999';m.append(c);
 const ctx=c.getContext('2d');if(!ctx){c.remove();return}let w,h,dpr;function resize(){w=innerWidth;h=innerHeight;dpr=Math.min(devicePixelRatio||1,2);c.width=w*dpr;c.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)}resize();const colors=['#f9d66b','#b88628','#fff1a8','#e9ac36','#ffdf91'];const bits=Array.from({length:480},(_,i)=>({x:Math.random(),delay:3.6+Math.random()*4.2,dur:3.2+Math.random()*2.8,drift:(Math.random()-.5)*.35,rot:Math.random()*6,spin:(Math.random()-.5)*10,size:5+Math.random()*7,color:colors[i%5]}));const start=performance.now();function frame(now){if(!m.isConnected||!m.open){c.remove();return}if(w!==innerWidth||h!==innerHeight)resize();const t=(now-start)/1000;ctx.clearRect(0,0,w,h);for(const p of bits){const u=(t-p.delay)/p.dur;if(u<0||u>1)continue;ctx.save();ctx.translate((p.x+p.drift*u)*w+Math.sin(u*9+p.rot)*15,-20+u*(h+40));ctx.rotate(p.rot+p.spin*u);ctx.fillStyle=p.color;ctx.fillRect(-p.size/2,-p.size/2,p.size,p.size*1.5);ctx.restore()}if(t<14)requestAnimationFrame(frame);else c.remove()}requestAnimationFrame(frame)
}
async function liftTrophy(e){
 if(!eligible()||!e.isTrusted||stage!==9||busy||solved())return;
 if(!e.target.closest?.('#easterNmTrophy,#nmOpen .nmTrophy,#nmOpen .nmTrophyFallback'))return;
 if(document.getElementById('nmView')?.classList.contains('hidden'))return;
 e.preventDefault();e.stopPropagation();trophyClicks++;
 if(trophyClicks<5)return;
 busy=true;
 try{
  const res=D.user.is_admin?{stage:route.length,solved:true}:await call('easter_step',{event:'v3_claim'});
  if(res.solved){stage=route.length;showSolved();confetti();if(!D.user.is_admin){try{D=await call('bootstrap');renderLb();renderRules()}catch(err){console.error('Easter egg score refresh',err)}}}
  else{trophyClicks=4;toast('Kunne ikke fullføre utfordringen. Prøv igjen.')}
 }catch(err){trophyClicks=4;console.error('Easter egg claim',err);toast('Kunne ikke lagre egget. Prøv igjen.')}
 finally{busy=false;place()}
}
async function refresh(){if(!eligible()){who=null;stage=null;trophyClicks=0;place();return}const id=D.user.slug;if(who!==id){who=id;stage=null;trophyClicks=0;openHint=false;document.querySelectorAll('.secret-egg-v3').forEach(x=>x.remove())}if(stage===null&&!loading){loading=true;try{const r=D.user.is_admin?{stage:0,solved:false}:await call('easter_step',{event:'status'});if(who===id){stage=r.solved?route.length:r.stage??null}}catch{}finally{loading=false}}place()}
setInterval(refresh,700);
document.addEventListener('click',liftTrophy,true);
document.addEventListener('click',e=>{if(e.target.closest?.('.tab[data-view]'))setTimeout(refresh,50)});
})();