(()=>{
 const targets={coach:'coach',points:'points',worst:'worst',positive:'positive',champion:'champ',playoff_points:'pp',mvp:'mvp'};
 window.updateResults=()=>{
  if(!D||D.user.is_admin)return;
  const detail=D.results||D.leaderboard.find(x=>x.name===D.user.name)?.seasonBreakdown||{};
  document.querySelectorAll('[data-result]').forEach(el=>el.remove());
  for(const [key,id] of Object.entries(targets)){
   const holder=document.getElementById(id)?.closest('label,.field'),r=detail[key];
   if(!holder||!r?.settled)continue;
   const line=document.createElement('div');line.dataset.result=key;
   line.className=r.correct?'hit':r.points?'partial':'miss';
   line.textContent=(r.correct?'✓ Riktig':r.points?'Riktig klubb':'Ingen treff')+' · '+r.points+' p';
   holder.append(line)
  }
 };
})();
