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
import {paintCreative} from './public/render.mjs';
import {maskSourcesForProject} from './public/subject-masthead-layer.mjs';
import {packProject,unpackProject} from './public/project-io.mjs';
import * as contract from './qa-fixtures/selection-contract.mjs';

// Batch 12 was approved by the user in chat on 2026-12-04 ("YES" to all twenty).
// It is not a browser export, so no review-page word edits exist and the reviewed default words are kept.
const root=path.dirname(fileURLToPath(import.meta.url));
const read=async name=>JSON.parse((await fs.readFile(new URL(name,import.meta.url),'utf8')).replace(/^﻿/,''));
const before=await read('./qa-fixtures/expansion-batch-012-baseline.json');// state captured before Batch12 approval
const rawText=await fs.readFile(new URL('./qa-fixtures/expansion-batch-012-approval.json',import.meta.url));
const rawApproval=JSON.parse(rawText.toString('utf8'));
const provenance=await read('./public/assets/expansion/provenance.json');
const chosenIds=Array.from({length:20},(_,index)=>'n'+(220+index)),chosenKeys=chosenIds.map(id=>'expansion:'+id);
const hash=value=>createHash('sha256').update(value).digest('hex');
const canonical=value=>Array.isArray(value)?value.map(canonical):value&&typeof value==='object'?Object.fromEntries(Object.keys(value).sort().map(key=>[key,canonical(value[key])])):value;
const objectHash=value=>hash(JSON.stringify(canonical(value)));
const asset=src=>path.join(root,'public',src);
const pixelHash=canvas=>hash(canvas.getContext('2d').getImageData(0,0,1080,1350).data);
async function imagesFor(project){const images=new Map();for(const src of new Set([...project.layers.map(layer=>layer.src),...maskSourcesForProject(project)]))images.set(src,{i:await loadImage(src.startsWith('data:')?src:asset(src))});return images}
function render(project,images){const canvas=createCanvas(1080,1350),previous=globalThis.OffscreenCanvas;globalThis.OffscreenCanvas=class{constructor(width,height){return createCanvas(width,height)}};try{paintCreative(canvas.getContext('2d'),project,{images});return canvas}finally{if(previous===undefined)delete globalThis.OffscreenCanvas;else globalThis.OffscreenCanvas=previous}}

test('Batch12 chat approval adds exactly all twenty covers, derives225 selected designs and keeps Batch7 and New150 pending',()=>{
 assert.equal(rawApproval.batchNumber,12);assert.equal(rawApproval.batch,'expansion-012');assert.equal(rawApproval.existingSelected,205);assert.equal(rawApproval.goal,500);
 assert.deepEqual(rawApproval.kept.map(row=>row.id),chosenIds);assert.deepEqual(rawApproval.words,{});
 for(const choice of rawApproval.kept){const draft=expansionDrafts.find(row=>row.id===choice.id);assert.equal(draft.name,choice.name);assert.equal(draft.number,choice.number);assert.equal(draft.batch,12)}
 assert.equal(contract.batch12SelectionSession.existingSelected,205);assert.equal(contract.batch12SelectionSession.expectedTotal,225);assert.deepEqual(contract.batch12SelectionSession.expectedAddedIds,chosenIds);
 assert.deepEqual(contract.batch12Captures.map(capture=>[capture.batchNumber,capture.existingSelected,capture.kept.length,capture.finalized]),[[12,205,20,true]]);
 assert.deepEqual(contract.approvedIdsForBatch(12),chosenIds);assert.deepEqual(contract.approvedIdsForBatch(13),[]);assert.deepEqual(contract.approvedIdsForBatch(7),[]);
 assert.equal(contract.expectedSelection.total,225);assert.equal(contract.expectedSelection.current,54);assert.equal(contract.expectedSelection.previous,47);assert.equal(contract.expectedSelection.expansion,124);assert.equal(500-contract.expectedSelection.total,275);
 assert.equal(selectedTemplates.length,225);assert.equal(starters.length,225);assert.equal(selectionSnapshot.total,225);assert.equal(selectionSnapshot.expansion,124);assert.equal(new Set(selectedTemplateKeys).size,225);
 assert.deepEqual(selectedTemplateKeys.slice(205),chosenKeys);assert.deepEqual(starters.map(row=>row.id),selectedTemplateKeys);assert.deepEqual(selectionSnapshot.reviewedExpansionBatches,[4,5,8,9,10,11,12]);
 for(const draft of expansionDrafts.filter(draft=>draft.batch===7))assert.equal(selectedTemplateKeys.includes('expansion:'+draft.id),false);
 assert.equal(selectedTemplateKeys.includes('expansion:n150'),false);
 assert.deepEqual(selectionSnapshot.excluded.filter(row=>row.key.startsWith('expansion:')).map(row=>row.key),['expansion:n145','expansion:n179','expansion:n187']);
 const entry=provenance.approvals.find(row=>row.batch===12);assert.ok(entry);assert.deepEqual(entry.ids,chosenIds);assert.equal(entry.choiceSha256,hash(rawText));assert.equal(entry.preservedEarlierSelections,205);
});

