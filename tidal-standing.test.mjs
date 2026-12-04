import {sameAssetContent} from './qa-fixtures/asset-bytes.mjs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {createCanvas,loadImage} from '@napi-rs/canvas';
import {selectedTemplates,selectedTemplateKeys} from './public/selected-template-data.mjs';
import {expansionDrafts,projectForExpansionDraft,expansionMaskIndex} from './public/expansion-data.mjs';
import {expansionCompositions,expansionComposition,drawExpansionTypography} from './public/expansion-layouts.mjs';
import {sampleDimensions} from './public/catalogue.mjs';
import {createProject,validateProject} from './public/model.mjs';
import {paintCreative} from './public/render.mjs';
import {paintExpansionCover} from './public/expansion-painter.mjs';
import {maskSourcesForProject,retainPortablePortraitMask} from './public/subject-masthead-layer.mjs';
import {packProject,unpackProject} from './public/project-io.mjs';
import {expectedSelection} from './qa-fixtures/selection-contract.mjs';

const root=path.dirname(fileURLToPath(import.meta.url)),asset=src=>path.join(root,'public',src);
const before=JSON.parse(await fs.readFile(new URL('./qa-fixtures/tidal-standing-before.json',import.meta.url),'utf8'));
const standing=JSON.parse(await fs.readFile(new URL('./qa-fixtures/tidal-character-before.json',import.meta.url),'utf8'));
const hash=value=>createHash('sha256').update(value).digest('hex');
const canonical=value=>Array.isArray(value)?value.map(canonical):value&&typeof value==='object'?Object.fromEntries(Object.keys(value).sort().map(key=>[key,canonical(value[key])])):value;
const current=expansionDrafts.find(draft=>draft.id==='n150'),original=before.expansions.find(draft=>draft.id==='n150');
const person=project=>project.layers.find(layer=>layer.id==='person');
const pixelHash=canvas=>hash(canvas.getContext('2d').getImageData(0,0,1080,1350).data);
async function imagesFor(...projects){const images=new Map();for(const project of projects)for(const src of new Set([...project.layers.map(layer=>layer.src),...maskSourcesForProject(project)]))if(!images.has(src))images.set(src,{i:await loadImage(src.startsWith('data:')?src:asset(src))});return images}
function render(project,images,studio=true){const canvas=createCanvas(1080,1350),previous=globalThis.OffscreenCanvas;globalThis.OffscreenCanvas=class{constructor(width,height){return createCanvas(width,height)}};try{if(studio)paintCreative(canvas.getContext('2d'),project,{images});else paintExpansionCover(canvas.getContext('2d'),project,{images,canvasFactory:createCanvas});return canvas}finally{if(previous===undefined)delete globalThis.OffscreenCanvas;else globalThis.OffscreenCanvas=previous}}

test('only pending New 150 changes source revision while all393 old asset payloads, other57 drafts and all138 earlier selections remain intact',async()=>{
 assert.equal(before.selectedCount,138);assert.equal(before.expansions.length,58);assert.equal(Object.keys(before.assets).length,393);
 assert.deepEqual(selectedTemplateKeys.slice(0,138),before.selectedPixels.map(record=>record.id));
 assert.equal(hash(JSON.stringify(canonical(selectedTemplates.slice(0,138)))),before.selectedRecordHash);
 const permittedLfFiles=['/assets/expansion/masks/n151-v2.json','/assets/expansion/masks/n157-v2.json'];
 assert.deepEqual(Object.keys(before.textAssetLfHashes).sort(),permittedLfFiles);
 for(const [src,expected]of Object.entries(before.assets)){
  const raw=await fs.readFile(asset(src)),actual=hash(raw),lfExpected=before.textAssetLfHashes[src];
  assert.ok(actual===expected||(permittedLfFiles.includes(src)&&actual===lfExpected)||sameAssetContent(src,raw,expected),src+' prior asset payload changed');
 }
 for(const prior of before.expansions){
  const draft=expansionDrafts.find(draft=>draft.id===prior.id);
  assert.ok(draft);assert.equal(hash(JSON.stringify(expansionCompositions[draft.id])),prior.compositionHash,draft.id+' typography changed');
  if(draft.id!=='n150')assert.equal(hash(JSON.stringify(canonical(draft))),prior.recordHash,draft.id+' photograph, mask mapping, copy or styling changed');
 }
 const allowed=new Set(['photo','maskSrc','size','crop','sourceFace','previousPhotos','framing','layoutKey']);
 const strip=record=>Object.fromEntries(Object.entries(record).filter(([key])=>!allowed.has(key)));
 assert.deepEqual(strip(current),strip(original.record),'the pose correction must preserve all cover words, palette, type and identity');
 assert.equal(current.photo,'/assets/expansion/n150-v5.png');assert.equal(current.maskSrc,'/assets/expansion/masks/n150-v5.png');
 assert.equal(current.status,'review');assert.equal(selectedTemplateKeys.includes('expansion:n150'),false);
 assert.deepEqual(current.size,original.record.size);assert.deepEqual(current.crop,original.record.crop);
 assert.notDeepEqual(current.sourceFace,original.record.sourceFace,'the fresh face must be measured from the edited source');
 assert.deepEqual(person(projectForExpansionDraft(current)).box,[0,0,100,100]);
 assert.notEqual(hash(await fs.readFile(asset(current.photo))),before.assets[original.record.photo]);
 assert.deepEqual(current.previousPhotos,[{src:original.record.photo,maskSrc:'/assets/expansion/masks/n150-v1.png',size:original.record.size},{src:standing.record.photo,maskSrc:standing.record.maskSrc,size:standing.record.size}]);
});

