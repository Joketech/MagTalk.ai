import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {createCanvas,loadImage} from '@napi-rs/canvas';
import {expansionDrafts,projectForExpansionDraft,expansionMaskIndex} from './public/expansion-data.mjs';
import {expansionCompositions,expansionComposition,expansionVisibleFields,drawExpansionTypography,drawExpansionMasthead,expansionMastheadBox} from './public/expansion-layouts.mjs';
import {paintExpansionCover} from './public/expansion-painter.mjs';
import {paintCreative} from './public/render.mjs';
import {paintMastheadBehindSubject,maskSourcesForProject,retainPortablePortraitMask} from './public/subject-masthead-layer.mjs';
import {selectedTemplates,selectedTemplateKeys,selectionSnapshot} from './public/selected-template-data.mjs';
import {starters,createProject,validateProject} from './public/model.mjs';
import {packProject,unpackProject} from './public/project-io.mjs';
import {sampleDimensions} from './public/catalogue.mjs';
import {approvedIdsForBatch,expectedSelection,batch11Captures} from './qa-fixtures/selection-contract.mjs';

const root=path.dirname(fileURLToPath(import.meta.url)),W=1080,H=1350;
const drafts=expansionDrafts.filter(d=>d.batch===12),asset=src=>path.join(root,'public',src);
const hash=value=>createHash('sha256').update(value).digest('hex');
const readJson=async file=>JSON.parse((await fs.readFile(file,'utf8')).replace(/^\uFEFF/,''));
const baseline=await readJson(new URL('./qa-fixtures/expansion-batch-012-baseline.json',import.meta.url));
const generationMetadata=await readJson(new URL('./qa-fixtures/expansion-batch-012-generation.json',import.meta.url));
const canonical=value=>Array.isArray(value)?value.map(canonical):value&&typeof value==='object'?Object.fromEntries(Object.keys(value).sort().map(key=>[key,canonical(value[key])])):value;
const fields=['editorial.masthead','editorial.kicker','editorial.issue','hook','description','editorial.coverLines.0.title','brandKit.name','brandKit.website'];
const bodyFields=new Set(['hook','description','editorial.coverLines.0.title']);
const contained=(a,b,pad=0)=>a[0]>=b[0]-pad&&a[1]>=b[1]-pad&&a[0]+a[2]<=b[0]+b[2]+pad&&a[1]+a[3]<=b[1]+b[3]+pad;
const overlap=(a,b,gap=0)=>a[0]<b[0]+b[2]+gap&&a[0]+a[2]+gap>b[0]&&a[1]<b[1]+b[3]+gap&&a[1]+a[3]+gap>b[1];
const faceBox=p=>p.face.map((value,index)=>value*(index%2?H:W)/100);
const pixels=canvas=>canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data;
const pixelHash=canvas=>hash(pixels(canvas));
const cache=new Map();
async function imagesForNew(){for(const d of drafts)for(const src of [d.photo,expansionMaskIndex[d.photo].maskSrc])if(!cache.has(src))cache.set(src,{i:await loadImage(asset(src))});return cache}
async function imagesForProject(project){const images=new Map();for(const src of new Set([...project.layers.map(layer=>layer.src),...maskSourcesForProject(project)]))images.set(src,{i:await loadImage(src.startsWith('data:')?src:asset(src))});return images}
function render(project,images,scale=.4,studio=false){const canvas=createCanvas(W*scale,H*scale),context=canvas.getContext('2d'),previous=globalThis.OffscreenCanvas;context.scale(scale,scale);globalThis.OffscreenCanvas=class{constructor(width,height){return createCanvas(width,height)}};try{if(studio)paintCreative(context,project,{images});else paintExpansionCover(context,project,{images,canvasFactory:createCanvas});return canvas}finally{if(previous===undefined)delete globalThis.OffscreenCanvas;else globalThis.OffscreenCanvas=previous}}
function setAt(project,key,value){const parts=key.split('.');let target=project;for(const part of parts.slice(0,-1))target=target[part];target[parts.at(-1)]=value}
function textRecords(project){const context=createCanvas(W,H).getContext('2d'),records=[],fill=context.fillText;context.fillText=function(value,x,y,...rest){const metric=context.measureText(String(value));records.push({text:String(value),box:[x-metric.actualBoundingBoxLeft,y-metric.actualBoundingBoxAscent,metric.actualBoundingBoxLeft+metric.actualBoundingBoxRight,metric.actualBoundingBoxAscent+metric.actualBoundingBoxDescent]});return fill.call(context,value,x,y,...rest)};drawExpansionTypography(context,project,{skipMasthead:true});return records}

