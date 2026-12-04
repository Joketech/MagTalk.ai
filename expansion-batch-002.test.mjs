import {expectedSelection} from './qa-fixtures/selection-contract.mjs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {createCanvas,loadImage} from '@napi-rs/canvas';
import {expansionDrafts,projectForExpansionDraft,expansionMaskIndex} from './public/expansion-data.mjs';
import {expansionCompositions,expansionComposition,expansionVisibleFields,drawExpansionTypography,drawExpansionMasthead,drawExpansionMonogram,expansionMastheadBox} from './public/expansion-layouts.mjs';
import {paintExpansionCover} from './public/expansion-painter.mjs';
import {paintMastheadBehindSubject} from './public/subject-masthead-layer.mjs';
import {selectedTemplates,selectionSnapshot} from './public/selected-template-data.mjs';
import {starters,createProject,validateProject} from './public/model.mjs';
import {packProject,unpackProject} from './public/project-io.mjs';
import {paintCreative} from './public/render.mjs';
const root=path.dirname(fileURLToPath(import.meta.url)),W=1080,H=1350,drafts=expansionDrafts.filter(d=>d.batch===2);
const fields=['editorial.masthead','editorial.kicker','editorial.issue','hook','description','editorial.coverLines.0.title','brandKit.name','brandKit.website'],bodyFields=new Set(['hook','description','editorial.coverLines.0.title']);
const OLD_EIGHT=[{"id":"n102","composition":"e223406dddd9776f219359acf9f456be9348b2aa8479075ff36cadb9dbd5fdb8","pixels":"e5b8eee76c9cbf0953fefb5dd22e99770dea8e30d71b08a874f4839f11796252"},{"id":"n103","composition":"8a93886cbded5ebef898d5afc0715bfe0ee907c149f48ba43d4b67d1409442eb","pixels":"fdf7f0dbcb817fc1ce5d58c148749a9f026a4175de9dc8f9661c451aa277a3da"},{"id":"n104","composition":"c4f00d620b17456852c685621ee6a38789bc050f9b5fd6664c44bf779a9066a4","pixels":"e9b735f580c652cdf90f0b2d15d86ef35bd88f91507bd4432fe95d8420f02042"},{"id":"n105","composition":"5c2bb2b61356d3178027fd11c902bc191156276c9a48f6c5f659bed68407aa4b","pixels":"41db556b2c969dc4d365c76c5a603f380c31b786554d266ef40b0a2d9c0bb0f2"},{"id":"n106","composition":"5b770775a9802dd181b90b93ebcbf3bd5b79714dea3d28bd51e6738b368a12b2","pixels":"2c28ec518cf4ede3be5ba9b099f268ec126b03c35ec68c96a462d61792bbbc37"},{"id":"n107","composition":"16791577a19e091f45547d92304f3677e4fcb6bb4ec2b9f57d3fcc64adae4858","pixels":"201d2b8526e6abc6acda56e0047506de00ae68907ffd2fe391d1545bef7993fb"},{"id":"n108","composition":"c5dcb7e8ad490ebdc399014548d54e6e5c6c4588c8271a818bcef45bfe90af82","pixels":"bb57fca19f1a7b5e99dc08ad6329fc8e27d15f7d4470d43010c86aef19f9e0ae"},{"id":"n109","composition":"c578ee0218bdc132a5175aabbf7d2d25fa44f84fdeb0684de4c74c49cff666b3","pixels":"89984e3f88ae39e03ab63de9fa786c677c03ddc0d92cb677f8ec6b02bd1bc794"}];
const hash=x=>createHash('sha256').update(x).digest('hex'),asset=src=>path.join(root,'public',src),readJson=async file=>JSON.parse((await fs.readFile(file,'utf8')).replace(/^\uFEFF/,''));
const canonical=x=>Array.isArray(x)?x.map(canonical):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])])):x;
const contained=(a,b,pad=0)=>a[0]>=b[0]-pad&&a[1]>=b[1]-pad&&a[0]+a[2]<=b[0]+b[2]+pad&&a[1]+a[3]<=b[1]+b[3]+pad;
const overlap=(a,b,gap=0)=>a[0]<b[0]+b[2]+gap&&a[0]+a[2]+gap>b[0]&&a[1]<b[1]+b[3]+gap&&a[1]+a[3]+gap>b[1];
const faceBox=p=>[p.face[0]*W/100,p.face[1]*H/100,p.face[2]*W/100,p.face[3]*H/100];
let loaded;
async function images(){
 if(!loaded)loaded=(async()=>{const map=new Map();for(const d of expansionDrafts.filter(d=>d.number<=119))for(const src of [d.photo,expansionMaskIndex[d.photo].maskSrc])if(!map.has(src))map.set(src,{i:await loadImage(asset(src))});return map})();return loaded;
}
function render(p,map,scale=.4){const c=createCanvas(W*scale,H*scale),ctx=c.getContext('2d');ctx.scale(scale,scale);paintExpansionCover(ctx,p,{images:map,canvasFactory:createCanvas});return c}
const pixels=c=>c.getContext('2d').getImageData(0,0,c.width,c.height).data,pixelHash=c=>hash(pixels(c));
function setAt(p,key,value){const parts=key.split('.');let at=p;for(const part of parts.slice(0,-1))at=at[part];at[parts.at(-1)]=value}
function textRecords(p){const c=createCanvas(W,H).getContext('2d'),records=[],fill=c.fillText;c.fillText=function(value,x,y,...rest){const m=c.measureText(String(value));records.push({text:String(value),font:c.font,box:[x-m.actualBoundingBoxLeft,y-m.actualBoundingBoxAscent,m.actualBoundingBoxLeft+m.actualBoundingBoxRight,m.actualBoundingBoxAscent+m.actualBoundingBoxDescent]});return fill.call(c,value,x,y,...rest)};drawExpansionTypography(c,p,{skipMasthead:true});return records}

