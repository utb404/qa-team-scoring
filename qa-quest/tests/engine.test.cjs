const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const E=require('../engine.js');
const seed=vm.runInNewContext(fs.readFileSync(require('node:path').join(__dirname,'../demo.js'),'utf8')+';JSON.parse(JSON.stringify(DEMO))');
test('XP accrues only after merge and quality confirmation, never twice',()=>{
 let s=E.clone(seed),start=E.xp(s.events);
 s=E.advance(s,'TC-1204');assert.equal(E.xp(s.events),start);
 s=E.advance(s,'TC-1204');assert.equal(E.xp(s.events),start);
 s=E.advance(s,'TC-1204');assert.equal(E.xp(s.events),start+90);
 s=E.advance(s,'TC-1204');assert.equal(E.xp(s.events),start+105);
 assert.equal(E.advance(s,'TC-1204'),s);assert.ok(s.skills.includes('param'));
});
test('coverage weights projects by eligible cases',()=>{
 const c=E.coverage(seed.projects);assert.equal(c.covered,143);assert.equal(c.total,250);assert.equal(c.percent,57);assert.equal(c.criticalPercent,78);
});
test('unknown quest no-op',()=>assert.equal(E.advance(seed,'bad-id'),seed));
test('restore rebuilds XP and skills, keeping valid timestamps',()=>{
 const timestamp='2026-12-29T10:00:00.000Z';
 const s=E.advance(seed,'TC-1087',timestamp);s.events.at(-1).xp=99999;s.skills.push('invented');
 const restored=E.validate(s,seed);
 assert.equal(E.xp(restored.events),E.xp(seed.events)+70);
 assert.equal(restored.events.at(-1).at,timestamp);assert.ok(!restored.skills.includes('invented'));
});
test('invalid catalog rejected',()=>assert.throws(()=>E.validate({...seed,quests:[]},seed)));
