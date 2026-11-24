import {test} from 'node:test';
import assert from 'node:assert/strict';
import {previousReviewCovers,projectForPreviousReview} from './public/previous-review-data.mjs';
import {previousMastheadBox,previousMastheadStyle,previousTypographySlot,drawPreviousMasthead} from './public/previous-mastheads.mjs';
import {curatedCompositions,drawCuratedTypography} from './public/curated-render.mjs';
import {referenceCompositions,drawReferenceTypography} from './public/reference-render.mjs';
import {editorialCompositions,drawEditorialTypography} from './public/editorial-render.mjs';
import {campaignCompositions,drawCampaignTypography} from './public/campaign-render.mjs';

const sets=[curatedCompositions,referenceCompositions,editorialCompositions,campaignCompositions];
function context(){
 const calls=[],stack=[],target={font:'400 10px serif',fillStyle:'#000000',globalAlpha:1};
 const size=()=>Number(/([\d.]+)px/.exec(target.font)?.[1]||10);
 Object.assign(target,{
  save(){stack.push({...target})},restore(){const state=stack.pop();if(state)for(const key of Object.keys(state))target[key]=state[key]},
  measureText(text){return {width:String(text).length*size()*.52,actualBoundingBoxAscent:size()*.75,actualBoundingBoxDescent:size()*.2}},
  fillText(text,x,y){calls.push({kind:'text',text,font:target.font,color:target.fillStyle,x,y,alpha:target.globalAlpha})},
  translate(...args){calls.push({kind:'translate',args})},scale(...args){calls.push({kind:'scale',args})},
  createLinearGradient(){return {addColorStop(){}}},
 });
 return {calls,c:new Proxy(target,{get(o,key){return key in o?o[key]:()=>{}},set(o,key,value){o[key]=value;return true}})};
}

test('previous mastheads have one lowered full-width bold box without touching any project geometry',()=>{
 assert.equal(previousReviewCovers.length,56);
 for(const record of previousReviewCovers){
  const p=projectForPreviousReview(record);p.editorial.mastheadBehindModel=true;
  const before=structuredClone(p),{c,calls}=context(),metrics=drawPreviousMasthead(c,p);
  assert.deepEqual(metrics.box,[60,112,960,224],record.id);
  assert.ok(metrics.size>=190,record.id+' keeps its large type');
  assert.ok(metrics.ascent+metrics.descent<=224,record.id+' fits the title band');
  assert.ok(metrics.weight>=700,record.id+' uses a bold face');
  assert.equal(calls.filter(call=>call.kind==='text').length,1,record.id+' stays on one complete line');
  assert.equal(calls.find(call=>call.kind==='text').text,record.masthead);
  assert.equal(calls.find(call=>call.kind==='text').alpha,1);
  assert.deepEqual(p,before,record.id+' does not change model position, crop, source or copy');
 }
 const box=previousMastheadBox();box[0]=0;assert.equal(previousMastheadBox()[0],60,'caller cannot change the shared title box');
});

test('each older cover keeps its authored masthead colour, including accent gold and lime',()=>{
 for(const record of previousReviewCovers){
  const p=projectForPreviousReview(record),key=p.editorial.designKey||p.templateId;
  const composition=sets.map(set=>set[key]).find(Boolean),slot=composition?.slots.find(s=>s.field==='editorial.masthead');
  assert.equal(previousMastheadStyle(p).color,p[slot?.color]||p.ink||'#fff8e9',record.id);
 }
 const lime=projectForPreviousReview('reference-monochrome-lime');
 assert.equal(previousMastheadStyle(lime).color,lime.accent);
 const gold=projectForPreviousReview('reference-heirloom-gold');
 assert.equal(previousMastheadStyle(gold).color,gold.accent);
});

test('old mastheads are skipped only for opted-in projects and metadata is moved above the title band',()=>{
 const frozen=JSON.stringify(sets);
 for(const compositions of sets)for(const composition of Object.values(compositions))for(const slot of composition.slots){
  const p={editorial:{mastheadBehindModel:true}};
  if(slot.field==='editorial.masthead')assert.equal(previousTypographySlot(p,slot),null);
  else if(['editorial.kicker','editorial.issue'].includes(slot.field)&&slot.box[1]<336&&slot.box[1]+slot.box[3]>112){
   const changed=previousTypographySlot(p,slot);
   assert.notEqual(changed,slot);assert.equal(changed.box[1],74);
   assert.ok(changed.box[1]+changed.box[3]<112);assert.equal(changed.maxLines,1);
  }else assert.equal(previousTypographySlot(p,slot),slot,'story geometry stays unchanged');
  assert.equal(previousTypographySlot({editorial:{}},slot),slot,'current and saved non-opted-in layouts stay unchanged');
 }
 assert.equal(JSON.stringify(sets),frozen,'source composition tables are not mutated');
});

