(()=>{
if(typeof renderAdminBonus!=='function')return;
const original=renderAdminBonus;
const packs=[['2026-11','🍂','November'],['2026-12','🎄','Desember'],['2027-01','❄️','Januar'],['2027-02','🏒','Februar'],['2027-03','🏆','Seriefinale']];
let active='2026-11',activeTask=null;const messages={};
const style=document.createElement('style');style.textContent='#adminBonus .monthlyAdminGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,350px),1fr));gap:12px;margin:12px 0 24px}#adminBonus .monthlyAdminCard{background:#0b111c;border:1px solid #2c394a;border-radius:16px;overflow:hidden;min-width:0}#adminBonus .monthlyAdminCard[open]{border-color:#a1642d}#adminBonus .monthlyAdminCard>summary{cursor:pointer;list-style:none;padding:16px}#adminBonus .monthlyAdminCard>summary::-webkit-details-marker{display:none}#adminBonus .monthlyAdminCard>summary strong{font-size:17px}#adminBonus .monthlyAdminCard>summary small{display:block;color:#aeb8ca;margin-top:5px}#adminBonus .monthlyAdminBody{padding:14px;border-top:1px solid #2c394a}#adminBonus .monthlyAdminBody label{display:block;font-size:13px;font-weight:800;margin:10px 0}#adminBonus .monthlyAdminBody input,#adminBonus .monthlyAdminBody select,#adminBonus .monthlyAdminBody textarea{display:block;width:100%;padding:11px;color:white;background:#0b121e;border:1px solid #324057;border-radius:10px;margin-top:6px;box-sizing:border-box;font:inherit;font-size:14px}#adminBonus .monthlyAdminBody textarea{min-height:70px;resize:vertical}#adminBonus .monthlyAdminBody .secondary{margin-top:9px}#adminBonus .monthlyAdminMsg{font-size:12px;font-weight:800;margin:9px 0;overflow-wrap:anywhere}#adminBonus .monthlyAdminAdd{margin-top:14px;border-top:1px solid #2a3648;padding-top:12px}#adminBonus .monthlyAdminAdd>summary{cursor:pointer;color:#ffb46e;font-weight:850}#adminBonus .monthlyAdminSmall{font-size:12px;color:#aeb8ca;margin-top:8px}';document.head.append(style);
const el=(t,s,c)=>{const n=document.createElement(t);if(s!==undefined)n.textContent=s;if(c)n.className=c;return n};
const field=(parent,name,node)=>{const lab=el('label',name);lab.append(node);parent.append(lab);return lab};
const local=iso=>{if(!iso)return '';const d=new Date(iso);return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,16)};
renderAdminBonus=function(){
 original();
 const root=document.querySelector('#adminBonus');if(!root||!D?.user?.is_admin)return;
 root.querySelectorAll(':scope > .packageAdmin').forEach(n=>n.remove());
 if(root.firstElementChild?.querySelector('h4')?.textContent?.includes('Månedspakker'))root.firstElementChild.remove();
 const intro=el('div');intro.append(el('h3','📦 Månedspakker'),el('p','Velg pakke for å styre slippdato, fasit og deltakernes svar.'));
 const grid=el('div',undefined,'monthlyAdminGrid');
 for(const [pkg,emoji,name] of packs){
  const tasks=(D.bonusTasks||[]).filter(t=>t.source_rule?.package===pkg);
  const total=tasks.reduce((a,t)=>a+maxBonus(t),0),opening=tasks.map(t=>t.opens_at).filter(Boolean).sort()[0];
  const card=el('details',undefined,'monthlyAdminCard');card.open=active===pkg;
  card.addEventListener('toggle',()=>{if(card.open)active=pkg});
  const summary=el('summary');summary.append(el('strong',emoji+' '+name),el('small',tasks.length?tasks.length+' spørsmål · '+total+' / 20 poeng':'Ingen spørsmål ennå'));card.append(summary);
  const body=el('div',undefined,'monthlyAdminBody');body.append(el('p',opening?'Slipp satt: '+fmt(opening):'Ingen slippdato satt','monthlyAdminSmall'));
  const when=document.createElement('input');when.type='datetime-local';when.value=local(opening);field(body,'Åpnes dato og klokkeslett',when);
  const notify=el('input');notify.type='checkbox';notify.style.cssText='display:inline-block;width:auto;margin:0 8px 0 0;vertical-align:middle';const notifyLabel=el('label');notifyLabel.append(notify,document.createTextNode('Send varsel nå ved umiddelbar åpning'));const syncNotify=()=>{const future=!when.value||new Date(when.value).getTime()>Date.now();notify.disabled=future;if(future)notify.checked=false;notifyLabel.title=future?'Planlagte slipp bruker automatisk åpningsvarsel.':''};when.addEventListener('change',syncNotify);syncNotify();body.append(notifyLabel);
  const save=el('button',tasks.length?'Lagre slippdato':'Legg til spørsmål først','secondary');save.type='button';save.disabled=!tasks.length;
  const msg=el('div',messages[pkg]||'','monthlyAdminMsg');
  save.onclick=async()=>{if(!when.value){msg.textContent='Velg tidspunkt først';return}save.disabled=true;msg.textContent='Lagrer…';try{
   const result=await call('admin_set_bonus_package_unlock',{package:pkg,opens_at:new Date(when.value).toISOString()});
   messages[pkg]='✓ Slipp lagret for '+result.count+' spørsmål';if(notify.checked&&new Date(result.opens_at).getTime()<=Date.now()){try{messages[pkg]+=' · '+await window.ehlNotifyBonusOpening(pkg,'')}catch(err){messages[pkg]+=' · Slipp lagret, men varsel feilet: '+err.message}}D=await call('bootstrap');renderAdminBonus();renderBonus();
  }catch(e){msg.textContent='Feil: '+e.message;save.disabled=false}};
  body.append(save,msg);
  tasks.forEach(t=>{
   const task=el('details',undefined,'monthlyAdminAdd');
   task.open=activeTask===t.id;
   const status=t.status==='settled'?'Avgjort':t.is_open?'Åpen':'Låst / ikke åpnet';
   task.append(el('summary',t.title+' · '+status));
   const panel=el('div');
   const actual=t.actual_value?.value??t.actual_value??'';
   panel.append(el('p','Fasit: '+(actual===''?'Ikke satt':String(actual))+(t.actual_value?.source==='Admin'?' · Manuell fasit':''),'monthlyAdminSmall'));
   const input=taskInput(t,actual);
   field(panel,'Overstyr fasit',input);
   const saveActual=el('button',t.status==='settled'?'Endre fasit':'Sett fasit manuelt','secondary');
   saveActual.type='button';saveActual.disabled=t.status==='draft';
   const feedback=el('div','','monthlyAdminMsg');
   const refresh=async()=>{active=pkg;activeTask=t.id;D=await call('bootstrap');renderAdminBonus();renderBonus();renderLb()};
   saveActual.onclick=async()=>{
    if(input.value===''){feedback.textContent='Velg en fasit først';return}
    if(!confirm('Sette fasit til '+input.value+'? Oppgaven blir avgjort og låst. Alle poeng for dette spørsmålet beregnes på nytt.'))return;
    saveActual.disabled=true;feedback.textContent='Lagrer…';
    try{await call('admin_set_bonus_actual',{task_id:t.id,value:input.value});messages[pkg]='✓ Fasit lagret og poeng oppdatert';await refresh()}
    catch(e){feedback.textContent='Feil: '+e.message;saveActual.disabled=false}
   };
   panel.append(saveActual,feedback);
   const load=el('button','Vis / oppdater deltakernes svar','secondary');load.type='button';
   const answerList=el('div');
   async function loadAnswers(){
    load.disabled=true;answerList.replaceChildren(el('p','Henter svar…','monthlyAdminSmall'));
    try{
     const result=await call('admin_get_monthly_picks',{task_id:t.id});
     answerList.replaceChildren(el('p','Admin kan korrigere eller registrere svar uten å åpne oppgaven. Endringer kan påvirke poengene til alle.','monthlyAdminSmall'));
     for(const p of result.rows||[]){
      const row=el('div',undefined,'monthlyAdminAdd');
      row.append(el('strong',p.name),el('p',(p.value==null?'Ikke besvart':'Lagret svar: '+p.value)+(t.status==='settled'&&p.points!=null?' · '+p.points+' p':''),'monthlyAdminSmall'));
      const pick=taskInput(t,p.value??'');field(row,'Svar',pick);
      const savePick=el('button','Lagre svar','secondary');savePick.type='button';savePick.disabled=t.status==='draft';
      const msg=el('div','','monthlyAdminMsg');
      savePick.onclick=async()=>{
       if(pick.value===''){msg.textContent='Velg et svar';return}
       if(String(p.value??'')===pick.value){msg.textContent='Ingen endring';return}
       if(!confirm('Endre '+p.name+' sitt svar fra '+(p.value??'ikke besvart')+' til '+pick.value+'?'+(t.status==='settled'?' Poengene beregnes på nytt.':'')))return;
       savePick.disabled=true;msg.textContent='Lagrer…';
       try{await call('admin_override_monthly_pick',{task_id:t.id,user_id:p.user_id,value:pick.value,previous_value:p.value});messages[pkg]='✓ Svar lagret'+(t.status==='settled'?' og poeng oppdatert':'');await refresh()}
       catch(e){msg.textContent='Feil: '+e.message;savePick.disabled=false}
      };
      row.append(savePick,msg);answerList.append(row);
     }
    }catch(e){answerList.replaceChildren(el('p','Feil: '+e.message,'monthlyAdminMsg'))}
    finally{load.disabled=false}
   }
   load.onclick=loadAnswers;panel.append(load,answerList);task.append(panel);body.append(task);
   task.addEventListener('toggle',()=>{if(task.open){activeTask=t.id}else if(activeTask===t.id){activeTask=null}});
   if(task.open&&messages[pkg]?.startsWith('✓ Svar'))loadAnswers();
  });
  if(!tasks.length)body.append(el('p','Legg til spørsmål før du setter slippdato.','monthlyAdminSmall'));
  const details=el('details',undefined,'monthlyAdminAdd');details.append(el('summary','+ Legg til spørsmål'));
  const form=document.createElement('form');
  const question=document.createElement('input');question.placeholder='Skriv spørsmålet';question.required=true;question.maxLength=200;field(form,'Spørsmål',question);
  const kind=document.createElement('select');kind.add(new Option('Velg svar','option_choice'));kind.add(new Option('Tipp antall','number'));field(form,'Svartype',kind);
  const choices=document.createElement('textarea');choices.value='Ja\nNei';const choicesLabel=field(form,'Alternativer (ett per linje)',choices);
  const min=document.createElement('input');min.type='number';min.step='1';min.min='0';min.max='149';min.value='0';const minLabel=field(form,'Minste tillatte antall',min);
  const max=document.createElement('input');max.type='number';max.step='1';max.min='1';max.max='150';max.value='6';const maxLabel=field(form,'Største tillatte antall (f.eks. 6 kamper)',max);
  const updateKind=()=>{const numeric=kind.value==='number';choicesLabel.style.display=numeric?'none':'';minLabel.style.display=numeric?'':'none';maxLabel.style.display=numeric?'':'none';min.required=numeric;max.required=numeric};
  kind.onchange=updateKind;updateKind();
  const points=document.createElement('input');points.type='number';points.min='1';points.max='10';points.value='1';points.required=true;field(form,'Poeng for helt riktig svar (1–10)',points);
  const deadline=document.createElement('input');deadline.type='datetime-local';deadline.required=true;field(form,'Svarfrist',deadline);
  const description=document.createElement('textarea');description.placeholder='Valgfri beskrivelse';field(form,'Beskrivelse',description);
  const create=el('button','Opprett spørsmål','secondary');create.type='submit';const feedback=el('div','', 'monthlyAdminMsg');form.append(create,feedback);
  form.onsubmit=async e=>{e.preventDefault();const options=choices.value.split('\n').map(s=>s.trim()).filter(Boolean);if(kind.value==='option_choice'&&options.length<2){feedback.textContent='Minst to svaralternativer';return}
   if(kind.value==='number'&&(min.value===''||max.value===''||!Number.isInteger(Number(min.value))||!Number.isInteger(Number(max.value))||Number(min.value)<0||Number(max.value)<=Number(min.value)||Number(max.value)>150||Number(max.value)-Number(min.value)>120)){feedback.textContent='Velg gyldige grenser for antallet';return}
   if(!deadline.value){feedback.textContent='Velg svarfrist';return}create.disabled=true;feedback.textContent='Oppretter…';
   try{await call('admin_create_bonus_task',{package:pkg,title:question.value,description:description.value,kind:kind.value,options,min:Number(min.value),max:Number(max.value),points:Number(points.value),deadline:new Date(deadline.value).toISOString()});
    messages[pkg]='✓ Spørsmål opprettet';D=await call('bootstrap');renderAdminBonus();renderBonus();renderRules();
   }catch(err){feedback.textContent='Feil: '+err.message;create.disabled=false}
  };
  if(total>=20){body.append(el('p','✅ Poengrammen er fylt opp: 20 av 20 poeng.','monthlyAdminSmall'))}else{details.append(form);body.append(details)}card.append(body);grid.append(card);
 }
 root.prepend(grid);root.prepend(intro);
};
if(typeof D!=='undefined'&&D?.user?.is_admin)renderAdminBonus();
})();