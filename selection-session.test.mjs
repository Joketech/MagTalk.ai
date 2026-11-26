import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {createCanvas,loadImage} from '@napi-rs/canvas';
import {selectedTemplates,selectedTemplateKeys,selectionSnapshot} from './public/selected-template-data.mjs';
import {expansionDrafts,projectForExpansionDraft,expansionMaskIndex} from './public/expansion-data.mjs';
import {createProject,starters,validateProject} from './public/model.mjs';
import {paintCreative} from './public/render.mjs';
import {paintExpansionCover} from './public/expansion-painter.mjs';
import {maskSourcesForProject} from './public/subject-masthead-layer.mjs';
import {packProject,unpackProject} from './public/project-io.mjs';
import {expectedSelection,selectionSession,sessionCaptures,sessionAddedIds,sessionAddedKeys,batch5Approval,batch8SelectionSession,batch8Captures,deriveSelectionContract,applyCapturedWords} from './qa-fixtures/selection-contract.mjs';

const root=path.dirname(fileURLToPath(import.meta.url));
const baseline=JSON.parse(await fs.readFile(new URL('./qa-fixtures/tidal-standing-before.json',import.meta.url),'utf8'));
const hash=value=>createHash('sha256').update(value).digest('hex');
const canonical=value=>Array.isArray(value)?value.map(canonical):value&&typeof value==='object'?Object.fromEntries(Object.keys(value).sort().map(key=>[key,canonical(value[key])])):value;
const selectedById=new Map(selectedTemplates.map(record=>[record.id,record]));
const exactIds=[...Array.from({length:10},(_,index)=>'n'+(130+index)),...Array.from({length:9},(_,index)=>'n'+(151+index))];

test('one actual approval session adds exactly nineteen earlier-batch picks after all138 unchanged selections',()=>{
 assert.equal(selectionSession.existingSelected,138);assert.equal(sessionCaptures.length,2);
 assert.deepEqual(sessionCaptures.map(capture=>[capture.batchNumber,capture.existingSelected,capture.kept.length,capture.finalized]),[[4,138,10,true],[6,138,9,false]]);
 assert.ok(sessionCaptures.every(capture=>Object.keys(capture.words).length===0));
 assert.deepEqual(sessionCaptures.flatMap(capture=>capture.kept.map(choice=>choice.id)),exactIds);
 assert.deepEqual(sessionAddedIds,exactIds);assert.deepEqual(selectionSession.expectedAddedIds,exactIds);
 assert.deepEqual(selectedTemplateKeys.slice(0,138),baseline.selectedPixels.map(record=>record.id));
 assert.equal(hash(JSON.stringify(canonical(selectedTemplates.slice(0,138)))),baseline.selectedRecordHash);
 assert.deepEqual(selectedTemplateKeys.slice(138,157),sessionAddedKeys);
 assert.deepEqual(starters.map(record=>record.id),selectedTemplateKeys);
 const historical=deriveSelectionContract([batch5Approval],[{...selectionSession,captures:sessionCaptures}]);assert.equal(historical.total,157);assert.equal(historical.expansion,56);assert.deepEqual(historical.reviewedExpansionBatches,[4,5]);
 assert.equal(selectedTemplates.length,expectedSelection.total);assert.equal(selectionSnapshot.total,expectedSelection.total);assert.equal(selectionSnapshot.expansion,expectedSelection.expansion);
 assert.deepEqual(selectionSnapshot.reviewedExpansionBatches,expectedSelection.reviewedExpansionBatches);
 assert.equal(selectedById.has('expansion:n150'),false);assert.equal(selectedById.has('expansion:n145'),false);
 assert.deepEqual(selectionSession.pendingReviewIds,['n150']);
 assert.equal(selectionSnapshot.excluded.some(record=>record.key==='expansion:n150'),false,'the repaired unpicked cover remains reviewable');
 assert.deepEqual(historical.excludedExpansionIds,['n145']);assert.deepEqual(selectionSnapshot.excluded.filter(record=>record.key.startsWith('expansion:')).map(record=>record.key),expectedSelection.excludedExpansionIds.map(id=>'expansion:'+id));
 assert.equal(500-historical.total,343);const throughBatch8=deriveSelectionContract([batch5Approval],[{...selectionSession,captures:sessionCaptures},{...batch8SelectionSession,captures:batch8Captures}]);assert.equal(throughBatch8.total,166);assert.equal(500-throughBatch8.total,334);
});