test('batch twelve activates all twenty approved picks while preserving all205 prior selected records,118 earlier drafts and119 native arrangements',()=>{
 assert.equal(baseline.selectedCount,205);assert.equal(baseline.selectedPixels.length,205);assert.equal(baseline.expansions.length,118);
 assert.equal(selectedTemplates.length,225);assert.equal(selectedTemplates.length,expectedSelection.total);assert.equal(selectionSnapshot.total,225);assert.equal(starters.length,225);assert.deepEqual(selectedTemplateKeys.slice(205),Array.from({length:20},(_,i)=>'expansion:n'+(220+i)));
 assert.equal(hash(JSON.stringify(canonical(selectedTemplates.slice(0,205)))),baseline.selectedRecordHash,'an existing selected record changed');
 assert.deepEqual(selectedTemplateKeys.slice(0,205),baseline.selectedPixels.map(row=>row.id),'all205 prior selected keys and order must remain frozen');
 assert.deepEqual(approvedIdsForBatch(6),Array.from({length:9},(_,i)=>'n'+(151+i)));assert.deepEqual(approvedIdsForBatch(7),[]);
 assert.deepEqual(approvedIdsForBatch(8),Array.from({length:9},(_,i)=>'n'+(170+i)));
 assert.deepEqual(approvedIdsForBatch(9),['n180','n181','n182','n183','n184','n185','n186','n188','n189']);
 assert.deepEqual(approvedIdsForBatch(10),Array.from({length:10},(_,i)=>'n'+(190+i)));assert.deepEqual(approvedIdsForBatch(11),batch11Captures.flatMap(capture=>capture.kept.map(row=>row.id)));assert.deepEqual(approvedIdsForBatch(12),Array.from({length:20},(_,i)=>'n'+(220+i)));assert.deepEqual(approvedIdsForBatch(13),[]);
 assert.deepEqual(drafts.map(d=>d.id),Array.from({length:20},(_,i)=>'n'+(220+i)));assert.ok(expansionDrafts.length>=138);assert.ok(expansionDrafts.slice(138).every(d=>d.batch>12));
 for(const draft of drafts){assert.equal(draft.status,'review');assert.equal(selectedTemplateKeys.includes('expansion:'+draft.id),true);assert.equal(starters.some(row=>row.id==='expansion:'+draft.id),true)}
 for(const before of baseline.expansions){const current=expansionDrafts.find(d=>d.id===before.id);assert.ok(current);assert.equal(hash(JSON.stringify(canonical(current))),before.recordHash,before.id+' earlier draft changed')}
 assert.equal(Object.keys(baseline.compositions).length,119);assert.ok(Object.keys(expansionCompositions).length>=139);
 for(const [id,expected]of Object.entries(baseline.compositions))assert.equal(hash(JSON.stringify(expansionCompositions[id])),expected,id+' earlier composition changed');
 assert.deepEqual(selectionSnapshot.reviewedExpansionBatches,expectedSelection.reviewedExpansionBatches);assert.ok(selectionSnapshot.reviewedExpansionBatches.includes(11));assert.equal(selectionSnapshot.reviewedExpansionBatches.includes(12),true);assert.deepEqual(approvedIdsForBatch(7),[]);
 assert.deepEqual(selectionSnapshot.excluded.filter(row=>row.key.startsWith('expansion:')).map(row=>row.key),['expansion:n145','expansion:n179','expansion:n187']);assert.equal(selectedTemplateKeys.includes('expansion:n150'),false);
});

