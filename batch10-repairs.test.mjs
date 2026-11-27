import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {createCanvas,loadImage} from '@napi-rs/canvas';
import {expansionDrafts,projectForExpansionDraft,expansionMaskIndex} from './public/expansion-data.mjs';
import {expansionCompositions} from './public/expansion-layouts.mjs';
import {selectedTemplates,selectedTemplateKeys} from './public/selected-template-data.mjs';
import {paintExpansionCover} from './public/expansion-painter.mjs';
import {maskSourcesForProject,retainPortablePortraitMask} from './public/subject-masthead-layer.mjs';
import {packProject,unpackProject} from './public/project-io.mjs';
import {validateProject} from './public/model.mjs';
import {expectedSelection} from './qa-fixtures/selection-contract.mjs';

const root=path.dirname(fileURLToPath(import.meta.url));
const baseline=JSON.parse(await fs.readFile(new URL('./qa-fixtures/expansion-batch-010-repair-baseline.json',import.meta.url),'utf8'));
const prior=JSON.parse(await fs.readFile(new URL('./qa-fixtures/expansion-batch-010-baseline.json',import.meta.url),'utf8'));
const hash=v=>createHash('sha256').update(v).digest('hex');
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
const objectHash=v=>hash(JSON.stringify(canonical(v)));
const asset=src=>path.join(root,'public',src);
const draftFor=id=>expansionDrafts.find(d=>d.id===id);
const pixelHash=c=>hash(c.getContext('2d').getImageData(0,0,c.width,c.height).data);
async function imagesFor(project){
 const images=new Map();
 for(const src of new Set([...project.layers.map(l=>l.src),...maskSourcesForProject(project)]))images.set(src,{i:await loadImage(src.startsWith('data:')?src:asset(src))});
 return images;
}
function render(project,images){
 const canvas=createCanvas(1080,1350);
 paintExpansionCover(canvas.getContext('2d'),project,{images,canvasFactory:createCanvas});
 return canvas;
}
async function assertBytes(src,expected,lfExpected){
 const raw=await fs.readFile(asset(src)),sha=hash(raw);
 assert.ok(sha===expected||(lfExpected&&hash(raw.toString('utf8').replace(/\r\n/g,'\n'))===lfExpected),src+' original asset bytes changed');
}

test('only191 and199 source corrections advance to v2 while eight earlier chosen covers,175 prior selections and every v1 asset remain frozen',async t=>{
 assert.deepEqual(baseline.repairIds,['n191','n199']);
 assert.equal(baseline.selectedBefore.count,175);assert.equal(selectedTemplates.length,expectedSelection.total);
 assert.equal(objectHash(selectedTemplates.slice(0,175)),baseline.selectedBefore.recordSha256,'an original selected record changed');
 assert.deepEqual(selectedTemplateKeys.slice(0,175),baseline.selectedBefore.keys);
 const batch=expansionDrafts.filter(d=>d.batch===10);
 assert.deepEqual(batch.map(d=>d.id),baseline.batch10Records.map(d=>d.id));
 const changed=baseline.batch10Records.filter(before=>objectHash(draftFor(before.id))!==before.recordSha256).map(r=>r.id);
 assert.deepEqual(changed,baseline.repairIds,'only the two user-rejected draft records may change');
 for(const [src,sha]of Object.entries(prior.assets))await assertBytes(src,sha,prior.textAssetLfHashes?.[src]);
 for(const before of baseline.protected){
  const draft=draftFor(before.id),mapping=expansionMaskIndex[draft.photo],project=projectForExpansionDraft(draft);
  assert.equal(objectHash(draft),before.recordSha256,before.id+' chosen record');
  assert.equal(objectHash(expansionCompositions[before.id]),before.compositionSha256,before.id+' chosen composition');
  assert.equal(objectHash(project),before.reviewedProjectSha256,before.id+' chosen project defaults');
  assert.equal(objectHash(mapping),before.mask.mappingSha256,before.id+' chosen source mapping');
  await assertBytes(draft.photo,before.source.sha256);await assertBytes(mapping.maskSrc,before.mask.sha256);
  await assertBytes(mapping.maskSrc.replace(/\.png$/,'.json'),before.mask.sidecarSha256,before.mask.sidecarLfSha256);
  const pixels=pixelHash(render(project,await imagesFor(project)));
  if(process.platform===baseline.capturedPlatform)assert.equal(pixels,before.native.pixelSha256,before.id+' chosen native pixels');
 }
 for(const before of baseline.v1){
  const current=draftFor(before.id);
  assert.equal(current.photo,`/assets/expansion/${before.id}-v2.png`);
  assert.equal(expansionMaskIndex[current.photo].maskSrc,`/assets/expansion/masks/${before.id}-v2.png`);
  assert.deepEqual(current.copy,before.record.copy,'a source-only correction changed magazine words');
  assert.equal(objectHash(expansionCompositions[before.id]),before.compositionSha256,'a source-only correction changed the native layout');
  assert.ok(current.previousPhotos?.some(p=>p.src===before.source.src&&p.maskSrc===before.mask.src),'v1 source history lost');
  assert.deepEqual(expansionMaskIndex[before.source.src],before.mask.mapping,'v1 masthead-mask mapping lost');
  await assertBytes(before.source.src,before.source.sha256);await assertBytes(before.mask.src,before.mask.sha256);
  await assertBytes(before.mask.sidecarSrc,before.mask.sidecarSha256,before.mask.sidecarLfSha256);
 }
 if(process.platform!==baseline.capturedPlatform)t.diagnostic('Record/asset/geometry checks run everywhere; captured native font pixel baselines run on '+baseline.capturedPlatform+'.');
});

