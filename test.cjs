const assert = require('node:assert/strict')
const html = require('node:fs').readFileSync(__dirname+'/index.html','utf8')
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
console.log('16 verificações passaram')
