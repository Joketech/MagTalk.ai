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
const read=async name=>JSON.parse((await fs.readFile(new URL(name,import.meta.url),'utf8')).replace(/^\uFEFF/,''));
const before=await read('./qa-fixtures/batch11-selection-baseline.json');
const rawApproval=await read('./qa-fixtures/expansion-batch-011-approval.json');
const chosenIds=Array.from({length:20},(_,index)=>'n'+(200+index)),chosenKeys=chosenIds.map(id=>'expansion:'+id);
const repairedIds=['n205','n214','n219'];
const hash=value=>createHash('sha256').update(value).digest('hex');
const canonical=value=>Array.isArray(value)?value.map(canonical):value&&typeof value==='object'?Object.fromEntries(Object.keys(value).sort().map(key=>[key,canonical(value[key])])):value;
const objectHash=value=>hash(JSON.stringify(canonical(value)));
const asset=src=>path.join(root,'public',src);
const pixelHash=canvas=>hash(canvas.getContext('2d').getImageData(0,0,1080,1350).data);
const nativeFontsMatch=()=>process.platform===before.capturedPlatform;
async function imagesFor(project){const images=new Map();for(const src of new Set([...project.layers.map(layer=>layer.src),...maskSourcesForProject(project)]))images.set(src,{i:await loadImage(src.startsWith('data:')?src:asset(src))});return images}
function render(project,images,studio){const canvas=createCanvas(1080,1350),previous=globalThis.OffscreenCanvas;globalThis.OffscreenCanvas=class{constructor(width,height){return createCanvas(width,height)}};try{if(studio)paintCreative(canvas.getContext('2d'),project,{images});else paintExpansionCover(canvas.getContext('2d'),project,{images,canvasFactory:createCanvas});return canvas}finally{if(previous===undefined)delete globalThis.OffscreenCanvas;else globalThis.OffscreenCanvas=previous}}

