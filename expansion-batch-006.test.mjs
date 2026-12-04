import {sameAssetContent} from './qa-fixtures/asset-bytes.mjs';
import {expectedSelection,approvedIdsForBatch,applyCapturedWords} from './qa-fixtures/selection-contract.mjs';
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
import {paintMastheadBehindSubject,maskSourcesForProject,retainPortablePortraitMask} from './public/subject-masthead-layer.mjs';
import {selectedTemplates,selectionSnapshot} from './public/selected-template-data.mjs';
import {starters,validateProject} from './public/model.mjs';
import {packProject,unpackProject} from './public/project-io.mjs';
import {sampleDimensions} from './public/catalogue.mjs';
const root=path.dirname(fileURLToPath(import.meta.url)),W=1080,H=1350,drafts=expansionDrafts.filter(d=>d.batch===6),asset=src=>path.join(root,'public',src);
const hash=x=>createHash('sha256').update(x).digest('hex'),readJson=async file=>JSON.parse((await fs.readFile(file,'utf8')).replace(/^\uFEFF/,''));
const baseline=await readJson(new URL('./qa-fixtures/expansion-batch-006-baseline.json',import.meta.url));
const fields=['editorial.masthead','editorial.kicker','editorial.issue','hook','description','editorial.coverLines.0.title','brandKit.name','brandKit.website'],bodyFields=new Set(['hook','description','editorial.coverLines.0.title']);
const canonical=x=>Array.isArray(x)?x.map(canonical):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])])):x;
const contained=(a,b,pad=0)=>a[0]>=b[0]-pad&&a[1]>=b[1]-pad&&a[0]+a[2]<=b[0]+b[2]+pad&&a[1]+a[3]<=b[1]+b[3]+pad;
const overlap=(a,b,gap=0)=>a[0]<b[0]+b[2]+gap&&a[0]+a[2]+gap>b[0]&&a[1]<b[1]+b[3]+gap&&a[1]+a[3]+gap>b[1];
const faceBox=p=>p.face.map((v,i)=>v*(i%2?H:W)/100),pixels=c=>c.getContext('2d').getImageData(0,0,c.width,c.height).data,pixelHash=c=>hash(pixels(c));
const cache=new Map();
async function imagesFor(rows){for(const d of rows)for(const src of[d.photo,expansionMaskIndex[d.photo].maskSrc])if(!cache.has(src))cache.set(src,{i:await loadImage(asset(src))});return cache}
function render(p,images,scale=.4){const c=createCanvas(W*scale,H*scale),ctx=c.getContext('2d');ctx.scale(scale,scale);paintExpansionCover(ctx,p,{images,canvasFactory:createCanvas});return c}
function setAt(p,key,value){const parts=key.split('.');let at=p;for(const part of parts.slice(0,-1))at=at[part];at[parts.at(-1)]=value}
function textRecords(p){const c=createCanvas(W,H).getContext('2d'),records=[],fill=c.fillText;c.fillText=function(value,x,y,...rest){const m=c.measureText(String(value));records.push({text:String(value),font:c.font,box:[x-m.actualBoundingBoxLeft,y-m.actualBoundingBoxAscent,m.actualBoundingBoxLeft+m.actualBoundingBoxRight,m.actualBoundingBoxAscent+m.actualBoundingBoxDescent]});return fill.call(c,value,x,y,...rest)};drawExpansionTypography(c,p,{skipMasthead:true});return records}