test('the current character pose has its own independently checked mask and all saved V1, V2 and V5 projects retain exact source mappings',async()=>{
 const oldProject=projectForExpansionDraft(original.record),standingProject=structuredClone(standing.project),newProject=projectForExpansionDraft(current),meta=JSON.parse(await fs.readFile(asset(current.maskSrc.replace(/\.png$/,'.json')),'utf8'));
 assert.equal(meta.sourceSrc,current.photo);assert.equal(meta.sourceSha256,hash(await fs.readFile(asset(current.photo))));assert.equal(meta.maskSha256,hash(await fs.readFile(asset(current.maskSrc))));
 assert.deepEqual(meta.sourceSize,current.size);assert.equal(meta.sourceUnchanged,true);assert.equal(meta.sourceHeaderIndependentlyInspected,true);
 const mask=await loadImage(asset(current.maskSrc)),context=createCanvas(mask.width,mask.height).getContext('2d');context.drawImage(mask,0,0);
 assert.deepEqual([mask.width,mask.height],current.size);
 for(const key of ['leftEye','rightEye','mouth']){assert.equal(meta.faceCheck[key].minimum,255);assert.equal(context.getImageData(...meta.headerPointChecks[key].point,1,1).data[3],255)}
 const checks=Object.values(meta.headerPointChecks);assert.ok(checks.some(probe=>probe.expectedAlpha===0)&&checks.some(probe=>probe.expectedAlpha===255));
 for(const probe of checks){const actual=context.getImageData(...probe.point,1,1).data[3];assert.equal(actual,probe.alpha);assert.ok(probe.expectedAlpha===0?actual<=5:actual>=250,'fresh source mask probe failed')}
 for(const project of [oldProject,standingProject,newProject]){
  const src=person(project).src,expectedMask=src===current.photo?current.maskSrc:src===standing.record.photo?standing.record.maskSrc:'/assets/expansion/masks/n150-v1.png';
  assert.deepEqual(expansionMaskIndex[src],{maskSrc:expectedMask,size:current.size});assert.deepEqual(sampleDimensions[src],current.size);
  validateProject(project);assert.deepEqual(unpackProject(packProject(project)),project);assert.deepEqual(maskSourcesForProject(project),[expectedMask]);
  const images=await imagesFor(project),photo=images.get(src).i,localPixels=pixelHash(render(project,images)),canvas=createCanvas(photo.width,photo.height);canvas.getContext('2d').drawImage(photo,0,0);
  assert.deepEqual([photo.width,photo.height],current.size);person(project).src=canvas.toDataURL('image/png');assert.equal(retainPortablePortraitMask(project,src),true);
  const reopened=unpackProject(packProject(project));assert.deepEqual(maskSourcesForProject(reopened),[expectedMask]);images.set(person(reopened).src,{i:await loadImage(person(reopened).src)});
  assert.equal(pixelHash(render(reopened,images)),localPixels,src+' portable save changed its source-specific silhouette');
  person(reopened).src='data:image/png;base64,AA==';assert.deepEqual(maskSourcesForProject(reopened),[]);
 }
});

test('all138 earlier selected covers, other57 native drafts and the old saved Tidal V1 keep their complete native pixels',{skip:process.platform!=='win32'},async()=>{
 for(const expected of before.selectedPixels){const project=createProject(expected.id),images=await imagesFor(project);assert.equal(pixelHash(render(project,images)),expected.pixels,expected.id+' selected cover pixels changed')}
 for(const expected of before.expansions){
  const project=expected.id==='n150'?projectForExpansionDraft(expected.record):projectForExpansionDraft(expected.id),images=await imagesFor(project);
  assert.equal(pixelHash(render(project,images,false)),expected.pixels,expected.id+' prior complete native cover pixels changed');
 }
 const prior=projectForExpansionDraft(original.record),updated=projectForExpansionDraft(current),images=await imagesFor(prior,updated);
 assert.notEqual(pixelHash(render(updated,images,false)),original.pixels,'the pending cover must display the new character pose');
});

