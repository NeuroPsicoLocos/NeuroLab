import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
const pageUrl=new URL('../apps/neuropsiquiatria/index.html',import.meta.url);
const read=()=>readFile(pageUrl,'utf8');
test('Neuropsiquiatría links integrated cases and preserves the external delirium application and has no private exports',async()=>{
 const s=await read();
 for(const url of ['casos/','https://hromo-parra.github.io/delirios-alucinaciones/'])assert.equal(s.split('href="'+url+'"').length-1,1);
 assert.doesNotMatch(s,/<script|<iframe|<form|notion\.com|app\.notion|localStorage/i);
 assert.match(s,/No es una herramienta diagnóstica validada/);
});
test('Neuropsiquiatría has valid local navigation and distinct planned sections',async()=>{
 const s=await read();const ids=[...s.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size);
 for(const m of s.matchAll(/href="#([^"]+)"/g))assert.ok(ids.includes(m[1]));
 assert.equal((s.match(/<h1\b/g)||[]).length,1);assert.equal((s.match(/En preparación/g)||[]).length,2);
 for(const m of s.matchAll(/href="(\.\.\/[^"#]*)/g))await access(new URL(m[1],pageUrl));
 assert.match(s,/prefers-reduced-motion/);assert.match(s,/:focus-visible/);assert.match(s,/Saltar al contenido/);
});
test('Aprender links exactly one Neuropsiquiatría catalog card with translations',async()=>{
 const s=await readFile(new URL('../index.html',import.meta.url),'utf8');
 assert.equal(s.split('href="apps/neuropsiquiatria/"').length-1,1);
 assert.ok(s.indexOf('id="aprender"')<s.indexOf('href="apps/neuropsiquiatria/"'));
 const i18n=await readFile(new URL('../shared/i18n.js',import.meta.url),'utf8');
 for(const key of ['status','domain','title','description','item1','item2','item3','open'])assert.equal(i18n.split('"portal.neuropsychiatry.'+key+'":').length-1,2);
});

test('Neuropsiquiatría removes visible IN4 branding without breaking legacy links',async()=>{
 for(const file of ['../apps/neuropsiquiatria/index.html','../apps/neuropsiquiatria/examen-mental/index.html','../index.html']){
 const html=await readFile(new URL(file,import.meta.url),'utf8');
 assert.doesNotMatch(html.replace(/<[^>]*>/g,''),/\bIN4\b/);
 }
 const i18n=await readFile(new URL('../shared/i18n.js',import.meta.url),'utf8');
 assert.doesNotMatch(i18n.split('\n').filter(line=>line.includes('portal.neuropsychiatry.')).join('\n'),/\bIN4\b/);
});
test('Content CC scope remains separate from MIT code and third-party rights',async()=>{
 for(const file of ['index.html','examen-mental/index.html','flujo-examen/index.html','guia-examen/index.html']){
 const html=await readFile(new URL('../apps/neuropsiquiatria/'+file,import.meta.url),'utf8');
 assert.match(html,/CC BY-NC-SA 4.0/);assert.match(html,/Materiales docentes originales de Héctor Romo-Parra/);assert.match(html,/Código bajo MIT/);
 }
 const scope=await readFile(new URL('../apps/neuropsiquiatria/licencias.html',import.meta.url),'utf8');
 assert.match(scope,/no relicencia|ni relicencia/);assert.match(scope,/no al código/);assert.match(scope,/legalcode.es/);
 const license=await readFile(new URL('../LICENSE',import.meta.url),'utf8');assert.match(license,/MIT License/);assert.match(license,/Copyright \(c\) 2026 Dr. monito/);
});
