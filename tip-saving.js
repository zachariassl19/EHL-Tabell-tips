// One request at a time per answer. A later edit always follows an earlier write.
window.tipSaving=(()=>{
 const states=new Map();
 let revision=0;
 const changed=()=>{revision++; document.dispatchEvent(new Event('ehl-save'))};
 
 function state(key){
  if(!states.has(key))states.set(key,{busy:false,next:null,failed:false,paint:()=>{}});
  return states.get(key);
 }
 function paint(s,text,error=false){s.text=text;s.failed=error;s.paint(text,error)}
 function send(key,action,payload,done,view){
  const s=state(key);
  if(view)s.paint=view;
  revision++;s.next={action,payload,done};paint(s,'Lagrer…');
  if(s.busy)return;
  s.busy=true;
  (async()=>{
   while(s.next){
    const job=s.next;s.next=null;
    try{await call(job.action,job.payload)}
    catch(e){
     if(e.status===403||e.status===409){s.next=null;s.pending=null;paint(s,e.message);document.dispatchEvent(new CustomEvent('ehl-rejected',{detail:{key,message:e.message}}))}
     else if(!s.next)paint(s,'Kunne ikke lagre. Prøv igjen.',true);
     continue
    }
    try{job.done(!s.next)}catch(e){console.warn('Kunne ikke oppdatere visningen',e)}
    if(!s.next)paint(s,'✓ Lagret');
   }
   s.busy=false;changed();
  })();
 }
 window.addEventListener('beforeunload',e=>{
  if([...states.values()].some(s=>s.busy||s.failed)){e.preventDefault();e.returnValue=''}
 });
 function counts(){
  const ids=new Set(D.bonusPicks.filter(EHL.answered).map(p=>p.task_id));
  for(const node of document.querySelectorAll('[data-saved-count]')){
   const group=node.dataset.savedCount;
   const tasks=D.bonusTasks.filter(t=>group==='season'?!t.source_rule?.package&&!['nm','easter'].includes(t.source_rule?.group):t.source_rule?.package===group);
   const n=tasks.filter(t=>ids.has(t.id)).length;
   node.textContent=node.textContent.replace(/^\d+(\s*av\s*|\/)\d+/,(_,sep)=>n+sep+tasks.length);
  }
 }
 function bonus(t,inp,btn,msg,meta){
  const key='bonus:'+t.id,s=state(key);
  const saved=()=>D.bonusPicks.find(p=>p.task_id===t.id);
  const stored=()=>String(saved()?.value?.value??saved()?.value??'');
  inp.setAttribute('aria-label',t.title);msg.setAttribute('role','status');
  function draw(text,error){
   if(meta)meta.textContent=saved()?(saved().value?.random?'Tilfeldig trukket: ':'Ditt valg: ')+stored():'Ikke besvart';
   msg.className='bonusSaveMsg'+(error?' err':text?.startsWith('✓')?' ok':'');
   msg.textContent=text|| (saved()?.value?.random?'Tilfeldig trukket · du kan endre før fristen':'Lagres automatisk');
   btn.hidden=!error;btn.disabled=!!text?.startsWith('Lagrer');btn.textContent=error?'Prøv igjen':'Lagre valg';
  }
  s.paint=draw;
  if(s.busy||s.failed)inp.value=s.pending;
  draw(s.text,s.failed);
  function save(){
   if(!inp.value){inp.value=s.busy||s.failed?s.pending:stored();if(!s.busy&&!s.failed)draw(stored()?'Siste lagrede valg beholdt':'Velg et svar først.');return}
   if(!inp.checkValidity()){inp.reportValidity();return}
   const value=inp.value;
   if(s.busy&&s.pending===value)return;
   if(!s.failed&&!s.busy&&stored()===value&&!saved()?.value?.random){draw('✓ Lagret');return}
   s.pending=value;
   send(key,'save_bonus',{task_id:t.id,value},()=>{
    const p=saved();
    if(p)p.value=value;else D.bonusPicks.push({task_id:t.id,value,points:0});
    counts();
   });
  }
  inp.addEventListener('change',save);btn.onclick=save;
 }
 function draftKey(key){return ['ehl-draft',D.user.slug,D.settings.season,key].join(':')}
 function draft(key,base,value){
  try{
   const k=draftKey(key);
   if(value===null){sessionStorage.removeItem(k);return}
   if(value!==undefined){sessionStorage.setItem(k,JSON.stringify({base,value}));return true}
   const r=JSON.parse(sessionStorage.getItem(k)||'null');
   if(r&&JSON.stringify(r.base)===JSON.stringify(base))return r.value;
  }catch{}
 }
 return {send,bonus,draft,revision:()=>revision,busy:()=>[...states.values()].some(s=>s.busy)};
})();
