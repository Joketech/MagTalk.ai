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
import {expectedSelection,approvedIdsForBatch,selectionSession,sessionCaptures,batch5Approval,batch8SelectionSession,batch8Captures,batch9SelectionSession,batch9Captures,batch11Captures,deriveSelectionContract,applyCapturedWords} from './qa-fixtures/selection-contract.mjs';

const root=path.dirname(fileURLToPath(import.meta.url)),W=1080,H=1350,asset=src=>path.join(root,'public',src);
const readJson=async url=>JSON.parse((await fs.readFile(url,'utf8')).replace(/^\uFEFF/,''));
const before=await readJson(new URL('./qa-fixtures/expansion-batch-009-selection-before.json',import.meta.url));
const rawApproval=await readJson(new URL('./qa-fixtures/expansion-batch-009-approval.json',import.meta.url));
const chosenIds=['n180','n181','n182','n183','n184','n185','n186','n188','n189'],chosenKeys=chosenIds.map(id=>'expansion:'+id),reviewedIds=Array.from({length:10},(_,index)=>'n'+(180+index));
const hash=value=>createHash('sha256').update(value).digest('hex');
const canonical=value=>Array.isArray(value)?value.map(canonical):value&&typeof value==='object'?Object.fromEntries(Object.keys(value).sort().map(key=>[key,canonical(value[key])])):value;
const pixelHash=canvas=>hash(canvas.getContext('2d').getImageData(0,0,W,H).data);
const prefixHash=()=>hash(JSON.stringify(canonical(selectedTemplates.slice(0,166))));
async function imagesFor(project){const images=new Map();for(const src of new Set([...project.layers.map(layer=>layer.src),...maskSourcesForProject(project)]))images.set(src,{i:await loadImage(src.startsWith('data:')?src:asset(src))});return images}
function render(project,images,studio){const canvas=createCanvas(W,H),prior=globalThis.OffscreenCanvas;globalThis.OffscreenCanvas=class{constructor(width,height){return createCanvas(width,height)}};try{if(studio)paintCreative(canvas.getContext('2d'),project,{images});else paintExpansionCover(canvas.getContext('2d'),project,{images,canvasFactory:createCanvas});return canvas}finally{if(prior===undefined)delete globalThis.OffscreenCanvas;else globalThis.OffscreenCanvas=prior}}

test('the actual Batch9 export promotes exactly nine chosen covers after the immutable166 selected prefix',()=>{
 assert.equal(before.selectedCount,166);assert.equal(before.selectedPixels.length,166);
 assert.equal(batch9SelectionSession.existingSelected,166);assert.equal(batch9SelectionSession.expectedTotal,175);assert.deepEqual(batch9SelectionSession.expectedAddedIds,chosenIds);
 assert.equal(rawApproval.batchNumber,9);assert.equal(rawApproval.existingSelected,166);assert.equal(rawApproval.goal,500);assert.deepEqual(rawApproval.kept.map(row=>row.id),chosenIds);
 assert.deepEqual(batch9Captures.map(capture=>[capture.batchNumber,capture.existingSelected,capture.kept.length,capture.finalized]),[[9,166,9,true]]);
 assert.deepEqual(batch9Captures[0].reviewedIds,reviewedIds);assert.deepEqual(batch9Captures[0].words,rawApproval.words);assert.deepEqual(batch9Captures[0].kept,rawApproval.kept);
 assert.deepEqual(approvedIdsForBatch(8),Array.from({length:9},(_,index)=>'n'+(170+index)));assert.deepEqual(approvedIdsForBatch(9),chosenIds);assert.deepEqual(approvedIdsForBatch(10),Array.from({length:10},(_,index)=>'n'+(190+index)));assert.deepEqual(approvedIdsForBatch(11),batch11Captures.flatMap(capture=>capture.kept.map(row=>row.id)));assert.deepEqual(approvedIdsForBatch(12),Array.from({length:20},(_,i)=>'n'+(220+i)));assert.deepEqual(approvedIdsForBatch(13),[]);
 assert.equal(expectedSelection.current,54);assert.equal(expectedSelection.previous,47);const throughBatch9=deriveSelectionContract([batch5Approval],[{...selectionSession,captures:sessionCaptures},{...batch8SelectionSession,captures:batch8Captures},{...batch9SelectionSession,captures:batch9Captures}]);assert.equal(throughBatch9.total,175);assert.equal(throughBatch9.expansion,74);assert.equal(500-throughBatch9.total,325);
 assert.equal(selectedTemplates.length,expectedSelection.total);assert.equal(starters.length,expectedSelection.total);assert.equal(selectionSnapshot.total,expectedSelection.total);assert.equal(selectionSnapshot.expansion,expectedSelection.expansion);
 assert.deepEqual(selectedTemplateKeys.slice(0,166),before.selectedPixels.map(row=>row.id));assert.equal(prefixHash(),before.selectedRecordHash);assert.deepEqual(selectedTemplateKeys.slice(166,175),chosenKeys);assert.deepEqual(starters.map(row=>row.id),selectedTemplateKeys);
 assert.deepEqual(selectionSnapshot.reviewedExpansionBatches,expectedSelection.reviewedExpansionBatches);assert.ok(selectionSnapshot.reviewedExpansionBatches.includes(9));assert.equal(new Set(selectedTemplateKeys).size,expectedSelection.total);
 assert.deepEqual(selectionSnapshot.excluded.filter(row=>row.key.startsWith('expansion:')).map(row=>row.key),['expansion:n145','expansion:n179','expansion:n187']);
 assert.equal(selectedTemplateKeys.includes('expansion:n150'),false);assert.equal(selectionSnapshot.excluded.some(row=>row.key==='expansion:n150'),false);
});