test('independent batch exports share one captured base and repeated existing choices cannot inflate the collection',()=>{
 const session={...selectionSession,captures:sessionCaptures};
 const repeated={...session,captures:[{...batch5Approval,existingSelected:138},sessionCaptures[0],sessionCaptures[0],sessionCaptures[1]]};
 assert.deepEqual(deriveSelectionContract([batch5Approval],[repeated]),deriveSelectionContract([batch5Approval],[session]));
 assert.throws(()=>deriveSelectionContract([batch5Approval],[{...session,captures:[sessionCaptures[0],{...sessionCaptures[1],existingSelected:148}]}]),/same capture total/);
 assert.throws(()=>deriveSelectionContract([batch5Approval],[{...session,captures:[{...sessionCaptures[0],kept:[...sessionCaptures[0].kept,sessionCaptures[0].kept[0]]},sessionCaptures[1]]}]),/must not repeat/);
});

test('all nineteen added studio seeds preserve the exact reviewed words, repaired photo versions and current source masks',()=>{
 const revisions={n130:2,n131:1,n132:2,n133:2,n134:1,n135:3,n136:1,n137:1,n138:1,n139:2,n151:1,n152:1,n153:1,n154:1,n155:1,n156:1,n157:1,n158:1,n159:1};
 for(const capture of sessionCaptures)for(const choice of capture.kept){
  const draft=expansionDrafts.find(draft=>draft.id===choice.id),record=selectedById.get('expansion:'+choice.id);
  assert.ok(draft);assert.equal(draft.batch,capture.batchNumber);assert.equal(draft.name,choice.name);assert.equal(draft.number,choice.number);
  assert.equal(draft.photo,'/assets/expansion/'+choice.id+'-v'+revisions[choice.id]+'.png');
  assert.ok(record);assert.equal(record.reviewStatus,'selected');assert.equal(record.sourceCollection,'expansion');assert.equal(record.sourceId,choice.id);assert.equal(record.sourceNumber,choice.number);assert.equal(record.assets.person,draft.photo);
  const reviewed=applyCapturedWords(projectForExpansionDraft(draft),draft.id,capture),active=createProject(record.id);
  assert.deepEqual(record.seedProject,reviewed,choice.id+' changed during activation');assert.deepEqual(active,reviewed);validateProject(active);assert.deepEqual(unpackProject(packProject(active)),reviewed);
  const maskVersion=choice.id==='n151'||choice.id==='n157'?2:revisions[choice.id];
  assert.deepEqual(expansionMaskIndex[draft.photo],{maskSrc:'/assets/expansion/masks/'+choice.id+'-v'+maskVersion+'.png',size:draft.size});
  assert.deepEqual(maskSourcesForProject(active),[expansionMaskIndex[draft.photo].maskSrc]);
  active.hook='A separate creator edit';active.layers[0].crop[0]+=1;
  assert.deepEqual(record.seedProject,reviewed,choice.id+' creator edits mutate the approved seed');
 }
});

test('all nineteen newly picked covers keep the complete reviewed native pixels when opened in the studio',{skip:process.platform!=='win32'},async()=>{
 const previous=globalThis.OffscreenCanvas,images=new Map();
 globalThis.OffscreenCanvas=class{constructor(width,height){return createCanvas(width,height)}};
 const pixelHash=canvas=>hash(canvas.getContext('2d').getImageData(0,0,1080,1350).data);
 try{
  for(const id of exactIds){
   const reviewed=applyCapturedWords(projectForExpansionDraft(id),id),active=createProject('expansion:'+id);
   for(const src of new Set([...reviewed.layers.map(layer=>layer.src),...maskSourcesForProject(reviewed)]))if(!images.has(src))images.set(src,{i:await loadImage(path.join(root,'public',src))});
   const draftCanvas=createCanvas(1080,1350),studioCanvas=createCanvas(1080,1350);
   paintExpansionCover(draftCanvas.getContext('2d'),reviewed,{images,canvasFactory:createCanvas});paintCreative(studioCanvas.getContext('2d'),active,{images});
   assert.equal(pixelHash(studioCanvas),pixelHash(draftCanvas),id+' studio artwork differs from the actual reviewed cover');
  }
 }finally{if(previous===undefined)delete globalThis.OffscreenCanvas;else globalThis.OffscreenCanvas=previous}
});
