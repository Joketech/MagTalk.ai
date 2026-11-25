import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

// Approval exports are independent evidence; do not derive expected membership
// from the production catalogue being tested. Add later approval files here.
const promotionManifest=[{file:'expansion-batch-005-approval.json',reviewedIds:Array.from({length:10},(_,index)=>'n'+(140+index))}];
const promotions=await Promise.all(promotionManifest.map(async entry=>({...JSON.parse((await readFile(new URL(entry.file,import.meta.url),'utf8')).replace(/^\uFEFF/,'')),reviewedIds:entry.reviewedIds})));
const originalExpansionIds=Array.from({length:28},(_,index)=>'n'+(102+index));
const approvedExpansionIds=[...originalExpansionIds];
let total=129;
for(const approval of promotions){
 assert.equal(approval.existingSelected,total,'approval must extend the previously captured collection');
 assert.ok(Array.isArray(approval.kept)&&approval.kept.length>0,'use an actual exported kept list');
 for(const {id,number} of approval.kept){assert.match(id,/^n\d+$/);assert.equal(id,'n'+number);assert.ok(approval.reviewedIds.includes(id),'picked ID must belong to its reviewed batch');assert.equal(approvedExpansionIds.includes(id),false,'approval IDs must be unique');approvedExpansionIds.push(id);total++}
}
const excludedExpansionIds=promotions.flatMap(approval=>approval.reviewedIds).filter(id=>!approvedExpansionIds.includes(id));
export const expectedSelection=Object.freeze({total,current:54,previous:47,expansion:approvedExpansionIds.length,expansionIds:Object.freeze(approvedExpansionIds),expansionNumbers:Object.freeze(approvedExpansionIds.map(id=>Number(id.slice(1)))),excludedCount:11+excludedExpansionIds.length,excludedExpansionIds:Object.freeze(excludedExpansionIds),reviewedExpansionBatches:Object.freeze(promotions.map(approval=>approval.batchNumber))});
export const batch5Approval=promotions.find(approval=>approval.batchNumber===5);
export const batch5ApprovedIds=Object.freeze(batch5Approval.kept.map(row=>row.id));
export const batch5ApprovedKeys=Object.freeze(batch5ApprovedIds.map(id=>'expansion:'+id));
const wordLimits={'editorial.masthead':24,'editorial.kicker':100,'editorial.issue':70,hook:150,description:500,'editorial.coverLines.0.title':80,'brandKit.name':70,'brandKit.website':150};
export function applyCapturedWords(project,id,approval=batch5Approval){
 const result=structuredClone(project);
 for(const [field,max] of Object.entries(wordLimits)){
  const value=approval.words?.[id]?.[field];if(typeof value!=='string')continue;
  const parts=field.split('.');let target=result;for(const part of parts.slice(0,-1))target=target[part];target[parts.at(-1)]=value.slice(0,max);
 }
 return result;
}
