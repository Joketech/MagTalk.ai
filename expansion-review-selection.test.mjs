import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import vm from 'node:vm';
import {expansionDrafts,projectForExpansionDraft} from './public/expansion-data.mjs';
import {selectedTemplateKeys,selectionSnapshot} from './public/selected-template-data.mjs';
import {batch5ApprovedIds,expectedSelection,approvedIdsForBatch} from './qa-fixtures/selection-contract.mjs';

const source=await fs.readFile(new URL('./public/expansion-review.mjs',import.meta.url),'utf8');
const html=await fs.readFile(new URL('./public/expansion.html',import.meta.url),'utf8');
const ids=[...html.matchAll(/id="([^"]+)"/g)].map(match=>match[1]);
const fields=['editorial.masthead','editorial.kicker','editorial.issue','hook','description','editorial.coverLines.0.title','brandKit.name','brandKit.website'];
const K4='magtalk-kept-expansion-004-v1',K5='magtalk-kept-expansion-005-v1';
const E4='magtalk-expansion-004-edits',E5='magtalk-expansion-005-edits';
const oldKept='[ "n131", "n134", "n136", "n137", "n138" ]';
const oldWords='{ "n131": { "hook": "A preserved creator headline." } }';
function storage(){return new Map([[K4,oldKept],[E4,oldWords],[K5,JSON.stringify(batch5ApprovedIds)],[E5,'{ "n140": { "editorial.masthead": "MY MERLOT" }, "n145": { "hook": "Preserve archived words." } }'],['magtalk-kept-fashion-looks-v1','[ "protected" ]']])}
const flush=async()=>{await new Promise(setImmediate);await new Promise(setImmediate)};
function element(tag='div'){
 return {tag,children:[],dataset:{},attrs:{},className:'',value:'',checked:false,hidden:false,disabled:false,open:false,textContent:'',classList:{toggle(){}},append(...nodes){this.children.push(...nodes)},replaceChildren(...nodes){this.children=[...nodes]},setAttribute(key,value){this.attrs[key]=String(value)},getAttribute(key){return this.attrs[key]},addEventListener(name,callback){(this.listeners??={})[name]=callback},scrollIntoView(){},getContext(){return {setTransform(){}}},showModal(){this.open=true},close(){this.open=false;this.listeners?.close?.()},click(){}};
}
async function boot(batch,map=storage(),snapshot=selectionSnapshot,keys=selectedTemplateKeys){
 const nodes=Object.fromEntries(ids.map(id=>[id,element()]));nodes['kept-panel'].hidden=true;
 let downloaded,filename;
 class TestURL extends URL{static createObjectURL(blob){downloaded=blob;return 'blob:review-test'}static revokeObjectURL(){}}
 class TestImage{set src(value){this.source=value;queueMicrotask(()=>this.onload?.())}get src(){return this.source}}
 const document={getElementById:id=>nodes[id],createTextNode:text=>({textContent:text}),createElement:tag=>{const node=element(tag);if(tag==='a')node.click=()=>filename=node.download;return node}};
 const context={document,expansionDrafts,projectForExpansionDraft,expansionMaskIndex:{},paintExpansionCover(){},expansionVisibleFields:()=>fields,maskSourcesForProject:()=>[],selectionSnapshot:snapshot,selectedTemplateKeys:keys,location:{search:'?batch='+batch,href:'http://fixture/expansion.html?batch='+batch,assign(){}},localStorage:{getItem:key=>map.has(key)?map.get(key):null,setItem:(key,value)=>map.set(key,value)},Image:TestImage,URL:TestURL,URLSearchParams,Blob,Set,Map,Promise,Number,String,Object,Array,Error,JSON,structuredClone,console,window:{scrollTo(){},addEventListener(){}},requestAnimationFrame:callback=>{queueMicrotask(callback);return 1},cancelAnimationFrame(){},setTimeout:(callback,delay)=>delay<500?setTimeout(callback,delay):0,clearTimeout};
 vm.runInNewContext(source.replace(/^import .*;\r?\n/gm,''),context);
 await flush();
 return {nodes,map,cards:()=>nodes['draft-grid'].children.filter(node=>node.dataset.draftId),download:async()=>{nodes['download-kept'].onclick();return {data:JSON.parse(await downloaded.text()),filename}}};
}

