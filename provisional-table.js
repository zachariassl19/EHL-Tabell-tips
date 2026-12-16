// Use the same snapshot as Stilling, including when the next read fails.
(()=>{
 const previous=window.showScores;
 window.showScores=data=>{
  previous(data);
  if(data.user.is_admin)return;
  const row=data.leaderboard.find(x=>x.name===data.user.name);
  if(!Number.isInteger(row?.table))return;
  const box=document.getElementById('provisionalTableScore')||document.createElement('p');
  box.id='provisionalTableScore';
  box.textContent=(data.tableFinal?'Tabellpoeng':'Foreløpige tabellpoeng')+' · '+row.table+' av 41';
  if(!box.isConnected)document.querySelector('#tipsView .deadline').after(box)
 }
})();
