import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createProject,createPublication,publicationPages,switchPage,validateProject} from './public/model.mjs';
import {packProject,unpackProject,MAX_PROJECT_LENGTH} from './public/project-io.mjs';

test('packed publication round trip preserves each page and stores shared assets once',()=>{
 let p=createProject('product');p.layers[0].src='data:image/png;base64,AQID';p.layers[0].crop=null;p.brandKit.logo='data:image/png;base64,AQID';
 p=createPublication(p);p.audio={name:'Cover.wav',type:'audio/wav',data:'data:audio/wav;base64,AA=='};
 const cover=p.activePageId;p=switchPage(p,p.pages[1].id);p.audio={name:'Story.wav',type:'audio/wav',data:'data:audio/wav;base64,AQ=='};p=switchPage(p,cover);p.pages=publicationPages(p);
 const text=packProject(p),envelope=JSON.parse(text),restored=unpackProject(text);
 assert.equal(envelope.assets.filter(asset=>asset==='data:image/png;base64,AQID').length,1);
 assert.equal(envelope.assets.length,3);assert.equal(envelope.project.layers[0].src,'asset:0');
 assert.deepEqual(restored,p);assert.deepEqual(p.pages[0].layers[0].src,'data:image/png;base64,AQID');validateProject(restored);
});

test('large shared photo stays under the reopen limit after deduplication',()=>{
 const p=createPublication(createProject());const photo='data:image/png;base64,'+'A'.repeat(12e6);
 p.layers[0].src=photo;p.layers[0].crop=null;for(const page of p.pages){page.layers[0].src=photo;page.layers[0].crop=null}
 const plain=JSON.stringify(p);assert.ok(plain.length>55e6);
 const packed=packProject(p);assert.ok(packed.length<13e6);assert.equal(unpackProject(packed).pages.length,4);
});

test('legacy raw JSON is accepted and upgraded without losing edits',()=>{
 const p=createProject();p.hook='My edited cover';delete p.editorial;delete p.brandKit;delete p.campaign;delete p.pageKind;delete p.purpose;
 const restored=unpackProject(JSON.stringify(p));assert.equal(restored.hook,p.hook);assert.ok(restored.editorial&&restored.brandKit);assert.deepEqual(restored.layers,p.layers);
});

test('bad envelopes, remote assets, missing references and mismatched asset types are rejected',()=>{
 const base=JSON.parse(packProject(createProject()));
 for(const mutate of [
  p=>p.version=2,p=>p.format='other',p=>p.assets=['https://untrusted.invalid/image.png'],
  p=>p.project.layers[0].src='asset:999',p=>p.project.layers[0].src='asset:-1',p=>p.project.layers[0].src='asset:01',
  p=>{p.assets=['data:audio/wav;base64,AA=='];p.project.layers[0].src='asset:0'},
  p=>p.project.templateId={nested:{unsupported:true}},
  p=>{p.project.pages=[{...p.project,id:'nested',pages:[]}];p.project.activePageId='nested'},
 ]){const p=structuredClone(base);mutate(p);assert.throws(()=>unpackProject(JSON.stringify(p)))}
 assert.throws(()=>unpackProject('not JSON'));assert.throws(()=>unpackProject(' '.repeat(MAX_PROJECT_LENGTH+1)),/80 MB/);
});

test('unsupported nested metadata and prototype keys are not imported',()=>{
 const p=createProject();const payload=JSON.stringify(p).replace('"version":1','"version":1,"__proto__":{"polluted":true},"extra":{"deep":{"value":1}}');
 const restored=unpackProject(payload);assert.equal(Object.hasOwn(restored,'__proto__'),false);assert.equal(Object.hasOwn(restored,'extra'),false);assert.equal({}.polluted,undefined);
});
