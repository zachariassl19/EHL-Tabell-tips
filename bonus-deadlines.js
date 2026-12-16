(()=>{
const style=document.createElement('style');style.textContent=`
.bonusTop{align-items:flex-start}.bonusDeadlineWrap{display:flex;flex-direction:column;gap:4px;align-items:flex-end}.deadlineBox{display:inline-flex;align-items:center;gap:5px}.deadlinePast{background:#281419;border-color:#6f2d38;color:#ffadb7}.deadlineOpen{background:#23180d;border-color:#6e481e;color:#ffd7a6}.bonusSaveMsg{font-size:12px;font-weight:800;margin-top:8px}.bonusSaveMsg.ok{color:var(--green)}.bonusSaveMsg.err{color:var(--red)}
@media(max-width:560px){.bonusTop{align-items:stretch}.bonusDeadlineWrap{align-items:stretch}.deadlineBox{justify-content:center;text-align:center}.bonusPick{flex-direction:column;align-items:stretch}.bonusPick>*{width:100%;min-width:0;box-sizing:border-box}.bonusPick input,.bonusPick select{font-size:16px;min-height:52px}.bonusPick button{min-height:50px}.tabs{-webkit-overflow-scrolling:touch;scroll-snap-type:x proximity}.tabs .tab{flex:0 0 auto;scroll-snap-align:start}.card.bonus{overflow:hidden}.pointsInfo{line-height:1.55}}
`;document.head.append(style);


const baseScoringText=typeof scoringText==='function'?scoringText:null;
scoringText=function(t){
 const s=t?.scoring||{};
 if(s.mode==='ranked_nearest'&&Array.isArray(s.rankPoints)){const p=s.rankPoints;return 'Nærmest '+(p[0]??0)+' p · 2. nærmest '+(p[1]??0)+' p · 3. nærmest '+(p[2]??0)+' p · 4. nærmest '+(p[3]??0)+' p · 5. nærmest '+(p[4]??0)+' p';}
 if((s.top3??0)>0||(s.top5??0)>0){return 'Riktig '+(s.exact??0)+' p'+((s.top3??0)>0?' · Topp 3 '+s.top3+' p':'')+((s.top5??0)>0?' · Topp 5 '+s.top5+' p':'')}
 if(t?.kind==='team_choice')return 'Riktig svar: '+(s.correct??0)+' p';
 if(t?.kind==='position_number'||t?.kind==='number')return 'Eksakt '+(s.exact??0)+' p · 1 unna '+(s.oneAway??0)+' p · 2 unna '+(s.twoAway??0)+' p · 3 unna '+(s.threeAway??0)+' p';
 if(t?.kind==='option_choice'&&((s.oneAway??0)>0||(s.twoAway??0)>0||(s.threeAway??0)>0))return 'Eksakt '+(s.exact??0)+' p · 1 trinn unna '+(s.oneAway??0)+' p · 2 unna '+(s.twoAway??0)+' p · 3 unna '+(s.threeAway??0)+' p';
 return baseScoringText?baseScoringText(t):'Riktig svar: '+(s.exact??0)+' p';
};

})();
