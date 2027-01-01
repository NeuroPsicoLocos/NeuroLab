import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {createHash} from 'node:crypto';
const read = (name) => readFileSync(new URL('../'+name,import.meta.url),'utf8');
const top=read('apps/topological-lab/index.html'), vyg=read('apps/vygotsky-lacan/index.html');
const portal=read('index.html'), i18n=read('shared/i18n.js');
const group=portal.split('<section class="learning-group"')[1].split('</section>')[0];
test('one coherent pathway, one catalog card per existing resource, honest Foucault ES',()=>{
  for (const route of ['mundo-interno','topological-lab','vygotsky-lacan','foucault-lab']){
    assert.equal((portal.match(new RegExp('href="apps/'+route+'/"','g'))||[]).length,1);
    assert.match(group,new RegExp('apps/'+route+'/'));
  }
  assert.match(group,/id="klein-category"/); assert.match(group,/id="thought-bridges"/);
  assert.match(group,/portal\.foucault\.status[^]*?portal\.spanishOnly/);
  for(const route of ['topological-lab','vygotsky-lacan'])assert.ok(read('scripts/portal.js').includes('"apps/'+route+'/"'));
  for(const [,key] of group.matchAll(/data-i18n="(portal\.[^"]+)"/g))assert.equal(i18n.split('"'+key+'"').length-1,2,key);
});
test('original v2.6 controls, 12 guide sections and seven tour stages retained',()=>{
  for(const id of ['studentBtn','sinthomeBtn','desireBtn','otherBtn','geistBtn','fullReset','desireChart','guideToggle','guideClose','tourNext','tourClose','virtualCuts'])assert.ok(top.includes('id="'+id+'"'),id);
  assert.equal((top.match(/class="guide-section(?: open)?"/g)||[]).length,12);
  assert.equal((top.match(/title: '\d\/7/g)||[]).length,7);
  assert.match(top,/function cutRing\(topic\)/);
  assert.match(top,/function restoreAll\(\)/);
  assert.match(top,/function drawDesireChart\(\)/);
  assert.match(top,/function toggleOtherMode\(\)/);
  assert.match(top,/function toggleGeistMode\(\)/);
  assert.match(top,/\.\/vendor\/build\/three.module.js/);
  assert.doesNotMatch(top,/https:\/\/unpkg\.com/);
});
test('pinned local Three.js source matches recovered dependency bytes',()=>{
  for(const [path,hash] of [
  ['build/three.module.js','af527c374b56b8688737a42d7fcea7cb8aaeb57a4e3c6da98b4dffd55bcc3514'],
  ['examples/jsm/controls/OrbitControls.js','41e4a12f6dbdd54b1693322343899f5007bbc7b50768dc0da8800237ea112317'],
  ['examples/jsm/renderers/CSS2DRenderer.js','465ae66889f6365ef51a31de6b2712d876882c30e8d891b00a9f11ea2652b700']
  ])assert.equal(createHash('sha256').update(read('apps/topological-lab/vendor/'+path)).digest('hex'),hash);
});
test('five Vygotsky–Lacan concept buttons update all text fields in ES and EN using same handler',()=>{
 const engine=vyg.match(/<script>\s*const concepts = ([^]*?)<\/script>/)[0].replace(/^<script>\s*/,'').replace(/<\/script>$/,'');
 const keys=['lenguaje','otro','interiorizacion','deseo','desarrollo'];
 let outputs={};
 for(const lang of ['es','en']){
   const fields=Object.fromEntries(['conceptWord','conceptTitle','vigText','lacText','bridgeText'].map(k=>[k,{}]));
   let active=new Set();
   const buttons=keys.map(k=>({dataset:{key:k},classList:{remove:()=>active.delete(k),add:()=>active.add(k)},addEventListener:(event,cb)=>{assert.equal(event,'click');buttons.find(b=>b.dataset.key===k).click=cb;}}));
   const context={window:{psyLang:lang},document:{querySelectorAll:()=>buttons,getElementById:k=>fields[k]}};
   vm.runInNewContext(engine,context);
   outputs[lang]=buttons.map(b=>{b.click();assert.deepEqual([...active],[b.dataset.key]);let val=[fields.conceptWord.textContent,fields.conceptTitle.textContent,fields.vigText.innerHTML,fields.lacText.innerHTML,fields.bridgeText.innerHTML];assert.ok(val.every(s=>typeof s==='string'&&s.length>1));return val;});
 }
 assert.deepEqual(outputs.es.map(x=>x[0]),['Lenguaje','El otro','Interiorización','Deseo','Desarrollo']);
 assert.deepEqual(outputs.en.map(x=>x[0]),['Language','The other','Internalization','Desire','Development']);
});
test('translation helper gives URL precedence through shared I18N, no remote transmission',()=>{
 const helper=read('shared/psychoanalysis-language.js');
 const shared=i18n;
 for(const lang of ['es','en']){
   const home={},language={},select=[];
   const doc={documentElement:{lang:'es'},getElementById:id=>id==='psyHome'?home:language,querySelectorAll:selector=>selector==='[data-psy-lang]'?select:[]};
   language.setAttribute=()=>{};
   const context={window:{location:{search:'?lang='+lang},localStorage:{getItem:()=>lang==='es'?'en':'es',setItem:()=>{}},document:doc},document:doc,URLSearchParams,URL};
   vm.runInNewContext(shared,context);context.window.location.href='https://example.test/apps/topological-lab/?lang='+lang;
   vm.runInNewContext(helper,context);
   assert.equal(context.window.psyLang,lang);assert.equal(doc.documentElement.lang,lang);assert.equal(home.href,'../../?lang='+lang+'#thought-title');
   assert.equal(context.window.psyText('hola','hello'),lang==='es'?'hola':'hello');
 }
 assert.doesNotMatch(helper,/fetch\(|XMLHttpRequest|sendBeacon/);
});