test('all four typography renderers omit their original masthead when the new pass is enabled',()=>{
 for(const[id,draw]of [['reference-runway',drawCuratedTypography],['reference-paparazzi-focus',drawReferenceTypography],['reference-editorial-145910',drawEditorialTypography],['reference-campaign-130553',drawCampaignTypography]]){
  const p=projectForPreviousReview(id);Object.assign(p,{brand:'',niche:'',hook:'',description:'',cta:''});
  p.brandKit={name:'',website:''};p.editorial={...p.editorial,masthead:'MASTHEAD SENTINEL',mastheadBehindModel:false,kicker:'',issue:'',coverLines:[]};
  const standard=context();draw(standard.c,p,{images:new Map()});assert.ok(standard.calls.some(call=>call.kind==='text'),id+' original pass still draws for existing layouts');
  p.editorial.mastheadBehindModel=true;const revised=context();draw(revised.c,p,{images:new Map()});
  assert.equal(revised.calls.filter(call=>call.kind==='text').length,0,id+' has no duplicate original masthead');
 }
 const untouched=context();assert.equal(drawPreviousMasthead(untouched.c,{editorial:{masthead:'CURRENT'}}),null);assert.equal(untouched.calls.length,0);
});

test('lower mastheads displace only necessary text columns with no new text overlap or footer movement',()=>{
 const overlap=(a,b)=>a[0]<b[0]+b[2]&&a[0]+a[2]>b[0]&&a[1]<b[1]+b[3]&&a[1]+a[3]>b[1];
 const isMetadata=slot=>['editorial.kicker','editorial.issue'].includes(slot.field);
 const isFooter=slot=>['brandKit.name','brandKit.website'].includes(slot.field)||(slot.field==='cta'&&slot.box[1]>=1100);
 const sourceBefore=JSON.stringify(sets);
 for(const record of previousReviewCovers){
  const p=projectForPreviousReview(record),before=structuredClone(p),key=p.editorial.designKey||p.templateId,composition=sets.map(set=>set[key]).find(Boolean);if(!composition)continue;
  p.editorial.mastheadBehindModel=true;
  const resolved=composition.slots.map(old=>({old,next:previousTypographySlot(p,old)})).filter(pair=>pair.next);
  for(const {old,next}of resolved){
   assert.ok(!overlap(next.box,previousMastheadBox()),record.id+' '+old.field+' clears masthead');
   assert.ok(next.box[1]+next.box[3]<=1350,record.id+' '+old.field+' fits cover');
   if(isFooter(old))assert.deepEqual(next,old,record.id+' footer stays fixed');
   if(!isMetadata(old)){
    const typography={...next,box:old.box};assert.deepEqual(typography,old,record.id+' '+old.field+' preserves fonts, size and every non-position property');
    assert.equal(next.box[0],old.box[0]);assert.equal(next.box[2],old.box[2]);assert.equal(next.box[3],old.box[3]);
    assert.ok(next.box[1]>=old.box[1],record.id+' '+old.field+' only moves down when displaced');
   }
  }
  for(let a=0;a<resolved.length;a++)for(let b=a+1;b<resolved.length;b++){
   const first=resolved[a],second=resolved[b];
   if(!overlap(first.old.box,second.old.box))assert.ok(!overlap(first.next.box,second.next.box),record.id+' introduces no new '+first.old.field+'/'+second.old.field+' overlap');
  }
  assert.deepEqual(p.layers,before.layers,record.id+' models and all other image geometry stay fixed');
 }
 assert.equal(JSON.stringify(sets),sourceBefore,'authored composition tables stay unchanged');
});

test('displaced stories keep their column rhythm with twelve-pixel gaps and independent returned boxes',()=>{
 const p=projectForPreviousReview('reference-campaign-130332'),composition=campaignCompositions[p.editorial.designKey];
 const resolved=Object.fromEntries(composition.slots.map(slot=>[slot.field,previousTypographySlot(p,slot)]));
 const first=resolved['editorial.coverLines.0.title'],body=resolved['editorial.coverLines.0.body'],second=resolved['editorial.coverLines.1.title'],secondBody=resolved['editorial.coverLines.1.body'];
 assert.deepEqual(first.box,[805,360,218,75]);assert.equal(body.box[1],first.box[1]+first.box[3]+12);
 assert.equal(second.box[1],body.box[1]+body.box[3]+12);assert.equal(secondBody.box[1],second.box[1]+second.box[3]+12);
 assert.deepEqual(resolved.cta.box,[55,360,350,70],'the high CTA moves independently in its left column');
 const original=composition.slots.find(slot=>slot.field==='editorial.coverLines.0.title');first.box[1]=999;
 assert.equal(previousTypographySlot(p,original).box[1],360,'caller cannot mutate cached slot positions');
});