test('v1 and v2 saved and portable projects retain their own masks, crops and faces without rebuilding legacy projects from current drafts',async t=>{
 for(const before of baseline.v1){
  // This is the ACTUAL pre-switch project, not projectForExpansionDraft(current).
  const legacy=structuredClone(before.project),current=projectForExpansionDraft(draftFor(before.id));
  assert.equal(objectHash(legacy),before.projectSha256);
  assert.equal(legacy.layers[0].src,before.source.src);
  assert.notEqual(current.layers[0].src,legacy.layers[0].src);
  for(const [version,project]of [['v1',legacy],['v2',current]]){
   const source=project.layers[0].src,expectedMask=expansionMaskIndex[source].maskSrc;
   assert.equal(source,`/assets/expansion/${before.id}-${version}.png`);
   assert.equal(expectedMask,`/assets/expansion/masks/${before.id}-${version}.png`);
   validateProject(project);
   const reopened=unpackProject(packProject(project));
   assert.deepEqual(reopened,project);assert.deepEqual(maskSourcesForProject(reopened),[expectedMask]);
   assert.deepEqual(reopened.face,project.face);assert.deepEqual(reopened.layers[0].crop,project.layers[0].crop);
   const images=await imagesFor(project),originalPixels=pixelHash(render(project,images));
   if(version==='v1'&&process.platform===baseline.capturedPlatform)assert.equal(originalPixels,before.native.pixelSha256,before.id+' old saved cover pixels changed');
   const photo=images.get(source).i,canvas=createCanvas(photo.width,photo.height);canvas.getContext('2d').drawImage(photo,0,0);
   const portable=structuredClone(project);portable.layers[0].src=canvas.toDataURL('image/png');
   assert.equal(retainPortablePortraitMask(portable,source),true);
   const portableSave=unpackProject(packProject(portable));
   assert.deepEqual(maskSourcesForProject(portableSave),[expectedMask]);
   assert.deepEqual(portableSave.face,project.face);assert.deepEqual(portableSave.layers[0].crop,project.layers[0].crop);
   const portableImages=new Map(images);portableImages.set(portableSave.layers[0].src,{i:await loadImage(portableSave.layers[0].src)});
   assert.equal(pixelHash(render(portableSave,portableImages)),originalPixels,before.id+' '+version+' portable image lost its own silhouette/geometry');
   portableSave.layers[0].src='data:image/png;base64,AA==';
   assert.deepEqual(maskSourcesForProject(portableSave),[],'an unrelated creator upload inherited a versioned source mask');
  }
  assert.notDeepEqual(maskSourcesForProject(legacy),maskSourcesForProject(current));
 }
 if(process.platform!==baseline.capturedPlatform)t.diagnostic('Legacy native Windows-font hash assertions are platform-aware; portable pixel parity runs everywhere.');
});