test('Batch12 approval appends after the unchanged205-record prefix',()=>{
 assert.equal(before.selectedRecords.length,205);
 assert.deepEqual(selectedTemplates.slice(0,205),before.selectedRecords);assert.equal(objectHash(selectedTemplates.slice(0,205)),before.selectedRecordHash);
 assert.deepEqual(selectedTemplateKeys.slice(0,205),before.selectedPixels.map(row=>row.id));
});

test('all twenty selected Batch12 seeds equal the live review projects, including New230 V2, and keep their own masks',async()=>{
 // No reviewed-project snapshot was recorded for Batch12; the review page renders projectForExpansionDraft, so the seeds must equal it.
 for(const choice of rawApproval.kept){
  const draft=expansionDrafts.find(row=>row.id===choice.id),record=selectedTemplates.find(row=>row.id==='expansion:'+choice.id);
  assert.ok(draft&&record);assert.equal(record.reviewStatus,'selected');assert.equal(record.sourceId,choice.id);assert.equal(record.sourceNumber,choice.number);assert.equal(record.name,choice.name);assert.equal(record.assets.person,draft.photo);
  const expected=contract.applyCapturedWords(structuredClone(projectForExpansionDraft(draft)),choice.id,contract.batch12Captures[0]);
  assert.deepEqual(expected,projectForExpansionDraft(draft),'empty captured words unexpectedly changed the reviewed project');
  assert.deepEqual(record.seedProject,expected,choice.id+' selected seed differs from the reviewed project');
  const active=createProject(record.id);assert.deepEqual(active,expected);validateProject(active);assert.deepEqual(unpackProject(packProject(active)),expected);
  assert.equal(draft.photo,`/assets/expansion/${choice.id}-${choice.id==='n230'?'v2':'v1'}.png`);assert.equal(active.layers[0].src,draft.photo);
  assert.deepEqual(maskSourcesForProject(active),[draft.maskSrc]);assert.equal(expansionMaskIndex[draft.photo].maskSrc,draft.maskSrc);
  const frozen=structuredClone(record.seedProject);active.hook='An independent later creator edit';assert.deepEqual(record.seedProject,frozen,choice.id+' creator edits leaked into a frozen selection');
 }
 const legacy=expansionDrafts.find(row=>row.id==='n230').previousPhotos.find(photo=>photo.src==='/assets/expansion/n230-v1.png');assert.ok(legacy,'New230 V1 mapping must be preserved');assert.deepEqual(expansionMaskIndex[legacy.src],{maskSrc:legacy.maskSrc,size:legacy.size});
});

test('Batch12 studio covers render identically to their review-page projects',async()=>{
 for(const id of chosenIds){const active=createProject('expansion:'+id),reviewed=projectForExpansionDraft(id);assert.equal(pixelHash(render(active,await imagesFor(active))),pixelHash(render(reviewed,await imagesFor(reviewed))),id+' selected studio pixels differ from the reviewed cover')}
});