test('ten newly selected photographs are distinct from one another and the earlier approved image library',async()=>{
 assert.equal(drafts.length,10);assert.deepEqual(drafts.map(d=>d.id),Array.from({length:10},(_,i)=>'n'+(110+i)));
 const batchKeys=new Set(drafts.map(d=>'expansion:'+d.id)),approvedHashes=new Set();for(const s of selectedTemplates.filter(s=>!batchKeys.has(s.id))){const photo=s.seedProject.layers.find(l=>l.id==='person');approvedHashes.add(hash(await fs.readFile(asset(photo.src))))}
 const newHashes=new Set(),map=await images();
 for(const d of drafts){
  const actual=hash(await fs.readFile(asset(d.photo)));assert.equal(approvedHashes.has(actual),false,d.id+' must not reuse an approved photo');newHashes.add(actual);assert.equal(d.status,'review');
  const photo=map.get(d.photo).i,mask=map.get(expansionMaskIndex[d.photo].maskSrc).i;assert.deepEqual([photo.width,photo.height],d.size);assert.deepEqual([mask.width,mask.height],d.size);
  const [x,y,w,h]=d.crop;assert.ok(x>=0&&y>=0&&x+w<=photo.width+1e-7&&y+h<=photo.height+1e-7);assert.ok(Math.abs(w/h-W/H)<1e-9,d.id+' keeps natural 4:5 proportions');
  const p=projectForExpansionDraft(d);assert.deepEqual(p.layers[0].box,[0,0,100,100]);assert.deepEqual(p.layers[0].crop,d.crop);assert.ok(contained(faceBox(p),[0,0,W,H]),d.id+' speaking region stays inside photo');
 }
 assert.equal(newHashes.size,10);const all=new Set();for(const d of expansionDrafts.filter(d=>d.number<=119))all.add(hash(await fs.readFile(asset(d.photo))));assert.equal(all.size,18,'all eighteen selected expansion-source photographs remain separate');
});

test('the ten approved native templates remain active while all earlier 109 records stay unchanged',()=>{
 assert.equal(selectedTemplates.length,expectedSelection.total);assert.equal(selectionSnapshot.total,expectedSelection.total);assert.equal(starters.length,expectedSelection.total);assert.equal(selectionSnapshot.current,54);assert.equal(selectionSnapshot.previous,47);assert.equal(selectionSnapshot.expansion,expectedSelection.expansion);assert.equal(hash(JSON.stringify(canonical(selectedTemplates.slice(0,109)))),'bf552b342389eb4460b10c76674bd3954700864018e6025a08907d6946e9f9d0','all previously selected records and exact seeds stay frozen');
 for(const d of drafts){const id='expansion:'+d.id,entry=selectedTemplates.find(s=>s.id===id);assert.ok(entry);assert.equal(entry.reviewStatus,'selected');assert.ok(starters.some(s=>s.id===id));assert.deepEqual(entry.seedProject,projectForExpansionDraft(d));assert.deepEqual(createProject(id),entry.seedProject)}
 for(const s of starters){const p=createProject(s.id);validateProject(p);assert.deepEqual(unpackProject(packProject(p)),p)}
 for(const old of OLD_EIGHT)assert.equal(hash(JSON.stringify(expansionCompositions[old.id])),old.composition,old.id+' approved type layout changed');
 const signatures=new Set();
 for(const d of drafts){const p=projectForExpansionDraft(d),c=expansionComposition(p);assert.deepEqual(expansionVisibleFields(p),fields);assert.deepEqual(Object.keys(d.copy),fields);assert.equal(c.unresolvedBodyFields.length,0);signatures.add(JSON.stringify(c.slots.slice(3,6).map(s=>({box:s.box,font:s.font,weight:s.weight,italic:s.italic,align:s.align}))))}
 assert.equal(signatures.size,10,'a new batch needs ten different editorial arrangements');
});

