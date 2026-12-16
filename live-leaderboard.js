(()=>{
 const parts={table:'Tabell',seasonOnly:'Sesongvalg',seasonBonus:'Sesongbonus',monthly:'Måneder',nm:'NM',easter:'Egg'};
 const root=document.getElementById('lb');
 const make=(e,txt,c='')=>{const x=document.createElement(e);x.textContent=txt;x.className=c;return x};
 window.scoreFailed=()=>{
  if(!root.querySelector('.err'))root.prepend(make('p','Kunne ikke hente stillingen. Siste komplette liste beholdes.','err'))
 };
 window.showScores=data=>{
  const rows=data.leaderboard;
  if(!Array.isArray(rows)||rows.some(r=>!r.name||Object.keys(parts).some(k=>!Number.isInteger(r[k]))||r.points!==Object.keys(parts).reduce((n,k)=>n+r[k],0))){
   scoreFailed();return
  }
  const open=new Set([...root.querySelectorAll('details[open]')].map(e=>e.dataset.player));
  const active=document.activeElement?.closest('#lb details')?.dataset.player;
  const dt=fmt(data.serverNow||new Date());
  root.replaceChildren(make('p',(data.tableFinal?'Endelig tabell':'Foreløpig tabell')+' · Hentet '+dt,'scoreTime'));
  const head=make('div','','scoreRow headers');head.append(make('span','#'),make('span','Deltaker'));
  for(const title of Object.values(parts))head.append(make('span',title));
  head.append(make('span','Sum'));root.append(head);
  rows.forEach((u,i)=>{
   const me=u.name===D.user.name;
   const line=make('div','','scoreRow'+(me?' self':''));
   line.append(make('span',String(i+1)),make('strong',u.name+(me?' · Deg':'')));
   const details=make('details','');details.dataset.player=u.name;details.open=open.has(u.name);
   details.append(make('summary','Vis poeng'));
   for(const [k,title] of Object.entries(parts)){
    line.append(make('span',u[k],'scorePart'));
    details.append(make('span',title+' · '+u[k]+' p'))
   }
   const total=make('b',u.points+' p','sum');
   line.append(total,details);root.append(line);
   if(active===u.name)details.querySelector('summary').focus({preventScroll:true})
  });
  if(!rows.length)root.append(make('p','Ingen deltakere denne sesongen.'));
  else root.append(make('p','Maks 360 poeng. Tabellpoeng følger den sist bekreftede EHL-tabellen. Resten teller når fasiten er klar.','scoreTime'));
  window.__liveLeaderboard=data;
 };
})();
