// Run from project root using node --test tests/answers.cjs
const {test}=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const code=fs.readFileSync('tip-saving.js','utf8');
function setup(){
 const requests=[],states=[];
 const window={addEventListener(){},dispatchEvent(){}};
 vm.runInNewContext(code,{window,Event,call:(action,body)=>new Promise(resolve=>requests.push({body,resolve}))});
 const submit=(key,value)=>window.tipSaving.send(key,'save_bonus',{value},latest=>states.push([value,latest]));
 return {requests,states,submit}
}
const tick=()=>new Promise(r=>setImmediate(r));
test('Rapid edits cannot race earlier writes to one answer',async()=>{
 const {submit,requests,states}=setup();
 submit('a',1);submit('a',2);submit('a',0);submit('b','Nei');
 assert.deepEqual(requests.map(r=>r.body.value),[1,'Nei']);
 requests[0].resolve({ok:true});await tick();
 assert.equal(requests[2].body.value,0);
 requests[1].resolve({ok:true});requests[2].resolve({ok:true});await tick();
 assert.deepEqual(states,[[1,false],['Nei',true],[0,true]]);
});
test('An empty response never confirms saving',async()=>{
 const {submit,requests,states}=setup();submit('a',0);
 requests[0].resolve({});await tick();assert.equal(states.length,0);
 submit('a',0);requests[1].resolve({ok:true});await tick();assert.deepEqual(states,[[0,true]]);
});
test('Six finalist pairs survive a fresh draw and an invalid champion is cleared',()=>{
 const text=fs.readFileSync('nm-bracket-ui.js','utf8');
 const pairs=[['a','b'],['c','d'],['e','f'],['g','h']];
 const context={D:{nmBracket:{quarter_pairs:pairs}},draft:{}};
 vm.runInNewContext(text.slice(text.indexOf('function cleanDraft('),text.indexOf('function drawBracket(')),context);
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
  const q=pairs.map(p=>p[0]);context.draft={q,finalists:[q[i],q[j]],champion:q[i]};
  context.cleanDraft();assert.deepEqual(Array.from(context.draft.finalists),[q[i],q[j]]);
  q[i]=pairs[i][1];context.cleanDraft();assert.equal(context.draft.champion,'');assert.equal(context.draft.finalists[1],q[j]);
 }
});
