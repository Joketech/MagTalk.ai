import {expectedSelection} from './qa-fixtures/selection-contract.mjs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {createCanvas,loadImage} from '@napi-rs/canvas';
import {expansionDrafts as allExpansionDrafts,projectForExpansionDraft,expansionMaskIndex} from './public/expansion-data.mjs';
import {paintExpansionCover} from './public/expansion-painter.mjs';
import {expansionComposition,expansionVisibleFields,drawExpansionTypography,drawExpansionMasthead,expansionMastheadBox} from './public/expansion-layouts.mjs';
import {paintMastheadBehindSubject} from './public/subject-masthead-layer.mjs';
import {selectedTemplates,selectionSnapshot} from './public/selected-template-data.mjs';
import {starters} from './public/model.mjs';

const expansionDrafts=allExpansionDrafts.filter(d=>d.number>=102&&d.number<=109);
const root=path.dirname(fileURLToPath(import.meta.url)),W=1080,H=1350;
const fields=['editorial.masthead','editorial.kicker','editorial.issue','hook','description','editorial.coverLines.0.title','brandKit.name','brandKit.website'];
const bodyFields=new Set(['hook','description','editorial.coverLines.0.title']);
const photoPath=src=>path.join(root,'public',src);
const clone=x=>structuredClone(x);
const overlap=(a,b,gap=0)=>a[0]<b[0]+b[2]+gap&&a[0]+a[2]+gap>b[0]&&a[1]<b[1]+b[3]+gap&&a[1]+a[3]+gap>b[1];
const contained=(small,big,pad=0)=>small[0]>=big[0]-pad&&small[1]>=big[1]-pad&&small[0]+small[2]<=big[0]+big[2]+pad&&small[1]+small[3]<=big[1]+big[3]+pad;
const hash=x=>createHash('sha256').update(x).digest('hex');
const canonical=x=>Array.isArray(x)?x.map(canonical):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(key=>[key,canonical(x[key])])):x;
let cachedImages;
async function images(){
 if(!cachedImages)cachedImages=(async()=>{const out=new Map();for(const d of expansionDrafts)for(const src of [d.photo,expansionMaskIndex[d.photo].maskSrc])if(!out.has(src))out.set(src,{i:await loadImage(photoPath(src))});return out})();
 return cachedImages;
}
function render(p,map,scale=.4){
 const canvas=createCanvas(W*scale,H*scale),c=canvas.getContext('2d');c.scale(scale,scale);paintExpansionCover(c,p,{images:map,canvasFactory:createCanvas});return canvas;
}
const pixelHash=canvas=>hash(canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data);
function setAt(object,key,value){const bits=key.split('.');let at=object;for(const part of bits.slice(0,-1))at=at[part];at[bits.at(-1)]=value}
const coverFace=p=>[p.face[0]*W/100,p.face[1]*H/100,p.face[2]*W/100,p.face[3]*H/100];

test('eight new review drafts use eight distinct local AI photographs with accurate source dimensions and natural 4:5 crops',async()=>{
 assert.equal(expansionDrafts.length,8);assert.equal(new Set(expansionDrafts.map(d=>d.id)).size,8);
 const hashes=new Set(),map=await images();
 for(const d of expansionDrafts){
  assert.equal(d.status,'review');assert.equal(d.photo,'/assets/expansion/'+d.id+'-v1.png');
  hashes.add(hash(await fs.readFile(photoPath(d.photo))));
  const photo=map.get(d.photo).i,mask=map.get(expansionMaskIndex[d.photo].maskSrc).i;
  assert.deepEqual([photo.width,photo.height],d.size,d.id);assert.deepEqual([mask.width,mask.height],d.size,d.id+' mask');
  const [x,y,w,h]=d.crop;assert.ok(x>=0&&y>=0&&x+w<=photo.width+1e-7&&y+h<=photo.height+1e-7,d.id+' bounded crop');assert.ok(Math.abs(w/h-W/H)<1e-9,d.id+' natural proportion');
  const p=projectForExpansionDraft(d);assert.deepEqual(p.layers[0].crop,d.crop);assert.deepEqual(p.layers[0].box,[0,0,100,100]);assert.ok(contained(coverFace(p),[0,0,W,H]),d.id+' speaking area remains on cover');
 }
 assert.equal(hashes.size,8,'a repeated photo cannot be counted as another new model photograph');
});