test('actual Batch11 export approves exactly twenty current covers and derives205 selected designs without promoting pending batches',()=>{
 assert.equal(before.selectedCount,185);assert.equal(before.reviewedProjects.length,20);
 assert.equal(rawApproval.batchNumber,11);assert.equal(rawApproval.batch,'expansion-011');assert.equal(rawApproval.existingSelected,185);assert.equal(rawApproval.goal,500);assert.deepEqual(rawApproval.kept.map(row=>row.id),chosenIds);assert.deepEqual(rawApproval.words,{});
 assert.equal(contract.batch11SelectionSession.existingSelected,185);assert.equal(contract.batch11SelectionSession.expectedTotal,205);assert.deepEqual(contract.batch11SelectionSession.expectedAddedIds,chosenIds);
 assert.deepEqual(contract.batch11Captures.map(capture=>[capture.batchNumber,capture.existingSelected,capture.kept.length,capture.finalized]),[[11,185,20,true]]);
 assert.deepEqual(contract.batch11Captures[0].kept,rawApproval.kept);assert.deepEqual(contract.batch11Captures[0].words,rawApproval.words);assert.deepEqual(contract.batch11Captures[0].reviewedIds,chosenIds);assert.deepEqual(contract.approvedIdsForBatch(11),chosenIds);assert.deepEqual(contract.approvedIdsForBatch(12),Array.from({length:20},(_,i)=>'n'+(220+i)));assert.deepEqual(contract.approvedIdsForBatch(13),[]);
 const throughBatch11=contract.deriveSelectionContract([contract.batch5Approval],[{...contract.selectionSession,captures:contract.sessionCaptures},{...contract.batch8SelectionSession,captures:contract.batch8Captures},{...contract.batch9SelectionSession,captures:contract.batch9Captures},{...contract.batch10SelectionSession,captures:contract.batch10Captures},{...contract.batch11SelectionSession,captures:contract.batch11Captures}]);
 assert.equal(throughBatch11.total,205);assert.equal(throughBatch11.current,54);assert.equal(throughBatch11.previous,47);assert.equal(throughBatch11.expansion,104);assert.equal(500-throughBatch11.total,295);assert.deepEqual(throughBatch11.reviewedExpansionBatches,[4,5,8,9,10,11]);
 assert.equal(selectedTemplates.length,contract.expectedSelection.total);assert.equal(starters.length,contract.expectedSelection.total);assert.equal(selectionSnapshot.total,contract.expectedSelection.total);assert.equal(selectionSnapshot.expansion,contract.expectedSelection.expansion);assert.equal(new Set(selectedTemplateKeys).size,contract.expectedSelection.total);
 assert.deepEqual(selectedTemplateKeys.slice(185,205),chosenKeys);assert.deepEqual(starters.map(row=>row.id),selectedTemplateKeys);assert.deepEqual(selectionSnapshot.reviewedExpansionBatches,contract.expectedSelection.reviewedExpansionBatches);
 assert.deepEqual(contract.approvedIdsForBatch(7),[]);assert.equal(selectionSnapshot.reviewedExpansionBatches.includes(7),false);
 for(const draft of expansionDrafts.filter(draft=>draft.batch===7))assert.equal(selectedTemplateKeys.includes('expansion:'+draft.id),false);
 assert.equal(selectedTemplateKeys.includes('expansion:n150'),false);assert.equal(selectionSnapshot.excluded.some(row=>row.key==='expansion:n150'),false);
 assert.deepEqual(selectionSnapshot.excluded.filter(row=>row.key.startsWith('expansion:')).map(row=>row.key),['expansion:n145','expansion:n179','expansion:n187']);
 const earlier=[{...contract.selectionSession,captures:contract.sessionCaptures},{...contract.batch8SelectionSession,captures:contract.batch8Captures},{...contract.batch9SelectionSession,captures:contract.batch9Captures},{...contract.batch10SelectionSession,captures:contract.batch10Captures}],session={...contract.batch11SelectionSession,captures:contract.batch11Captures};
 const once=contract.deriveSelectionContract([contract.batch5Approval],[...earlier,session]),repeated=contract.deriveSelectionContract([contract.batch5Approval],[...earlier,{...session,captures:[contract.batch11Captures[0],contract.batch11Captures[0]]}]);
 assert.deepEqual(repeated,once);assert.equal(once.total,205);assert.deepEqual(once.sessionAdditions.at(-1),chosenIds);
});

test('Batch11 approval appends after the unchanged185-record prefix and preserves every earlier selected native cover',async t=>{
 assert.equal(before.selectedRecords.length,185);assert.equal(before.selectedPixels.length,185);
 assert.deepEqual(selectedTemplates.slice(0,185),before.selectedRecords);assert.equal(objectHash(selectedTemplates.slice(0,185)),before.selectedRecordHash);assert.deepEqual(selectedTemplateKeys.slice(0,185),before.selectedPixels.map(row=>row.id));
 if(!nativeFontsMatch()){t.diagnostic('Earlier native font pixel hashes are checked on '+before.capturedPlatform+'; the entire selected-record prefix is checked everywhere.');return}
 for(const old of before.selectedPixels){const project=createProject(old.id);assert.equal(pixelHash(render(project,await imagesFor(project),true)),old.pixels,old.id+' earlier selected native pixels changed during Batch11 approval')}
});