test('twenty separate new AI photographs match actual dimensions, metadata, full-bleed crops and eight editable fields',async()=>{
 const map=await imagesForNew(),provenance=(await readJson(asset('/assets/expansion/provenance.json'))).images;
 assert.equal(generationMetadata.version,1);assert.equal(generationMetadata.batchNumber,12);assert.deepEqual(Object.keys(generationMetadata.records),drafts.map(d=>d.id));
 const priorEntries=provenance.filter(row=>row.batch!==12),priorPrompts=new Set(priorEntries.map(row=>row.prompt)),priorGenerations=new Set(priorEntries.map(row=>row.generation));
 const priorPhotos=new Set(Object.entries(baseline.assets).filter(([src])=>src.endsWith('.png')&&!src.includes('/masks/')).map(([,sha])=>sha)),photos=new Set(),generations=new Set(),prompts=new Set();
 for(const d of drafts){
  const photo=map.get(d.photo).i,info=expansionMaskIndex[d.photo],mask=map.get(info.maskSrc).i,sha=hash(await fs.readFile(asset(d.photo))),entry=provenance.find(row=>row.id===d.id);
  const revision=d.id==='n230'?2:1;
  assert.equal(d.photo,'/assets/expansion/'+d.id+'-v'+revision+'.png');assert.equal(priorPhotos.has(sha),false,d.id+' reuses prior photo bytes');photos.add(sha);
  assert.ok(entry&&entry.method==='built-in image_gen');assert.equal(entry.sha256,sha);assert.ok(entry.prompt&&entry.generation);assert.equal(priorPrompts.has(entry.prompt),false,d.id+' reuses an earlier generation prompt');assert.equal(priorGenerations.has(entry.generation),false,d.id+' reuses an earlier generation output');prompts.add(entry.prompt);generations.add(entry.generation);
  const generated=generationMetadata.records[d.id];assert.ok(generated);
  if(revision===2){
   const old=d.previousPhotos.find(photo=>photo.src==='/assets/expansion/'+d.id+'-v1.png'),history=entry.revisionHistory.find(row=>row.revision===1);
   assert.ok(old&&history);assert.deepEqual(expansionMaskIndex[old.src],{maskSrc:old.maskSrc,size:old.size});
   assert.equal(hash(await fs.readFile(asset(old.src))),history.sha256);assert.equal(hash(await fs.readFile(asset(old.maskSrc))),history.maskSha256);
   assert.notEqual(history.sha256,sha);assert.equal(entry.revision,2);assert.notEqual(history.generation,entry.generation);
   const editInput=generated.editInput??(generated.referencedSrc?{src:generated.referencedSrc,sha256:generated.referencedSourceSha256}:null);
   assert.ok(editInput,d.id+' identity correction needs its actual own-source edit input');
   assert.equal(editInput.src,old.src);assert.equal(editInput.sha256,history.sha256);
   if(entry.editInput){assert.equal(entry.editInput.src,editInput.src);assert.equal(entry.editInput.sha256,editInput.sha256)}
   else{assert.equal(entry.referencedSrc??generated.referencedSrc,old.src);assert.equal(entry.referencedSourceSha256??generated.referencedSourceSha256,history.sha256)}
   assert.match(generated.prompt,/identity|face|skin|hair/i);
  }
  const comparison=generated.priorComparison;
  if(typeof comparison==='string')assert.ok(comparison.length>80,d.id+' requires an actual prior-family comparison note');
  else{
   assert.ok(comparison&&typeof comparison==='object',d.id+' requires a recorded prior-family comparison');
   assert.equal(comparison.checked??generated.visualCheck.checked,true);
   const observed=comparison.observed??comparison.observedSheets,families=comparison.comparedFamilies??comparison.comparedIds;
   assert.ok(observed?.length>=3&&observed.every(value=>typeof value==='string'&&value.length>8),d.id+' requires actual prior source sheets');
   assert.ok(families?.length>=3&&families.every(value=>typeof value==='string'&&value.length>=4),d.id+' requires actual prior families or source IDs');
   assert.ok(typeof comparison.note==='string'&&comparison.note.length>80,d.id+' requires an actual visual comparison note');
  }
  assert.equal(generated.id,d.id);assert.equal(generated.generator,'built-in image_gen');assert.equal(generated.src,d.photo);assert.equal(generated.sha256,sha);assert.equal(generated.prompt,entry.prompt);assert.ok(generated.prompt.length>=700);
  assert.equal(generated.generatedSource.split(/[\\/]/).at(-1),entry.generation);assert.deepEqual(generated.face,d.sourceFace);assert.deepEqual(generated.size,d.size);assert.equal(generated.visualCheck.checked,true);assert.ok(generated.visualCheck.note.length>100);

  assert.deepEqual([photo.width,photo.height],d.size);assert.deepEqual([mask.width,mask.height],d.size);assert.ok(photo.width>=1080&&photo.height>=1350);
  assert.ok(contained(d.crop,[0,0,photo.width,photo.height],1e-7));assert.ok(Math.abs(d.crop[2]/d.crop[3]-.8)<1e-9);assert.ok(d.crop[2]*d.crop[3]/(photo.width*photo.height)>.999);
  const project=projectForExpansionDraft(d);assert.deepEqual(project.layers[0].box,[0,0,100,100]);assert.deepEqual(project.layers[0].crop,d.crop);assert.ok(contained(d.sourceFace,[0,0,100,100]));assert.ok(contained(faceBox(project),[0,0,W,H]));
  assert.deepEqual(Object.keys(d.copy),fields);assert.deepEqual(expansionVisibleFields(project),fields);
 }
 assert.equal(photos.size,20);assert.equal(prompts.size,20);assert.equal(generations.size,20);
 const signatures=new Set(drafts.map(d=>JSON.stringify(expansionComposition(projectForExpansionDraft(d)).slots.slice(3,6).map(slot=>({box:slot.box,font:slot.font,weight:slot.weight,italic:slot.italic,align:slot.align,dropCap:slot.dropCap})))));
 assert.equal(signatures.size,20,'new covers need independent native body arrangements, not renamed copies');
});