test('the eight approved expansion designs expose exactly eight editable fields and preserve all 101 original selections',()=>{
 const before=hash(JSON.stringify(selectedTemplates)),original=selectedTemplates.filter(s=>s.sourceCollection!=='expansion');
 assert.equal(original.length,101);assert.equal(hash(JSON.stringify(canonical(original))),'7c72543635b2674bfe5c97937a4138877766f7d02704e9d8887607031e47e315','every original selected record and seed project stays unchanged');
 assert.equal(selectedTemplates.length,expectedSelection.total);assert.equal(selectionSnapshot.total,expectedSelection.total);assert.equal(selectionSnapshot.current,54);assert.equal(selectionSnapshot.previous,47);assert.equal(selectionSnapshot.expansion,expectedSelection.expansion);assert.equal(starters.length,expectedSelection.total);
 const arrangements=new Set();
 for(const d of expansionDrafts){
  const p=projectForExpansionDraft(d),composition=expansionComposition(p);
  assert.deepEqual(expansionVisibleFields(p),fields,d.id);assert.deepEqual(Object.keys(d.copy),fields,d.id+' actual copy fields');
  assert.equal(composition.unresolvedBodyFields.length,0,d.id+' no unresolved face collision');
  arrangements.add(JSON.stringify(composition.slots.slice(3,6).map(s=>({box:s.box,font:s.font,weight:s.weight,italic:s.italic,dropCap:s.dropCap,align:s.align}))));
  const selected=selectedTemplates.find(s=>s.id===p.templateId);assert.ok(selected,d.id+' is now a selected gallery entry');assert.equal(selected.sourceCollection,'expansion');assert.equal(selected.sourceId,d.id);assert.equal(selected.sourceNumber,d.number);assert.equal(selected.sourceLabel,'New '+d.number);assert.equal(selected.reviewStatus,'selected');assert.deepEqual(selected.seedProject,p,d.id+' selected seed preserves the reviewed composition');
  assert.equal(starters.some(s=>s.id===p.templateId),true,'approved expansion designs appear in the native gallery');
  assert.equal(/\b(vogue|cartier|glamour)\b/i.test(Object.values(d.copy).join(' ')),false,'reference publication names are not copied');
 }
 assert.equal(arrangements.size,8,'new designs need meaningfully different type arrangements');
 assert.equal(hash(JSON.stringify(selectedTemplates)),before,'building review projects never mutates selected records');
});

test('the oyster shell does not hide masthead letters while the actual human face remains protected',async()=>{
 const map=await images(),d=expansionDrafts.find(d=>d.id==='n109'),mask=map.get(expansionMaskIndex[d.photo].maskSrc).i,c=createCanvas(mask.width,mask.height).getContext('2d');c.drawImage(mask,0,0);
 const alpha=(x,y)=>c.getImageData(x,y,1,1).data[3];
 assert.ok(alpha(250,190)<=5,'upper-left shell is background, not a human foreground cutout');assert.ok(alpha(140,300)<=5,'left shell below the rim must not remove lettering');assert.ok(alpha(480,200)>=250,'the actual face remains fully protected');assert.ok(alpha(450,330)>=250,'upper bodice and clavicle stay in front of the masthead');assert.ok(alpha(400,325)>=250,'the left couture neckline is part of the human foreground');
});

test('all supporting type boxes stay separated from the face, other copy and cover edges',()=>{
 for(const d of expansionDrafts){
  const p=projectForExpansionDraft(d),composition=expansionComposition(p),face=coverFace(p),body=composition.slots.filter(s=>bodyFields.has(s.field));
  assert.deepEqual(expansionMastheadBox(p),[60,112,960,224]);assert.equal(composition.slots[0].minSize,190);
  for(const slot of composition.slots)assert.ok(contained(slot.box,[0,0,W,H]),d.id+' '+slot.field+' is on cover');
  for(const slot of body){assert.ok(contained(slot.box,[60,370,960,908]),d.id+' '+slot.field+' respects masthead and footer bands');assert.equal(overlap(slot.box,face,16),false,d.id+' '+slot.field+' avoids speaking face')}
  for(let i=0;i<composition.slots.length;i++)for(let j=i+1;j<composition.slots.length;j++)assert.equal(overlap(composition.slots[i].box,composition.slots[j].box),false,d.id+' '+composition.slots[i].field+' vs '+composition.slots[j].field);
 }
});

test('actual native canvas glyph bounds stay inside assigned slots, including metadata and footer',()=>{
 for(const d of expansionDrafts){
  const p=projectForExpansionDraft(d),composition=expansionComposition(p),canvas=createCanvas(W,H),c=canvas.getContext('2d'),records=[],fill=c.fillText;
  c.fillText=function(text,x,y,...rest){const m=c.measureText(String(text)),box=[x-m.actualBoundingBoxLeft,y-m.actualBoundingBoxAscent,m.actualBoundingBoxLeft+m.actualBoundingBoxRight,m.actualBoundingBoxAscent+m.actualBoundingBoxDescent];if(box[2]>0&&box[3]>0)records.push({text:String(text),box,font:c.font});return fill.call(c,text,x,y,...rest)};
  drawExpansionTypography(c,p,{skipMasthead:true});
  const slots=composition.slots.filter(s=>s.field!=='editorial.masthead');
  for(const record of records)assert.ok(slots.some(s=>contained(record.box,s.box,3)),d.id+' painted glyphs exceed every assigned slot: '+JSON.stringify(record));
 }
});

