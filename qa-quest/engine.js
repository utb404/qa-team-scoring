/* Pure rules for the dashboard; also available to Node tests. */
(function(root){
  const rules={standard:30,medium:50,complex:70};
  const statuses=['available','active','review','merged','verified'];
  const transitions={available:'active',active:'review',review:'merged',merged:'verified'};
  const names={available:'Доступен',active:'В работе',review:'На ревью',merged:'Ожидает CI',verified:'Завершён'};
  const clone=x=>JSON.parse(JSON.stringify(x));
  function reward(q){return (q.kind==='engineering'?25:rules[q.difficulty]+(q.critical?20:0))}
  function quality(q){return q.kind==='engineering'?0:15}
  function xp(events){return events.reduce((n,e)=>n+e.xp,0)}
  function award(state,quest,phase,amount,at){
    if(!amount)return;
    const id=quest.project+':'+quest.id+':'+phase;
    if(state.events.some(e=>e.id===id))return;
    state.events.push({id,project:quest.project,questId:quest.id,title:quest.title,phase,xp:amount,at});
  }
  function advance(old,id,at=new Date().toISOString()){
    const s=clone(old),q=s.quests.find(q=>q.id===id);
    if(!q||!transitions[q.status])return old;
    q.status=transitions[q.status];
    if(q.status==='merged') award(s,q,'merge',reward(q),at);
    if(q.status==='verified'){
      award(s,q,'quality',quality(q),at);
      q.skills.forEach(k=>{if(!s.skills.includes(k))s.skills.push(k)});
    }
    return s;
  }
  function completion(quests){return quests.filter(q=>q.status==='verified').length}
  function coverage(projects){let total=0,covered=0,criticalTotal=0,criticalCovered=0;for(const p of projects){total+=p.total;covered+=p.covered;criticalTotal+=p.criticalTotal;criticalCovered+=p.criticalCovered}return{total,covered,criticalTotal,criticalCovered,percent:total?Math.round(100*covered/total):0,criticalPercent:criticalTotal?Math.round(100*criticalCovered/criticalTotal):0}}
  function validate(s,seed){
    if(!s||s.version!==1||!Array.isArray(s.quests)||!Array.isArray(s.events)||!Array.isArray(s.skills))throw Error('Неверная версия или структура JSON');
    const base=new Map(seed.quests.map(q=>[q.id,q]));const seen=new Set();
    if(s.quests.length!==base.size)throw Error('Каталог квестов не совпадает с демо');
    for(const q of s.quests){if(!q||!base.has(q.id)||seen.has(q.id)||!statuses.includes(q.status))throw Error('Некорректный квест');seen.add(q.id);const b=base.get(q.id);if(statuses.indexOf(q.status)<statuses.indexOf(b.status))throw Error('Недопустимый статус')}
    // Rebuild state and rewards from known catalog, never trust uploaded XP or HTML.
    let result=clone(seed);
    for(const q of s.quests){const target=statuses.indexOf(q.status);while(statuses.indexOf(result.quests.find(a=>a.id===q.id).status)<target){const current=result.quests.find(a=>a.id===q.id);const phase=current.status==='review'?'merge':current.status==='merged'?'quality':null;const evidence=phase?s.events.find(e=>e&&e.id===current.project+':'+current.id+':'+phase):null;const at=evidence&&typeof evidence.at==='string'&&!Number.isNaN(Date.parse(evidence.at))?new Date(evidence.at).toISOString():new Date().toISOString();result=advance(result,q.id,at);}}
    return result;
  }
  const api={reward,quality,xp,advance,completion,coverage,validate,names,statuses,clone};
  if(typeof module!=='undefined')module.exports=api;else root.QAEngine=api;
})(typeof globalThis!=='undefined'?globalThis:this);
