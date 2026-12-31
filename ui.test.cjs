const {JSDOM}=require('jsdom')
const assert=require('assert/strict')
const html=require('fs').readFileSync(require('fs').existsSync('index.html')?'index.html':'dist/index.html','utf8')
const errors=[]
const run=(hash='')=>{
 const page=new JSDOM(html,{runScripts:'dangerously',url:'https://example.org/'+hash,beforeParse(w){
 w.HTMLElement.prototype.scrollIntoView=()=>{}
 w.HTMLDialogElement.prototype.showModal=function(){this.open=true}
 w.HTMLDialogElement.prototype.close=function(){this.open=false}
 w.addEventListener('error',e=>errors.push(e.message))}})
 const d=page.window.document
 const $=s=>d.querySelector(s)
 return {$,d,w:page.window}
}
const wait=()=>new Promise(resolve=>setTimeout(resolve,100))
async function check(){
 const {$,w,d}=run()
 const click=s=>$(s).click()
 const fill=(s,val)=>{$(s).value=val;$(s).dispatchEvent(new w.Event('input',{bubbles:true}))}
 assert.match($('#scores').textContent,/57,48/)
 click("#replay");click("#next");assert.match($("#progress").textContent,/^1 /);click("#finish");assert.match($("#moves").textContent,/venceu|Empate|Nocaute/);click("#next");assert.match($("#progress").textContent,/^0 /);click("#close")
 await wait()
 assert.equal($('#chart').children.length,9)
 click("#batch");await wait();assert.equal($("#batchData").children.length,6)
 click('#chart button:nth-child(7)')
 assert.equal($('#damage0').value,'27')
 assert.match($('#delta').textContent,/15,18/)
 click('#swap')
 assert.equal($('#damage1').value,'27')
 assert.equal($('#name1').value,'Faísca')
 click('#resetLab')
 click('#breakpoints button')
 assert.match($('#scores').textContent,/72,66/)
 click('#resetLab')
 fill('#damage0',28)
 assert.equal($('#breakpoints button').disabled,true)
 click('#step26')
 assert.equal($('#breakpoints button').disabled,false)
 for(let i=1;i<=4;i++){
  $('#tools').children[i].click()
  assert.ok($('#answer').textContent.startsWith(['','27','63,583','1.800','24,0253'][i]))
  fill('#controls input','')
  assert.equal($('#answer').textContent,'—')
  click('#defaults')
  assert.ok($('#samples').children.length)
 }
 $('#tools').children[0].click()
 fill('#name0','<img src=x>')
 click('#share')
 const code=$('#shared').value
 assert(!code.includes('img'))
 click('#close')
 for(let j=0;j<2;j++){click('#save');click('#confirmSave');click('#close')}
 click('#library')
 assert.equal($('#saves').children.length,2)
 assert.equal($('img'),null)
 click('#saves button:last-child');click('#saves button:last-child')
 assert.equal($('#saves').children.length,1)
 click('#close')
 click('#resetLab');click('#library');click('#saves button')
 assert.equal($('#damage0').value,'26')
 assert.equal($('#name0').value,'<img src=x>')
 click('#library')
 fill('#paste','#v1=bad');click('#pasteLoad')
 assert($('#warn').textContent)
 assert.equal($('#damage0').value,'26')
 const upload=async data=>{
  Object.defineProperty($('#file'),'files',{value:[{size:100,text:async()=>JSON.stringify(data)}],configurable:true})
  await $('#file').onchange({target:$('#file')})
 }
 const input={version:1,values:[285,27,600,9,12,400,31,990,13,4,5000,42],names:['Alpha','Omega']}
 await upload({...input,names:[1,2]})
 assert.equal($('#damage0').value,'26')
 await upload(input)
 assert.equal($('#damage0').value,'27')
 assert.equal($('#name0').value,'Alpha')
 click('#library');fill('#paste',code);click('#pasteLoad')
 assert.equal($('#damage0').value,'26')
 fill('#damage0',10000);fill('#hp1',1);click('#lab .primary')
 await wait()
 assert.equal($('#chart').children.length,9)
 click("#batch");await wait();assert.equal($("#batchData").children.length,6)
 assert.equal($('#chart button:last-child span').textContent,'10000')
 assert.match(run('#v1=285,27,600,9,12,400,31,990,13,4,5000,42').$('#scores').textContent,/72,66/)
 assert.match(run('#v1=0').$('#dialogTitle').textContent,/inválido/)
 assert.deepEqual(errors,[])
 console.log('PASS UI')
}
check().catch(e=>{console.error(e);process.exitCode=1})
