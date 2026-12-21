import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
const root=new URL('../',import.meta.url);
const read=p=>readFile(new URL(p,root),'utf8');
test('attention is linked once in catalog and translated',async()=>{
 const html=await read('index.html'),i18n=await read('shared/i18n.js');
 assert.equal((html.match(/href="apps\/laboratorio-atencion\/"/g)||[]).length,1);
 const keys=[...html.matchAll(/data-i18n="(portal\.atencion\.[^"]+)"/g)].map(m=>m[1]);
 assert.equal(new Set(keys).size,8);for(const k of keys)assert.equal(i18n.split('"'+k+'"').length-1,2);
});
test('attention runtime is static, local, and includes licenses and disclaimers',async()=>{
 const html=await read('apps/laboratorio-atencion/index.html'),src=await read('apps/laboratorio-atencion/src/App.tsx');
 assert.match(html,/<html lang="es">/);assert.match(html,/<noscript>/);
 assert.match(src,/no son baremos/);assert.match(src,/\.\.\/\.\.\/\?lang=\$\{lang\}#aprender/);
 assert.doesNotMatch(src,/fetch\(|XMLHttpRequest|WebSocket|sendBeacon|next\//);
 assert.deepEqual([...src.matchAll(/localStorage\.(\w+)\(([^)]+)\)/g)].map(m=>[m[1],m[2]]),[['getItem','localeKey'],['setItem','localeKey,next']]);
 assert.match(src,/const localeKey="simulab-language-0\.1"/);
 assert.deepEqual([...src.matchAll(/https:\/\/[^/`"']+/g)].map(m=>m[0]),['https://neurolab.neuropsicolocos.com']);
 for(const p of ['app.bundle.js','styles.css','licenses/react-LICENSE.txt','licenses/react-dom-LICENSE.txt','licenses/scheduler-LICENSE.txt'])await access(new URL('apps/laboratorio-atencion/'+p,root));
});

test('attention uses NeuroLab branding in source and deployed bundle',async()=>{
 for(const p of ['src/App.tsx','app.bundle.js']){
  const text=await read('apps/laboratorio-atencion/'+p);
  assert.doesNotMatch(text,/centro\s*k/i);assert.match(text,/NEUROLAB/);
 }
});
