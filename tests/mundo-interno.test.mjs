import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import vm from 'node:vm';
const root=new URL('../',import.meta.url);
const read=p=>readFileSync(new URL(p,root),'utf8');
const prefix='apps/mundo-interno/';
const content=read(prefix+'content.js'), app=read(prefix+'app.js');
const ctx=vm.createContext({window:{}});
vm.runInContext(content,ctx);
vm.runInContext(read(prefix+'translations.js'),ctx);
const model=ctx.window.KLEIN_CONTENT, translations=ctx.window.KLEIN_EN;
test('recover original data and keep one bilingual content model',()=>{
 assert.equal(createHash('sha256').update(content).digest('hex'),'35fe8ff0caa865d11c3b1187c77ec2f04b68d19f8aed39da7c243a9617caec13');
 assert.equal(Object.keys(model.scenes).length,3);
 assert.equal(Object.keys(model.mechanisms).length,4);
 assert.equal(Object.keys(model.projectiveResponses).length,5);
 assert.equal(model.reasoningItems.length,6);
 assert.equal(model.quiz.length,4);
 assert.equal(model.glossary.length,10);
 function walk(o){if(typeof o==='string'&&(o.includes(' ')||/[áéíóúñ¿]/i.test(o)))assert.ok(Object.hasOwn(translations,o),o);else if(o&&typeof o==='object')Object.values(o).forEach(walk)}
 walk(model);
 for(const m of app.matchAll(/\bt\("([^"]+)"\)/g))assert.ok(Object.hasOwn(translations,m[1]),m[1]);
});
test('original numerical rule reproduces scenario values and all outputs remain bounded',()=>{
 const fn=app.match(/  function baseValues\(\) \{[^]*?\n  }/)[0];
 const context=vm.createContext({});
 vm.runInContext('const clamp=(value)=>Math.max(0,Math.min(100,Math.round(value))); let state;'+fn+';globalThis.run=s=>{state=s;return baseValues()}',context);
 for(const [scene,expected] of Object.entries({arrival:[43,41,27],frustration:[75,16,13],repair:[33,60,57]})){
  const {frustration,containment}=model.scenes[scene];
  const integration=scene==='repair'?54:scene==='frustration'?20:38, repair=scene==='repair'?52:scene==='frustration'?14:24;
  const s={frustration,containment,integration,repair,anxietyAdjustment:0};
  assert.deepEqual(Object.values(context.run(s)),expected);
  for(const [f,c] of [[0,0],[100,0],[0,100],[100,100]])for(const {effects} of Object.values(model.mechanisms)){
   const v=context.run({...s,frustration:f,containment:c,integration:integration+effects.integration,repair:repair+effects.repair,anxietyAdjustment:effects.anxiety});
   for(const n of Object.values(v))assert.ok(Number.isInteger(n)&&n>=0&&n<=100);
  }
 }
});
test('native route and bilingual navigation, no external runtime/auth',()=>{
 const html=read(prefix+'index.html'),portal=read('index.html'),links=read('scripts/portal.js');
 assert.equal((portal.match(/href="apps\/mundo-interno\/"/g)||[]).length,1);
 assert.ok(links.includes('"apps/mundo-interno/"'));
 assert.match(html,/data-language="es"/);assert.match(html,/data-language="en"/);
 assert.match(html,/Héctor Romo-Parra/);assert.match(html,/sin validez psicométrica o diagnóstica/);
 for(const [,src] of html.matchAll(/<script src="([^"]+)"/g))assert.ok(!/^https?:/.test(src));
 assert.doesNotMatch(app,/\bfetch\(|XMLHttpRequest|sendBeacon/);
});
