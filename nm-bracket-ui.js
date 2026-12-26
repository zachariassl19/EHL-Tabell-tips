(()=>{
'use strict';
const css=document.createElement('style');css.id='nmBracket2027Style';css.textContent=[
'#bracket{display:block!important;min-width:0;margin-top:18px}',
'#nmOpen .nmBracketIntro{background:linear-gradient(115deg,#34200e,#131f34);border:1px solid #8e612c;border-radius:16px;padding:15px;margin-bottom:16px}',
'#nmOpen .nmBracketIntro h3{font-size:20px;margin:0 0 6px}',
'#nmOpen .nmBracketIntro p{margin:0;font-size:13px;line-height:1.5;color:#d9dfeb}',
'#nmOpen .nmBracketScroller{width:100%;max-width:100%;overflow-x:auto;padding:3px 2px 15px;-webkit-overflow-scrolling:touch}',
'#nmOpen .nmBracketColumns{display:grid;grid-template-columns:repeat(4,minmax(158px,1fr));gap:10px;min-width:680px}',
'#nmOpen .nmBracketColumn{border-radius:15px;padding:10px;background:rgba(9,17,30,.67);border:1px solid #293b54;min-width:0}',
'#nmOpen .nmBracketColumn h4{font-size:12px;letter-spacing:.025em;text-transform:uppercase;color:#f3b973;margin:0 0 14px}',
'#nmOpen .nmBracketColumn[data-stage="champion"]{border-color:#ad7d35;background:linear-gradient(165deg,#35220e,#0e1625)}',
'#nmOpen .nmBracketMatch{min-height:102px;padding:12px;margin:9px 0 18px;border:1px solid #354760;border-radius:12px;background:#111e30;display:flex;flex-direction:column;justify-content:center;gap:7px}',
'#nmOpen .nmBracketMatch strong{font-size:13px;line-height:1.4}',
'#nmOpen .nmBracketMatch small{font-size:11px;color:#aebdd3}',
'#nmOpen .nmBracketMatch select{width:100%;margin:3px 0;font-size:12px;padding:9px 6px}',
'#nmOpen .nmBracketMatch .nmVs{font-size:10px;color:#e5ab65;text-align:center;font-weight:800}',
'#nmOpen .nmBracketColumn[data-stage="semis"] .nmBracketMatch{margin:37px 0 45px;min-height:144px}',
'#nmOpen .nmBracketColumn[data-stage="final"] .nmBracketMatch{margin-top:114px;min-height:146px}',
'#nmOpen .nmBracketColumn[data-stage="champion"] .nmBracketMatch{margin-top:130px;min-height:164px;text-align:center;border-color:#8d6533;background:#261d17}',
'#nmOpen .nmBracketColumn[data-stage="champion"] .nmBracketMatch select{margin:10px 0}',
'#nmOpen .nmSaveInfo{font-size:12px;color:#b9c7d9;margin:8px 0;line-height:1.5}',
'#nmOpen .nmSmallBadge{display:inline-block;border-radius:100px;background:#253c59;color:#f3be78;padding:4px 9px;font-size:11px;font-weight:800}',
'#nmOpen .nmRuleSection{border:1px solid #33435a;border-radius:14px;padding:15px;background:#101b2a;margin:14px 0}',
'#nmOpen .nmRuleSection h3{margin:0 0 7px;font-size:18px}',
'#nmOpen .nmRuleSection p{font-size:13px;color:#c5d0de;line-height:1.5}',
'#nmOpen .nmFinalGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,275px),1fr));gap:12px}',
'#nmOpen .nmFinalCard{padding:14px;border:1px solid #33435a;border-radius:13px;background:#0b1523;min-width:0}',
'#nmOpen .nmFinalCard h4{margin:8px 0;font-size:15px}',
'#nmOpen .nmFinalCard select,#nmOpen .nmFinalCard button{width:100%;margin-top:8px}',
'#nmOpen .nmFinalCard p{font-size:12px;color:#b6c5d7;line-height:1.5}',
'#adminView > #nmAdminBracket{grid-column:1 / -1!important;width:100%;max-width:100%;min-width:0;box-sizing:border-box;overflow:hidden;align-self:start}',
'#nmAdminBracket{margin:0 0 16px;min-width:0}',
'#nmAdminBracket *,#nmAdminBracket *::before,#nmAdminBracket *::after{box-sizing:border-box}',
'#nmAdminBracket .nmAdminVisual,#nmAdminBracket .nmAdminGrid{min-width:0;max-width:100%}',
'@media(max-width:720px){#nmAdminBracket{padding:13px!important}#nmAdminBracket .nmAdminMatch{padding:11px}}',
'#nmAdminBracket .nmAdminGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:12px;margin:12px 0 18px}',
'#nmAdminBracket .nmAdminMatch{border:1px solid #35435a;border-radius:13px;padding:13px;background:#0a1525;min-width:0}',
'#nmAdminBracket label{display:block;margin:10px 0;font-size:12px;font-weight:750}',
'#nmAdminBracket select,#nmAdminBracket input{width:100%;margin-top:5px}',
'#nmAdminBracket .nmHelp{font-size:12px;color:#b7c6d5;line-height:1.55}',
'#nmAdminBracket .nmAdminActions{display:flex;flex-wrap:wrap;gap:9px;margin:12px 0}',
'#nmAdminBracket .nmAdminActions button{flex:1;min-width:140px}',
'#nmAdminBracket h3{margin:22px 0 6px}',
'#nmAdminBracket .nmStatus{font-size:12px;color:#e3b16c;margin:9px 0;min-height:16px}',
'#nmAdminBracket .nmAdminVisual{overflow-x:auto;padding:6px 0 14px;max-width:100%}',
'#nmAdminBracket .nmAdminVisualGrid{display:grid;grid-template-columns:repeat(4,minmax(160px,1fr));min-width:700px;gap:9px}',
'#nmAdminBracket .nmAdminVisualCol{border:1px solid #34465e;border-radius:12px;padding:10px;background:#101b2b}',
'#nmAdminBracket .nmAdminVisualCol h4{font-size:12px;margin:0 0 12px;color:#fac07a}',
'#nmAdminBracket .nmAdminVisualCard{background:#091320;border:1px solid #324458;border-radius:10px;margin:8px 0 13px;padding:10px;min-height:72px;display:flex;flex-direction:column;justify-content:center;gap:6px;font-size:12px}',
'#nmAdminBracket .nmAdminVisualCard small{color:#a2b5cc}',
'#nmAdminBracket .nmAdminVisualCol[data-r=semi] .nmAdminVisualCard{margin:37px 0 51px;min-height:113px}',
'#nmAdminBracket .nmAdminVisualCol[data-r=final] .nmAdminVisualCard{margin-top:113px;min-height:130px}',
'#nmAdminBracket .nmAdminVisualCol[data-r=champion] .nmAdminVisualCard{margin-top:133px;min-height:110px;border-color:#a57c43;color:#f8c572}'
].join('');document.head.append(css);
const elem=(tag,text,klass)=>{const x=document.createElement(tag);if(text!==undefined)x.textContent=text;if(klass)x.className=klass;return x};
const cap=(parent,heading,content)=>{parent.append(elem('h3',heading));parent.append(elem('p',content,'nmHelp'))};
const selector=(values,selected='',placeholder='Velg lag')=>{const s=elem('select');s.append(new Option(placeholder,''));values.forEach(x=>s.append(new Option(String(x),String(x))));s.value=String(selected||'');return s};
const field=(parent,label,control)=>{const w=elem('label',label);w.append(control);parent.append(w);return control};
const dateLocal=iso=>{if(!iso)return'';const d=new Date(iso);if(!Number.isFinite(d.getTime()))return'';return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,16)};
const dateField=(parent,label,iso)=>{const inp=elem('input');inp.type='datetime-local';inp.value=dateLocal(iso);field(parent,label,inp);return inp};
const distinct=a=>new Set(a.filter(Boolean)).size===a.filter(Boolean).length;
let draft={q:['','','',''],finalists:['',''],champion:''},lastData=null;
const championLabel=document.getElementById('champ')?.closest('label')||null;

const gold=document.createElement('style');gold.textContent=`
#nmView .nmHero{position:relative;overflow:hidden;border:1px solid #b58b42;border-radius:22px;padding:clamp(20px,5vw,48px);margin-bottom:16px;background:linear-gradient(110deg,#0c1422 15%,#172133e8 50%,#60431a99),url('./nm-champions-2026.webp') center/cover;color:#fff;box-shadow:0 12px 40px #0005}
#nmView .nmHero h2{font-size:clamp(28px,5vw,48px);line-height:1.05;color:#f6d794;margin:12px 0;max-width:650px}
#nmView .nmHero p{max-width:480px;color:#e1dfd9}
#nmView .nmHeroStats{display:flex;flex-wrap:wrap;gap:14px;margin:22px 0}
#nmView .nmHeroStats span{border-left:2px solid #d6ad58;padding-left:10px;font-size:13px;color:#e9d9b6}
#nmView .nmHeroStats b{display:block;font-size:24px;color:#ffe3a0}
#nmView .nmHero button{width:auto}
#nmOpen .nmBracketColumns{min-width:0;grid-template-columns:1.2fr 1fr 1fr;align-items:center;gap:16px}
#nmOpen .nmBracketColumn{padding:0;border:0;background:none}
#nmOpen .nmBracketColumn[data-stage=final]{display:none}
#nmOpen .nmBracketColumn[data-stage=champion]{padding:10px;border:1px solid #b58b42;border-radius:18px;background:radial-gradient(ellipse at top,#62461e,#151b27 75%)}
#nmOpen .nmBracketMatch,#nmOpen .nmBracketColumn[data-stage] .nmBracketMatch{margin:8px 0;min-height:0;padding:12px;gap:5px}
#nmOpen .nmBracketColumn[data-stage=champion] .nmBracketMatch{background:transparent;border:0}
#nmOpen .nmTeamChoice{display:block;text-align:left;padding:9px 10px;margin:0;border:1px solid #41516a;background:#152032;color:#eef3fa;border-radius:8px;width:100%;font-size:13px}
#nmOpen .nmTeamChoice[aria-pressed=true]{border-color:#dcb361;background:#58431e;color:#ffe6a9}
#nmOpen .nmTrophy{width:100%;height:180px;object-fit:contain;margin:6px 0;border-radius:10px}
#nmOpen .nmBracketIntro,#nmOpen .nmRuleSection{border-color:#806337;background:linear-gradient(135deg,#29231a,#111b2c)}
#nmOpen #nmPlayerTitle{color:#f5d28b}
#nmWelcome2027{width:min(620px,calc(100% - 24px));max-height:90dvh;overflow:auto;box-sizing:border-box;border:1px solid #c19b55;border-radius:22px;padding:0;background:#111a28;color:#f3f0e9;box-shadow:0 24px 90px #000b}
#nmWelcome2027::backdrop{background:#050911de;backdrop-filter:blur(5px)}
#nmWelcome2027 .nmWelcomeBody{padding:24px}
#nmWelcome2027 h2,#nmWelcome2027 h3{color:#f5d18a}
#nmWelcome2027 p,#nmWelcome2027 li{line-height:1.55;color:#e0e4eb;font-size:14px}
#nmWelcome2027 img{display:block;width:100%;height:175px;object-fit:contain;background:radial-gradient(ellipse,#785b2f,#131a26)}
#nmWelcome2027 button{background:#e2bb70;color:#17120b;font-weight:850}
@media(max-width:720px){#nmOpen .nmBracketColumns{grid-template-columns:1fr;gap:10px}#nmOpen .nmBracketColumn[data-stage=quarters]{display:grid;grid-template-columns:1fr 1fr;gap:8px}#nmOpen .nmBracketColumn h4{grid-column:1/-1}#nmOpen .nmBracketColumn[data-stage=quarters] .nmBracketMatch{margin:0}#nmOpen .nmBracketColumn[data-stage=champion]{max-width:none}}
`;document.head.append(gold);
const polish=elem('style');polish.textContent=`
#nmView .nmHero{background-color:#111b2c;min-height:220px}
#nmView .nmHeroTotal{font-size:clamp(30px,5vw,48px);font-weight:950;color:#ffe0a0;letter-spacing:-.04em;line-height:1.1;margin:18px 0 4px}
#nmView .nmHeroStatus{display:inline-flex;border:1px solid #b39150;border-radius:30px;padding:6px 12px;color:#f7d99a;font-size:12px;font-weight:800}
#nmView .nmProgress{margin:16px 0;color:#ded7c8;font-size:13px}
#nmView .nmProgress progress{display:block;width:100%;height:9px;margin:7px 0;accent-color:#d9b56a}
#nmOpen .nmBracketColumn[data-stage=champion]{box-shadow:0 0 28px #c9973729;background:radial-gradient(ellipse at 50% 10%,#80612f,#191c25 70%);padding:20px}
#nmOpen .nmBracketColumn[data-stage=champion] .nmTrophy{height:240px}
#nmView .nmTrophyFallback,#nmWelcome2027 .nmTrophyFallback{font-size:95px;text-align:center;padding:24px;background:radial-gradient(ellipse,#8e6a32,#141b28 75%);border-radius:12px}
#nmWelcome2027 .nmPointsCard{display:grid;grid-template-columns:65px 1fr;gap:12px;border:1px solid #665331;background:#1c2330;border-radius:14px;padding:14px;margin:10px 0}
#nmWelcome2027 .nmPointsCard b{color:#f5d18a;font-size:27px;line-height:1.1}
#nmWelcome2027 .nmPointsCard h3{margin:0 0 6px;font-size:16px}
#nmWelcome2027 .nmPointsCard p{margin:0}
#nmOpen .nmTeamChoice{display:flex;align-items:center;gap:9px}
#nmOpen .nmTeamMark{display:inline-grid;place-items:center;flex:0 0 32px;height:32px;border:1px solid #ffffff35;border-radius:8px;background:var(--teamcolor);color:white;font-size:10px;font-weight:900}
`;document.head.append(polish);
const marks={'Storhamar':['SIL','#173f92'],'Narvik Hockey':['NH','#a32932'],'Ringerike':['RHK','#92521d'],'Frisk Asker':['FA','#b65b20'],'Stavanger Oilers':['SO','#252525'],'Lillehammer':['LIK','#ab2833'],'Vålerenga':['VIF','#17499b'],'Stjernen Hockey':['SH','#b02535'],'Nidaros Hockey':['NH','#67452a']};
function teamMark(team){const m=marks[team]||[team.slice(0,3).toUpperCase(),'#33445d'];const x=elem('span',m[0],'nmTeamMark');x.style.setProperty('--teamcolor',m[1]);x.setAttribute('aria-hidden','true');return x}
function updateNmProgress(){const hero=document.querySelector('#nmView .nmHero');if(!hero||!D?.user)return;const count=[...draft.q,...draft.finalists,draft.champion,document.getElementById('pp')?.value,document.getElementById('mvp')?.value].filter(Boolean).length;const p=hero.querySelector('progress');if(p)p.value=count;const label=hero.querySelector('.nmProgressLabel');if(label)label.textContent=count+' av 9 valg utfylt';const status=hero.querySelector('.nmHeroStatus');if(status)status.textContent=D.user.is_admin?(nmTest?(testDelivered?'TEST LEVERT · 0 POENG':'TESTMODUS · 0 POENG'):'ADMIN · FORHÅNDSVISNING'):!D.nmOpen?'ÅPNER SENERE':!D.settings?.nm_deadline?'FRIST IKKE FASTSATT':Date.now()>new Date(D.settings.nm_deadline).getTime()?'LÅST':D.nmBracketPick?'TIPS LEVERT':'ÅPENT FOR TIPS';}
document.addEventListener('change',e=>{if(e.target.closest('#nmView'))setTimeout(updateNmProgress,0)});
const eventStyle=elem('style');eventStyle.textContent=`
#nmView .nmCountdown{font-size:14px;font-weight:800;color:#f2d29b;margin:10px 0}
#nmView .nmTestButton{margin-left:8px;border-color:#d6ae61}
#nmOpen .nmBracketColumns{position:relative;isolation:isolate;gap:30px}
#nmOpen .nmBracketColumn{position:relative;z-index:1}
#nmOpen .nmFlowLines{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0}
#nmOpen .nmTeamChoice[aria-pressed=true]{box-shadow:inset 3px 0 #f8ce7e,0 0 14px #d6a44c22}
#nmOpen .nmTeamChoice[aria-pressed=true]::after{content:'✓';margin-left:auto;color:#ffe1a3}
#nmOpen .nmChampionName{font-size:23px;font-weight:900;color:#ffe4a6;text-align:center}
#nmWelcome2027{animation:nmRise .35s ease-out}
@keyframes nmRise{from{opacity:0;transform:translateY(15px) scale(.97)}to{opacity:1;transform:none}}
@media(max-width:720px){#nmOpen .nmFlowLines{display:none}#nmOpen .nmBracketColumns{gap:16px}#nmView .nmTestButton{margin-left:0}}
@media(prefers-reduced-motion:reduce){#nmWelcome2027{animation:none}}
`;document.head.append(eventStyle);
function nmCountdown(){const x=document.querySelector('.nmCountdown');if(!x||!D?.user)return;const opening=!D.nmOpen,at=opening?D.settings?.nm_unlock_at:D.settings?.nm_deadline;if(opening&&(!D.settings.nm_deadline||D.nmBracket?.quarter_pairs?.length!==4||Date.parse(D.settings.nm_deadline)<=Date.parse(at))){x.textContent='Åpning og frist bekreftes senere';return}
 const ms=new Date(at||'').getTime()-Date.now();
 if(ms>86400000){x.textContent=(opening?'Planlagt åpning ':'Svarfrist ')+fmt(at);return}if(!Number.isFinite(ms)){x.textContent=opening?'Åpningstid kommer':'Svarfrist kommer';return}if(ms<=0){x.textContent=opening?'Åpningstid nådd · oppdater siden':'Svarfristen er ute';return}const n=Math.ceil(ms/1000);x.textContent=(opening?'NM åpner om ':'Svarfrist om ')+Math.floor(n/86400)+' d · '+Math.floor(n%86400/3600)+' t · '+Math.floor(n%3600/60)+' min · '+n%60+' s'}
setInterval(nmCountdown,1000);
function goldRain(root){if(!root||matchMedia('(prefers-reduced-motion: reduce)').matches)return;for(let i=0;i<32;i++){const p=elem('i');p.style.cssText='position:absolute;pointer-events:none;z-index:5;top:0;left:'+Math.random()*100+'%;width:5px;height:9px;background:'+['#d6a64a','#ffe5a6','#fff2d5'][i%3];root.append(p);const a=p.animate([{transform:'translateY(-15px) rotate(0)',opacity:1},{transform:'translateY(360px) rotate(420deg)',opacity:0}],{duration:1000+Math.random()*1500,fill:'forwards'});a.onfinish=()=>p.remove()}}
function celebrateNm(test){const d=elem('dialog');d.id='nmWelcome2027';d.setAttribute('aria-label','NM-tips levert');d.append(trophyImage());const body=elem('div',undefined,'nmWelcomeBody');body.append(elem('h2',test?'Testtipset er levert!':'Jakten er i gang!'),elem('p',test?'Ingen data eller poeng er registrert.':'NM-tipset ditt er lagret. Lykke til i jakten på Kongepokalen!'));const b=elem('button','Tilbake til NM','primary');b.onclick=()=>d.close();body.append(b);d.append(body);d.addEventListener('close',()=>d.remove());document.body.append(d);d.showModal();goldRain(d)}
function toggleNmTest(){if(!D?.user?.is_admin)return;nmTest=!nmTest;testDelivered=false;testFinalAnswers.clear();lastData=null;draft={q:['','','',''],finalists:['',''],champion:''};for(const id of ['ppTeam','pp','mvpTeam','mvp']){const x=document.getElementById(id);if(x)x.value=''}renderNmState()}
function connectFlow(cols){const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('class','nmFlowLines');svg.setAttribute('aria-hidden','true');cols.prepend(svg);const draw=()=>{if(!cols.isConnected||!cols.clientWidth)return;const r=cols.getBoundingClientRect();svg.setAttribute('viewBox','0 0 '+r.width+' '+r.height);svg.replaceChildren();const q=[...cols.querySelectorAll('[data-stage=quarters] .nmBracketMatch')],f=[...cols.querySelectorAll('[data-stage=semis] .nmBracketMatch')],m=cols.querySelector('[data-stage=champion] .nmBracketMatch');if(!m)return;function line(a,b,active){const x=a.getBoundingClientRect(),y=b.getBoundingClientRect(),x1=x.right-r.left,x2=y.left-r.left,y1=x.top+x.height/2-r.top,y2=y.top+y.height/2-r.top,mid=(x1+x2)/2,p=document.createElementNS(svg.namespaceURI,'path');p.setAttribute('d','M'+x1+' '+y1+' H'+mid+' V'+y2+' H'+x2);p.setAttribute('fill','none');p.setAttribute('stroke',active?'#d9b563':'#5c513c');p.setAttribute('stroke-width',active?'2.5':'1');svg.append(p)}const final=cols.querySelector('[data-stage=final] .nmBracketMatch');if(!final)return;f.forEach((b,i)=>{q.slice(i*2,i*2+2).forEach((a,j)=>line(a,b,!!draft.q[i*2+j]));line(b,final,!!draft.finalists[i])});line(final,m,!!draft.champion)};requestAnimationFrame(draw);if(typeof ResizeObserver==='function'){const ro=new ResizeObserver(()=>{if(!cols.isConnected){ro.disconnect();return}draw()});ro.observe(cols);setTimeout(()=>ro.disconnect(),60000)}}
function trophyImage(){const img=elem('img',undefined,'nmTrophy');img.src='./nm-kongepokal.webp';img.alt='Kongepokalen';img.onerror=()=>{img.replaceWith(elem('div','🏆','nmTrophyFallback'))};return img}
function welcomeKey(){return 'ehlNmWelcome2027:'+D.user.slug}
function showWelcome(){if(!D?.user||document.getElementById('nmWelcome2027'))return;const modal=elem('dialog');modal.id='nmWelcome2027';modal.setAttribute('aria-labelledby','nmWelcomeHeading');modal.append(trophyImage());const body=elem('div',undefined,'nmWelcomeBody');body.innerHTML='<div style="color:#dfbd76;font-weight:800;letter-spacing:.12em;font-size:12px">NM-SLUTTSPILLET 2027</div><h2 id="nmWelcomeHeading">Jakten på Kongepokalen</h2><p>Åtte lag. Én kongepokal. 100 poeng på spill.</p><h3>70 poeng · Veien til NM-gull</h3><p>Fire kvartfinalevinnere gir 4 poeng hver. To riktige finalister gir 7 poeng hver. Riktig norgesmester gir 20 poeng. Alle fire kvartfinalevinnere riktig gir 10 bonuspoeng og begge finalister riktig gir ytterligere 10 bonuspoeng.</p><h3>20 poeng · Sluttspillets profiler</h3><p>Tipp poengkonge og MVP. Riktig spiller gir 10 poeng per kategori. Riktig klubb med feil spiller gir 3 poeng.</p><h3>10 poeng · Finaleutfordringer</h3><p>Tipp om minst én kamp går til overtid og hvor mange kamper finalen varer. Hvert riktig svar gir 5 poeng. Disse spørsmålene åpnes separat før finalen.</p><h3>Svarfrist</h3>';[...body.querySelectorAll('h3')].slice(0,3).forEach(h=>{const p=h.nextElementSibling;const parts=h.textContent.split(' · ');const card=elem('div',undefined,'nmPointsCard'),info=elem('div');h.before(card);card.append(elem('b',parts[0].replace(' poeng',' p')),info);h.textContent=parts[1];info.append(h,p)});body.append(elem('p',D.settings?.nm_deadline?fmt(D.settings.nm_deadline)+' · Du kan endre tipsene fram til fristen.':'Svarfristen er ikke fastsatt ennå.'));const b=elem('button','Jeg er klar – jakten starter!','primary');b.type='button';b.onclick=()=>{try{localStorage.setItem(welcomeKey(),'1')}catch{}modal.close();modal.remove()};modal.addEventListener('cancel',e=>e.preventDefault());body.append(b);modal.append(body);document.body.append(modal);modal.showModal();goldRain(modal)}
function installHero(){if(!D?.user)return;const view=document.getElementById('nmView');if(!view)return;let hero=view.querySelector('.nmHero');if(!hero){hero=elem('section',undefined,'nmHero');hero.innerHTML='<div style="font-size:12px;letter-spacing:.14em;color:#efd19a;font-weight:800">NM-SLUTTSPILLET 2027</div><h2>Jakten på Kongepokalen</h2><p>Storhamar løftet pokalen i 2026. Hvem står igjen som norgesmester i 2027?</p><div class="nmHeroStats"><span><b>70 p</b>Sluttspilltips</span><span><b>20 p</b>Spillerutmerkelser</span><span><b>10 p</b>Finaleutfordringer</span></div>';const btn=elem('button','Regler og poengsystem','secondary');btn.type='button';btn.onclick=showWelcome;hero.insertAdjacentHTML('afterbegin','<span class="nmHeroStatus"></span>');hero.querySelector('h2').insertAdjacentHTML('afterend','<div class="nmHeroTotal">100 POENG PÅ SPILL</div>');hero.append(btn);hero.insertAdjacentHTML('beforeend','<div class="nmProgress"><span class="nmProgressLabel"></span><progress max="9" value="0" aria-label="Utfylte NM-valg"></progress></div>');hero.append(elem('div','','nmCountdown'));view.prepend(hero)}if(!hero.querySelector('#easterNmTrophy')){const trophy=elem('span','🏆');trophy.id='easterNmTrophy';trophy.setAttribute('aria-label','Kongepokalen');trophy.style.cssText='display:inline-block;float:right;font-size:clamp(48px,10vw,88px);line-height:1.1;margin:0 0 12px 14px;user-select:none;touch-action:manipulation';hero.prepend(trophy)}if(D.user.is_admin&&!hero.querySelector('.nmTestButton')){const t=elem('button','Start testmodus','secondary nmTestButton');t.type='button';t.onclick=toggleNmTest;hero.append(t)}const t=hero.querySelector('.nmTestButton');if(t)t.textContent=nmTest?'Avslutt testmodus':'Start testmodus';nmCountdown();const old=document.querySelector('#bracket')?.parentElement;const heading=old?.querySelector(':scope > h2');if(heading?.textContent.trim()==='NM'){heading.remove();const p=old.querySelector(':scope > p');if(p?.textContent.startsWith('Topp 8'))p.remove()}updateNmProgress()}
function maybeWelcome(){if(!D?.user||D.user.is_admin||!D.nmOpen||!D.settings?.nm_deadline||Date.now()>new Date(D.settings.nm_deadline).getTime()||document.getElementById('nmView')?.classList.contains('hidden'))return;try{if(localStorage.getItem(welcomeKey()))return}catch{}showWelcome()}
document.addEventListener('click',e=>{if(e.target.closest('[data-view="nm"]'))setTimeout(()=>{installHero();maybeWelcome()},0)});

function hydrate(){
 if(!D||lastData===D||nmTest)return;
 lastData=D;
 const p=D.nmBracketPick||{};
 draft={q:Array.isArray(p.quarter_winners)&&p.quarter_winners.length===4?[...p.quarter_winners]:['','','',''],finalists:Array.isArray(p.finalists)&&p.finalists.length===2?[...p.finalists]:['',''],champion:D.tip?.champion_pick||''};
}
let nmTest=false,testDelivered=false;const testFinalAnswers=new Map();
function lockedNm(){if(D?.user?.is_admin&&nmTest)return false;return !D?.nmOpen||!D.settings?.nm_deadline||Date.now()>new Date(D.settings.nm_deadline).getTime()||D.user?.is_admin}
const treeStyle=elem('style');treeStyle.textContent=`
#nmOpen .nmBracketColumns{grid-template-columns:repeat(4,minmax(0,1fr));gap:24px;align-items:stretch}
#nmOpen .nmBracketColumn[data-stage=final]{display:flex}
#nmOpen .nmBracketColumn[data-stage]{display:flex;flex-direction:column;justify-content:space-evenly;gap:10px}
#nmOpen .nmBracketColumn h4{margin:0;min-height:32px;text-align:center}
#nmOpen .nmBracketColumn[data-stage] .nmBracketMatch{margin:0}
#nmOpen .nmBracketColumn[data-stage=champion]{justify-content:center}
#nmOpen .nmTeamPending{padding:11px 8px;border:1px dashed #526074;border-radius:8px;color:#aab6c8;font-size:12px;text-align:center}
#nmOpen .nmTeamChoice:disabled{opacity:.78}
#nmOpen .nmChampionName{overflow-wrap:anywhere}
@media(max-width:850px){#nmOpen .nmBracketColumns{grid-template-columns:1fr;gap:18px}#nmOpen .nmBracketColumn[data-stage=quarters],#nmOpen .nmBracketColumn[data-stage=semis]{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}#nmOpen .nmBracketColumn h4{grid-column:1/-1}#nmOpen .nmFlowLines{display:none}#nmOpen .nmBracketColumn[data-stage=champion]{max-width:none} }
@media(max-width:390px){#nmOpen .nmTeamChoice{gap:4px;padding:7px 5px}#nmOpen .nmTeamMark{flex-basis:23px;height:23px;font-size:8px}}
`;document.head.append(treeStyle);
function cleanDraft(){
 const pairs=D.nmBracket?.quarter_pairs||[];
 for(let i=0;i<4;i++)if(!pairs[i]?.includes(draft.q[i]))draft.q[i]='';
 const oldFinalists=[...draft.finalists];
 draft.finalists=oldFinalists.map((x,i)=>x&&draft.q.includes(x)&&oldFinalists.indexOf(x)===i?x:'');
 if(!draft.finalists.includes(draft.champion))draft.champion='';
}
function drawBracket(){
 if(!D)return;
 hydrate();
 const root=document.getElementById('bracket');if(!root)return;
 if(championLabel&&root.contains(championLabel))championLabel.remove();
 cleanDraft();root.replaceChildren();
 const intro=elem('div',undefined,'nmBracketIntro');
 intro.append(elem('h3','🏆 Veien til NM-gull · 70 poeng'),elem('p','Velg vinneren i hver kvartfinale, semifinale og finale. Lagene flyttes automatisk videre. Kvartfinaler: 4 p hver. Finalister: 7 p hver. Mester: 20 p. Alle kvartfinaler riktig: +10 p. Begge finalister riktig: +10 p.'));
 root.append(intro);
 const pairs=D.nmBracket?.quarter_pairs||[],readonly=lockedNm();
 if(pairs.length!==4){if(championLabel){championLabel.hidden=true;root.append(championLabel)}root.append(elem('p','🔒 Admin må registrere kvartfinaleoppsettet først.','nmSaveInfo'));return}
 const scroll=elem('div',undefined,'nmBracketScroller'),cols=elem('div',undefined,'nmBracketColumns');
 function column(stage,title){const c=elem('div',undefined,'nmBracketColumn');c.dataset.stage=stage;c.append(elem('h4',title));return c}
 function choice(box,team,placeholder,selected,enabled,onPick){
  if(!team){box.append(elem('div',placeholder,'nmTeamPending'));return}
  const b=elem('button',undefined,'nmTeamChoice');b.type='button';b.append(teamMark(team),elem('span',team));b.disabled=!enabled;b.setAttribute('aria-pressed',String(selected===team));b.onclick=()=>{onPick(team);cleanDraft();drawBracket();saveWholeBracket(false)};box.append(b);
 }
 const cQ=column('quarters','① Kvartfinaler · 8 lag');
 pairs.forEach((pair,i)=>{const box=elem('div',undefined,'nmBracketMatch');box.append(elem('small','KVARTFINALE '+(i+1)));pair.forEach(team=>choice(box,team,'',draft.q[i],!readonly,t=>{draft.q[i]=t}));cQ.append(box)});
 const cS=column('semis','② Semifinaler · 4 lag');
 for(let i=0;i<2;i++){
   const box=elem('div',undefined,'nmBracketMatch');box.append(elem('small','FINALIST '+(i+1)));
   draft.q.forEach((team,j)=>choice(box,team,'Vinner kvartfinale '+(j+1),draft.finalists[i],!readonly&&!!team&&team!==draft.finalists[1-i],t=>{draft.finalists[i]=t}));cS.append(box)
 }
 const cF=column('final','③ NM-finalen · 2 lag'),final=elem('div',undefined,'nmBracketMatch');final.append(elem('small','FINALE · VELG VINNER'));
 draft.finalists.forEach((team,i)=>choice(final,team,'Vinner semifinale '+(i+1),draft.champion,!readonly&&draft.finalists.every(Boolean),t=>{draft.champion=t}));cF.append(final);
 const cM=column('champion','④ NM-gull · 1 lag'),winner=elem('div',undefined,'nmBracketMatch');winner.append(elem('strong','NORGESMESTER'),trophyImage());
 if(draft.champion)winner.append(teamMark(draft.champion),elem('div',draft.champion,'nmChampionName'));else winner.append(elem('div','Vinneren av finalen','nmTeamPending'));
 winner.append(elem('small','Riktig norgesmester gir 20 poeng.'));
 const oldChamp=championLabel?.querySelector('select')||document.getElementById('champ');
 if(oldChamp){oldChamp.replaceChildren(new Option('Velg vinner',''));draft.finalists.filter(Boolean).forEach(t=>oldChamp.add(new Option(t,t)));oldChamp.value=draft.champion||'';oldChamp.disabled=true;const label=oldChamp.closest('label');if(label){label.style.display='none';winner.append(label)}}
 cM.append(winner);cols.append(cQ,cS,cF,cM);scroll.append(cols);root.append(scroll);connectFlow(cols);
 root.append(elem('p','Velg to ulike finalister blant de fire kvartfinalevinnerne.','nmSaveInfo'));updateNmProgress();
 const actual=D.nmBracket||{};const correct=[(actual.quarter_winners||[]).filter(Boolean).length,(actual.finalists||[]).filter(Boolean).length,actual.champion?1:0];
 if(correct.some(Boolean))root.append(elem('p','Fasit registrert: '+correct[0]+'/4 kvartfinaler · '+correct[1]+'/2 finalister · '+(correct[2]?'NM-mester avgjort':'Mester ikke avgjort'),'nmSaveInfo'));
}
async function loadUpdated(){
 D=await call('bootstrap');lastData=null;
 renderNmState();renderRules();renderBonus();renderLb();
 if(D.user?.is_admin)renderAdminBonus();
}
let nmEdit=0;
function nmBase(){return [D.nmBracket?.quarter_pairs,D.nmBracketPick?.quarter_winners,D.nmBracketPick?.finalists,D.tip?.champion_pick,D.tip?.playoff_points_pick,D.tip?.mvp_pick]}
function restoreNm(){
 if(lockedNm()||D.user.is_admin)return;
 const prev=tipSaving.draft('nm',nmBase());
 if(!prev)return;
 document.getElementById('pp').value='';document.getElementById('mvp').value='';
 draft={q:prev.quarter_winners,finalists:prev.finalists,champion:prev.champion};
 nmPlayerOptions('ppTeam','pp',prev.playoff_points_pick);
 nmPlayerOptions('mvpTeam','mvp',prev.mvp_pick);
 document.getElementById('nmMsg').textContent='Utkast i denne fanen. Fullfør alle ni valg.';
}
function saveWholeBracket(manual=true){
 const el=document.getElementById('nmMsg');if(!el||!D)return;
 cleanDraft();el.setAttribute('role','status');
 const body={quarter_winners:[...draft.q],finalists:[...draft.finalists],champion:draft.champion,playoff_points_pick:document.getElementById('pp')?.value||'',mvp_pick:document.getElementById('mvp')?.value||''};
 const complete=[...body.quarter_winners,...body.finalists,body.champion,body.playoff_points_pick,body.mvp_pick].every(Boolean);
 if(D.user.is_admin){
  if(!manual||!nmTest)return;
  if(!complete){el.textContent='Fyll ut alle ni valg for å teste.';return}
  testDelivered=true;el.textContent='✓ Test levert – ingen poeng eller data registrert.';updateNmProgress();celebrateNm(true);return;
 }
 if(lockedNm())return;
 const n=++nmEdit,kept=tipSaving.draft('nm',nmBase(),body);
 if(!complete){el.textContent=(kept?'Utkast i denne fanen. ':'Ikke lagret. ')+'Fullfør alle ni valg for automatisk levering.';return}
 tipSaving.send('nm','save_nm_bracket',body,latest=>{
  const newer=tipSaving.draft('nm',nmBase()),first=!D.nmBracketPick;
  D.nmBracketPick={quarter_winners:body.quarter_winners,finalists:body.finalists};
  Object.assign(D.tip,{champion_pick:body.champion,mvp_pick:body.mvp_pick,playoff_points_pick:body.playoff_points_pick});
  if(latest&&n===nmEdit){tipSaving.draft('nm',null,null);updateNmProgress();if(first||manual)celebrateNm(false)}
  else if(newer)tipSaving.draft('nm',nmBase(),newer);
 },text=>{if(n===nmEdit)el.textContent=text});
}
document.addEventListener('change',e=>{
 if(['ppTeam','pp','mvpTeam','mvp'].includes(e.target.id))saveWholeBracket(false);
});
function finalBonus(){
 if(!D)return;
 const root=document.getElementById('nmExtra')||elem('section',undefined,'nmRuleSection');root.id='nmExtra';
 const target=document.getElementById('nmOpen');if(!target)return;if(!root.parentElement)target.append(root);
 root.replaceChildren();root.append(elem('h3','🔥 Finaleutfordringer · 10 poeng'));
 root.append(elem('p','Disse åpnes før den første finalekampen. Du kan tippe dem separat etter at bracketen er låst.'));
 const grid=elem('div',undefined,'nmFinalGrid');const picks=new Map((D.bonusPicks||[]).map(x=>[x.task_id,x]));
 const questions=(D.bonusTasks||[]).filter(t=>t.source_rule?.group==='nm'&&t.source_rule?.stage==='final');
 questions.forEach(task=>{
  const card=elem('div',undefined,'nmFinalCard');card.append(elem('span','5 POENG','nmSmallBadge'),elem('h4',task.title),elem('p',task.description||''));
  const saved=picks.get(task.id);
  if(D.user.is_admin&&nmTest){const sel=selector(task.options||[],testFinalAnswers.get(task.id)||'','Velg svar'),btn=elem('button','Test lagring','secondary'),msg=elem('p','');btn.onclick=()=>{if(!sel.value){msg.textContent='Velg et svar først.';return}testFinalAnswers.set(task.id,sel.value);msg.textContent='✓ Testsvar lagret lokalt – 0 poeng'};card.append(sel,btn,msg)}else if(task.status==='settled'){
   card.append(elem('p','✅ Fasit: '+String(task.actual_value?.value||'—')+' · '+(saved?saved.points+' poeng':'Ikke besvart')));
  }else if(task.is_open&&!D.user.is_admin){
   const sel=selector(task.options||[],saved?.value?.value??saved?.value??'','Velg svar');
   sel.setAttribute('aria-label',task.title);
   const btn=elem('button',saved?'Oppdater tips':'Lagre svar','secondary'),message=elem('p','');
   tipSaving.bonus(task,sel,btn,message);
   card.append(elem('p','Frist: '+fmt(task.deadline)),sel,btn,message);
  }else{
   card.append(elem('p',task.status==='draft'?'🔒 Åpnes når finalen er klar.':task.opens_at&&Date.now()<new Date(task.opens_at).getTime()?'🔒 Åpner '+fmt(task.opens_at):'🔒 Svarfristen er ute.'));
   if(saved)card.append(elem('p',(saved.value?.random?'Tilfeldig trukket: ':'Ditt svar: ')+String(saved.value?.value??saved.value)));
  }
  grid.append(card);
 });
 root.append(grid);
}
function nmEligibleTeams(){const pairs=D?.nmBracket?.quarter_pairs||[];const teams=[...new Set(pairs.flat().filter(Boolean))];return pairs.length===4&&teams.length===8?teams:[]}
function nmPlayerOptions(teamId,playerId,saved){
 const team=document.getElementById(teamId),player=document.getElementById(playerId);if(!team||!player)return;
 const eligible=nmEligibleTeams(),old=player.value||saved||'',oldTeam=team.value;
 const entries=[...new Map((D.people||[]).filter(x=>x.kind==='player'&&eligible.includes(x.team)&&x.name).map(x=>[x.name+' — '+x.team,x])).values()].sort((a,b)=>a.name.localeCompare(b.name,'nb'));
 const match=entries.find(x=>x.name+' — '+x.team===old);
 team.replaceChildren(new Option(eligible.length?'Velg klubb':'Avventer kvartfinaleoppsett',''));eligible.slice().sort((a,b)=>a.localeCompare(b,'nb')).forEach(t=>team.add(new Option(t,t)));team.value=match?.team||(eligible.includes(oldTeam)?oldTeam:'');
 function refresh(value=''){player.replaceChildren(new Option(team.value?'Velg spiller':'Velg klubb først',''));if(team.value)entries.filter(x=>x.team===team.value).forEach(x=>player.add(new Option(x.name,x.name+' — '+x.team)));player.value=[...player.options].some(o=>o.value===value)?value:'';player.disabled=team.disabled||!team.value;updateNmProgress()}
 team.onchange=()=>refresh();refresh(old);
}
function refreshNmPlayers(){if(!D?.user)return;nmPlayerOptions('ppTeam','pp',nmTest?'':D.tip?.playoff_points_pick);nmPlayerOptions('mvpTeam','mvp',nmTest?'':D.tip?.mvp_pick);if(D.user.is_admin){nmPlayerOptions('aPPTeam','aPP',D.actual?.playoff_points);nmPlayerOptions('aMvpTeam','aMvp',D.actual?.mvp)}}
function nmRosterSummary(root){const teams=nmEligibleTeams();const note=elem('div',undefined,'nmRuleSection');note.append(elem('h3','Spillerregister · NM'));if(!teams.length)note.append(elem('p','Registrer åtte sluttspillag før spillerlisten åpnes.'));else{const counts=teams.map(t=>[t,new Set((D.people||[]).filter(x=>x.kind==='player'&&x.team===t&&x.name).map(x=>x.name)).size]);note.append(elem('p',counts.reduce((sum,x)=>sum+x[1],0)+' unike klubb-/spillernavn i appens register. Alle spillerposisjoner inkluderes.'));counts.forEach(([t,n])=>note.append(elem('p',t+' · '+n+' spillere'+(n===0?' · MANGLER':''))));note.append(elem('p','Antall viser dagens register i appen, ikke en bekreftet fullstendig spillerstall.'))}root.append(note)}
function addPlayerExplanations(){
 const pp=document.getElementById('pp'),mvp=document.getElementById('mvp');
 const playersCard=pp?.closest('.card.grid');
 if(playersCard&&!playersCard.querySelector('#nmPlayerTitle')){
  const title=elem('h3','⭐ Spillerutmerkelser · 20 poeng');title.id='nmPlayerTitle';
  title.style.gridColumn='1 / -1';title.style.margin='4px 0 0';
  const lead=elem('p','Velg en spiller til hver kategori. Riktig spiller gir 10 poeng. Har du riktig klubb men feil spiller, får du 3 poeng.');lead.style.gridColumn='1 / -1';lead.className='nmSaveInfo';
  playersCard.prepend(lead);playersCard.prepend(title);
 }
 const help=[
  [pp?.closest('.field'),'nmPpHelp','Poengkonge: Spilleren med flest mål + assists gjennom hele NM-sluttspillet.'],
  [mvp?.closest('.field'),'nmMvpHelp','MVP: Spilleren som får den offisielle utmerkelsen som sluttspillets mest verdifulle spiller.']
 ];
 help.forEach(([root,id,description])=>{
  if(root&&!root.querySelector('#'+id)){const t=elem('p',description,'nmSaveInfo');t.id=id;root.append(t)}
 });
}
const previousNm=renderNmState;
renderNmState=function(){
 previousNm();if(D.user.is_admin&&nmTest){document.getElementById('nmLocked')?.classList.add('hidden');document.getElementById('nmOpen')?.classList.remove('hidden');for(const id of ['ppTeam','pp','mvpTeam','mvp']){const x=document.getElementById(id);if(x)x.disabled=false}}hydrate();restoreNm();drawBracket();refreshNmPlayers();addPlayerExplanations();finalBonus();installHero();maybeWelcome();
 const save=document.getElementById('saveNm');if(save){save.onclick=()=>saveWholeBracket(true);save.textContent=nmTest?'Test levering av NM-tipset':D.nmBracketPick?'Oppdater hele NM-tipset':'Lagre hele NM-tipset';save.disabled=lockedNm()||!Array.isArray(D.nmBracket?.quarter_pairs)||D.nmBracket.quarter_pairs.length!==4}
 const oldNote=document.getElementById('nmTotalLocked');if(oldNote)oldNote.textContent='NM har 100 poeng: bracket 70, poengkonge 10, MVP 10 og finaleutfordringer 10.';
};
renderBracket=function(){drawBracket()};
function showAdminBracketPreview(root,actual){
 const pairs=actual?.quarter_pairs||[];
 if(pairs.length!==4)return;
 root.append(elem('h3','📊 Faktisk sluttspillbracket'));
 const wrap=elem('div',undefined,'nmAdminVisual'),grid=elem('div',undefined,'nmAdminVisualGrid');
 const quarter=elem('div',undefined,'nmAdminVisualCol');quarter.dataset.r='quarter';quarter.append(elem('h4','8 lag · Kvartfinaler'));
 pairs.forEach((pair,i)=>{const card=elem('div',undefined,'nmAdminVisualCard');card.append(elem('small','Kvartfinale '+(i+1)),elem('span',pair[0]+' – '+pair[1]),elem('strong',actual.quarter_winners?.[i]?'✓ '+actual.quarter_winners[i]:'Vinner ikke registrert'));quarter.append(card)});
 const semi=elem('div',undefined,'nmAdminVisualCol');semi.dataset.r='semi';semi.append(elem('h4','4 lag · Semifinaler'));
 for(let i=0;i<2;i++){
  const card=elem('div',undefined,'nmAdminVisualCard'),pair=actual.semi_pairs?.[i]||[];
  card.append(elem('small','Semifinale '+(i+1)),elem('span',pair.length===2?pair.join(' – '):'Oppsett kommer senere'),elem('strong',actual.finalists?.[i]?'✓ '+actual.finalists[i]:'Finalist ikke registrert'));semi.append(card);
 }
 const final=elem('div',undefined,'nmAdminVisualCol');final.dataset.r='final';final.append(elem('h4','2 lag · Finale'));
 const f=elem('div',undefined,'nmAdminVisualCard'),fin=actual.finalists||[];f.append(elem('strong',fin.filter(Boolean).length===2?fin.join(' – '):'Finalistene kommer senere'));final.append(f);
 const champ=elem('div',undefined,'nmAdminVisualCol');champ.dataset.r='champion';champ.append(elem('h4','1 lag · NM-gull'));const c=elem('div',undefined,'nmAdminVisualCard');c.append(elem('strong','🏆 '+(actual.champion||'Ikke avgjort')));champ.append(c);
 grid.append(quarter,semi,final,champ);wrap.append(grid);root.append(wrap);
}
let adminSection='tree';
const adminTreeStyle=elem('style');adminTreeStyle.textContent=`
#nmAdminBracket .nmAdminTabs{display:flex;gap:8px;flex-wrap:wrap;margin:16px 0}
#nmAdminBracket .nmAdminTabs button{flex:1;min-width:120px;margin:0}
#nmAdminBracket .nmAdminTabs button.on{background:#e4bd72;color:#17120a;border-color:#e4bd72}
#nmAdminBracket .nmAdminStage[hidden]{display:none!important}
#nmAdminBracket .nmAdminVisualGrid{min-width:0;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px;align-items:stretch}
#nmAdminBracket .nmAdminVisualCol{display:flex;flex-direction:column;justify-content:space-evenly;gap:9px;background:transparent;border:0;padding:0}
#nmAdminBracket .nmAdminVisualCol[data-r] .nmAdminVisualCard{margin:0;min-height:0;padding:10px}
#nmAdminBracket .nmAdminVisualCol[data-r=champion] .nmAdminVisualCard{border:1px solid #ba9450;background:radial-gradient(ellipse at top,#5c421d,#17202d);text-align:center}
#nmAdminBracket .nmTeamChoice{display:flex;align-items:center;gap:7px;text-align:left;padding:10px 8px;width:100%;margin:0;background:#152032;border:1px solid #41516a;color:#edf1f8;border-radius:8px;font-size:12px}
#nmAdminBracket .nmTeamChoice[aria-pressed=true]{background:#58431e;border-color:#dfb768;color:#ffe3a0}
#nmAdminBracket .nmTeamChoice[aria-pressed=true]::after{content:'✓';margin-left:auto}
#nmAdminBracket .nmTeamMark{display:inline-grid;place-items:center;background:var(--teamcolor);border-radius:6px;flex:0 0 25px;height:25px;font-size:9px;color:white}
#nmAdminBracket .nmTrophy{width:100%;max-height:160px;object-fit:contain}
#nmAdminBracket .nmTrophyFallback{font-size:60px;text-align:center}
#nmAdminBracket .nmTeamPending{border:1px dashed #516075;border-radius:7px;padding:9px;color:#afbac9;font-size:12px}
#nmAdminBracket .nmAdminSummary{color:#f1cd8b;font-weight:800;font-size:13px;margin:8px 0}
@media(max-width:850px){#nmAdminBracket .nmAdminVisualGrid{grid-template-columns:1fr}#nmAdminBracket .nmAdminVisualCol[data-r=quarter],#nmAdminBracket .nmAdminVisualCol[data-r=semi]{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}#nmAdminBracket .nmAdminVisualCol h4{grid-column:1/-1}}
`;document.head.append(adminTreeStyle);
function renderAdminResultTree(root,stored){
 const pairs=stored.quarter_pairs||[];if(pairs.length!==4){root.append(elem('p','Lagre kvartfinaleoppsettet først.'));return}
 const q=Array.from({length:4},(_,i)=>stored.quarter_winners?.[i]||'');
 let semi=Array.from({length:2},(_,i)=>Array.from({length:2},(_,j)=>stored.semi_pairs?.[i]?.[j]||''));
 let finalists=Array.from({length:2},(_,i)=>stored.finalists?.[i]||''),champion=stored.champion||'';
 const area=elem('div'),msg=elem('p','','nmStatus'),save=elem('button','Lagre NM-resultater','primary');save.type='button';root.append(area,save,msg);
 function normalize(){
  if(q.some(x=>!x)){semi=[['',''],['','']];finalists=['',''];champion='';return}
  const used=new Set();semi=semi.map(pair=>pair.map(t=>{if(!t||!q.includes(t)||used.has(t))return '';used.add(t);return t}));
  finalists=finalists.map((t,i)=>semi[i].includes(t)?t:'');if(!finalists.includes(champion))champion='';
 }
 function pick(card,team,placeholder,selected,enabled,fn){
  if(!team){card.append(elem('div',placeholder,'nmTeamPending'));return}
  const b=elem('button',undefined,'nmTeamChoice');b.type='button';b.append(teamMark(team),elem('span',team));b.disabled=!enabled;b.setAttribute('aria-pressed',String(team===selected));b.onclick=()=>{fn(team===selected?'':team);normalize();draw();msg.textContent='Ulagrede endringer'};card.append(b);
 }
 function draw(){
  area.replaceChildren();const wrap=elem('div',undefined,'nmAdminVisual'),grid=elem('div',undefined,'nmAdminVisualGrid');
  const column=(stage,title)=>{const c=elem('div',undefined,'nmAdminVisualCol');c.dataset.r=stage;c.append(elem('h4',title));return c};
  const match=(title)=>{const c=elem('div',undefined,'nmAdminVisualCard');c.append(elem('small',title));return c};
  const Q=column('quarter','① Kvartfinaler'),S=column('semi','② Semifinaler'),F=column('final','③ Finale'),M=column('champion','④ NM-gull');
  pairs.forEach((pair,i)=>{const c=match('KVARTFINALE '+(i+1));pair.forEach(t=>pick(c,t,'',q[i],true,v=>{q[i]=v}));Q.append(c)});
  for(let i=0;i<2;i++){const c=match('SEMIFINALE '+(i+1));if(q.every(Boolean)){for(let j=0;j<2;j++){const sel=selector(q,semi[i][j],'Velg motstander');sel.setAttribute('aria-label','Semifinale '+(i+1)+' lag '+(j+1));sel.onchange=()=>{const v=sel.value;semi=semi.map(p=>p.map(t=>t===v?'':t));semi[i][j]=v;normalize();draw();msg.textContent='Ulagrede endringer'};c.append(sel)}}
   semi[i].forEach((t,j)=>pick(c,t,'Lag '+(j+1)+' avventes',finalists[i],semi.flat().every(Boolean),v=>{finalists[i]=v}));S.append(c)}
  const f=match('VELG FINALVINNER');finalists.forEach((t,i)=>pick(f,t,'Vinner semifinale '+(i+1),champion,finalists.every(Boolean),v=>{champion=v}));F.append(f);
  const m=match('NORGESMESTER');m.append(trophyImage(),elem('strong',champion||'Ikke avgjort'));M.append(m);grid.append(Q,S,F,M);wrap.append(grid);area.append(elem('p',q.filter(Boolean).length+'/4 kvartfinaler · '+finalists.filter(Boolean).length+'/2 finalister · '+(champion?'Mester valgt':'Mester ikke avgjort'),'nmAdminSummary'),wrap);
 }
 save.onclick=async()=>{if(!D?.user?.is_admin)return;const have=semi.flat().some(Boolean);if(have&&(!semi.flat().every(Boolean)||new Set(semi.flat()).size!==4)){msg.textContent='Velg alle fire semifinalelag før lagring.';return}save.disabled=true;try{await call('admin_nm_progress',{quarter_winners:q,semi_pairs:have?semi:[],finalists:have?finalists:[],champion});await loadUpdated()}catch(e){msg.textContent=e.message;save.disabled=false}};
 normalize();draw();
}
function adminPanel(){
 if(!D?.user?.is_admin)return;
 const oldChampionField=document.getElementById('aChamp')?.closest('label');
 if(oldChampionField)oldChampionField.style.display='none'; // Champion truth is managed in the actual playoff bracket.
 const anchor=document.getElementById('nmUnlock')?.closest('.card');if(!anchor)return;const pane=anchor.parentElement;
 let root=document.getElementById('nmAdminBracket');
 if(!root){const card=elem('section',undefined,'card');card.id='nmAdminBracket';root=card;anchor.insertAdjacentElement('afterend',card)}else if(root.parentElement!==pane)anchor.insertAdjacentElement('afterend',root);
 const awardFields=['aPP','aMvp'].map(id=>document.getElementById(id)?.closest('.field')).filter(Boolean);awardFields.forEach(field=>field.remove());root.replaceChildren();root.append(elem('h2','🏆 Admin · NM-bracket 8 → 4 → 2 → 1'));
 const stored=D.nmBracket||{};
 const nav=elem('div',undefined,'nmAdminTabs');root.append(nav);const stages={};for(const [key,label] of [['tree','Sluttspilltre'],['setup','Kampoppsett'],['awards','Spillerutmerkelser'],['final','Finaleutfordringer']]){const b=elem('button',label,'secondary');b.type='button';b.dataset.stage=key;nav.append(b);const stage=elem('section',undefined,'nmAdminStage');stages[key]=stage;b.onclick=()=>{adminSection=key;refreshStage()}}function refreshStage(){for(const [k,v] of Object.entries(stages))v.hidden=k!==adminSection;nav.querySelectorAll('button').forEach(b=>{b.classList.toggle('on',b.dataset.stage===adminSection);b.setAttribute('aria-pressed',String(b.dataset.stage===adminSection))})}Object.values(stages).forEach(v=>root.append(v));refreshStage();renderAdminResultTree(stages.tree,stored);const setupRoot=stages.setup;
 cap(setupRoot,'1. Sett opp kvartfinalene','Legg inn åtte forskjellige EHL-lag. Hvem møter hvem? Du styrer alle oppgjørene manuelt. Oppsettet låses mot endringer så snart noen har tippet.');
 const pairs=stored.quarter_pairs||[];
 const startGrid=elem('div',undefined,'nmAdminGrid'),setupInputs=[];
 for(let i=0;i<4;i++){
  const card=elem('div',undefined,'nmAdminMatch');card.append(elem('strong','Kvartfinale '+(i+1)));
  const pair=[];
  for(let j=0;j<2;j++){const s=selector(D.teams||[],pairs[i]?.[j]||'','Velg lag');field(card,'Lag '+(j+1),s);pair.push(s)}
  setupInputs.push(pair);startGrid.append(card);
 }
 setupRoot.append(startGrid);
 const setupMsg=elem('div','','nmStatus'),setupActions=elem('div',undefined,'nmAdminActions'),setupBtn=elem('button','Lagre de fire kvartfinalene','secondary');
 setupBtn.onclick=async()=>{
  const pairs=setupInputs.map(arr=>arr.map(sel=>sel.value));
  if(pairs.flat().some(v=>!v)||new Set(pairs.flat()).size!==8){setupMsg.textContent='Velg åtte ulike lag i de fire kvartfinalene.';return}
  setupBtn.disabled=true;setupMsg.textContent='Lagrer…';
  try{await call('admin_nm_setup',{quarter_pairs:pairs});await loadUpdated()}
  catch(e){setupMsg.textContent=e.message;setupBtn.disabled=false}
 };setupActions.append(setupBtn);setupRoot.append(setupActions,setupMsg);
 const award=stages.awards;cap(award,'Spillerutmerkelser','Registrer offisiell poengkonge og sluttspill-MVP.');awardFields.forEach(field=>award.append(field));refreshNmPlayers();nmRosterSummary(award);const awardSave=elem('button','Lagre spillerutmerkelser','primary'),awardMsg=elem('p','','nmStatus');awardSave.type='button';awardSave.onclick=async()=>{if(!D?.user?.is_admin)return;awardSave.disabled=true;try{const x=D.actual||{},table=x.table_actual?.length===D.teams.length?x.table_actual:D.teams;await call('save_actual',{scope:'awards',actual:{table_actual:table,coach:x.coach||'',points:x.points||'',worst:x.worst||'',positive:x.positive||'',champion:D.nmBracket?.champion||x.champion||'',playoff_points:document.getElementById('aPP').value,mvp:document.getElementById('aMvp').value}});D=await call('bootstrap');renderLb();awardMsg.textContent='Spillerutmerkelser lagret ✓'}catch(e){awardMsg.textContent=e.message}finally{awardSave.disabled=false}};award.append(awardSave,awardMsg);
 cap(stages.final,'3. Finaleutfordringer · 10 poeng','Åpne begge samtidig med én felles frist før første finalekamp. Registrer fasit når hele finalen er ferdig.');
 const finals=(D.bonusTasks||[]).filter(t=>t.source_rule?.group==='nm'&&t.source_rule?.stage==='final');
 if(finals.length){
  const fGrid=elem('div',undefined,'nmAdminGrid'),adminFinalMsg=elem('div','','nmStatus');
  const opens=dateField(stages.final,'Begge finaleutfordringer åpner',finals[0].opens_at);
  const closing=dateField(stages.final,'Felles svarfrist før første finalekamp',finals[0].deadline);
  finals.forEach(t=>{
   const box=elem('div',undefined,'nmAdminMatch');box.append(elem('strong',t.title),elem('p',t.description||'','nmHelp'));
   box.append(elem('p','Svaralternativer: '+t.options.map(String).join(' / '),'nmHelp'));
   if(t.status==='open'){
    const sel=selector(t.options||[],'','Sett riktig svar'),btn=elem('button','Registrer fasit','secondary'),note=elem('div','','nmStatus');
    field(box,'Fasit etter at finalen er ferdig',sel);
    btn.onclick=async()=>{
     if(!sel.value){note.textContent='Velg riktig svar først.';return}
     if(!confirm('Sette fasit for '+t.title+' til '+sel.value+'?'))return;
     btn.disabled=true;
     try{await call('admin_set_bonus_actual',{task_id:t.id,value:sel.value});await loadUpdated()}
     catch(e){note.textContent=e.message;btn.disabled=false}
    };box.append(btn,note);
   }
   if(t.status==='settled')box.append(elem('p','✅ Avgjort: '+String(t.actual_value?.value||''),'nmHelp'));
   fGrid.append(box);
  });
  stages.final.append(fGrid);
  const actions=elem('div',undefined,'nmAdminActions'),publish=elem('button','Publiser begge finaleoppgavene','secondary');
  publish.disabled=finals.some(t=>t.status==='settled');
  publish.onclick=async()=>{
   if(!opens.value||!closing.value){adminFinalMsg.textContent='Velg begge tidspunktene.';return}
   publish.disabled=true;adminFinalMsg.textContent='Lagrer…';
   try{await call('admin_publish_nm_question',{task_id:finals[0].id,opens_at:new Date(opens.value).toISOString(),deadline:new Date(closing.value).toISOString()});await loadUpdated()}
   catch(e){adminFinalMsg.textContent=e.message;publish.disabled=false}
  };
  actions.append(publish);stages.final.append(actions,adminFinalMsg);
 }
}
const prevAdmin=renderAdminBonus;
renderAdminBonus=function(){prevAdmin();adminPanel()};
try{if(D?.bonusTasks){renderNmState();if(D.user?.is_admin)adminPanel()}}catch(e){console.error('NM-bracket',e)}
})();