test('all twenty selected Batch11 seeds preserve the actual reviewed words, currentV2 repairs and source-specific saved-project masks',()=>{
 for(const choice of rawApproval.kept){
  const draft=expansionDrafts.find(row=>row.id===choice.id),reviewed=before.reviewedProjects.find(row=>row.id===choice.id),record=selectedTemplates.find(row=>row.id==='expansion:'+choice.id);
  assert.ok(draft&&reviewed&&record);assert.equal(draft.batch,11);assert.equal(draft.name,choice.name);assert.equal(draft.number,choice.number);
  assert.equal(record.reviewStatus,'selected');assert.equal(record.sourceCollection,'expansion');assert.equal(record.sourceId,choice.id);assert.equal(record.sourceNumber,choice.number);assert.equal(record.assets.person,reviewed.source);
  const expected=contract.applyCapturedWords(structuredClone(reviewed.project),choice.id,contract.batch11Captures[0]);
  assert.deepEqual(record.seedProject,expected,choice.id+' selected seed differs from the actual reviewed project');assert.equal(objectHash(expected),reviewed.projectSha256,'empty captured words unexpectedly changed the reviewed project');
  const active=createProject(record.id);assert.deepEqual(active,expected);validateProject(active);assert.deepEqual(unpackProject(packProject(active)),expected);
  assert.deepEqual(active.layers[0].crop,reviewed.project.layers[0].crop);assert.deepEqual(active.face,reviewed.project.face);assert.deepEqual(active.layers[0].box,[0,0,100,100]);assert.equal(active.layers[0].src,reviewed.source);assert.deepEqual(maskSourcesForProject(active),[reviewed.mask]);
  assert.equal(reviewed.source,`/assets/expansion/${choice.id}-${repairedIds.includes(choice.id)?'v2':'v1'}.png`);
  const frozen=structuredClone(record.seedProject);active.hook='An independent later creator edit';active.layers[0].crop[0]+=1;assert.deepEqual(record.seedProject,frozen,choice.id+' creator edits leaked into a frozen selection');
 }
});

test('Batch11 selection retains all118 drafts,119 compositions,594 asset versions and exact reviewed pixels including three legacyV1 mappings',async t=>{
 assert.equal(before.expansions.length,118);assert.ok(expansionDrafts.length>=118);assert.equal(Object.keys(before.compositions).length,119);assert.ok(Object.keys(expansionCompositions).length>=119);assert.equal(Object.keys(before.assets).length,594);
 assert.deepEqual(expansionDrafts.slice(0,118).map(draft=>draft.id),before.expansions.map(row=>row.id));assert.ok(expansionDrafts.slice(118).every(draft=>draft.batch>11));
 for(const old of before.expansions)assert.equal(objectHash(expansionDrafts.find(draft=>draft.id===old.id)),old.recordHash,old.id+' reviewed draft changed during promotion');
 for(const [id,sha]of Object.entries(before.compositions))assert.equal(hash(JSON.stringify(expansionCompositions[id])),sha,id+' reviewed layout changed during promotion');
 for(const [src,sha]of Object.entries(before.assets)){const raw=await fs.readFile(asset(src));assert.ok(hash(raw)===sha||(before.textAssetLfHashes?.[src]&&hash(raw.toString('utf8').replace(/\r\n/g,'\n'))===before.textAssetLfHashes[src]),src+' original asset version changed during promotion')}
 for(const id of repairedIds){const draft=expansionDrafts.find(row=>row.id===id),legacy=draft.previousPhotos.find(photo=>photo.src===`/assets/expansion/${id}-v1.png`);assert.ok(legacy);assert.deepEqual(expansionMaskIndex[legacy.src],{maskSrc:legacy.maskSrc,size:legacy.size});assert.equal(draft.photo,`/assets/expansion/${id}-v2.png`);assert.notEqual(expansionMaskIndex[draft.photo].maskSrc,legacy.maskSrc)}
 if(!nativeFontsMatch()){t.diagnostic('Reviewed native font pixel hashes are checked on '+before.capturedPlatform+'; asset, record, layout and version-mapping checks run everywhere.');return}
 for(const old of before.expansions){const project=projectForExpansionDraft(old.id);assert.equal(pixelHash(render(project,await imagesFor(project),false)),old.pixels,old.id+' actual reviewed native pixels changed during selection')}
 for(const id of chosenIds){const reviewed=before.reviewedProjects.find(row=>row.id===id),active=createProject('expansion:'+id);assert.equal(pixelHash(render(active,await imagesFor(active),true)),reviewed.pixels,id+' selected studio pixels differ from the current reviewed cover')}
});