test('batch six adds ten separate AI review photographs while preserving all138 selected records and all48 earlier drafts',async()=>{
 assert.equal(drafts.length,10);assert.deepEqual(drafts.map(d=>d.id),Array.from({length:10},(_,i)=>'n'+(150+i)));
 assert.equal(selectedTemplates.length,expectedSelection.total);assert.equal(selectionSnapshot.total,expectedSelection.total);assert.equal(starters.length,expectedSelection.total);assert.equal(hash(JSON.stringify(canonical(selectedTemplates.slice(0,138)))),baseline.selectedRecordHash);
 for(const b of baseline.expansions){const d=expansionDrafts.find(d=>d.id===b.id);assert.equal(hash(JSON.stringify(canonical(d))),b.recordHash,b.id+' prior draft changed');assert.equal(hash(JSON.stringify(expansionCompositions[d.id])),b.compositionHash,b.id+' prior typography changed')}
 const provenance=(await readJson(asset('/assets/expansion/provenance.json'))).images,oldHashes=new Set(Object.entries(baseline.assets).filter(([src])=>!/\/masks\//.test(src)).map(([,h])=>h)),photoHashes=new Set(),map=await imagesFor(drafts);
 for(const d of drafts){const actual=hash(await fs.readFile(asset(d.photo))),meta=provenance.find(p=>p.id===d.id),photo=map.get(d.photo).i,mask=map.get(expansionMaskIndex[d.photo].maskSrc).i;assert.equal(oldHashes.has(actual),false,d.id+' reuses a prior photo');photoHashes.add(actual);assert.equal(meta.sha256,actual);assert.ok(meta.prompt&&meta.generation&&meta.method==='built-in image_gen');assert.equal(d.status,'review');const approved=approvedIdsForBatch(6).includes(d.id);assert.equal(selectedTemplates.some(s=>s.id==='expansion:'+d.id),approved);assert.equal(starters.some(s=>s.id==='expansion:'+d.id),approved);if(approved)assert.deepEqual(selectedTemplates.find(s=>s.id==='expansion:'+d.id).seedProject,applyCapturedWords(projectForExpansionDraft(d),d.id));assert.deepEqual([photo.width,photo.height],d.size);assert.deepEqual([mask.width,mask.height],d.size);assert.ok(photo.width>=1080&&photo.height>=1350);
  assert.ok(contained(d.crop,[0,0,photo.width,photo.height],1e-7));assert.ok(Math.abs(d.crop[2]/d.crop[3]-.8)<1e-9);assert.ok(d.crop[2]*d.crop[3]/(photo.width*photo.height)>.999);const p=projectForExpansionDraft(d);assert.deepEqual(p.layers[0].box,[0,0,100,100]);assert.deepEqual(p.layers[0].crop,d.crop);assert.ok(contained(d.sourceFace,[0,0,100,100]));assert.ok(contained(faceBox(p),[0,0,W,H]));assert.deepEqual(Object.keys(d.copy),fields);assert.deepEqual(expansionVisibleFields(p),fields);
 }assert.equal(photoHashes.size,10);
 assert.equal(drafts.filter(d=>expansionCompositions[d.id].monogram).length,1,'only one new cover uses a giant native initial');
 const signatures=new Set(drafts.map(d=>JSON.stringify(expansionComposition(projectForExpansionDraft(d)).slots.slice(3,6).map(s=>({box:s.box,font:s.font,weight:s.weight,italic:s.italic,align:s.align,dropCap:s.dropCap})))));assert.equal(signatures.size,10,'ten independently arranged native body treatments');
});

test('new body and metadata glyphs fit the page and stay clear of speaking faces and each other',()=>{
 for(const d of drafts){const p=projectForExpansionDraft(d),c=expansionComposition(p),header=c.slots[0],face=faceBox(p);assert.equal(c.unresolvedBodyFields.length,0);assert.deepEqual(header.box,[60,112,960,224]);assert.ok(header.minSize>=190&&header.weight>=700);
  for(const slot of c.slots){assert.ok(contained(slot.box,[0,0,W,H]),d.id+' '+slot.field+' leaves cover');if(bodyFields.has(slot.field)){assert.ok(contained(slot.box,[60,370,960,908]));assert.equal(overlap(slot.box,face,16),false,d.id+' '+slot.field+' reaches face')}}
  for(let i=0;i<c.slots.length;i++)for(let j=i+1;j<c.slots.length;j++)assert.equal(overlap(c.slots[i].box,c.slots[j].box),false,d.id+' text slots overlap');
  for(const ink of textRecords(p).filter(r=>r.box[2]>0&&r.box[3]>0)){assert.ok(contained(ink.box,[0,0,W,H]),d.id+' glyph clipped');assert.ok(c.slots.slice(1).some(s=>contained(ink.box,s.box,6)),d.id+' glyph outside native slot: '+JSON.stringify(ink));assert.equal(overlap(ink.box,face,8),false,d.id+' words reach speaking face: '+JSON.stringify(ink))}
 }
});

test('all eighty editable batch-six fields visibly change the actual cover render',async()=>{
 const map=await imagesFor(drafts),replace={'editorial.masthead':'ORIGINAL','editorial.kicker':'A FRESH PERSPECTIVE','editorial.issue':'EDITION 06 / YOUR STORY',hook:'OWN YOUR\nSTORY.',description:'An original point of view, expressed with care and imagination.','editorial.coverLines.0.title':'A SIGNATURE\nWITH PURPOSE','brandKit.name':'NEW BRAND','brandKit.website':'newbrand.test'};let count=0;
 for(const d of drafts){const p=projectForExpansionDraft(d),before=pixelHash(render(p,map));for(const field of fields){const edited=structuredClone(p);setAt(edited,field,replace[field]);assert.notEqual(pixelHash(render(edited,map)),before,d.id+' '+field+' not visible');count++}}assert.equal(count,80);
});

test('default fashion headlines retain whole words and attached punctuation in the actual native text output',()=>{
 for(const d of drafts)for(const field of['hook','description','editorial.coverLines.0.title']){
  const p=projectForExpansionDraft(d),value=String(field.split('.').reduce((value,key)=>value?.[key],p)||''),expected=value.split(/\s+/).filter(Boolean);p.brand='';for(const key of fields)setAt(p,key,'');setAt(p,field,value);
  const actual=textRecords(p).flatMap(r=>r.text.split(/\s+/).filter(Boolean));assert.deepEqual(actual,expected,d.id+' '+field+' splits a word, orphans punctuation or omits default copy');
 }
});

test('source-specific silhouettes preserve eyes, mouth, couture and independently inspected background points',async()=>{
 const map=await imagesFor(drafts);let probes=0;
 for(const d of drafts){const info=expansionMaskIndex[d.photo],meta=await readJson(asset(info.maskSrc.replace(/\.png$/,'.json'))),mask=map.get(info.maskSrc).i,c=createCanvas(mask.width,mask.height).getContext('2d');c.drawImage(mask,0,0);const data=c.getImageData(0,0,mask.width,mask.height).data,alpha=(x,y)=>data[(y*mask.width+x)*4+3];assert.equal(meta.sourceSha256,hash(await fs.readFile(asset(d.photo))));assert.equal(meta.maskSha256,hash(await fs.readFile(asset(info.maskSrc))));assert.equal(meta.sourceUnchanged,true);assert.deepEqual(meta.sourceSize,d.size);
  const checks=meta.headerPointChecks||{};for(const key of['leftEye','rightEye','mouth']){assert.equal(meta.faceCheck[key].minimum,255);assert.ok(checks[key],d.id+' missing '+key+' point');assert.equal(alpha(...checks[key].point),255)}
  const values=Object.values(checks);assert.ok(values.some(v=>v.expectedAlpha===0)&&values.some(v=>v.expectedAlpha===255));for(const p of values){const actual=alpha(...p.point);assert.equal(actual,p.alpha,d.id+' stale semantic point');assert.ok(p.expectedAlpha===0?actual<=5:actual>=250,d.id+' wrong semantic alpha '+p.point);probes++}
  const extents=new Set();let opaque=0,clear=0;for(let y=70;y<450;y+=3){let left=-1,right=-1;for(let x=0;x<mask.width;x++){const a=alpha(x,y);if(a>=250){if(left<0)left=x;right=x;opaque++}if(a<=5)clear++}if(left>=0)extents.add(left+','+right)}assert.ok(extents.size>=8&&opaque>3000&&clear>3000,d.id+' mask needs varying actual human contours');
 }assert.ok(probes>=50);
});

test('oversized native mastheads sit behind real source silhouettes without moving or recropping the models',async()=>{
 const map=await imagesFor(drafts);
 for(const d of drafts){const p=projectForExpansionDraft(d),original=structuredClone(p),photo=map.get(d.photo).i,mask=map.get(expansionMaskIndex[d.photo].maskSrc).i,crop=p.layers[0].crop,base=createCanvas(W,H),bc=base.getContext('2d');bc.drawImage(photo,...crop,0,0,W,H);const before=pixels(base).slice(),title=createCanvas(W,H),tc=title.getContext('2d');tc.save();tc.beginPath();tc.rect(...expansionMastheadBox(p));tc.clip();const measured=drawExpansionMasthead(tc,p);tc.restore();assert.ok(measured.size>=190);assert.equal(measured.paintedWidth,960);const glyph=pixels(title),scaled=createCanvas(W,H);scaled.getContext('2d').drawImage(mask,...crop,0,0,W,H);const a=pixels(scaled);assert.equal(paintMastheadBehindSubject(bc,p,{images:map,maskIndex:expansionMaskIndex,canvasFactory:createCanvas,drawMasthead:drawExpansionMasthead,box:expansionMastheadBox(p)}),true);const after=pixels(base);let kept=0,visible=0;
  for(let y=expansionCompositions[d.id].monogram?0:112;y<(expansionCompositions[d.id].monogram?H:354);y++)for(let x=0;x<W;x++){const at=(y*W+x)*4;if(a[at+3]===255||glyph[at+3]===0)for(let k=0;k<4;k++)assert.equal(after[at+k],before[at+k],d.id+' native title repaints human or non-glyph pixel');if(glyph[at+3]>10&&a[at+3]===255)kept++;if(glyph[at+3]>10&&a[at+3]===0&&(after[at]!==before[at]||after[at+1]!==before[at+1]||after[at+2]!==before[at+2]))visible++}
  assert.ok(kept>100&&visible>100,d.id+' needs real foreground overlap and visible background letters');assert.deepEqual(p,original);
 }
});

test('all359 prior source versions and forty-eight complete native expansion renders remain frozen',async t=>{
 assert.equal(Object.keys(baseline.assets).length,359);assert.equal(baseline.expansions.length,48);
 for(const[src,expected]of Object.entries(baseline.assets))assert.ok(sameAssetContent(src,await fs.readFile(asset(src)),expected),src+' prior asset changed');
 const map=await imagesFor(expansionDrafts.filter(d=>d.number<=149));if(process.platform==='win32')for(const b of baseline.expansions)assert.equal(pixelHash(render(projectForExpansionDraft(b.id),map,1)),b.pixels,b.id+' prior full cover pixels changed');else t.diagnostic('Windows font pixel comparison runs on Windows; asset/record preservation runs everywhere.');
});

test('new pending projects roundtrip with their own photo/mask mapping while unknown designs are rejected',async()=>{
 for(const d of drafts){const p=projectForExpansionDraft(d),src=p.layers[0].src,mask=expansionMaskIndex[src].maskSrc;validateProject(p);assert.deepEqual(unpackProject(packProject(p)),p);assert.deepEqual(sampleDimensions[src],d.size);assert.deepEqual(maskSourcesForProject(p),[mask]);const images=await imagesFor([d]),photo=images.get(src).i,c=createCanvas(photo.width,photo.height);c.getContext('2d').drawImage(photo,0,0);const portable=structuredClone(p);portable.layers[0].src=c.toDataURL('image/png');assert.equal(retainPortablePortraitMask(portable,src),true);assert.deepEqual(maskSourcesForProject(unpackProject(packProject(portable))),[mask]);portable.layers[0].src='data:image/png;base64,AA==';assert.deepEqual(maskSourcesForProject(portable),[])}
 const p=projectForExpansionDraft(drafts[0]);p.editorial.designKey='expansion-n999';assert.throws(()=>validateProject(p),/composition/i);
});