test('all ten native studio covers match the reviewed painter exactly, including the derived monogram',async()=>{
 const map=await images(),previous=globalThis.OffscreenCanvas;globalThis.OffscreenCanvas=class{constructor(w,h){return createCanvas(w,h)}};
 try{for(const d of drafts){const p=createProject('expansion:'+d.id),native=createCanvas(W,H);paintCreative(native.getContext('2d'),p,{images:map});assert.equal(pixelHash(native),pixelHash(render(projectForExpansionDraft(d),map,1)),d.id+' studio must keep the exact selected pixels');const blank=createProject(p.templateId,{sampleImages:false});validateProject(blank);assert.doesNotThrow(()=>paintCreative(createCanvas(W,H).getContext('2d'),blank,{images:new Map()}));}}
 finally{if(previous===undefined)delete globalThis.OffscreenCanvas;else globalThis.OffscreenCanvas=previous}
});

test('all new body type avoids faces, other text and page edges, and actual glyphs stay within slots',()=>{
 for(const d of drafts){
  const p=projectForExpansionDraft(d),c=expansionComposition(p),body=c.slots.filter(s=>bodyFields.has(s.field));
  assert.equal(c.slots[0].minSize,190);for(const slot of c.slots)assert.ok(contained(slot.box,[0,0,W,H]),d.id+' '+slot.field+' leaves page');
  for(const slot of body){assert.ok(contained(slot.box,[60,370,960,908]));assert.equal(overlap(slot.box,faceBox(p),16),false,d.id+' '+slot.field+' crosses speaking face')}
  for(let i=0;i<c.slots.length;i++)for(let j=i+1;j<c.slots.length;j++)assert.equal(overlap(c.slots[i].box,c.slots[j].box),false,d.id+' text boxes overlap');
  // Display italics have a small natural ink overhang beyond their advance width.
  for(const ink of textRecords(p).filter(r=>r.box[2]>0&&r.box[3]>0)){assert.ok(contained(ink.box,[0,0,W,H]),d.id+' clips actual glyph ink at the page edge');assert.ok(c.slots.slice(1).some(s=>contained(ink.box,s.box,6)),d.id+' glyphs exceed assigned area: '+JSON.stringify(ink))}
 }
 const contrast=textRecords(projectForExpansionDraft('n111'));assert.ok(contrast.some(r=>/\bCHOICE\b/.test(r.text)),'the default headline must keep CHOICE as a whole word');
});

test('every one of the eighty editable copy fields changes real cover pixels',async()=>{
 const map=await images(),replace={'editorial.masthead':'ORIGINAL','editorial.kicker':'A FRESH PERSPECTIVE','editorial.issue':'EDITION 02 / YOUR STORY',hook:'OWN YOUR\nSTORY.',description:'A clear perspective, expressed with care and imagination.','editorial.coverLines.0.title':'A SIGNATURE\nWITH PURPOSE','brandKit.name':'NEW BRAND','brandKit.website':'newbrand.test'};
 for(const d of drafts){const p=projectForExpansionDraft(d),before=pixelHash(render(p,map));for(const field of fields){const edited=structuredClone(p);setAt(edited,field,replace[field]);assert.notEqual(pixelHash(render(edited,map)),before,d.id+' '+field+' has no visible response')}}
});

