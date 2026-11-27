import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {createCanvas,loadImage} from '@napi-rs/canvas';
import {selectedTemplates,selectedTemplateKeys,selectionSnapshot} from './public/selected-template-data.mjs';
import {starters,createProject,validateProject} from './public/model.mjs';
import {expansionDrafts,projectForExpansionDraft,expansionMaskIndex} from './public/expansion-data.mjs';
import {expansionCompositions} from './public/expansion-layouts.mjs';
import {paintCreative} from './public/render.mjs';
import {paintExpansionCover} from './public/expansion-painter.mjs';
import {maskSourcesForProject} from './public/subject-masthead-layer.mjs';
import {packProject,unpackProject} from './public/project-io.mjs';
import * as contract from './qa-fixtures/selection-contract.mjs';

const root=path.dirname(fileURLToPath(import.meta.url));
const before=JSON.parse(await fs.readFile(new URL('./qa-fixtures/batch10-selection-baseline.json',import.meta.url),'utf8'));
const rawApprovalBytes=await fs.readFile(new URL('./qa-fixtures/expansion-batch-010-approval.json',import.meta.url));
const rawApproval=JSON.parse(rawApprovalBytes);
const chosenIds=Array.from({length:10},(_,i)=>'n'+(190+i)),chosenKeys=chosenIds.map(id=>'expansion:'+id);
const hash=v=>createHash('sha256').update(v).digest('hex');
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
const objectHash=v=>hash(JSON.stringify(canonical(v)));
const asset=src=>path.join(root,'public',src);
const pixelHash=c=>hash(c.getContext('2d').getImageData(0,0,1080,1350).data);
const nativeFontsMatch=()=>process.platform===before.capturedPlatform;
async function imagesFor(project){const images=new Map();for(const src of new Set([...project.layers.map(l=>l.src),...maskSourcesForProject(project)]))images.set(src,{i:await loadImage(src.startsWith('data:')?src:asset(src))});return images}
function render(project,images,studio){const c=createCanvas(1080,1350),previous=globalThis.OffscreenCanvas;globalThis.OffscreenCanvas=class{constructor(w,h){return createCanvas(w,h)}};try{if(studio)paintCreative(c.getContext('2d'),project,{images});else paintExpansionCover(c.getContext('2d'),project,{images,canvasFactory:createCanvas});return c}finally{if(previous===undefined)delete globalThis.OffscreenCanvas;else globalThis.OffscreenCanvas=previous}}

test('actual Batch10 export approves exactly all ten current covers and derives185 selected designs',()=>{
 assert.equal(before.selectedCount,175);assert.equal(before.reviewedProjects.length,10);
 assert.equal(hash(rawApprovalBytes),before.actualApprovalExport.sha256,'the approval fixture is not the actual unaltered user export');
 assert.equal(rawApproval.batchNumber,10);assert.equal(rawApproval.existingSelected,175);assert.equal(rawApproval.goal,500);assert.deepEqual(rawApproval.kept.map(r=>r.id),chosenIds);assert.deepEqual(rawApproval.words,{});
 assert.equal(contract.batch10SelectionSession.existingSelected,175);assert.equal(contract.batch10SelectionSession.expectedTotal,185);assert.deepEqual(contract.batch10SelectionSession.expectedAddedIds,chosenIds);
 assert.deepEqual(contract.batch10Captures.map(c=>[c.batchNumber,c.existingSelected,c.kept.length,c.finalized]),[[10,175,10,true]]);
 assert.deepEqual(contract.batch10Captures[0].kept,rawApproval.kept);assert.deepEqual(contract.batch10Captures[0].words,rawApproval.words);assert.deepEqual(contract.batch10Captures[0].reviewedIds,chosenIds);
 assert.deepEqual(contract.approvedIdsForBatch(10),chosenIds);
 const throughBatch10=contract.deriveSelectionContract([contract.batch5Approval],[{...contract.selectionSession,captures:contract.sessionCaptures},{...contract.batch8SelectionSession,captures:contract.batch8Captures},{...contract.batch9SelectionSession,captures:contract.batch9Captures},{...contract.batch10SelectionSession,captures:contract.batch10Captures}]);
 assert.equal(throughBatch10.total,185);assert.equal(throughBatch10.current,54);assert.equal(throughBatch10.previous,47);assert.equal(throughBatch10.expansion,84);assert.equal(500-throughBatch10.total,315);assert.deepEqual(throughBatch10.reviewedExpansionBatches,[4,5,8,9,10]);
 assert.equal(selectedTemplates.length,contract.expectedSelection.total);assert.equal(starters.length,contract.expectedSelection.total);assert.equal(selectionSnapshot.total,contract.expectedSelection.total);assert.equal(selectionSnapshot.expansion,contract.expectedSelection.expansion);assert.equal(new Set(selectedTemplateKeys).size,contract.expectedSelection.total);
 assert.deepEqual(selectedTemplateKeys.slice(175,185),chosenKeys);assert.deepEqual(starters.map(r=>r.id),selectedTemplateKeys);assert.deepEqual(selectionSnapshot.reviewedExpansionBatches,contract.expectedSelection.reviewedExpansionBatches);
 assert.equal(selectedTemplateKeys.includes('expansion:n150'),false);assert.equal(selectionSnapshot.excluded.some(r=>r.key==='expansion:n150'),false);
 assert.deepEqual(selectionSnapshot.excluded.filter(r=>r.key.startsWith('expansion:')).map(r=>r.key),['expansion:n145','expansion:n179','expansion:n187']);
});

