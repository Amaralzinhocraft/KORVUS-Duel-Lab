const assert = require('node:assert/strict')
const html = require('node:fs').readFileSync(__dirname+(require('node:fs').existsSync(__dirname+'/index.html')?'/index.html':'/dist/index.html'),'utf8')
const run = require('node:vm').runInNewContext(html.split('<script id="engine">')[1].split('</script>')[0]+'\nsimulate')
const f={hp:100,damage:50,ms:1000,crit:0,dodge:0}
const duel=(a={},b={})=>run({...f,...a},{...f,...b},100,42)
assert.equal(duel().draw,100)
assert.equal(duel().seconds,1)
assert.equal(duel({crit:100}).A,100)
assert.equal(duel({},{ms:500}).B,100)
assert.equal(duel({dodge:100},{dodge:100}).timeout,100)
assert.equal(duel({damage:1},{damage:1}).seconds,60)
assert.equal(duel({damage:1,hp:100},{hp:61,damage:1}).A,100)
assert.deepEqual(duel({crit:30}),duel({crit:30}))
assert.throws(()=>duel({ms:0}))
assert.throws(()=>run(f,f,10,0))

// Regression fixture for the two examples shown on the landing page.
const basalt = {hp:400,damage:31,ms:990,crit:13,dodge:4}
for (const [damage, wins] of [[25,2874],[26,2874],[27,3633]]) {
  const spark = {hp:285,damage,ms:600,crit:9,dodge:12}
  const result = run(spark,basalt,5000,42)
  assert.equal(result.A,wins)
  assert.equal(result.A+result.B+result.draw,5000)
}
const engine=html.split('<script id="engine">')[1].split('</script>')[0]
const step=require('node:vm').runInNewContext(engine+'\ndamageStep')
assert.equal(step(400,25,600).next,27)
assert.equal(step(400,26,600).hits,16)
assert.equal(step(400,27,600).ms,8400)
assert.equal(step(1,1,100).next,null)
assert.equal(step(61,1,1000).ms,60000)
assert.equal(step(62,1,1000).ms,61000)
for(let hp=1;hp<=300;hp++){
 for(let d=1;d<=100;d++){
  const {hits,next,after}=step(hp,d,600)
  if(hits===1)assert.equal(next,null)
  else {
   assert.ok(next>d && after<hits)
   assert.equal(Math.ceil(hp/(next-1)),hits)
  }
 }
}
const ui=html.split('const fmt=')[1].split('function selectTool')[0]
const calculators=require('node:vm').runInNewContext('const fmt='+ui+'\ntools.map(row=>row[4])')
const [,economy,loot,xp,elo]=calculators
assert.equal(economy([100,110,1,2])[1],'0')
assert.equal(economy([10,0,3,5])[1],'4')
assert.equal(loot([0,999])[1],'0%')
assert.equal(loot([100,1])[1],'100%')
assert.equal(loot([50,2])[1],'75%')
assert.equal(loot([2,50])[1],'63,583%')
assert.equal(xp([100,25,10,75])[1],'1.800 XP')
assert.equal(xp([25,999,2,5])[1],'25 XP')
assert.equal(elo([1000,1000,32])[1],'50%')
assert.match(elo([1000,1000,32])[2],/A 1016 . B 984/)
console.log('32 checks and 30,000 damage/health combinations passed')
const log=[]
assert.deepEqual(run(f,f,100,42,log),duel())
assert.equal(log.length,2)
assert.equal(log[1].t,1000)
assert.equal(log[1].hp.join(), '0,0')
const misses=[]
run({...f,dodge:100},{...f,dodge:100,ms:700},1,10,misses)
assert.equal(misses.at(-1).t,60000)
assert.equal(misses[0].attacks.join(),'0,0')
const timeLog=[]
run({...f,ms:990,dodge:100},{...f,ms:990,dodge:100},1,42,timeLog)
assert.equal(timeLog.at(-1).attacks.length,0)
assert.equal(timeLog.at(-1).t,60000)
console.log('Replay checks passed')
const {league,cup}=require('node:vm').runInNewContext(engine+'\n({league,cup})')
const roster=Array.from({length:8},(_,i)=>({...f,damage:40+i*3,crit:15}))
const standings=league(roster,42)
assert.equal(standings.points.reduce((a,b)=>a+b),14000)
for(let i=0;i<8;i++)for(let j=0;j<8;j++){
 const m=standings.grid[i][j]
 if(i===j){assert.equal(m,null);continue}
 assert.equal(m.wins+m.losses+m.draw,500)
 assert.equal(m.wins,standings.grid[j][i].losses)
 if(i<j)assert.equal(run(roster[i],roster[j],500,m.key).A,m.wins)
}
for(const seed of [1,42,4294967295]){
 const rounds=cup(roster,seed)
 assert.deepEqual(rounds,cup(roster,seed))
 assert.equal(rounds.map(r=>r.length).join(),'4,2,1')
 assert.equal(new Set(rounds[0].flatMap(m=>[m.i,m.j])).size,8)
 rounds.forEach((round,k)=>round.forEach((m,p)=>{
  assert.equal(m.A+m.B+m.draw,3)
  if(m.A!==m.B)assert.equal(m.winner,m.A>m.B?m.i:m.j)
  if(k)assert.equal(rounds[k-1][p*2].winner,m.i)
  if(k)assert.equal(rounds[k-1][p*2+1].winner,m.j)
 }))
}
assert(cup(Array(8).fill(f),42).flat().every(m=>m.draw===3))
console.log('Arena checks passed')