test('finalized Batch 5 shows exactly the nine picked covers and preserves every stored choice and word',async()=>{
 const map=storage(),before=[...map],ui=await boot(5,map);
 assert.deepEqual(ui.cards().map(card=>card.dataset.draftId),batch5ApprovedIds);
 assert.equal(ui.cards().some(card=>card.dataset.draftId==='n145'),false);
 assert.equal(ui.nodes['goal-status'].textContent,expectedSelection.total+' selected · 9 designs in this batch (already selected) · '+(500-expectedSelection.total)+' to reach 500');
 assert.match(ui.nodes['batch-footer'].textContent,/already in your selected collection/);
 assert.equal(ui.nodes['kept-count'].textContent,9);
 assert.ok(ui.cards().every(card=>card.children[0].children[0].textContent.startsWith('Design ')));
 assert.ok(ui.cards().every(card=>card.children[2].children[0].children[0].checked));
 const merlot=ui.cards().find(card=>card.dataset.draftId==='n140');
 await merlot.children[2].children[1].onclick();
 const title=ui.nodes['word-fields'].children.map(label=>label.children[1]).find(input=>input.dataset.wordField==='editorial.masthead');
 assert.equal(title.value,'MY MERLOT');assert.equal(ui.nodes['word-fields'].children.length,8);
 ui.nodes['show-kept'].onclick();
 assert.match(ui.nodes['kept-text'].value,/Design 140 — Merlot Equilibrium/);
 assert.equal(ui.nodes['kept-text'].value.includes('145'),false);
 const exported=await ui.download();
 assert.equal(exported.filename,'MagTalk-batch-005-choices.json');
 assert.equal(exported.data.existingSelected,expectedSelection.total);
 assert.deepEqual(exported.data.kept.map(choice=>choice.id),batch5ApprovedIds);
 assert.equal(exported.data.words.n140['editorial.masthead'],'MY MERLOT');
 assert.equal(Object.hasOwn(exported.data.words,'n145'),false,'an archived cover is not offered as a current choice');
 assert.deepEqual([...map],before,'viewing, previewing and exporting must not rewrite any storage entry');
});

test('unfinalized Batch 4 retains ten review covers and its five earlier kept choices',async()=>{
 const map=storage(),before=[...map],ui=await boot(4,map,{...selectionSnapshot,total:138,reviewedExpansionBatches:[5]},selectedTemplateKeys.slice(0,138));
 assert.deepEqual(ui.cards().map(card=>card.dataset.draftId),Array.from({length:10},(_,index)=>'n'+(130+index)));
 assert.equal(ui.nodes['kept-count'].textContent,5);
 assert.match(ui.nodes['goal-status'].textContent,/138 selected · 10 new designs to review · 362 to reach 500/);
 assert.ok(ui.cards().every(card=>card.children[0].children[0].textContent.startsWith('New ')));
 assert.deepEqual(ui.cards().filter(card=>card.children[2].children[0].children[0].checked).map(card=>card.dataset.draftId),['n131','n134','n136','n137','n138']);
 const exported=await ui.download();
 assert.equal(exported.data.batchNumber,4);assert.equal(exported.filename,'MagTalk-batch-004-choices.json');
 assert.equal(exported.data.words.n131.hook,'A preserved creator headline.');
 assert.deepEqual([...map],before,'opening Batch 4 must preserve Batch 5 and legacy data byte for byte');
});

test('a partly selected unfinished batch distinguishes activated covers from remaining review drafts',async()=>{
 const map=storage(),before=[...map];
 const ui=await boot(4,map,{...selectionSnapshot,total:139,reviewedExpansionBatches:[5]},[...selectedTemplateKeys.slice(0,138),'expansion:n130']);
 assert.equal(ui.cards().length,10);
 assert.match(ui.nodes['goal-status'].textContent,/139 selected · 1 selected \+ 9 to review in this batch · 361 to reach 500/);
 assert.equal(ui.cards()[0].children[0].children[0].textContent,'Design 130');
 assert.equal(ui.cards()[1].children[0].children[0].textContent,'New 131');
 assert.match(ui.nodes['batch-footer'].textContent,/remaining designs are available for review/);
 assert.deepEqual([...map],before);
});

test('the current collection finalizes the ten additional Batch 4 picks while New 150 remains available beside nine selected Batch 6 covers',async()=>{
 const map=storage();map.set(K4,JSON.stringify(approvedIdsForBatch(4)));map.set('magtalk-kept-expansion-006-v1',JSON.stringify(approvedIdsForBatch(6)));
 const before=[...map],four=await boot(4,map),six=await boot(6,map);
 assert.equal(selectionSnapshot.total,expectedSelection.total);assert.deepEqual(selectionSnapshot.reviewedExpansionBatches,expectedSelection.reviewedExpansionBatches);
 assert.deepEqual(four.cards().map(card=>card.dataset.draftId),approvedIdsForBatch(4));
 assert.equal(four.nodes['kept-count'].textContent,10);
 assert.ok(four.cards().every(card=>card.children[0].children[0].textContent.startsWith('Design ')));
 assert.ok(four.cards().every(card=>card.children[2].children[0].children[0].checked));
 assert.equal(six.cards().length,10);
 assert.equal(six.cards()[0].dataset.draftId,'n150');
 assert.equal(six.cards()[0].children[0].children[0].textContent,'New 150');
 assert.equal(six.cards()[0].children[2].children[0].children[0].checked,false);
 assert.ok(six.cards().slice(1).every(card=>card.children[0].children[0].textContent.startsWith('Design ')));
 assert.ok(six.cards().slice(1).every(card=>card.children[2].children[0].children[0].checked));
 assert.equal(six.nodes['goal-status'].textContent,expectedSelection.total+' selected · 9 selected + 1 to review in this batch · '+(500-expectedSelection.total)+' to reach 500');
 assert.match(six.nodes['batch-footer'].textContent,/remaining designs are available for review/);
 assert.deepEqual((await six.download()).data.kept.map(choice=>choice.id),approvedIdsForBatch(6));
 assert.deepEqual([...map],before,'opening both current batches and exporting must preserve every captured choice and word');
});
