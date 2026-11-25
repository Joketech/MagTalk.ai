import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {createCanvas,loadImage} from '@napi-rs/canvas';
import {selectedTemplates,selectedTemplateKeys,selectionSnapshot} from './public/selected-template-data.mjs';
import {expansionDrafts,projectForExpansionDraft} from './public/expansion-data.mjs';
import {createProject,starters,validateProject} from './public/model.mjs';
import {paintCreative} from './public/render.mjs';
import {paintExpansionCover} from './public/expansion-painter.mjs';
import {maskSourcesForProject} from './public/subject-masthead-layer.mjs';
import {packProject,unpackProject} from './public/project-io.mjs';
import {expectedSelection,batch5Approval,batch5ApprovedIds,batch5ApprovedKeys,applyCapturedWords,approvedIdsForBatch} from './qa-fixtures/selection-contract.mjs';

const root=path.dirname(fileURLToPath(import.meta.url));
const before=JSON.parse(await fs.readFile(new URL('./qa-fixtures/expansion-batch-005-baseline.json',import.meta.url),'utf8'));
const hash=value=>createHash('sha256').update(value).digest('hex');
const canonical=value=>Array.isArray(value)?value.map(canonical):value&&typeof value==='object'?Object.fromEntries(Object.keys(value).sort().map(key=>[key,canonical(value[key])])):value;
const selectedById=new Map(selectedTemplates.map(record=>[record.id,record]));

test('the collection contains exactly the nine exported Batch 5 picks after the immutable earlier 129 selections',()=>{
 assert.equal(batch5Approval.existingSelected,129);assert.equal(batch5ApprovedIds.length,9);
 assert.equal(batch5Approval.existingSelected+batch5ApprovedIds.length,138);
 assert.deepEqual(selectedTemplateKeys.slice(0,138),[...before.selectedPixels.map(record=>record.id),...batch5ApprovedKeys]);
 assert.deepEqual(selectedTemplateKeys,[...before.selectedPixels.slice(0,101).map(record=>record.id),...expectedSelection.expansionIds.map(id=>'expansion:'+id)]);
 assert.deepEqual(starters.map(record=>record.id),selectedTemplateKeys);
 assert.equal(selectedTemplates.length,expectedSelection.total);assert.equal(selectionSnapshot.total,expectedSelection.total);
 assert.equal(selectionSnapshot.current,54);assert.equal(selectionSnapshot.previous,47);assert.equal(selectionSnapshot.expansion,expectedSelection.expansion);
 assert.equal(selectionSnapshot.excluded.length,expectedSelection.excludedCount);
 assert.deepEqual(selectionSnapshot.excluded.filter(record=>record.key.startsWith('expansion:')).map(record=>record.key),expectedSelection.excludedExpansionIds.map(id=>'expansion:'+id));
 assert.deepEqual(selectionSnapshot.reviewedExpansionBatches,expectedSelection.reviewedExpansionBatches);
 assert.equal(hash(JSON.stringify(canonical(selectedTemplates.slice(0,129)))),before.selectedRecordHash,'every earlier record and complete seed remains frozen');
 assert.equal(selectedById.has('expansion:n145'),false,'the unpicked Saffron Atelier must not become public');
 for(const draft of expansionDrafts.filter(draft=>draft.batch===4))assert.equal(selectedById.has('expansion:'+draft.id),approvedIdsForBatch(4).includes(draft.id),'Batch 4 must follow later captured choices: '+draft.id);
});

test('each picked template freezes its captured words and current photo in an independent portable studio project',()=>{
 for(const choice of batch5Approval.kept){
  const draft=expansionDrafts.find(draft=>draft.id===choice.id),entry=selectedById.get('expansion:'+choice.id);
  assert.ok(draft);assert.equal(draft.batch,5);assert.equal(choice.name,draft.name);assert.equal(choice.number,draft.number);
  assert.ok(entry);assert.equal(entry.reviewStatus,'selected');assert.equal(entry.sourceCollection,'expansion');assert.equal(entry.sourceId,choice.id);assert.equal(entry.sourceNumber,choice.number);assert.equal(entry.assets.person,draft.photo);
  const reviewed=applyCapturedWords(projectForExpansionDraft(draft),draft.id),active=createProject(entry.id);
  assert.deepEqual(entry.seedProject,reviewed,'activation changed the reviewed project: '+choice.id);assert.deepEqual(active,reviewed);validateProject(active);assert.deepEqual(unpackProject(packProject(active)),reviewed);
  active.hook='An independent creator edit';assert.deepEqual(entry.seedProject,reviewed,'editing a new project mutates its approved template');
 }
});

test('picked covers retain the complete reviewed native pixels when opened in the studio',{skip:process.platform!=='win32'},async()=>{
 const previous=globalThis.OffscreenCanvas;
 globalThis.OffscreenCanvas=class{constructor(width,height){return createCanvas(width,height)}};
 const images=new Map();
 const pixelHash=canvas=>hash(canvas.getContext('2d').getImageData(0,0,1080,1350).data);
 try{
  for(const id of batch5ApprovedIds){
   const draft=expansionDrafts.find(draft=>draft.id===id),reviewed=applyCapturedWords(projectForExpansionDraft(draft),id),active=createProject('expansion:'+id);
   for(const src of new Set([...reviewed.layers.map(layer=>layer.src),...maskSourcesForProject(reviewed)]))if(!images.has(src))images.set(src,{i:await loadImage(path.join(root,'public',src))});
   const beforeCanvas=createCanvas(1080,1350),afterCanvas=createCanvas(1080,1350);
   paintExpansionCover(beforeCanvas.getContext('2d'),reviewed,{images,canvasFactory:createCanvas});paintCreative(afterCanvas.getContext('2d'),active,{images});
   assert.equal(pixelHash(afterCanvas),pixelHash(beforeCanvas),id+' studio pixels differ from the chosen review artwork');
  }
 }finally{if(previous===undefined)delete globalThis.OffscreenCanvas;else globalThis.OffscreenCanvas=previous}
});