test('editing any of the eight copy fields changes real cover pixels in every new draft',async()=>{
 const map=await images(),replacement={ 'editorial.masthead':'ORIGINAL','editorial.kicker':'THE FRESH PERSPECTIVE','editorial.issue':'EDITION 02 / YOUR STORY',hook:'OWN YOUR\nSTORY.',description:'Every detail begins with a new perspective. Let your own ideas lead.','editorial.coverLines.0.title':'CONFIDENCE\nWITH PURPOSE','brandKit.name':'NEW BRAND','brandKit.website':'newbrand.test'};
 for(const d of expansionDrafts){
  const p=projectForExpansionDraft(d),base=pixelHash(render(p,map));
  for(const field of fields){const edited=clone(p);setAt(edited,field,replacement[field]);assert.notEqual(pixelHash(render(edited,map)),base,d.id+' '+field+' must change visible pixels')}
 }
});

test('the lowered masthead preserves real subject pixels and shows beside the silhouette using the original crop',async()=>{
 const map=await images(),report=[];
 for(const d of expansionDrafts){
  const p=projectForExpansionDraft(d),beforeProject=clone(p),person=p.layers[0],photo=map.get(d.photo).i,mask=map.get(expansionMaskIndex[d.photo].maskSrc).i;
  const canvas=createCanvas(W,H),c=canvas.getContext('2d');c.drawImage(photo,...person.crop,0,0,W,H);const before=c.getImageData(0,0,W,H).data.slice();
  const title=createCanvas(W,H),tc=title.getContext('2d');tc.save();tc.beginPath();tc.rect(60,112,960,224);tc.clip();const metrics=drawExpansionMasthead(tc,p);tc.restore();assert.ok(metrics.size>=190);assert.equal(metrics.paintedWidth,960);
  const titlePixels=tc.getImageData(0,0,W,H).data,maskCanvas=createCanvas(W,H),mc=maskCanvas.getContext('2d');mc.drawImage(mask,...person.crop,0,0,W,H);const maskPixels=mc.getImageData(0,0,W,H).data;
  const maskDraws=[];const factory=(w,h)=>{const out=createCanvas(w,h),oc=out.getContext('2d'),draw=oc.drawImage;oc.drawImage=function(image,...args){if(image===mask)maskDraws.push(args);return draw.call(oc,image,...args)};return out};
  assert.equal(paintMastheadBehindSubject(c,p,{images:map,maskIndex:expansionMaskIndex,canvasFactory:factory,box:expansionMastheadBox(p),drawMasthead:drawExpansionMasthead}),true,d.id);
  assert.deepEqual(maskDraws,[[...person.crop,0,0,W,H]],d.id+' exact source crop and unchanged image destination');
  const after=c.getImageData(0,0,W,H).data;let subject=0,background=0,changed=0;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
   const at=(y*W+x)*4;
   if(x<60||x>=1020||y<112||y>=336){for(let ch=0;ch<4;ch++)assert.equal(after[at+ch],before[at+ch],d.id+' changed photo outside title band');continue}
   if(titlePixels[at+3]<241)continue;
   if(maskPixels[at+3]===255){for(let ch=0;ch<4;ch++)assert.equal(after[at+ch],before[at+ch],d.id+' overwrote opaque subject pixel');subject++}
   else if(maskPixels[at+3]===0){background++;if(after[at]!==before[at]||after[at+1]!==before[at+1]||after[at+2]!==before[at+2])changed++}
  }
  assert.ok(subject>100,d.id+' has real foreground overlap');assert.ok(background>100,d.id+' keeps visible masthead beside subject');assert.ok(changed/background>.9,d.id+' visible letters are not lost in a rectangular cutout');assert.deepEqual(p,beforeProject,d.id+' preserves project/photo geometry');
  report.push({id:d.id,opaqueSubjectTitlePixelsPreserved:subject,backgroundTitlePixels:background,backgroundTitlePixelsPainted:changed});
 }
 await fs.mkdir(path.join(root,'work/design-goal'),{recursive:true});await fs.writeFile(path.join(root,'work/design-goal/masthead-pixel-qa.json'),JSON.stringify(report,null,2));
});