test('approval appends ten covers after the unchanged175-record prefix and preserves every earlier selected native cover',async t=>{
 assert.equal(before.selectedRecords.length,175);assert.equal(before.selectedPixels.length,175);
 assert.deepEqual(selectedTemplates.slice(0,175),before.selectedRecords);
 assert.equal(objectHash(selectedTemplates.slice(0,175)),before.selectedRecordHash);
 assert.deepEqual(selectedTemplateKeys.slice(0,175),before.selectedPixels.map(r=>r.id));
 if(!nativeFontsMatch()){t.diagnostic('Previous native font pixel hashes are checked on '+before.capturedPlatform+'; complete selected-record prefix checks run everywhere.');return}
 for(const old of before.selectedPixels){const project=createProject(old.id);assert.equal(pixelHash(render(project,await imagesFor(project),true)),old.pixels,old.id+' previously selected pixels changed during Batch10 approval')}
});

test('all ten selected seeds preserve the actual reviewed words, activeV2 repairs, source masks and saved-project geometry',()=>{
 for(const choice of rawApproval.kept){
  const draft=expansionDrafts.find(d=>d.id===choice.id),reviewed=before.reviewedProjects.find(r=>r.id===choice.id),record=selectedTemplates.find(r=>r.id==='expansion:'+choice.id);
  assert.ok(draft&&reviewed&&record);assert.equal(draft.name,choice.name);assert.equal(draft.number,choice.number);assert.equal(draft.batch,10);
  assert.equal(record.reviewStatus,'selected');assert.equal(record.sourceCollection,'expansion');assert.equal(record.sourceId,choice.id);assert.equal(record.sourceNumber,choice.number);assert.equal(record.assets.person,reviewed.source);
  const expected=contract.applyCapturedWords(structuredClone(reviewed.project),choice.id,contract.batch10Captures[0]);
  assert.deepEqual(record.seedProject,expected,choice.id+' seed differs from the actual captured reviewed project');
  assert.equal(objectHash(expected),reviewed.projectSha256,'empty captured words unexpectedly changed the reviewed project');
  const active=createProject(record.id);assert.deepEqual(active,expected);validateProject(active);assert.deepEqual(unpackProject(packProject(active)),expected);
  assert.deepEqual(active.layers[0].crop,reviewed.project.layers[0].crop);assert.deepEqual(active.face,reviewed.project.face);assert.deepEqual(active.layers[0].box,[0,0,100,100]);assert.equal(active.layers[0].src,reviewed.source);assert.deepEqual(maskSourcesForProject(active),[reviewed.mask]);
  assert.equal(reviewed.source,`/assets/expansion/${choice.id}-${['n191','n199'].includes(choice.id)?'v2':'v1'}.png`);
  const savedSeed=structuredClone(record.seedProject);active.hook='Independent later creator wording';active.layers[0].crop[0]+=1;assert.deepEqual(record.seedProject,savedSeed,'creator edits leaked into a frozen reviewed seed');
 }
});

test('selection retains all98 drafts,99 compositions,525 asset versions and full reviewed pixels including both legacyV1 mappings',async t=>{
 assert.equal(before.expansions.length,98);assert.ok(expansionDrafts.length>=98);assert.equal(Object.keys(before.compositions).length,99);assert.ok(Object.keys(expansionCompositions).length>=99);assert.equal(Object.keys(before.assets).length,525);
 assert.deepEqual(expansionDrafts.slice(0,98).map(d=>d.id),before.expansions.map(d=>d.id));assert.ok(expansionDrafts.slice(98).every(d=>d.batch>10));
 for(const old of before.expansions)assert.equal(objectHash(expansionDrafts.find(d=>d.id===old.id)),old.recordHash,old.id+' reviewed draft changed during promotion');
 for(const [id,sha]of Object.entries(before.compositions))assert.equal(hash(JSON.stringify(expansionCompositions[id])),sha,id+' native composition changed during promotion');
 for(const [src,sha]of Object.entries(before.assets)){const raw=await fs.readFile(asset(src));assert.ok(hash(raw)===sha||(before.textAssetLfHashes[src]&&hash(raw.toString('utf8').replace(/\r\n/g,'\n'))===before.textAssetLfHashes[src]),src+' original asset version changed during promotion')}
 for(const id of ['n191','n199']){const d=expansionDrafts.find(r=>r.id===id),old=d.previousPhotos.find(p=>p.src===`/assets/expansion/${id}-v1.png`);assert.ok(old);assert.deepEqual(expansionMaskIndex[old.src],{maskSrc:old.maskSrc,size:old.size});assert.notEqual(expansionMaskIndex[d.photo].maskSrc,old.maskSrc)}
 if(!nativeFontsMatch()){t.diagnostic('Complete reviewed native font baselines are checked on '+before.capturedPlatform+'; asset/record/layout/version-mapping assertions run everywhere.');return}
 for(const old of before.expansions){const project=projectForExpansionDraft(old.id);assert.equal(pixelHash(render(project,await imagesFor(project),false)),old.pixels,old.id+' actual reviewed native pixels changed during selection')}
 for(const id of chosenIds){const reviewed=before.reviewedProjects.find(r=>r.id===id),active=createProject('expansion:'+id);assert.equal(pixelHash(render(active,await imagesFor(active),true)),reviewed.pixels,id+' selected studio pixels differ from the actual reviewed current version')}
});
