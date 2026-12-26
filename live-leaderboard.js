(()=>{
const API='https://bioqeczhqedlhbvprxci.supabase.co/functions/v1/ehl-live-leaderboard';
const css=document.createElement('style');css.textContent=`
.liveLbNote{margin-bottom:12px;padding:10px 12px;border:1px solid #33445f;border-radius:12px;background:#0c1321;color:#cbd5e1;font-size:12px;line-height:1.4}.lbBreak{margin-top:3px;font-size:11px;color:var(--muted)}
`;document.head.append(css);
async function drawLiveLeaderboard(){try{
 if(typeof D==='undefined'||!D?.user)return;
 const el=document.querySelector('#lb');if(!el)return;
 const token=localStorage.getItem('ehlToken')||'';
 const r=await fetch(API,{method:'POST',headers:{'content-type':'application/json','x-session-token':token},body:'{}'}),x=await r.json();if(!r.ok)throw Error(x.error||'Kunne ikke hente leaderboard');
 const rows=x.leaderboard;
 if(!rows?.length||new Set(x.liveTable||[]).size!==9)throw Error('Ufullstendig stilling');
 const safe=name=>{const span=document.createElement('span');span.textContent=name;return span.innerHTML};
 el.innerHTML='<div class="liveLbNote"><b>Stilling · Maks 360 poeng</b><br>Tabelltips oppdateres mot EHL-tabellen. Sesongbonus, månedspakker og NM gir poeng når fasiten er klar.</div>'+rows.map((u,i)=>'<div class="lb"><div class="pos">'+(i+1)+'</div><div><b>'+safe(u.name)+(x.viewer===u.name?' · Deg':'')+'</b><div class="lbBreak">Tabell '+u.table+' p · Sesongtips '+(u.seasonOnly??0)+' p · Sesongbonus '+(u.seasonBonus??0)+' p · Måneder '+(u.monthly??0)+' p · Easter egg '+(u.easter??0)+' p · <b>NM '+(u.nm??0)+' p</b></div></div><div class="pts">'+u.points+' p</div></div>').join('');
 if(matchMedia('(max-width: 640px)').matches)el.querySelectorAll('.lbBreak').forEach(node=>{
  const info=document.createElement('details'),label=document.createElement('summary');
  label.textContent='Vis poeng';node.before(info);info.append(label,node);
 });
 const stamp=document.createElement('p');stamp.className='tiny';stamp.textContent='Hentet '+fmt(new Date());el.append(stamp);
 window.__liveLeaderboard=x;
 }catch(e){const target=document.querySelector('#lb');if(target&&!target.querySelector('.stale')){const msg=document.createElement('p');msg.className='stale';msg.textContent='Kunne ikke oppdatere stillingen. Viser siste tilgjengelige tall.';target.prepend(msg)}}
}
const oldRender=window.renderLb;if(typeof oldRender==='function'){window.renderLb=function(){oldRender.apply(this,arguments);setTimeout(drawLiveLeaderboard,0)}}
setInterval(()=>{try{if(typeof D!=='undefined'&&D?.user)drawLiveLeaderboard()}catch{}},60000);
setTimeout(drawLiveLeaderboard,1400);
})();