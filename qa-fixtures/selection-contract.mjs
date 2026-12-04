import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const read=async name=>JSON.parse((await readFile(new URL(name,import.meta.url),'utf8')).replace(/^\uFEFF/,''));
const reviewedIdsForBatch=batch=>{
 const start=batch===1?102:batch>=11?200+(batch-11)*20:110+(batch-2)*10;
 const count=batch===1?8:batch>=11?20:10;
 return Array.from({length:count},(_,index)=>'n'+(start+index));
};
export const batch5Approval={...await read('expansion-batch-005-approval.json'),reviewedIds:reviewedIdsForBatch(5),finalized:true};
export const selectionSession=await read('selection-session-004-006.json');
export const sessionCaptures=await Promise.all(selectionSession.captures.map(async entry=>{
 const capture=await read(entry.file);assert.equal(capture.batchNumber,entry.batchNumber,'capture file must match its manifest batch');
 assert.ok(Array.isArray(entry.reviewedIds)&&entry.reviewedIds.length>0,'a capture manifest must identify the reviewed IDs');
 assert.equal(new Set(entry.reviewedIds).size,entry.reviewedIds.length,'reviewed IDs must be unique');
 return {...capture,reviewedIds:[...entry.reviewedIds],finalized:entry.finalized===true};
}));

// Captured exports are independent evidence. A session's exports share one
// pre-promotion total, and existing picks remain immutable when checked again.
export function deriveSelectionContract(history,sessions){
 const expansionIds=Array.from({length:28},(_,index)=>'n'+(102+index)),selected=new Set(expansionIds),finalized=new Set(),reviewedFinalIds=new Set();
 let total=129;
 function apply(capture){
  assert.ok(Array.isArray(capture.kept)&&capture.kept.length>0,'use an actual exported kept list');
  const local=new Set();
  for(const {id,number}of capture.kept){assert.match(id,/^n\d+$/);assert.equal(id,'n'+number);assert.ok(capture.reviewedIds.includes(id),'picked ID must belong to its reviewed batch');assert.equal(local.has(id),false,'one capture must not repeat IDs');local.add(id);if(!selected.has(id)){selected.add(id);expansionIds.push(id);total++}}
  if(capture.finalized){finalized.add(capture.batchNumber);for(const id of capture.reviewedIds)reviewedFinalIds.add(id)}
 }
 for(const approval of history){assert.equal(approval.existingSelected,total,'historical approval must extend its captured total');apply(approval)}
 const sessionAdditions=[];
 for(const session of sessions){
  assert.equal(session.existingSelected,total,'a new session must start at its captured collection total');
  const start=expansionIds.length;
  for(const capture of session.captures){assert.equal(capture.existingSelected,session.existingSelected,'all exports in one session must share the same capture total');apply(capture)}
  const additions=expansionIds.slice(start);if(session.expectedAddedIds)assert.deepEqual(additions,session.expectedAddedIds,'session additions must match the captured order');if(session.expectedTotal!==undefined)assert.equal(total,session.expectedTotal);
  sessionAdditions.push(additions);
 }
 const excludedExpansionIds=[...reviewedFinalIds].filter(id=>!selected.has(id));
 return {total,current:54,previous:47,expansion:expansionIds.length,expansionIds,expansionNumbers:expansionIds.map(id=>Number(id.slice(1))),excludedCount:11+excludedExpansionIds.length,excludedExpansionIds,reviewedExpansionBatches:[...finalized].sort((a,b)=>a-b),sessionAdditions};
}
export const batch8SelectionSession=await read('selection-session-008.json');
export const batch8Captures=await Promise.all(batch8SelectionSession.captures.map(async entry=>{
 const capture=await read(entry.file);assert.equal(capture.batchNumber,entry.batchNumber);
 return {...capture,reviewedIds:[...entry.reviewedIds],finalized:entry.finalized===true};
}));
export const batch9SelectionSession=await read('selection-session-009.json');
export const batch9Captures=await Promise.all(batch9SelectionSession.captures.map(async entry=>{
 const capture=await read(entry.file);assert.equal(capture.batchNumber,entry.batchNumber);
 return {...capture,reviewedIds:[...entry.reviewedIds],finalized:entry.finalized===true};
}));
export const batch10SelectionSession=await read('selection-session-010.json');
export const batch10Captures=await Promise.all(batch10SelectionSession.captures.map(async entry=>{
 const capture=await read(entry.file);assert.equal(capture.batchNumber,entry.batchNumber);
 return {...capture,reviewedIds:[...entry.reviewedIds],finalized:entry.finalized===true};
}));
export const batch11SelectionSession=await read('selection-session-011.json');
export const batch11Captures=await Promise.all(batch11SelectionSession.captures.map(async entry=>{
 const capture=await read(entry.file);assert.equal(capture.batchNumber,entry.batchNumber);
 return {...capture,reviewedIds:[...entry.reviewedIds],finalized:entry.finalized===true};
}));
export const batch12SelectionSession=await read('selection-session-012.json');
export const batch12Captures=await Promise.all(batch12SelectionSession.captures.map(async entry=>{
 const capture=await read(entry.file);assert.equal(capture.batchNumber,entry.batchNumber);
 return {...capture,reviewedIds:[...entry.reviewedIds],finalized:entry.finalized===true};
}));
const derived=deriveSelectionContract([batch5Approval],[{...selectionSession,captures:sessionCaptures},{...batch8SelectionSession,captures:batch8Captures},{...batch9SelectionSession,captures:batch9Captures},{...batch10SelectionSession,captures:batch10Captures},{...batch11SelectionSession,captures:batch11Captures},{...batch12SelectionSession,captures:batch12Captures}]);
export const expectedSelection=Object.freeze(derived);
export const sessionAddedIds=Object.freeze(derived.sessionAdditions[0]);
export const sessionAddedKeys=Object.freeze(sessionAddedIds.map(id=>'expansion:'+id));
export const batch5ApprovedIds=Object.freeze(batch5Approval.kept.map(row=>row.id));
export const batch5ApprovedKeys=Object.freeze(batch5ApprovedIds.map(id=>'expansion:'+id));
export const approvedIdsForBatch=batch=>reviewedIdsForBatch(batch).filter(id=>derived.expansionIds.includes(id));
export const approvalForId=id=>[...sessionCaptures,batch5Approval,...batch8Captures,...batch9Captures,...batch10Captures,...batch11Captures,...batch12Captures].find(approval=>approval.kept.some(choice=>choice.id===id));
const wordLimits={'editorial.masthead':24,'editorial.kicker':100,'editorial.issue':70,hook:150,description:500,'editorial.coverLines.0.title':80,'brandKit.name':70,'brandKit.website':150};
export function applyCapturedWords(project,id,approval=approvalForId(id)||batch5Approval){
 const result=structuredClone(project);
 for(const [field,max] of Object.entries(wordLimits)){
  const value=approval.words?.[id]?.[field];if(typeof value!=='string')continue;
  const parts=field.split('.');let target=result;for(const part of parts.slice(0,-1))target=target[part];target[parts.at(-1)]=value.slice(0,max);
 }
 return result;
}
