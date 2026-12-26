// Shared shortcut for published questions. Keep the original view intact for Back.
(()=>{
 const el=(tag,label)=>{const n=document.createElement(tag);if(label)n.textContent=label;return n};
 const box=el('section'),toggle=el('button'),list=el('div');
 box.id='questions';box.hidden=true;list.hidden=true;list.id='remaining';
 toggle.setAttribute('aria-controls',list.id);toggle.setAttribute('aria-expanded','false');
 toggle.setAttribute('aria-live','polite');box.append(toggle,list);
 const banner=document.querySelector('.card.deadline');
 banner.before(box);
 const css=el('style');
 css.textContent=`
 #leaderboardView .prize{padding:12px 16px}
 #leaderboardView .prize h3{font-size:16px;margin:0}
 #leaderboardView .prize p{font-size:14px;margin:5px 0 0}
 #lb .lbBreak{font-size:14px;line-height:1.6}
 #lb summary{cursor:pointer;padding:9px 0;color:#ffb364}
 #lb .lb{grid-template-columns:32px minmax(0,1fr) auto}
 #questions,#pushCard{grid-column:1/-1}
 #questions>button{font-weight:750}
 #adminView .adminNav{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(120px,100%),1fr));position:static}
 #adminView .adminNav button{min-height:44px;white-space:normal}
 #bonusTasks .packTile{height:auto;max-height:none}
 #questions{margin:0 0 16px;border:1px solid #344151;border-radius:16px;background:#101723;overflow:hidden}
 #questions button,.answerNav button{min-height:44px;font-size:15px}
 #questions>button,#remaining button{width:100%;display:flex;align-items:center;text-align:left;justify-content:space-between;gap:12px;background:transparent;color:#ffae52;padding:15px 18px;border:0;border-radius:0;box-shadow:none}
 #questions>button:after{content:'＋'}#questions>button[aria-expanded=true]:after{content:'−'}
 #questions>button.done{color:#78dda8}#remaining button{color:white;border-top:1px solid #334051}
 #remaining button:hover,#questions>button:hover{background:#1b2736}
 #remaining small{display:block;font-weight:500;color:#bfccdc;margin-top:5px;font-size:14px}
 #remaining b{color:#ffae52;flex:none}#remaining p{padding:0 18px}
 #questions button:focus-visible{outline:2px solid #ffad56;outline-offset:-3px}
 .answerNav{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:10px;grid-column:1/-1}
 .answerNav button{background:#233146;color:white}
 #bonusTasks .packTaskList:has(.locked),#bonusTasks .packTaskList:has(.settled){grid-template-columns:1fr}
 #bonusTasks .compactResult{min-height:0;height:auto;padding:15px}
 #bonusTasks .compactResult summary{padding:9px 0;cursor:pointer}
 #bonusTasks .tiny,#bonusTasks small,.lb .tiny{font-size:14px;line-height:1.45}
 #bonusTasks .bonusSeasonToggle{margin:12px 0}
 @media(max-width:640px){body #app .tabs{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:4px!important;position:static!important}
 body #app .tabs #adminTab:not(.hidden){grid-column:1/-1} body #app .tabs .tab{min-width:0!important;min-height:44px;padding:6px 2px!important;font-size:13px!important}}
 `;
 document.head.append(css);
 const tab=v=>document.querySelector('.tab[data-view="'+v+'"]');
 const active=()=>document.querySelector('.tab.on')?.dataset.view;
 tab('leaderboard').textContent='Stilling';
 let origin=null,current=null,failed=false,busy=false,revision=0;
 const time=t=>t.deadline?Date.parse(t.deadline):Infinity;
 const available=t=>t.is_open&&t.status==='open'&&t.source_rule?.group!=='easter'&&
  (!t.opens_at||Date.parse(t.opens_at)<=Date.now())&&time(t)>=Date.now()&&t.actual_value==null;
 const missing=()=>D.bonusTasks.filter(t=>available(t)&&!D.bonusPicks.some(p=>p.task_id===t.id&&String(p.value?.value??p.value??'')!=='')).sort((a,b)=>time(a)-time(b));
 function panel(open){list.hidden=!open;toggle.setAttribute('aria-expanded',String(open))}
 function restore(){
  document.querySelector('.answerNav')?.remove();current=null;
  if(origin){tab(origin.view)?.click();window.packRoute.restore(origin.pack)}
  show();panel(true);toggle.focus();window.scrollTo(0,0)
 }
 function jump(t){
  if(!available(t)){show();return}
  const nm=t.source_rule?.group==='nm';
  tab(nm?'nm':'bonus').click();
  if(!nm)window.packRoute.open(t);
  const input=[...document.querySelectorAll('[data-answer]')].find(n=>n.dataset.answer===String(t.id)&&!n.disabled);
  if(!input){list.prepend(el('p','Spørsmålet er ikke tilgjengelig. Oppdater siden.'));return}
  document.querySelector('.answerNav')?.remove();
  current=t.id;panel(false);
  if(history.state?.ehl!=='field')history.pushState({ehl:'field'},'');
  const nav=el('div');nav.className='answerNav';input.parentElement.append(nav);
  show();input.focus({preventScroll:true});input.scrollIntoView({block:'center'});
 }
 function show(){
  if(typeof D==='undefined'||!D?.user||D.user.is_admin)return;
  box.hidden=false;banner.hidden=active()!=='tips';banner.style.display=banner.hidden?'none':'';
  const tasks=missing(),n=tasks.length;
  const season=!locked()&&(!D.tip?.table_tip?.length||!['coach_pick','points_pick','worst_pick','positive_pick'].every(k=>D.tip[k]));
  const nm=D.nmOpen&&Date.parse(D.settings.nm_deadline)>=Date.now()&&(!D.nmBracketPick||!D.tip?.mvp_pick||!D.tip?.playoff_points_pick);
  toggle.className=!failed&&!n&&!season&&!nm?'done':'';
  toggle.textContent=failed?'Kunne ikke hente spørsmål':n===1?'Du har 1 ubesvart spørsmål':n?'Du har '+n+' ubesvarte spørsmål':(nm||season?'':'✓ ')+'Du har ingen ubesvarte spørsmål';
  const focus=document.activeElement?.dataset.route;
  list.replaceChildren();
  function row(key,name,desc,action,fn){
   const btn=el('button'),title=el('span',name);btn.dataset.route=key;
   if(desc)title.append(el('small',desc));btn.append(title,el('b',action));btn.onclick=fn;list.append(btn);
   if(btn.dataset.route===focus)btn.focus({preventScroll:true})
  }
  if(failed)row('retry','Oppdater spørsmål','','Prøv igjen',refresh);
  for(const t of tasks)row(t.id,t.title,window.packRoute.name(t)+(t.deadline?' · Frist '+fmt(t.deadline):''),'Svar nå',()=>jump(t));
  for(const [id,title,on] of [['tips','sesongtips',season],['nm','NM',nm]])if(on)row(id,'Fortsett '+title,'Uferdig skjema','Fortsett',()=>{panel(false);tab(id).click()});
  if(!n&&!nm&&!season&&!failed){
   const next=D.bonusTasks.filter(t=>t.status==='open'&&t.source_rule?.group!=='easter'&&Date.parse(t.opens_at)>Date.now()).sort((a,b)=>Date.parse(a.opens_at)-Date.parse(b.opens_at))[0];
   list.append(el('p','Du er à jour. '+(D.bonusTasks.some(available)?'Alt er besvart.':'Ingen åpne spørsmål.')+(next?' Neste åpning '+fmt(next.opens_at):'')))
  }
  const bar=document.querySelector('.answerNav');
  if(bar){
   bar.replaceChildren();const back=el('button','Tilbake til listen');back.onclick=()=>history.state?.ehl==='field'?history.back():restore();bar.append(back);
   if(!tasks.some(t=>t.id===current)){
    if(n){const next=el('button','Neste ubesvarte');next.onclick=()=>jump(tasks[0]);bar.append(next)}
    else if(!failed&&!nm&&!season)bar.append(el('span','Du er à jour'))
   }
  }
 }
 toggle.onclick=()=>{
  if(current!=null){history.back();return}
  if(!list.hidden){if(history.state?.ehl==='list')history.back();else panel(false);return}
  origin={view:active(),pack:window.packRoute.snapshot(),scroll:scrollY};
  history.pushState({ehl:'list'},'');show();panel(true);
 };
 addEventListener('popstate',e=>{
  if(!origin)return;
  if(e.state?.ehl==='list')restore();
  else{panel(false);if(current!=null){tab(origin.view).click();window.packRoute.restore(origin.pack)}
   document.querySelector('.answerNav')?.remove();current=null;toggle.focus({preventScroll:true});window.scrollTo(0,origin.scroll);origin=null;show()}
 });
 document.querySelector('.tabs').addEventListener('click',e=>{if(e.isTrusted){origin=null;current=null;panel(false);document.querySelector('.answerNav')?.remove()}queueMicrotask(show)});
 window.addEventListener('tipsChanged',()=>{revision++;show()});
 async function refresh(){
  if(busy||!D?.user||D.user.is_admin||document.hidden)return;
  busy=true;const rev=revision,old=D;
  try{
   const data=await call('bootstrap');
   if(old!==D||rev!==revision||data.user.slug!==D.user.slug)return;
   if(!Array.isArray(data.bonusTasks)||!Array.isArray(data.bonusPicks))throw Error();
   failed=false;
   const changed=JSON.stringify([D.bonusTasks,D.bonusPicks])!==JSON.stringify([data.bonusTasks,data.bonusPicks]);
   if(changed){
    const bar=document.querySelector('.answerNav'),focus=document.activeElement?.dataset.answer;
    D.bonusTasks=data.bonusTasks;D.bonusPicks=data.bonusPicks;renderBonus();
    if(bar&&current!=null){
     const activeField=[...document.querySelectorAll('[data-answer]')].find(f=>f.dataset.answer===String(current));
     if(activeField){activeField.parentElement.append(bar);if(focus)activeField.focus({preventScroll:true})}
     else restore()
    }
   }
   if(D.nmOpen!==data.nmOpen||D.settings.nm_deadline!==data.settings.nm_deadline||changed&&active()==='nm'){
    D.nmOpen=data.nmOpen;D.settings=data.settings;D.nmBracket=data.nmBracket;renderNmState()
   }
  }catch{failed=true}finally{busy=false;show()}
 }
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});
 setInterval(refresh,60000);
 setInterval(()=>{if(typeof D==='undefined'||!D?.user||D.user.is_admin)return;
  if(D.bonusTasks.some(t=>t.is_open&&time(t)<Date.now())){
   D.bonusTasks.forEach(t=>{if(time(t)<Date.now())t.is_open=false});renderBonus();renderNmState();
   if(current!=null&&!D.bonusTasks.some(t=>t.id===current&&available(t))){
    restore();list.prepend(el('p','Fristen er ute. Bare bekreftede svar er lagret.'))
   }else show()
  }
 },1000);
 window.addEventListener('tipsReady',show);show();
})();
