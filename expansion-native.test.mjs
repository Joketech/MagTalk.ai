import {test} from 'node:test';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {createCanvas,loadImage} from '@napi-rs/canvas';
import {createProject,validateProject,createPublication,EMPTY_IMAGE,starters} from './public/model.mjs';
import {packProject,unpackProject} from './public/project-io.mjs';
import {paintCreative} from './public/render.mjs';
import {paintExpansionCover} from './public/expansion-painter.mjs';
import {expansionDrafts as allExpansionDrafts,projectForExpansionDraft} from './public/expansion-data.mjs';
import {maskSourcesForProject,retainPortablePortraitMask} from './public/subject-masthead-layer.mjs';

const expansionDrafts=allExpansionDrafts.filter(d=>d.number>=102&&d.number<=109);
const digest=canvas=>createHash('sha256').update(canvas.getContext('2d').getImageData(0,0,1080,1350).data).digest('hex');
async function artwork(p){
 const images=new Map();
 for(const src of new Set([...p.layers.map(l=>l.src),...maskSourcesForProject(p)])){
  const i=await loadImage(src.startsWith('data:')?src:fileURLToPath(new URL('./public'+src,import.meta.url)));images.set(src,{i});
 }
 return images;
}
function withCanvas(action){
 const previous=globalThis.OffscreenCanvas;globalThis.OffscreenCanvas=class{constructor(w,h){return createCanvas(w,h)}};
 try{return action()}finally{if(previous===undefined)delete globalThis.OffscreenCanvas;else globalThis.OffscreenCanvas=previous}
}

test('all eight promoted studio covers use the exact selected draft painter without a second masthead pass',async()=>{
 for(const draft of expansionDrafts){
  const p=createProject('expansion:'+draft.id),expected=projectForExpansionDraft(draft),images=await artwork(p);
  assert.deepEqual(p,expected,draft.id+' native seed must retain the selected review exactly');
  const native=createCanvas(1080,1350),review=createCanvas(1080,1350);
  withCanvas(()=>{paintCreative(native.getContext('2d'),p,{images});paintExpansionCover(review.getContext('2d'),expected,{images})});
  assert.equal(digest(native),digest(review),draft.id+' main studio must keep reviewed rendering');
 }
});

test('new selections preserve editable copy, source geometry and cover masking through project and publication saves',()=>{
 for(const source of starters.filter(s=>s.sourceCollection==='expansion')){
  const draft=allExpansionDrafts.find(d=>d.id===source.sourceId);assert.ok(draft);
  const expectedMask=draft.maskSrc||'/assets/expansion/masks/'+draft.id+'-v1.png';
  const p=createProject(source.id);p.editorial.masthead='MY BRAND';p.hook='My own headline';p.editorial.coverLines[0].title='My own story';p.brandKit.website='mybrand.example';
  assert.equal(p.layers.find(l=>l.id==='person').src,draft.photo,source.id+' must retain the active approved photo revision');
  assert.deepEqual(p.layers.find(l=>l.id==='person').crop,draft.crop);
  const reopened=unpackProject(packProject(p));assert.deepEqual(reopened,p);validateProject(reopened);
  assert.deepEqual(maskSourcesForProject(reopened),[expectedMask]);
  const publication=createPublication(reopened),restored=unpackProject(packProject(publication));assert.deepEqual(restored,publication);
  assert.deepEqual(maskSourcesForProject(restored.pages[0]),[expectedMask],'the publication cover retains its own revised photo silhouette');
  for(const page of restored.pages.slice(1)){assert.equal(page.layers.find(l=>l.id==='person').crop,null);assert.deepEqual(page.face,source.face)}
 }
});

test('new cover photo spaces and moved photo layers render through native studio controls',async()=>{
 const blank=createProject('expansion:n102',{sampleImages:false}),canvas=createCanvas(1080,1350),texts=[],context=canvas.getContext('2d'),nativeFill=context.fillText.bind(context);
 context.fillText=(value,...args)=>{texts.push(String(value));nativeFill(value,...args)};
 assert.equal(blank.layers[0].src,EMPTY_IMAGE);withCanvas(()=>paintCreative(context,blank,{images:new Map()}));
 assert.ok(texts.includes(blank.editorial.masthead),'empty photo guide keeps an editable masthead');
 const p=createProject('expansion:n102'),images=await artwork(p),before=createCanvas(1080,1350),moved=createCanvas(1080,1350);
 withCanvas(()=>paintCreative(before.getContext('2d'),p,{images}));p.layers[0].box=[10,10,80,80];const geometry=structuredClone(p.layers[0]);
 withCanvas(()=>paintCreative(moved.getContext('2d'),p,{images}));assert.notEqual(digest(moved),digest(before),'moving the image must affect the native cover');assert.deepEqual(p.layers[0],geometry);
});

test('new cover portable photos retain their known source mask while later uploads cannot inherit it',async()=>{
 const p=createProject('expansion:n109'),source=p.layers[0].src,images=await artwork(p),photo=images.get(source).i,canvas=createCanvas(photo.naturalWidth||photo.width,photo.naturalHeight||photo.height);canvas.getContext('2d').drawImage(photo,0,0);
 p.layers[0].src=canvas.toDataURL('image/png');assert.equal(retainPortablePortraitMask(p,source),true);
 const reopened=unpackProject(packProject(p));assert.deepEqual(maskSourcesForProject(reopened),['/assets/expansion/masks/n109-v1.png']);
 images.set(reopened.layers[0].src,{i:photo});withCanvas(()=>paintCreative(createCanvas(1080,1350).getContext('2d'),reopened,{images}));
 reopened.layers[0].src='data:image/png;base64,AA==';assert.deepEqual(maskSourcesForProject(reopened),[],'a replacement photograph must not use an old silhouette');
});
