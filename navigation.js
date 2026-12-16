(()=>{
 'use strict';
 const toggle=$('#inboxToggle'), list=$('#todoList');
 const tab=v=>document.querySelector('.tabs [data-view="'+v+'"]');
 const current=()=>$('.tabs .on')?.dataset.view||'tips';
 let route, owner, timer, refreshing, error=false, lastFocus, lastCheck=0;
 const node=(tag,label,cls='')=>{const e=document.createElement(tag);e.textContent=label;e.className=cls;return e};
 const button=(label,fn)=>{const b=node('button',label,'secondary');b.type='button';b.onclick=fn;return b};
 const tasks=()=>EHL.missing(D.bonusTasks,D.bonusPicks,serverTime(),D.user.id);
 const group=t=>t.source_rule?.group==='nm'?'NM-finale':t.source_rule?.package?bonusPacks.label(t.source_rule.package):'Sesongbonus';
 function forms(){
  const a=[];
  if(!locked()&&(!EHL.validSeason(D.tip,D.teams)||tipSaving.draft('season',seasonBase())))a.push(['tips','Fortsett sesongtips']);
  if(D.nmOpen&&serverTime()<=Date.parse(D.settings.nm_deadline)&&(!EHL.validNM({...D.nmBracketPick,champion:D.tip?.champion_pick,mvp_pick:D.tip?.mvp_pick,playoff_points_pick:D.tip?.playoff_points_pick},D.nmBracket?.quarter_pairs)||window.hasNmDraft?.()))a.push(['nm','Fortsett NM']);
  return a;
 }
 function focus(el,scroll=true){
  if(!el)return;
  if(!el.matches('button,a,input,select,summary,textarea'))el.tabIndex=-1;
  el.focus({preventScroll:true});
  if(scroll)el.scrollIntoView({block:'center',behavior:'instant'});
 }
 function show(v){
  if(!tab(v)||v==='admin'&&!D.user.is_admin)return;
  document.querySelectorAll('.view').forEach(el=>el.classList.toggle('hidden',el.id!==v+'View'));
  document.querySelectorAll('.tabs .tab').forEach(b=>{
   b.classList.toggle('on',b.dataset.view===v);
   if(b.dataset.view===v)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')
  });
  $('#adminLink').classList.toggle('on',v==='admin');
  if(v==='admin')window.showAdminHome?.();
 }
 function context(){
  return {owner,view:current(),pack:bonusPacks.get(),y:scrollY,focus:document.activeElement?.id||lastFocus?.id||'',kind:'page'};
 }
 function put(next,replace=false){
  route=next;history[replace?'replaceState':'pushState'](next,'');
 }
 function remember(){put({...route,y:scrollY,pack:bonusPacks.get(),focus:document.activeElement?.id||''},true)}
 function go(v,pack){
  if(!tab(v)||v==='admin'&&!D.user.is_admin)return;
  if(route?.kind==='page')remember();
  const next={owner,kind:'page',view:v,pack:pack||bonusPacks.get(),y:0};
  const same=route.view===v&&JSON.stringify(route.pack)===JSON.stringify(next.pack);
  put(next,same||route.kind!=='page');
  show(v);bonusPacks.set(next.pack);draw();scrollTo(0,0);
  if(pack)focus($('.packExpanded h3, .bonusSeasonList h4, .packGrid button[aria-pressed=true], #bonusTasks .packTile'));
 }
 function openList(){
  if(route?.kind==='list'||route?.kind==='question'||route?.kind==='form'){
   history.back();return;
  }
  remember();
  put({...route,kind:'list',origin:route,y:0});draw();scrollTo(0,0);focus(toggle,false)
 }
 function jump(t,form){
  const origin=route.origin||context(),view=form||(t.source_rule?.group==='nm'?'nm':'bonus');
  const pack=view==='bonus'?{id:t.source_rule?.package||null,season:!t.source_rule?.package}:origin.pack;
  const next={owner,view,kind:form?'form':'question',id:t?.id,origin,pack,y:0};
  if(route.kind==='list')put({...route,picked:t?.id},true);
  put(next,route.kind==='question'||route.kind==='form');
  show(view);bonusPacks.set(pack);draw();target();
 }
 function target(){
  if(route.kind==='form'){focus($('#'+route.view+'View .returnActions button'));return}
  const card=document.querySelector('[data-task-id="'+route.id+'"]');
  if(!card)return;
  card.closest('details')?.setAttribute('open','');
  const field=card.querySelector('select:not(:disabled),input:not(:disabled)');
  focus(field||card);
  card.classList.add('jumpTarget');setTimeout(()=>card.classList.remove('jumpTarget'),1700)
 }
 function draw(){
  if(!D||!route||D.user.is_admin)return;
  const remaining=tasks(),n=remaining.length,expanded=route.kind==='list';
  const label=n===1?'1 ubesvart spørsmål':(n||'ingen')+' ubesvarte spørsmål';
  toggle.querySelector('span').textContent=error?'Kunne ikke hente spørsmål':(n?'':'✓ ')+'Du har '+label;
  toggle.classList.toggle('complete',!error&&!n);toggle.setAttribute('aria-expanded',String(expanded));
  const first=remaining[0]?.deadline;
  toggle.querySelector('small').textContent=error?'Prøv igjen':first?'Neste frist '+fmt(first):forms().map(f=>f[1]).join(' · ');
  const focused=list.contains(document.activeElement)?document.activeElement.dataset.todo:null;
  list.hidden=!expanded;list.replaceChildren();
  document.querySelectorAll('.returnActions').forEach(el=>el.remove());
  if(expanded){
   if(error){list.append(button('Prøv igjen',refresh));return}
   for(const t of remaining){
    const b=button('',()=>jump(t));b.className='todo';b.dataset.todo=t.id;
    const title=node('span',t.title);
    title.append(node('small',group(t)+' · '+(t.deadline?'Frist '+fmt(t.deadline):'Ingen frist satt')));
    b.append(title,node('b','Svar nå'));list.append(b);
   }
   for(const [v,label] of forms())list.append(button(label,()=>jump(null,v)));
   if(!n&&!forms().length){
    const open=D.bonusTasks.some(t=>EHL.status(t,serverTime(),D.user.id)==='open');
    list.append(node('strong','Du er à jour'),node('p',open?'Alt besvart':'Ingen åpne spørsmål'));
    const future=D.bonusTasks.filter(t=>EHL.status(t,serverTime(),D.user.id)==='future').sort((a,b)=>Date.parse(a.opens_at)-Date.parse(b.opens_at))[0];
    if(future)list.append(node('p','Neste åpning · '+group(future)+' · '+fmt(future.opens_at)))
   }
   list.append(button('Tilbake til '+tab(route.origin.view).textContent,()=>history.back()));
   if(focused)focus(list.querySelector('[data-todo="'+focused+'"]')||toggle,false)
  }
  if(!['question','form'].includes(route.kind))return;
  const view=$('#'+route.view+'View'), card=view.querySelector('[data-task-id="'+route.id+'"]');
  const actions=node('div','','returnActions');
  if(error)actions.append(button('Prøv igjen',refresh));
  else if(route.kind==='question'){
   const confirmed=D.bonusPicks.some(p=>p.task_id===route.id&&EHL.answered(p));
   if(confirmed){
    actions.append(node('strong',n?n+' ubesvarte':forms().length?'Alt besvart':'Du er à jour'));
    if(n)actions.append(button('Neste ubesvarte',()=>jump(remaining[0])));
    else for(const [v,label] of forms())actions.append(button(label,()=>jump(null,v)))
   }
   if(!card)actions.append(node('span','Spørsmålet er ikke lenger åpent.'))
  }
  actions.append(button('Tilbake til listen',()=>history.back()));
  if(card)card.append(actions);else view.prepend(actions)
 }
 function recheck(){
  const now=serverTime(),s=D.settings;
  for(const t of D.bonusTasks)t.is_open=EHL.status(t,now,D.user.id)==='open';
  if(!D.user.is_admin)D.nmOpen=EHL.nmReady(s,D.nmBracket,D.teams)&&now>=Date.parse(s.nm_unlock_at);
  $('#deadline').textContent=fmt(s.deadline);$('#badge').textContent=locked()?'LÅST':'ÅPEN';
  if(!locked())$('.seasonLocked')?.remove();
  const active=document.activeElement,field=active?.closest('[data-task-id]')?.dataset.taskId;
  const y=scrollY,wasOpen=$('.bonusHistory')?.open;
  lockSeasonUi();renderBonus();renderNmState();renderLb();draw();
  if(wasOpen&&$('.bonusHistory'))$('.bonusHistory').open=true;
  if(field){const card=document.querySelector('[data-task-id="'+field+'"]');focus(card?.querySelector('select,input')||card,false)}
  else if(active?.id)focus(document.getElementById(active.id),false);
  scrollTo(0,y);schedule()
 }
 function schedule(){
  clearTimeout(timer);
  if(!D||D.user.is_admin)return;
  const s=D.settings,now=serverTime();
  const dates=[s.deadline,s.nm_unlock_at,s.nm_deadline,...D.bonusTasks.flatMap(t=>[t.opens_at,t.deadline])];
  const next=Math.min(...dates.map(Date.parse).filter(at=>at>=now));
  if(Number.isFinite(next))timer=setTimeout(()=>{recheck();refresh()},Math.min(next-now+2,2147483647));
 }
 async function refresh(){
  if(!D||D.user.is_admin||refreshing||document.hidden)return;
  if(tipSaving.busy()){setTimeout(refresh,600);return}
  const revision=tipSaving.revision();refreshing=true;
  try{
   const data=await call('bootstrap');
   if(revision!==tipSaving.revision()){setTimeout(refresh,600);return}
   const before=JSON.stringify([D.bonusTasks,D.bonusPicks,D.settings,D.nmBracket,D.nmBracketPick,D.tip,D.monthlyFixtures]);
   useClock(data);error=false;
   const after=JSON.stringify([data.bonusTasks,data.bonusPicks,data.settings,data.nmBracket,data.nmBracketPick,data.tip,data.monthlyFixtures]);
   const newTip=JSON.stringify(D.tip)!==JSON.stringify(data.tip);
   const lockChanged=locked()!==(!data.settings.deadline||serverTime()>Date.parse(data.settings.deadline));
   Object.assign(D,data);lastCheck=Date.now();
   if(newTip||lockChanged){order=D.tip?.table_tip?.slice()||D.teams.slice();selectOrder=order.slice();fill();restoreSeason();renderRanking()}
   if(before!==after||lockChanged){window.invalidateNm?.();recheck();renderRules()}
   else{renderLb();if(!list.contains(document.activeElement))draw();schedule()}
   window.updateResults?.();
  }catch(e){
   if(e.status===401){localStorage.removeItem('ehlToken');location.reload();return}
   error=true;draw();window.scoreFailed?.();schedule()
  }finally{refreshing=false}
 }
 function restore(s){
  if(s?.owner!==owner)return;
  route=s;show(s.view);bonusPacks.set(s.pack);draw();
  if(s.kind==='question'||s.kind==='form')target();
  else{
   const dest=s.kind==='list'?list.querySelector('[data-todo="'+s.picked+'"]')||toggle:document.getElementById(s.focus)||lastFocus;
   focus(dest,false);scrollTo(0,s.y||0)
  }
 }
 window.addEventListener('popstate',e=>restore(e.state));
 document.addEventListener('ehl-save',draw);
 document.addEventListener('ehl-rejected',e=>{
  const id=Number(e.detail.key.split(':')[1]),t=D.bonusTasks.find(x=>x.id===id);
  if(t){t.is_open=false;t.status='locked';recheck()}
  const card=document.querySelector('[data-task-id="'+id+'"]');
  if(card)card.append(node('p',e.detail.message,'err'));
  refresh()
 });
 document.addEventListener('ehl-ready',()=>{
  owner=D.settings.season+'/'+D.user.slug;
  history.scrollRestoration='manual';
  const saved=sessionStorage.getItem('ehl-view/'+owner);
  const prior=history.state?.owner===owner?history.state:null;
  const initial=prior||{...context(),view:D.user.is_admin?'admin':locked()?'bonus':'tips',pack:saved?JSON.parse(saved):bonusPacks.get()};
  put(initial,true);restore(initial);schedule();lastCheck=Date.now();
  window.updateResults?.();
 });
 window.ehlNav={go,refresh,openTask(id){
  const t=D.bonusTasks.find(t=>String(t.id)===String(id));
  if(t){if(route.kind==='page')openList();jump(t)}else go('bonus')
 }};
 document.querySelector('.tabs').onclick=e=>{const v=e.target.closest('[data-view]')?.dataset.view;if(v)go(v)};
 $('#adminLink').onclick=()=>go('admin');
 toggle.onclick=()=>error?refresh():openList();
 toggle.onpointerdown=()=>{if(route?.kind==='page')lastFocus=document.activeElement};
 document.addEventListener('keydown',e=>{
  const dialog=$('[role="dialog"]:not(.hidden):not(dialog), dialog[open]');
  if(!dialog){if(e.key==='Escape'&&['question','form','list'].includes(route?.kind))history.back();return}
  if(e.key!=='Tab')return;
  const a=Array.from(dialog.querySelectorAll('button:not(:disabled),input,select,[href],[tabindex="0"]')).filter(x=>x.getClientRects().length);
  if(!a.length)return;
  if(e.shiftKey&&document.activeElement===a[0]){e.preventDefault();a.at(-1).focus()}
  else if(!e.shiftKey&&document.activeElement===a.at(-1)){e.preventDefault();a[0].focus()}
 });
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});
 window.addEventListener('pageshow',e=>{if(e.persisted)refresh()});
 window.addEventListener('focus',()=>{if(Date.now()-lastCheck>1500)refresh()});
 window.addEventListener('storage',e=>{if(e.key==='ehlToken'&&e.newValue!==token)location.reload()});
 setInterval(refresh,30000)
})();
