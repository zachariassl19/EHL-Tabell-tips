(()=>{
'use strict';
const style=document.createElement('style');style.id='adminLayoutV2Styles';style.textContent=`
#adminView.adminOrganized:not(.hidden){display:block!important}
#adminView.adminOrganized>.card,#adminView.adminOrganized>button,#adminView.adminOrganized>.status,#adminView.adminOrganized>#nmAdminBracket{display:none!important}
#adminView .adminShell{display:block;width:100%;min-width:0}
#adminView .adminHero{display:flex;align-items:flex-end;justify-content:space-between;gap:18px;margin-bottom:14px;padding:18px 20px;border:1px solid #2b3748;border-radius:20px;background:linear-gradient(135deg,#151c28,#0c121c)}
#adminView .adminHero h2{font-size:28px;margin:2px 0 4px}
#adminView .adminHero p{margin:0;color:var(--muted);font-size:13px}
#adminView .adminNav{display:flex;gap:7px;overflow-x:auto;padding:6px;margin:0 0 16px;border:1px solid #293548;border-radius:16px;background:#0a1019;scrollbar-width:none}
#adminView .adminNav::-webkit-scrollbar{display:none}
#adminView .adminNav button{flex:0 0 auto;width:auto!important;margin:0!important;border:0;border-radius:11px;padding:11px 14px;background:transparent;color:#9eabba;font-size:13px;font-weight:900;white-space:nowrap}
#adminView .adminNav button.on{background:var(--accent);color:#120b05;box-shadow:0 6px 18px rgba(255,122,0,.18)}
#adminView .adminPane{display:none;min-width:0}
#adminView .adminPane.on{display:block}
#adminView .adminPane>.card,#adminView .adminPane>#nmAdminBracket{margin:0 0 14px!important;width:100%!important;max-width:none!important;box-sizing:border-box}
#adminView .adminPane>.primary,#adminView .adminPane>.secondary{margin:0 0 12px}
#adminView .adminPaneTitle{display:flex;align-items:flex-start;justify-content:space-between;gap:14px;margin:3px 2px 13px}
#adminView .adminPaneTitle h2{font-size:23px;margin:0 0 3px}
#adminView .adminPaneTitle p{margin:0;color:var(--muted);font-size:12px;line-height:1.45}
#adminView .adminQuickGrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
#adminView .adminQuickGrid>.card{margin:0}
#adminView .adminActualFields{padding:18px!important;border-radius:18px!important;background:#0c121c!important;border:1px solid #273448!important}
#adminView .adminActualActions{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:12px}
#adminView .adminActualActions .primary{width:auto;min-width:170px;margin:0}
#adminView .adminActualActions .status{text-align:left}
#adminView .adminHintTop{padding:10px 12px;border:1px solid #2c394b;border-radius:12px;background:#0b1320;color:#aeb8ca;font-size:12px;line-height:1.45;margin-bottom:12px}
#adminView #nmAdminBracket{overflow:hidden}
#adminView #resetCard.hidden{display:none!important}
@media(max-width:720px){
 #adminView .adminHero{align-items:flex-start;flex-direction:column;padding:16px}
 #adminView .adminHero h2{font-size:24px}
 #adminView .adminNav{position:sticky;top:0;z-index:20;background:rgba(8,14,23,.96);backdrop-filter:blur(10px)}
 #adminView .adminNav button{padding:10px 12px}
 #adminView .adminQuickGrid{grid-template-columns:1fr}
}
`;document.head.append(style);

let active='overview';
window.showAdminHome=()=>{ensure();show('overview')};
const paneInfo={
 overview:['Oversikt','Status, deltakere, live-data og PIN-forespørsler.'],
 season:['Sesongtips','Åpning, svarfrist og individuell tilgang til sesongtipset.'],
 nm:['NM / sluttspill','Kampoppsett, sluttspilltre, åpning og fasit.'],
 actual:['Fasit','Grunnserie- og sesongfasit uten resten av adminstøyen.'],
 bonus:['Bonuspakker','Månedspakker, slippdatoer og manuell bonusfasit.']
};
function title(pane,key){if(pane.querySelector('.adminPaneTitle'))return;const w=document.createElement('div');w.className='adminPaneTitle';w.innerHTML='<div><h2>'+paneInfo[key][0]+'</h2><p>'+paneInfo[key][1]+'</p></div>';pane.prepend(w);if(key==='actual'){const h=document.createElement('div');h.className='adminHintTop';h.textContent='Live EHL-tabell hentes automatisk. Her trenger du bare å føre fasiter som ikke kan avgjøres av HockeyLive.';pane.append(h)}if(key==='bonus'){const h=document.createElement('div');h.className='adminHintTop';h.textContent='Månedspakker styres her. Automatiske spørsmål trenger normalt ikke manuell fasit.';pane.append(h)}}
function ensure(){
 const view=document.getElementById('adminView');if(!view||typeof D==='undefined'||!D?.user?.is_admin)return;
 let shell=view.querySelector(':scope > .adminShell');
 if(!shell){
   shell=document.createElement('div');shell.className='adminShell';
   const hero=document.createElement('div');hero.className='adminHero';hero.innerHTML='<div><div class="ey">Kun for admin 🔒</div><h2>Kontrollrom</h2><p>Oversikt først. Detaljene ligger i egne faner når du trenger dem.</p></div>';
   const nav=document.createElement('div');nav.className='adminNav';nav.setAttribute('aria-label','Admin');
   const defs=[['overview','🏠 Oversikt'],['season','📋 Sesongtips'],['nm','🏆 NM'],['actual','✅ Fasit'],['bonus','📦 Bonuspakker']];
   defs.forEach(([k,label])=>{const b=document.createElement('button');b.type='button';b.dataset.adminPane=k;b.textContent=label;b.onclick=()=>{show(k);if(k==='season')loadSeason()};nav.append(b)});
   shell.append(hero,nav);
   for(const k of defs.map(x=>x[0])){const p=document.createElement('section');p.className='adminPane';p.dataset.pane=k;shell.append(p);title(p,k)}
   view.prepend(shell);view.classList.add('adminOrganized');
 }
 organize(view,shell);show(active,false);if(active==='season'&&!shell.querySelector('#seasonAdminControls'))loadSeason();
}
let seasonLoading=false;
async function loadSeason(){
 const pane=document.querySelector('#adminView .adminPane[data-pane="season"]');if(!pane||seasonLoading)return;
 seasonLoading=true;
 let card=pane.querySelector('#seasonAdminControls');if(!card){card=document.createElement('div');card.id='seasonAdminControls';card.className='card';pane.append(card)}
 card.textContent='Henter sesongstatus…';
 try{
  const data=await call('admin_season_status');
  card.innerHTML='<h3>Åpning og låsing</h3><p>⚠️ Sesongen er i gang. Endringer kan påvirke konkurransens rettferdighet.</p><p id="seasonState"></p><label>Hvem skal få tilgang?<select id="seasonTarget"></select></label><label>Egen svarfrist<input id="seasonDeadline" type="datetime-local"></label><div id="seasonActions"></div><p id="seasonFeedback" role="status"></p><h3>Deltakernes tilgang</h3><div id="seasonMembers"></div>';
  const target=card.querySelector('#seasonTarget'),date=card.querySelector('#seasonDeadline'),status=card.querySelector('#seasonState'),feedback=card.querySelector('#seasonFeedback'),actions=card.querySelector('#seasonActions');
  target.add(new Option('Alle deltakere',''));for(const m of data.members)target.add(new Option(m.name,m.id));
  function sync(){const d=target.value?data.members.find(m=>m.id===target.value)?.deadline:data.deadline;status.textContent=(serverTime()<=new Date(d).getTime()?'🟢 Åpen':'🔒 Låst')+' · Frist: '+fmt(d);const v=new Date(d);date.value=Number.isFinite(v.getTime())?EHL.localTime(d):'';inherit.disabled=!target.value;}
  async function run(mode){if(mode==='deadline'&&!date.value){feedback.textContent='Velg svarfrist';return}const name=target.options[target.selectedIndex].text;const question=mode==='lock'?'Låse sesongtipset for ':mode==='inherit'?'Bruke felles frist for ':'Endre tilgang til sesongtipset for ';if(!confirm(question+name+'?'+(!target.value?' Individuelle frister erstattes for '+(data.members.filter(x=>x.individual).map(x=>x.name).join(', ')||'ingen')+'.':'')))return;const buttons=[...actions.querySelectorAll('button')];buttons.forEach(b=>b.disabled=true);feedback.textContent='Lagrer…';try{await call('admin_season_deadline',{mode,expected:data.version,...(target.value?{user_id:target.value}:{}),...(mode==='deadline'?{deadline:EHL.osloIso(date.value)}:{} )});D=await call('bootstrap');const badge=document.getElementById('badge'),dl=document.getElementById('deadline');if(badge)badge.textContent=locked()?'LÅST':'ÅPEN';if(dl)dl.textContent=fmt(D.settings.deadline);await loadSeason();const msg=card.querySelector('#seasonFeedback');if(msg)msg.textContent='✓ Tilgang oppdatert'}catch(err){feedback.textContent=err.message;buttons.forEach(b=>b.disabled=false);sync()}}
  let inherit;for(const [name,mode] of [['Åpne i 90 minutter','open'],['Lagre egen svarfrist','deadline'],['Lås nå','lock'],['Bruk felles frist','inherit']]){const b=document.createElement('button');b.type='button';b.className='secondary';b.textContent=name;b.onclick=()=>run(mode);actions.append(b);if(mode==='inherit')inherit=b}
  target.onchange=sync;sync();
  const list=card.querySelector('#seasonMembers');for(const m of data.members){const row=document.createElement('p');row.textContent=(Date.now()<new Date(m.deadline).getTime()?'🟢 ':'🔒 ')+m.name+' · '+fmt(m.deadline)+(m.individual?' · Individuell frist':'');list.append(row)}
 }catch(err){card.textContent='Kunne ikke hente sesongstatus: '+err.message}
 finally{seasonLoading=false}
}
function byHeading(view,text){return [...view.querySelectorAll(':scope > .card')].find(x=>x.querySelector('h3')?.textContent.trim()===text)||null}
function move(node,pane){if(node&&pane&&!pane.contains(node))pane.append(node)}
function addDraw(pane){
 if(!pane||pane.querySelector('#drawCard'))return;
 const card=document.createElement('section');card.id='drawCard';card.className='card';
 card.innerHTML='<h3>🎲 Trekk manglende svar</h3><p>Åpne og utløpte bonusspørsmål uten fasit. Eksisterende svar beholdes. Trekningen lagres med én gang.</p><label>Deltaker<select id="drawPlayer"><option value="">Henter deltakere…</option></select></label><p role="status" id="drawState"></p><details><summary>Vis spørsmål</summary><ul></ul></details><button type="button" class="primary" disabled>Trekk og lagre</button><button type="button" class="secondary">Oppdater listen</button>';
 const sel=card.querySelector('select'),msg=card.querySelector('[role=status]'),list=card.querySelector('ul'),details=card.querySelector('details'),[run,reload]=card.querySelectorAll('button');
 list.style.cssText='padding-left:19px;overflow-wrap:anywhere;line-height:1.6';
 details.style.margin='12px 0';run.style.marginBottom='8px';
 const heading=pane.querySelector('.adminPaneTitle');if(heading)heading.after(card);else pane.prepend(card);
 let rows=[],busy=false;
 function showRows(items,done){
  list.replaceChildren();details.hidden=!items.length;details.open=items.length>0;
  details.querySelector('summary').textContent=done?'Vis trukne svar':'Vis spørsmål';
  for(const r of items){
   const li=document.createElement('li');
   li.textContent=r.title+(r.late?' · Frist ute':'')+(done?' → '+r.answer:'');list.append(li);
  }
 }
 async function update(draw=false){
  if(busy)return;
  const uid=sel.value,name=sel.selectedOptions[0]?.textContent;
  if(draw&&(!uid||!rows.length))return;
  busy=true;sel.disabled=run.disabled=reload.disabled=true;
  msg.textContent=draw?'Trekker og lagrer…':'Henter spørsmål…';
  showRows([],false);
  try{
   const x=await call(draw?'admin_draw_missing':'admin_draw_preview',{user_id:uid,ids:draw?rows.map(r=>r.id):undefined});
   sel.replaceChildren(new Option('Velg deltaker',''));
   for(const m of x.members)sel.add(new Option(m.name,m.id));
   sel.value=uid;rows=draw?[]:x.rows;
   showRows(x.rows,draw);
   const n=x.rows.length,late=x.rows.filter(r=>r.late).length;
   if(draw){
    msg.textContent=n?'✓ '+n+' svar lagret for '+name+'. '+late+' etter fristen.':'Ingen nye svar. Eksisterende svar er beholdt.';
    if(n)renderAdminAnalytics().catch(()=>{});
   }else{
    msg.textContent=!uid?'Velg hvem du vil trekke for.':n?(n-late)+' åpne · '+late+' med utløpt frist.':'Ingen ubesvarte spørsmål uten fasit.';
   }
   run.textContent=rows.length?'Trekk og lagre '+n+' svar for '+name:'Trekk og lagre';
  }catch(e){rows=[];msg.textContent=(e.message||'Kunne ikke hente svar.')+' Trykk «Oppdater listen».'}
  finally{busy=false;sel.disabled=reload.disabled=false;run.disabled=!rows.length}
 }
 sel.onchange=()=>update();reload.onclick=()=>update();run.onclick=()=>update(true);update();
}
function organize(view,shell){
 const panes={};shell.querySelectorAll('.adminPane').forEach(p=>panes[p.dataset.pane]=p);
 if(D?.user?.is_admin)addDraw(panes.overview);
 if(!shell.querySelector('.adminShortcuts')){
  const shortcuts=document.createElement('div');shortcuts.className='adminShortcuts';
  for(const [label,key,selector] of [['Frister','bonus','.monthlyAdminGrid'],['Fasit','actual','#aCoach'],['Deltakere','overview','#adminAnalytics details']]){
   const b=document.createElement('button');b.textContent=label;b.className='secondary';shortcuts.append(b);
   b.onclick=()=>{show(key);const el=shell.querySelector(selector);if(!el)return;if(el.tagName==='DETAILS')el.open=true;el.tabIndex=-1;el.focus();el.scrollIntoView({block:'center'})}
  }
  panes.overview.querySelector('.adminPaneTitle').after(shortcuts);
  const warning=document.createElement('p');warning.className='setupNotice';
  if(!EHL.nmReady(D.settings,D.nmBracket,D.teams))warning.textContent='NM venter på gyldig åpning, svarfrist og fire kvartfinaler. Siste seriekamp '+(D.lastLeagueDate||'må kontrolleres')+'.';
  else if(D.lastLeagueDate&&EHL.localTime(D.settings.nm_unlock_at).slice(0,10)<=D.lastLeagueDate)warning.textContent='Sjekk NM-åpningen mot siste seriekamp '+D.lastLeagueDate;
  panes.nm.querySelector('.adminPaneTitle').after(warning)
 }
 // Hide the old generic Admin intro; the compact hero replaces it.
 const intro=[...view.querySelectorAll(':scope > .card')].find(x=>x.querySelector('h2')?.textContent.trim()==='Admin');if(intro)intro.remove();
 const perks=view.querySelector(':scope > .adminPerks');if(perks){const ey=perks.querySelector(':scope > .ey');if(ey)ey.textContent='STATUS';const h=perks.querySelector(':scope > h3');if(h)h.textContent='Dagens oversikt';const p=perks.querySelector(':scope > p');if(p)p.textContent='Deltakelse, siste synk og live-data samlet på ett sted.'}move(perks,panes.overview);
 move(view.querySelector('#resetCard'),panes.overview);
 const nmCard=[...view.querySelectorAll(':scope > .card')].find(x=>x.querySelector('#nmUnlock'));move(nmCard,panes.nm);
 move(view.querySelector(':scope > #nmAdminBracket'),panes.nm);
 const actualCard=[...view.querySelectorAll(':scope > .card')].find(x=>x.querySelector('#actualRanking'));move(actualCard,panes.actual);
 const actualFields=[...view.querySelectorAll(':scope > .card.grid')].find(x=>x.querySelector('#aCoach'));if(actualFields){actualFields.classList.add('adminActualFields');move(actualFields,panes.actual)}
 const save=view.querySelector(':scope > #saveActual'),msg=view.querySelector(':scope > #adminMsg');
 if(save||msg){let actions=panes.actual.querySelector('.adminActualActions');if(!actions){actions=document.createElement('div');actions.className='adminActualActions';panes.actual.append(actions)}if(save)actions.append(save);if(msg)actions.append(msg)}

 const bonusCard=[...view.querySelectorAll(':scope > .card')].find(x=>x.querySelector('#adminBonus'));move(bonusCard,panes.bonus);

 // Elements dynamically recreated by NM/bonus scripts can briefly appear as direct children.

}
function show(key,scroll=false){
 const view=document.getElementById('adminView');const shell=view?.querySelector(':scope > .adminShell');if(!shell)return;
 if(!paneInfo[key])key='overview';active=key;localStorage.setItem('ehlAdminPane',key);
 shell.querySelectorAll('.adminPane').forEach(p=>p.classList.toggle('on',p.dataset.pane===key));
 shell.querySelectorAll('.adminNav button').forEach(b=>{const on=b.dataset.adminPane===key;b.classList.toggle('on',on);b.setAttribute('aria-selected',on?'true':'false')});
 if(scroll)shell.scrollIntoView({behavior:'smooth',block:'start'});
}
const oldRender=window.renderAdmin;
if(typeof oldRender==='function')window.renderAdmin=function(){const r=oldRender.apply(this,arguments);setTimeout(ensure,0);setTimeout(ensure,120);return r};
const oldBonus=window.renderAdminBonus;
if(typeof oldBonus==='function')window.renderAdminBonus=function(){const r=oldBonus.apply(this,arguments);setTimeout(ensure,0);return r};

const observer=new MutationObserver(()=>{if(document.getElementById('adminView')&&!document.getElementById('adminView').classList.contains('hidden'))requestAnimationFrame(ensure)});
observer.observe(document.getElementById('adminView'),{childList:true,subtree:true});
setTimeout(ensure,250);setTimeout(ensure,1000);
})();