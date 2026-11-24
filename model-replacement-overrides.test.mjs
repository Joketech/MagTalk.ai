import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {MODEL_REPLACEMENT_TARGETS,MODEL_REPLACEMENT_TARGET_KEYS,readyModelReplacement,applyModelReplacement,modelReplacementSummary} from './public/model-replacement-overrides.mjs';
import {previousReviewCovers,projectForPreviousReview} from './public/previous-review-data.mjs';
import {reviewCovers} from './public/review-data.mjs';
const keyFor=(c,id)=>c+':'+id;
function entry(target,extra={}){return {key:target.key,collection:target.collection,id:target.id,status:'ready',sourceSrc:target.sourceSrc,sourceSize:target.sourceSize,size:target.sourceSize,src:'/assets/model-replacements/'+target.collection+'-'+target.id+'-v1.png',...extra}}
function currentProject(target){const s=reviewCovers.find(x=>x.id===target.id);return {templateId:s.id,name:s.name,width:1080,height:1350,background:'#191410',ink:'#f8efdf',accent:'#ceb28a',brand:s.brand,hook:s.hook,description:s.description,cta:s.cta,face:[...s.face],editorial:{masthead:s.masthead,coverLines:structuredClone(s.coverLines),font:s.font},layers:[{id:'person',role:'person',type:'image',src:s.photo,crop:[...s.crop],box:[0,0,100,100],opacity:1,demo:true}]}}

test('replacement allowlist matches only the 102 captured selections, including independent version keys',()=>{
 const captured=JSON.parse(fs.readFileSync(new URL('./qa-fixtures/model-replacement-targets.json',import.meta.url)));
 assert.equal(MODEL_REPLACEMENT_TARGETS.length,102);assert.equal(MODEL_REPLACEMENT_TARGET_KEYS.size,102);
 assert.deepEqual(MODEL_REPLACEMENT_TARGETS.map(t=>[t.key,t.sourceSrc]),captured.map(t=>[t.key,t.src]));
 assert.equal(MODEL_REPLACEMENT_TARGETS.filter(t=>t.collection==='current').length,54);
 assert.equal(MODEL_REPLACEMENT_TARGETS.filter(t=>t.collection==='previous').length,48);
});

test('a ready replacement changes only the person image while preserving all selected cover styling and non-person layers',()=>{
 for(const target of MODEL_REPLACEMENT_TARGETS){
  const original=target.collection==='current'?currentProject(target):projectForPreviousReview(target.id),before=structuredClone(original),ready=entry(target,{preservesTransparency:true});
  const next=applyModelReplacement(original,target.collection,target.id,{replacements:[ready]});
  assert.notEqual(next,original,target.key+' gets a separate project');
  assert.deepEqual(original,before,target.key+' original is not mutated');
  assert.equal(next.layers.find(l=>l.id==='person').src,ready.src);
  const restored=structuredClone(next);restored.layers.find(l=>l.id==='person').src=target.sourceSrc;
  assert.deepEqual(restored,before,target.key+' changes no copy, styles, boxes, crops, face or other images');
 }
});

test('the same design ID remains separate across current and previous model versions',()=>{
 const c=MODEL_REPLACEMENT_TARGETS.find(t=>t.key==='current:scarlet-couture'),p=MODEL_REPLACEMENT_TARGETS.find(t=>t.key==='previous:scarlet-couture');
 assert.ok(c&&p);assert.notEqual(c.sourceSrc,p.sourceSrc);
 const both={replacements:[entry(c),entry(p)]};
 assert.equal(readyModelReplacement(c.collection,c.id,both).src,entry(c).src);
 assert.equal(readyModelReplacement(p.collection,p.id,both).src,entry(p).src);
 assert.equal(readyModelReplacement('previous',p.id,{replacements:[entry(c)]}),null);
 const base=projectForPreviousReview(p.id);assert.equal(applyModelReplacement(base,'current',c.id,both),base,'a source image mismatch cannot recast the other edition');
});

test('unselected, pending, failed and malformed replacements leave original projects untouched',()=>{
 const t=MODEL_REPLACEMENT_TARGETS[0],p=currentProject(t);
 for(const registry of [null,{},[],{replacements:[entry(t,{status:'pending'})]},{replacements:[entry(t,{status:'failed'})]},[entry(t,{sourceSrc:'/wrong-original.png'})],[entry(t,{size:[0,500]})],[entry(t,{src:'https://external.test/new.png'})],[entry(t,{sourceSize:[1,1]})]])assert.equal(applyModelReplacement(p,t.collection,t.id,registry),p);
 assert.equal(applyModelReplacement(p,t.collection,t.id,[entry(t)],new Set()),p,'a user-unchecked cover is untouched');
 const notSelected=reviewCovers.find(s=>!MODEL_REPLACEMENT_TARGET_KEYS.has(keyFor('current',s.id)));
 const unknown=entry({key:keyFor('current',notSelected.id),collection:'current',id:notSelected.id,sourceSrc:notSelected.photo,sourceSize:notSelected.size});
 assert.equal(applyModelReplacement(p,'current',notSelected.id,[unknown]),p,'a ready entry cannot expand the selected target set');
});

test('changed output dimensions preserve source crop and presentation geometry proportionally',()=>{
 const t=MODEL_REPLACEMENT_TARGETS[0],p=currentProject(t),scaled=entry(t,{size:[t.sourceSize[0]*2,t.sourceSize[1]*3]});
 const next=applyModelReplacement(p,t.collection,t.id,[scaled]),before=p.layers[0],after=next.layers[0];
 assert.deepEqual(after.crop,before.crop.map((n,i)=>n*(i%2?3:2)));
 assert.deepEqual(after.box,before.box);assert.deepEqual(next.face,p.face);assert.deepEqual(next.editorial,p.editorial);
 const transparent=MODEL_REPLACEMENT_TARGETS.find(t=>t.requiresTransparency),tp=projectForPreviousReview(transparent.id);
 assert.equal(tp.layers.find(l=>l.id==='person').crop,null);const tn=applyModelReplacement(tp,'previous',transparent.id,[entry(transparent,{preservesTransparency:true,size:[2048,3072]})]);
 assert.deepEqual(tn.layers.find(l=>l.id==='person').box,tp.layers.find(l=>l.id==='person').box);assert.equal(tn.layers.find(l=>l.id==='person').crop,null);
});

test('transparent model requires an explicit transparent PNG and progress counts ready targets only',()=>{
 const t=MODEL_REPLACEMENT_TARGETS.find(t=>t.requiresTransparency),p=projectForPreviousReview(t.id);
 assert.equal(applyModelReplacement(p,t.collection,t.id,[entry(t)]),p);
 assert.equal(applyModelReplacement(p,t.collection,t.id,[entry(t,{preservesTransparency:true,src:'/assets/model-replacements/opaque.jpg'})]),p);
 const first=MODEL_REPLACEMENT_TARGETS[0],reg={replacements:[entry(first),entry(t,{preservesTransparency:true}),entry(MODEL_REPLACEMENT_TARGETS[1],{status:'pending'})]};
 assert.deepEqual(modelReplacementSummary(reg),{total:102,ready:2,pending:100});
 assert.deepEqual(modelReplacementSummary(reg,new Set([first.key])),{total:1,ready:1,pending:0});
});