test('all new default type stays inside its native slot, clear of speaking faces and other words',()=>{
 for(const d of drafts){
  const project=projectForExpansionDraft(d),composition=expansionComposition(project),face=faceBox(project),masthead=composition.slots[0];
  assert.equal(composition.unresolvedBodyFields.length,0,d.id+' unresolved face-safe body field');assert.deepEqual(masthead.box,[60,112,960,224]);assert.ok(masthead.weight>=700&&masthead.minSize>=190);
  for(const slot of composition.slots){assert.ok(contained(slot.box,[0,0,W,H]));if(bodyFields.has(slot.field)){assert.ok(contained(slot.box,[60,370,960,908]));assert.equal(overlap(slot.box,face,16),false,d.id+' '+slot.field+' intersects face')}}
  for(let a=0;a<composition.slots.length;a++)for(let b=a+1;b<composition.slots.length;b++)assert.equal(overlap(composition.slots[a].box,composition.slots[b].box),false,d.id+' default word slots overlap');
  for(const ink of textRecords(project).filter(row=>row.box[2]>0&&row.box[3]>0)){assert.ok(contained(ink.box,[0,0,W,H]),d.id+' glyph leaves page');assert.ok(composition.slots.slice(1).some(slot=>contained(ink.box,slot.box,6)),d.id+' glyph leaves its native slot: '+JSON.stringify(ink));assert.equal(overlap(ink.box,face,8),false,d.id+' native words reach speaking face')}
 }
});

test('all160 new editable fields alter actual rendered pixels and default copy keeps complete words and punctuation',async()=>{
 const map=await imagesForNew(),replacements={'editorial.masthead':'ORIGINAL','editorial.kicker':'A FRESH PERSPECTIVE','editorial.issue':'EDITION 12 / YOUR STORY',hook:'OWN YOUR\nSTORY.',description:'A distinctive story, expressed with imagination and care.','editorial.coverLines.0.title':'A SIGNATURE\nWITH PURPOSE','brandKit.name':'NEW BRAND','brandKit.website':'newbrand.test'};
 let count=0;
 for(const d of drafts){const project=projectForExpansionDraft(d),originalPixels=pixelHash(render(project,map));for(const field of fields){const edited=structuredClone(project);setAt(edited,field,replacements[field]);assert.notEqual(pixelHash(render(edited,map)),originalPixels,d.id+' '+field+' has no visible render response');count++}
  for(const field of bodyFields){const isolated=structuredClone(project),value=String(field.split('.').reduce((at,key)=>at?.[key],project)||'');isolated.brand='';for(const key of fields)setAt(isolated,key,'');setAt(isolated,field,value);assert.deepEqual(textRecords(isolated).flatMap(row=>row.text.split(/\s+/).filter(Boolean)),value.split(/\s+/).filter(Boolean),d.id+' '+field+' default words split, clipped or orphaned')}
 }
 assert.equal(count,160);
});