test('all nine new selected studio seeds retain the exact captured words, source geometry and current source masks',()=>{
 for(const choice of rawApproval.kept){
  const draft=expansionDrafts.find(row=>row.id===choice.id),record=selectedTemplates.find(row=>row.id==='expansion:'+choice.id);
  assert.ok(draft&&record);assert.equal(draft.batch,9);assert.equal(draft.number,choice.number);assert.equal(draft.name,choice.name);assert.equal(record.reviewStatus,'selected');assert.equal(record.sourceCollection,'expansion');assert.equal(record.sourceId,choice.id);assert.equal(record.sourceNumber,choice.number);assert.equal(record.assets.person,draft.photo);
  const reviewed=applyCapturedWords(projectForExpansionDraft(draft),draft.id,batch9Captures[0]),active=createProject(record.id),originalSeed=structuredClone(record.seedProject);
  assert.deepEqual(record.seedProject,reviewed,choice.id+' differs from the actual reviewed cover');assert.deepEqual(active,reviewed);validateProject(active);assert.deepEqual(unpackProject(packProject(active)),reviewed);
  assert.deepEqual(maskSourcesForProject(active),[expansionMaskIndex[draft.photo].maskSrc]);assert.deepEqual(active.layers[0].crop,draft.crop);assert.deepEqual(active.layers[0].box,[0,0,100,100]);assert.equal(active.layers[0].src,draft.photo);
  active.hook='A later independent creator edit';active.layers[0].crop[0]+=1;assert.deepEqual(record.seedProject,originalSeed,choice.id+' creator mutation leaked into selected seed');
 }
});

test('selection preserves all88 historical draft records,89 compositions and489 source asset versions as later batches append',async()=>{
 assert.equal(before.expansions.length,88);assert.ok(expansionDrafts.length>=88);assert.equal(Object.keys(before.compositions).length,89);assert.ok(Object.keys(expansionCompositions).length>=89);assert.equal(Object.keys(before.assets).length,489);
 assert.deepEqual(expansionDrafts.slice(0,88).map(row=>row.id),before.expansions.map(row=>row.id));assert.ok(expansionDrafts.slice(88).every(row=>row.batch>9));assert.deepEqual(expansionDrafts.filter(row=>row.batch===9).map(row=>row.id),reviewedIds);
 for(const previous of before.expansions){const draft=expansionDrafts.find(row=>row.id===previous.id);assert.ok(draft);assert.equal(hash(JSON.stringify(canonical(draft))),previous.recordHash,previous.id+' reviewed source or words changed during selection')}
 for(const [key,expected]of Object.entries(before.compositions))assert.equal(hash(JSON.stringify(expansionCompositions[key])),expected,key+' reviewed composition changed during selection');
 for(const [src,expected]of Object.entries(before.assets)){const actual=hash(await fs.readFile(asset(src))),lfExpected=before.textAssetLfHashes?.[src];assert.ok(actual===expected||(lfExpected&&actual===lfExpected),src+' existing source bytes changed during selection')}
 const rejected=expansionDrafts.find(row=>row.id==='n187'),legacy=projectForExpansionDraft(rejected);assert.equal(rejected.name,'Orchid Afloat');assert.equal(rejected.status,'review');assert.equal(selectedTemplateKeys.includes('expansion:n187'),false);assert.equal(starters.some(row=>row.id==='expansion:n187'),false);
 validateProject(legacy);assert.deepEqual(unpackProject(packProject(legacy)),legacy);assert.deepEqual(maskSourcesForProject(legacy),[expansionMaskIndex[rejected.photo].maskSrc]);assert.ok((await fs.stat(asset(rejected.photo))).size>0);
});

test('repeated saved Batch9 choices cannot inflate counts or silently promote the rejected cover',()=>{
 const earlier=[{...selectionSession,captures:sessionCaptures},{...batch8SelectionSession,captures:batch8Captures}],session={...batch9SelectionSession,captures:batch9Captures};
 const once=deriveSelectionContract([batch5Approval],[...earlier,session]),twice=deriveSelectionContract([batch5Approval],[...earlier,{...session,captures:[batch9Captures[0],batch9Captures[0]]}]);
 assert.deepEqual(twice,once);assert.equal(once.total,175);assert.deepEqual(once.sessionAdditions.at(-1),chosenIds);assert.deepEqual(once.excludedExpansionIds,['n145','n179','n187']);
 assert.throws(()=>deriveSelectionContract([batch5Approval],[...earlier,{...session,captures:[{...batch9Captures[0],existingSelected:175}]}]),/same capture total/);
 assert.throws(()=>deriveSelectionContract([batch5Approval],[...earlier,{...session,captures:[{...batch9Captures[0],kept:[...batch9Captures[0].kept,{id:'n187',number:187,name:'Orchid Afloat'}]}]}]),/captured order/);
});

test('all166 previous selected covers and88 reviewed native covers retain their full pixels and the nine chosen studio covers match their review',async t=>{
 if(process.platform!=='win32'){t.diagnostic('Native Windows font hashes are checked on Windows; source, record and selection assertions run everywhere.');return}
 for(const previous of before.selectedPixels){const project=createProject(previous.id),images=await imagesFor(project);assert.equal(pixelHash(render(project,images,true)),previous.pixels,previous.id+' previous selected pixels changed')}
 for(const previous of before.expansions){const project=projectForExpansionDraft(previous.id),images=await imagesFor(project);assert.equal(pixelHash(render(project,images,false)),previous.pixels,previous.id+' reviewed native pixels changed')}
 for(const id of chosenIds){const previous=before.expansions.find(row=>row.id===id),project=createProject('expansion:'+id),images=await imagesFor(project);assert.equal(pixelHash(render(project,images,true)),previous.pixels,id+' activation changed the actual reviewed pixels')}
});