test('source-specific mask sidecars match real image bytes and measured human/background semantic probes',async()=>{
 const map=await images();let probes=0;
 for(const d of drafts){
  const maskInfo=expansionMaskIndex[d.photo],meta=await readJson(asset(maskInfo.maskSrc.replace(/\.png$/,'.json'))),mask=map.get(maskInfo.maskSrc).i,c=createCanvas(mask.width,mask.height).getContext('2d');c.drawImage(mask,0,0);
  assert.equal(meta.sourceSha256,hash(await fs.readFile(asset(d.photo))),d.id+' source photo changed');assert.equal(meta.maskSha256,hash(await fs.readFile(asset(maskInfo.maskSrc))),d.id+' mask provenance is stale');assert.equal(meta.sourceUnchanged,true);assert.deepEqual(meta.sourceSize,d.size);
  for(const key of ['leftEye','rightEye','mouth'])assert.equal(meta.faceCheck[key].minimum,255,d.id+' '+key+' is not protected');
  const checks=Object.values(meta.headerPointChecks||{});assert.ok(checks.some(x=>x.expectedAlpha===0)&&checks.some(x=>x.expectedAlpha===255),d.id+' needs human and background probes');
  for(const check of checks){const [x,y]=check.point,actual=c.getImageData(x,y,1,1).data[3];assert.equal(actual,check.alpha,d.id+' recorded probe is stale');assert.ok(check.expectedAlpha===0?actual<=5:actual>=250,d.id+' semantic probe mismatch at '+check.point);probes++}
 }
 assert.ok(probes>=30,'the batch needs its measured semantic checks');
});

test('the derived n110 M remains behind the actual model and changing the title initial changes lower cover pixels',async()=>{
 const map=await images(),p=projectForExpansionDraft('n110'),original=structuredClone(p),composition=expansionComposition(p);assert.ok(composition.monogram);assert.deepEqual(expansionVisibleFields(p),fields);assert.deepEqual(expansionMastheadBox(p),[0,0,W,H]);
 const photo=map.get(p.layers[0].src).i,mask=map.get(expansionMaskIndex[p.layers[0].src].maskSrc).i,crop=p.layers[0].crop;
 const base=createCanvas(W,H),bc=base.getContext('2d');bc.drawImage(photo,...crop,0,0,W,H);const before=pixels(base).slice();
 const glyph=createCanvas(W,H),gc=glyph.getContext('2d');const derived=drawExpansionMonogram(gc,p,composition.monogram);assert.equal(derived.glyph,'M');const title=createCanvas(W,H),tc=title.getContext('2d');drawExpansionMasthead(tc,p);const titlePixels=pixels(title);
 const scaledMask=createCanvas(W,H),mc=scaledMask.getContext('2d');mc.drawImage(mask,...crop,0,0,W,H);const alpha=pixels(scaledMask);
 function paint(value){const c=createCanvas(W,H),ctx=c.getContext('2d');ctx.drawImage(photo,...crop,0,0,W,H);assert.equal(paintMastheadBehindSubject(ctx,value,{images:map,maskIndex:expansionMaskIndex,canvasFactory:createCanvas,drawMasthead:drawExpansionMasthead,box:expansionMastheadBox(value)}),true);return pixels(c)}
 const after=paint(p);let preserved=0,visible=0;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const at=(y*W+x)*4;if(alpha[at+3]===255||titlePixels[at+3]===0){for(let channel=0;channel<4;channel++)assert.equal(after[at+channel],before[at+channel],'title must not repaint model pixels or pixels outside its glyphs')}if(y>=385&&y<1249&&titlePixels[at+3]>10){if(alpha[at+3]===255)preserved++;if(alpha[at+3]===0&&(after[at]!==before[at]||after[at+1]!==before[at+1]||after[at+2]!==before[at+2]))visible++}}
 assert.ok(preserved>1000,'large initial overlaps a real body silhouette');assert.ok(visible>1000,'large initial is visibly present below the title band');
 const edited=structuredClone(p);edited.editorial.masthead='ALCHEMY';const changed=paint(edited);let lowerDifferences=0;for(let y=385;y<1249;y++)for(let x=0;x<W;x++){const at=(y*W+x)*4;if(changed[at]!==after[at]||changed[at+1]!==after[at+1]||changed[at+2]!==after[at+2])lowerDifferences++}
 assert.ok(lowerDifferences>1000,'the lower initial must be derived from the editable magazine title');assert.deepEqual(p,original,'monogram styling must never shift or recrop the model');
});

test('the previously approved eight full covers remain pixel-identical with the original Windows font environment',{skip:process.platform!=='win32'},async()=>{
 const map=await images();for(const old of OLD_EIGHT){const p=projectForExpansionDraft(old.id);assert.equal(pixelHash(render(p,map,1)),old.pixels,old.id+' approved cover pixels changed')}
});