test('new silhouettes match independent source probes and retain varied contours with opaque eyes and speaking lips',async()=>{
 const map=await imagesForNew();let total=0;
 for(const d of drafts){const info=expansionMaskIndex[d.photo],meta=await readJson(asset(info.maskSrc.replace(/\.png$/,'.json'))),mask=map.get(info.maskSrc).i,context=createCanvas(mask.width,mask.height).getContext('2d');context.drawImage(mask,0,0);const values=context.getImageData(0,0,mask.width,mask.height).data,alpha=(x,y)=>values[(y*mask.width+x)*4+3];
  assert.equal(meta.sourceSha256,hash(await fs.readFile(asset(d.photo))));assert.equal(meta.maskSha256,hash(await fs.readFile(asset(info.maskSrc))));assert.equal(meta.sourceUnchanged,true);assert.equal(meta.sourceHeaderIndependentlyInspected,true);assert.match(meta.method,/u2netp/i);assert.deepEqual(meta.semanticFailures,[]);assert.deepEqual(meta.sourceSize,d.size);
  const probes=Object.values(meta.headerPointChecks);assert.ok(probes.length>=8);assert.ok(probes.some(probe=>probe.expectedAlpha===0)&&probes.some(probe=>probe.expectedAlpha===255));
  for(const key of ['leftEye','rightEye','mouth']){assert.equal(meta.faceCheck[key].minimum,255);assert.equal(alpha(...meta.headerPointChecks[key].point),255)}
  for(const probe of probes){const actual=alpha(...probe.point);assert.equal(actual,probe.alpha);assert.ok(probe.expectedAlpha===0?actual<=5:actual>=250,d.id+' source-inspected alpha fails at '+probe.point);total++}
  const extents=new Set();let clear=0,opaque=0;for(let y=70;y<450;y+=3){let left=-1,right=-1;for(let x=0;x<mask.width;x++){const value=alpha(x,y);if(value>=250){if(left<0)left=x;right=x;opaque++}if(value<=5)clear++}if(left>=0)extents.add(left+','+right)}assert.ok(extents.size>=8&&opaque>3000&&clear>3000,d.id+' needs an actual varying subject contour');
 }
 assert.ok(total>=160);
});

test('huge new mastheads paint behind actual subject pixels and remain visible without moving or scaling the person',async()=>{
 const map=await imagesForNew();
 for(const d of drafts){
  const project=projectForExpansionDraft(d),unchanged=structuredClone(project),photo=map.get(d.photo).i,mask=map.get(expansionMaskIndex[d.photo].maskSrc).i,crop=project.layers[0].crop;
  const canvas=createCanvas(W,H),context=canvas.getContext('2d');context.drawImage(photo,...crop,0,0,W,H);const before=pixels(canvas).slice();
  const title=createCanvas(W,H),titleContext=title.getContext('2d');titleContext.save();titleContext.beginPath();titleContext.rect(...expansionMastheadBox(project));titleContext.clip();const measured=drawExpansionMasthead(titleContext,project);titleContext.restore();assert.ok(measured.size>=190);assert.equal(measured.paintedWidth,960);
  const glyph=pixels(title),scaled=createCanvas(W,H);scaled.getContext('2d').drawImage(mask,...crop,0,0,W,H);const silhouette=pixels(scaled);
  assert.equal(paintMastheadBehindSubject(context,project,{images:map,maskIndex:expansionMaskIndex,canvasFactory:createCanvas,drawMasthead:drawExpansionMasthead,box:expansionMastheadBox(project)}),true);
  const after=pixels(canvas);let kept=0,shown=0;
  for(let y=112;y<354;y++)for(let x=0;x<W;x++){const at=(y*W+x)*4;if(silhouette[at+3]===255||glyph[at+3]===0)for(let channel=0;channel<4;channel++)assert.equal(after[at+channel],before[at+channel],d.id+' title repaints human or non-glyph pixel');if(glyph[at+3]>10&&silhouette[at+3]===255)kept++;if(glyph[at+3]>10&&silhouette[at+3]===0&&(after[at]!==before[at]||after[at+1]!==before[at+1]||after[at+2]!==before[at+2]))shown++}
  assert.ok(kept>100&&shown>100,d.id+' title needs both genuine overlap and visible background letters');assert.deepEqual(project,unchanged);
 }
});