test('the V5 character revision preserves all157 selections, all396 earlier asset payloads and the exact saved V2 native cover',async()=>{
 assert.equal(standing.selectedCount,157);assert.equal(standing.draftCount,58);assert.equal(Object.keys(standing.assets).length,396);
 assert.equal(selectedTemplates.length,expectedSelection.total);assert.deepEqual(selectedTemplateKeys.slice(0,157),standing.selectedKeys);
 assert.equal(hash(JSON.stringify(canonical(selectedTemplates.slice(0,157)))),standing.selectedRecordHash,'a pending pose revision must not alter any original selected seed');
 const permittedLfFiles=['/assets/expansion/masks/n151-v2.json','/assets/expansion/masks/n157-v2.json'];
 assert.deepEqual(Object.keys(standing.textAssetLfHashes).sort(),permittedLfFiles);
 for(const [src,expected]of Object.entries(standing.assets)){
  const raw=await fs.readFile(asset(src)),actual=hash(raw),lfExpected=standing.textAssetLfHashes[src];
  assert.ok(actual===expected||(permittedLfFiles.includes(src)&&actual===lfExpected)||sameAssetContent(src,raw,expected),src+' pre-character-revision asset changed');
 }
 const allowed=new Set(['photo','maskSrc','sourceFace','previousPhotos','framing','layoutKey']);
 const strip=record=>Object.fromEntries(Object.entries(record).filter(([key])=>!allowed.has(key)));
 assert.deepEqual(strip(current),strip(standing.record),'the pose and separately verified foot clearance must preserve copy, crop and cover styling');
 assert.equal(hash(JSON.stringify(expansionCompositions.n150)),standing.compositionHash);
 assert.deepEqual(projectForExpansionDraft(standing.record),standing.project,'the saved V2 project must still be reconstructible');
 assert.notDeepEqual(current.sourceFace,standing.record.sourceFace,'the current face must be measured from the new source');
 assert.notEqual(hash(await fs.readFile(asset(current.photo))),standing.assets[standing.record.photo]);
 assert.deepEqual(expansionMaskIndex[standing.record.photo],{maskSrc:standing.record.maskSrc,size:standing.record.size});
 assert.deepEqual(sampleDimensions[standing.record.photo],standing.record.size);
 assert.deepEqual(maskSourcesForProject(standing.project),[standing.record.maskSrc]);
 const savedImages=await imagesFor(standing.project),oldNative=pixelHash(render(standing.project,savedImages));
 if(process.platform==='win32')assert.equal(oldNative,standing.pixels,'the earlier standing V2 artwork changed');
 const active=projectForExpansionDraft(current),activeImages=await imagesFor(active);
 assert.notEqual(pixelHash(render(active,activeImages)),oldNative,'the live pending cover must display V5 while V2 stays saved');
});

test('the V5-only catwalk layout changes just two text y positions and keeps both probed feet clear of actual type',()=>{
 assert.equal(current.layoutKey,'n150-catwalk');
 assert.equal(Object.hasOwn(original.record,'layoutKey'),false);assert.equal(Object.hasOwn(standing.record,'layoutKey'),false);
 const expected=structuredClone(standing.composition);expected.id='n150-catwalk';
 expected.slots.find(slot=>slot.field==='hook').box[1]=860;
 expected.slots.find(slot=>slot.field==='description').box[1]=1060;
 assert.deepEqual(expansionCompositions['n150-catwalk'],expected,'only the hook and description y values may change in the new layout');
 assert.equal(hash(JSON.stringify(expansionCompositions.n150)),standing.compositionHash,'saved V1/V2 keep the original composition');
 const active=projectForExpansionDraft(current);
 assert.equal(active.editorial.designKey,'expansion-n150-catwalk');assert.deepEqual(expansionComposition(active).slots,expected.slots);
 for(const legacy of [projectForExpansionDraft(original.record),projectForExpansionDraft(standing.record)])assert.equal(legacy.editorial.designKey,'expansion-n150');
 validateProject(active);assert.equal(unpackProject(packProject(active)).editorial.designKey,'expansion-n150-catwalk');
 const blank=structuredClone(active);blank.brand='';
 for(const {field} of expected.slots){const parts=field.split('.');let value=blank;for(const part of parts.slice(0,-1))value=value[part];value[parts.at(-1)]=''}
 const canvas=createCanvas(1080,1350),context=canvas.getContext('2d'),backdrop=createCanvas(1080,1350).getContext('2d');
 drawExpansionTypography(context,active);drawExpansionTypography(backdrop,blank);
 const [cropX,cropY,cropWidth,cropHeight]=person(active).crop;
 for(const {label,point:[sourceX,sourceY]} of [{label:'leading foot',point:[444,1315]},{label:'trailing toes',point:[366,1215]}]){
  const x=Math.round((sourceX-cropX)/cropWidth*1080),y=Math.round((sourceY-cropY)/cropHeight*1350),pixels=context.getImageData(x-18,y-18,37,37).data,withoutWords=backdrop.getImageData(x-18,y-18,37,37).data;
  assert.deepEqual(pixels,withoutWords,label+' has visible type or type shadow over its source-probed detail');
 }
});
