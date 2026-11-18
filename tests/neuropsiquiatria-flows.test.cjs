const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const content=require('../apps/neuropsiquiatria/examen-mental/content.js');
class El{constructor(tag){this.tag=tag;this.children=[];this.listeners={};this.checked=false;this.open=false;this.textContent='';this.className='';}append(...x){this.children.push(...x)}replaceChildren(...x){this.children=x}setAttribute(){}addEventListener(n,f){this.listeners[n]=f}querySelector(q){return this.children.find(x=>x.className==='feedback')}get innerHTML(){return ''}set innerHTML(v){this.html=v}}
const ids={};['interview','progress','classify','questions','finish','summary','reset'].forEach(x=>ids[x]=new El('div'));
const all=()=>{let out=[];function visit(x){if(typeof x==='object'){out.push(x);x.children.forEach(visit)}};Object.values(ids).forEach(visit);return out};
let confirmValue=true;
const document={getElementById:id=>ids[id],createElement:t=>new El(t),createTextNode:t=>t,querySelectorAll:q=>q==='input'?all().filter(x=>x.tag==='input'):q==='details'?all().filter(x=>x.tag==='details'):q==='section.card .feedback'?all().filter(x=>x.className==='feedback'):[]};
const ctx=vm.createContext({CONTENT:content,document,confirm:()=>confirmValue,location:{}});vm.runInContext(fs.readFileSync(require.resolve('../apps/neuropsiquiatria/examen-mental/app.js'),'utf8'),ctx);
function text(el){return (el.textContent||'')+el.children.map(x=>typeof x==='string'?x:text(x)).join(' ')}
function choose(group,i,j){const input=ids[group].children[i].children.filter(x=>x.tag==='label')[j].children[0];input.listeners.change()}
test('six interview areas and nine question groups',()=>{assert.equal(ids.interview.children.length,6);assert.equal(ids.classify.children.length,6);assert.equal(ids.questions.children.length,3)});
test('empty summary has nine pending',()=>{ids.finish.listeners.click();assert.match(text(ids.summary),/0 correctas · 0 incorrectas · 9 pendientes/)});
test('wrong answer feedback and summary update',()=>{choose('classify',0,1);assert.match(text(ids.classify),/Revisar/);assert.match(text(ids.summary),/0 correctas · 1 incorrectas · 8 pendientes/)});
test('all expected answers and correction',()=>{const labels=['Observado','Referido','Inferencia','No evaluado'];content.items.forEach((x,i)=>choose('classify',i,labels.indexOf(x[1])));content.questions.forEach((x,i)=>choose('questions',i,x.answer));assert.match(text(ids.summary),/9 correctas · 0 incorrectas · 0 pendientes/)});
test('repeated summary does not duplicate',()=>{ids.finish.listeners.click();const count=ids.summary.children.length;ids.finish.listeners.click();assert.equal(ids.summary.children.length,count)});
test('cancel reset preserves answers',()=>{confirmValue=false;ids.reset.listeners.click();ids.finish.listeners.click();assert.match(text(ids.summary),/9 correctas/)});
test('confirmed reset clears then pending',()=>{confirmValue=true;ids.reset.listeners.click();assert.equal(ids.summary.children.length,0);ids.finish.listeners.click();assert.match(text(ids.summary),/9 pendientes/)});
test('no network or storage APIs in application',()=>{const s=fs.readFileSync(require.resolve('../apps/neuropsiquiatria/examen-mental/app.js'),'utf8');assert.doesNotMatch(s,/fetch\(|XMLHttpRequest|localStorage|sessionStorage|sendBeacon/)});
test('all answer keys valid and explanations complete',()=>{for(const q of content.questions){assert.ok(q.answer>=0&&q.answer<q.options.length);assert.equal(q.options.length,q.feedback.length)}});
test('current ideation distinct from intent',()=>assert.match(content.interview[4][3],/negar intención no equivale a negar pensamientos/));
test('visible safety notice and no unestablished insomnia in formulation',()=>{const s=fs.readFileSync(require.resolve('../apps/neuropsiquiatria/examen-mental/index.html'),'utf8');assert.match(s,/Seguridad siempre accesible/);assert.doesNotMatch(s,/preocupación e insomnio/);assert.match(s,/oportunidad para dormir/)});
test('integration entry and return exist',()=>{const s=fs.readFileSync(require.resolve('../apps/neuropsiquiatria/index.html'),'utf8');assert.match(s,/examen-mental\/index.html/);const m=fs.readFileSync(require.resolve('../apps/neuropsiquiatria/examen-mental/index.html'),'utf8');assert.match(m,/href="\.\.\/index.html"/)});
test('accepted r4 safety content hash unchanged',()=>{assert.equal(require('node:crypto').createHash('sha256').update(fs.readFileSync(require.resolve('../apps/neuropsiquiatria/examen-mental/content.js'))).digest('hex'),'90352bc7a300b0f69aa9fde573e2ea31e0a882c290b5fb01ba9f37c3c1146516')});

test('workshop summary has single sentence punctuation',()=>{content.questions.forEach((q,i)=>choose('questions',i,q.answer));ids.finish.listeners.click();assert.doesNotMatch(text(ids.summary),/\.\./);assert.match(text(ids.summary),/Esperada:/)});