test('actual new hand, footwear, jewellery and companion face, eye, nose and paw probes remain clear of body typography and shadows',async()=>{
 let humanChecked=0,animalChecked=0;const animalSources=new Set();
 const humanProbe=/hand|finger|palm|foot|shoe|toe|boot|heel|ankle|necklace|brooch|earring|cuff|jewel|torque|neckpiece/i;
 const animalProbe=/(?:cheetah|leopard|tiger|jaguar|lion|zebra).*(?:face|eye|nose|muzzle|paw|hoof)/i;
 for(const d of drafts){const project=projectForExpansionDraft(d),meta=await readJson(asset(expansionMaskIndex[d.photo].maskSrc.replace(/\.png$/,'.json'))),blank=structuredClone(project);blank.brand='';for(const key of fields)setAt(blank,key,'');
  const typed=createCanvas(W,H).getContext('2d'),empty=createCanvas(W,H).getContext('2d');drawExpansionTypography(typed,project,{skipMasthead:true});drawExpansionTypography(empty,blank,{skipMasthead:true});const [cx,cy,cw,ch]=project.layers[0].crop;
  for(const [name,probe]of Object.entries(meta.headerPointChecks)){
   const isAnimal=animalProbe.test(name),isHuman=humanProbe.test(name);
   if(probe.expectedAlpha!==255||(!isHuman&&!isAnimal))continue;
   const x=Math.round((probe.point[0]-cx)/cw*W),y=Math.round((probe.point[1]-cy)/ch*H);
   if(x<18||x>W-19||y<18||y>H-19)continue;
   const painted=typed.getImageData(x-18,y-18,37,37).data,unpainted=empty.getImageData(x-18,y-18,37,37).data;
   assert.equal(painted.every((value,index)=>value===unpainted[index]),true,d.id+' '+name+' at native['+x+','+y+'] is obscured by type or shadow');
   if(isAnimal){animalChecked++;animalSources.add(d.id)}else humanChecked++;
  }
 }
 assert.ok(humanChecked>=60,'full-figure sources need independently inspected complete hand, footwear and jewellery probes');
 assert.ok(animalChecked>=20,'animal companions need actual independently inspected face, eye, nose and paw probes');
 assert.deepEqual([...animalSources].sort(),Array.from({length:7},(_,i)=>'n'+(220+i)),'every new animal companion cover must exercise actual source probes');
});

test('all twenty new projects preserve their own source mask through portable saves and later uploads cannot inherit it',async()=>{
 const map=await imagesForNew();
 for(const d of drafts){const project=projectForExpansionDraft(d),source=project.layers[0].src,expectedMask=expansionMaskIndex[source].maskSrc;validateProject(project);assert.deepEqual(unpackProject(packProject(project)),project);assert.deepEqual(sampleDimensions[source],d.size);assert.deepEqual(maskSourcesForProject(project),[expectedMask]);
  const photo=map.get(source).i,canvas=createCanvas(photo.width,photo.height);canvas.getContext('2d').drawImage(photo,0,0);const portable=structuredClone(project);portable.layers[0].src=canvas.toDataURL('image/png');assert.equal(retainPortablePortraitMask(portable,source),true);const reopened=unpackProject(packProject(portable));assert.deepEqual(maskSourcesForProject(reopened),[expectedMask]);
  const portableImages=new Map(map);portableImages.set(reopened.layers[0].src,{i:await loadImage(reopened.layers[0].src)});assert.equal(pixelHash(render(reopened,portableImages)),pixelHash(render(project,map)),d.id+' portable image loses native silhouette geometry');
  reopened.layers[0].src='data:image/png;base64,AA==';assert.deepEqual(maskSourcesForProject(reopened),[]);
 }
 const invalid=projectForExpansionDraft(drafts[0]);invalid.editorial.designKey='expansion-n999';assert.throws(()=>validateProject(invalid),/composition/i);
});

test('all594 earlier asset bytes and all205 selected plus118 prior complete native cover pixels remain frozen',async t=>{
 assert.equal(Object.keys(baseline.assets).length,594);
 for(const [src,expected]of Object.entries(baseline.assets)){const actual=hash(await fs.readFile(asset(src))),lfExpected=baseline.textAssetLfHashes?.[src];assert.ok(actual===expected||(lfExpected&&actual===lfExpected),src+' earlier asset changed')}
 if(process.platform!=='win32'){t.diagnostic('Native Windows font pixel hashes are checked on Windows; asset and record checks run everywhere.');return}
 for(const before of baseline.selectedPixels){const project=createProject(before.id),map=await imagesForProject(project);assert.equal(pixelHash(render(project,map,1,true)),before.pixels,before.id+' selected native cover changed')}
 for(const before of baseline.expansions){const project=projectForExpansionDraft(before.id),map=await imagesForProject(project);assert.equal(pixelHash(render(project,map,1)),before.pixels,before.id+' earlier expansion native cover changed')}
});
