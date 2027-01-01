import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {bionModel,winnicottModel,BION_COUNTS} from '../shared/object-relations-engine.mjs';
import {labs,common} from '../shared/object-relations-content.mjs';
test('all 36 Bion conditions conserve the visual token count and remain integer nonnegative',()=>{
 for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let s=0;s<4;s++){
  let m=bionModel(a,b,s);assert.equal(m.alpha+m.beta+m.returned,m.n);
  for(const v of [m.alpha,m.beta,m.returned])assert(Number.isInteger(v)&&v>=0);
  if(s<2)assert.equal(m.beta,BION_COUNTS[a]);if(s<3)assert.equal(m.returned,0);
 }
 assert.deepEqual(bionModel(1,0,3),{n:12,stage:3,alpha:9,beta:3,returned:0});
 assert.deepEqual(bionModel(1,2,3),{n:12,stage:3,alpha:0,beta:3,returned:9});
 assert.deepEqual(bionModel(NaN,9,-1),bionModel(0,0,0));
});
test('36 Winnicott conditions produce finite drawing coordinates inside the SVG viewport',()=>{
 for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let s=0;s<4;s++){const m=winnicottModel(a,b,s);assert.equal(m.scene,a);assert(m.width>0&&m.width<=112);assert(m.objectX>180&&m.objectX<500);}
 assert.equal(winnicottModel(0,0,2).width,112);assert.equal(winnicottModel(0,1,2).width,44);assert.equal(winnicottModel(0,2,2).width,10);
 assert.deepEqual(winnicottModel(-1,Infinity,9),winnicottModel(0,0,0));
});
test('all translated pairs, scenes, responses, stages, concepts and quizzes complete',()=>{
 let n=0;
 function walk(x){if(!x||typeof x!=='object')return;if('es'in x||'en'in x){assert.equal(typeof x.es,'string');assert.equal(typeof x.en,'string');assert(x.es.trim()&&x.en.trim());n++;return;}Object.values(x).forEach(walk);}
 walk(common);walk(labs);assert(n>=100);
 for(const c of Object.values(labs)){assert.equal(c.scenes.length,3);assert.equal(c.responses.length,3);assert.equal(c.stages.length,4);assert.equal(c.concepts.length,4);assert(c.quiz.correct>=0&&c.quiz.correct<c.quiz.options.length);}
});
test('catalog cards and bilingual routes present, new i18n keys resolve in both languages',()=>{
 const h=fs.readFileSync('index.html','utf8'), js=fs.readFileSync('scripts/portal.js','utf8'), langScript=fs.readFileSync('shared/i18n.js','utf8');
 const translations=[...h.matchAll(/data-i18n="(portal\.(?:bion|winnicott)\.[^"]+)"/g)].map(x=>x[1]);
 assert.equal(translations.length,16);assert.equal(new Set(translations).size,16);
 for(const l of ['es','en']){const window={location:{search:'?lang='+l},localStorage:{getItem(){},setItem(){}},document:{documentElement:{lang:l}}};vm.runInNewContext(langScript,{window,URLSearchParams});const t=window.SimuLabI18n.createI18n();for(const k of translations)assert.notEqual(t.t(k),k);}
 for(const key of ['bion','winnicott']){assert(h.includes('href="apps/'+key+'/"'));assert(js.includes('"apps/'+key+'/"'));const html=fs.readFileSync('apps/'+key+'/index.html','utf8');assert(html.includes('data-lab="'+key+'"'));assert(html.includes('../../shared/object-relations-app.mjs'));assert(!/https?:\/\//.test(html));}
});
class El{
 constructor(tag='div'){this.tagName=tag;this.children=[];this.style={};this.dataset={};this.handlers={};this.attrs={};this.textContent='';}
 append(...v){this.children.push(...v);} replaceChildren(...v){this.children=v;}setAttribute(k,v){this.attrs[k]=String(v);}
 addEventListener(k,v){this.handlers[k]=v;}click(){if(!this.disabled)this.handlers.click?.();}
}
test('synthetic DOM binding of all four language-module combinations',async()=>{
 for(const key of ['bion','winnicott'])for(const lang of ['es','en']){
  const markup=fs.readFileSync('apps/'+key+'/index.html','utf8'), ids=Object.fromEntries([...markup.matchAll(/id="([^"]+)"/g)].map(m=>[m[1],new El()]));
  const languageButtons=['es','en'].map(v=>{const b=new El('button');b.dataset.language=v;return b});
  global.document={body:{dataset:{lab:key}},documentElement:{},getElementById:id=>ids[id],createElement:t=>new El(t),createElementNS:(_,t)=>new El(t),createTextNode:s=>s,querySelectorAll:q=>q==='[data-language]'?languageButtons:[],addEventListener(){}};
  global.window={SimuLabI18n:{createI18n:()=>({language:lang})}};
  await import('../shared/object-relations-app.mjs?test='+key+'-'+lang);
  const c=labs[key];assert.equal(ids.title.textContent,c.title[lang]);assert.equal(ids.scenes.children.length,3);assert.equal(ids.responses.children.length,3);assert.equal(ids.timeline.children.length,4);assert.equal(ids.answers.children.length,3);assert.equal(ids.concepts.children.length,4);assert(ids.otherLab.href.endsWith('?lang='+lang));
  for(let a=0;a<3;a++){ids.scenes.children[a].click();assert.equal(ids.vignette.textContent,c.scenes[a].text[lang]);for(let b=0;b<3;b++){ids.responses.children[b].click();for(let s=0;s<4;s++){ids.timeline.children[s].click();assert.equal(ids.stageText.textContent,c.stages[s].text[lang]);assert.equal(ids.prev.disabled,s===0);assert.equal(ids.next.disabled,s===3);if(key==='bion'){let m=bionModel(a,b,s);assert.deepEqual(ids.metrics.children.map(e=>Number(e.children[0].textContent)),[m.n,m.alpha,m.beta,m.returned]);}}}}
  ids.answers.children[c.quiz.correct].click();assert.equal(ids.feedback.children[0].textContent,common.good[lang]+': ');
  ids.reset.click();assert.equal(ids.vignette.textContent,c.scenes[0].text[lang]);assert.equal(ids.prev.disabled,true);assert.equal(ids.answers.children.every(e=>e.attrs['aria-pressed']==='false'),true);
  delete global.document;delete global.window;
 }
});
