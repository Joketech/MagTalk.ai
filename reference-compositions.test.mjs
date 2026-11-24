import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {templateCatalogue,sampleDimensions,catalogueFacts,archivedTemplates} from './public/catalogue.mjs';
import {createProject,validateProject,faceBox,WIDTH,HEIGHT,EMPTY_IMAGE} from './public/model.mjs';
import {packProject,unpackProject} from './public/project-io.mjs';
import {originalCompositions,originalComposition,originalVisibleFields,drawOriginalTypography} from './public/original-layouts.mjs';
import {originalCopyRecords} from './public/original-copy.mjs';
import {reviewCovers} from './public/review-data.mjs';
import {selectionSnapshot,selectedTemplateKeys} from './public/selected-template-data.mjs';
import {paintCreative} from './public/render.mjs';

const drafts=templateCatalogue.filter(s=>s.sourceCollection==='current'),ids=drafts.map(s=>s.id),clone=value=>structuredClone(value);
const allowedFields=new Set(['editorial.masthead','editorial.kicker','editorial.issue','hook','description','editorial.coverLines.0.title','editorial.coverLines.0.body','editorial.coverLines.1.title','editorial.coverLines.1.body','cta','brandKit.name','brandKit.website']);
const creatorPhoto='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+j3ioAAAAASUVORK5CYII=';
const portrait=p=>p.layers.find(l=>l.id==='person');
const overlap=(a,b)=>a[0]<b[0]+b[2]&&a[0]+a[2]>b[0]&&a[1]<b[1]+b[3]&&a[1]+a[3]>b[1];
const near=(a,b,label)=>assert.ok(Math.abs(a-b)<1e-6,label+': '+a+' != '+b);
const get=(o,path)=>path.split('.').reduce((v,k)=>v?.[k],o);
function set(o,path,value){const keys=path.split('.');let at=o;for(const key of keys.slice(0,-1))at=at[key];at[keys.at(-1)]=value}
const pixelFace=p=>faceBox(p).map((n,i)=>n*(i%2?HEIGHT:WIDTH)/100);
function multiply(a,b){return [a[0]*b[0]+a[2]*b[1],a[1]*b[0]+a[3]*b[1],a[0]*b[2]+a[2]*b[3],a[1]*b[2]+a[3]*b[3],a[0]*b[4]+a[2]*b[5]+a[4],a[1]*b[4]+a[3]*b[5]+a[5]]}
function recordingContext(){
 const calls=[],stack=[],target={font:'400 20px Arial',fillStyle:'#000000',strokeStyle:'#000000',globalAlpha:1,textAlign:'left',textBaseline:'alphabetic',matrix:[1,0,0,1,0,0],canvas:{width:WIDTH,height:HEIGHT}};
 const fontSize=()=>Number(/([\d.]+)px/.exec(target.font)?.[1]||20);
 const point=(x,y)=>{const[a,b,c,d,e,f]=target.matrix;return[a*x+c*y+e,b*x+d*y+f]};
 const record=(kind,value,x,y)=>{const text=String(value),size=fontSize(),width=text.length*size*.51,ascent=size*.75,descent=size*.2;calls.push({kind,text,x,y,font:target.font,colour:target.fillStyle,matrix:[...target.matrix],left:point(x,y-ascent),right:point(x+width,y-ascent),bottom:point(x,y+descent),size})};
 Object.assign(target,{
  save(){stack.push({font:target.font,fillStyle:target.fillStyle,strokeStyle:target.strokeStyle,globalAlpha:target.globalAlpha,textAlign:target.textAlign,textBaseline:target.textBaseline,matrix:[...target.matrix]})},
  restore(){Object.assign(target,stack.pop()||{})},
  measureText(value){return {width:String(value).length*fontSize()*.51,actualBoundingBoxAscent:fontSize()*.75,actualBoundingBoxDescent:fontSize()*.2}},
  fillText(value,x,y){record('fill',value,x,y)},strokeText(value,x,y){record('stroke',value,x,y)},
  translate(x,y){target.matrix=multiply(target.matrix,[1,0,0,1,x,y])},scale(x,y){target.matrix=multiply(target.matrix,[x,0,0,y,0,0])},
  rotate(a){target.matrix=multiply(target.matrix,[Math.cos(a),Math.sin(a),-Math.sin(a),Math.cos(a),0,0])},
  getTransform(){const[a,b,c,d,e,f]=target.matrix;return{a,b,c,d,e,f}},
  createLinearGradient(){return {addColorStop(){}}},createRadialGradient(){return {addColorStop(){}}},
  drawImage(...args){calls.push({kind:'image',args:args.slice(1)})}
 });
 return {calls,c:new Proxy(target,{get(o,k){return k in o?o[k]:(()=>{})},set(o,k,v){o[k]=v;return true}})};
}
function drawn(p){const r=recordingContext();drawOriginalTypography(r.c,p,{images:new Map()});return r.calls}

test('all 54 selected current looks keep their independently editable fashion layouts',()=>{
 assert.equal(drafts.length,selectionSnapshot.current);assert.equal(selectionSnapshot.current,54);
 assert.deepEqual(ids,selectedTemplateKeys.filter(id=>id.startsWith('current:')));
 assert.equal(new Set(ids).size,drafts.length);
 for(const source of drafts){assert.equal(source.reviewStatus,'selected');assert.equal(source.editorial.designKey,'original-'+source.sourceId);assert.equal(source.editorial.layout,'curated');assert.ok(originalCopyRecords.some(s=>s.id===source.sourceId));assert.ok(originalCompositions[source.sourceId]);assert.ok(reviewCovers.some(s=>s.id===source.sourceId))}
});

test('active cover metadata has no public source-template associations or external publication mastheads',()=>{
 assert.equal(new Set(drafts.map(s=>s.name)).size,drafts.length);assert.equal(new Set(drafts.map(s=>s.editorial.masthead)).size,drafts.length);
 for(const source of drafts){
  for(const field of ['sourceReference','referenceFile','referenceFilename','reference'])assert.equal(Object.hasOwn(source,field),false,source.id+'/'+field);
  assert.match(source.editorial.masthead,/^[A-Z]{4,8}$/,source.id);assert.ok(!/\b(VOGUE|EBONY|ELLE|GSN)\b/.test(source.editorial.masthead));
  assert.ok(source.artDirectionNotes.length>=3);assert.ok(source.artDirectionNotes.every(note=>typeof note==='string'&&note.length>20));
  assert.equal(source.product,null);assert.equal(source.assets.background,undefined);assert.deepEqual(source.person,[0,0,100,100]);
 }
 // These assertions enforce product/data policy; they do not establish legal rights or artistic originality.
});

test('every selected current cover uses its local AI replacement at the declared PNG size',async()=>{
 for(const source of drafts){
  assert.match(source.assets.person,/^\/assets\/model-replacements\/current-\d{3}-v\d+\.png$/);
  const before=reviewCovers.find(s=>s.id===source.sourceId);assert.notEqual(source.assets.person,before.photo);
  const data=await readFile(new URL('./public'+source.assets.person,import.meta.url));assert.deepEqual([...data.subarray(0,8)],[137,80,78,71,13,10,26,10]);
  assert.deepEqual([data.readUInt32BE(16),data.readUInt32BE(20)],source.sampleSize,source.id);assert.deepEqual(sampleDimensions[source.assets.person],source.sampleSize);assert.ok(data.length>1000);
 }
});

test('the new full-page photographs retain natural proportions and the entire declared speaking face',()=>{
 for(const source of drafts){
  const p=createProject(source.id),person=portrait(p),[iw,ih]=sampleDimensions[person.src],[x,y,w,h]=person.crop;
  person.box.forEach((n,i)=>near(n,[0,0,100,100][i],source.id+' full photo'));
  assert.ok(x>=0&&y>=0&&w>0&&h>0&&x+w<=iw+1e-6&&y+h<=ih+1e-6,source.id);
  near(w/h,WIDTH/HEIGHT,source.id+' 4:5 crop');
  const full=source.face.map((n,i)=>n*(i%2?ih:iw)/100);assert.ok(full[0]>=x&&full[1]>=y&&full[0]+full[2]<=x+w&&full[1]+full[3]<=y+h,source.id+' face remains inside crop');
  const recovered=[x+p.face[0]*w/100,y+p.face[1]*h/100,p.face[2]*w/100,p.face[3]*h/100];recovered.forEach((n,i)=>near(n,full[i],source.id+' speaking area'));
 }
});

test('every masthead has the lowered inset, full magazine width and a large display size',()=>{
 for(const source of drafts){
  const p=createProject(source.id),base=originalCompositions[source.sourceId],resolved=originalComposition(p),masthead=resolved.slots.find(s=>s.field==='editorial.masthead');
  assert.equal(base.neverShrinkHeaderForFaces,true,source.id);assert.equal(base.headerMinimumInset,100);
  assert.equal(masthead.box[0],60);assert.equal(masthead.box[2],960);assert.ok(masthead.box[1]>=100&&masthead.box[1]<=150,source.id+' needs a real top inset');
  assert.ok(masthead.size>=190&&masthead.minSize>=190,source.id);assert.deepEqual(masthead.box,base.slots.find(s=>s.field==='editorial.masthead').box);

 }
});

test('the actual painter keeps the complete masthead large and fills its intended width',()=>{
 for(const source of drafts){
  const p=createProject(source.id),masthead=originalComposition(p).slots.find(s=>s.field==='editorial.masthead'),record=drawn(p).find(call=>call.kind==='fill'&&call.text===p.editorial.masthead);
  assert.ok(record,source.id+' full masthead must be painted as a complete line');assert.ok(record.size>=190,source.id+' title must not shrink for the face');
  near(record.left[0],60,source.id+' title left');near(record.right[0]-record.left[0],960,source.id+' title width');
  near(record.left[1],masthead.box[1],source.id+' title visible top');assert.ok(record.bottom[1]<=masthead.box[1]+masthead.box[3]+1,source.id);
 }
});

test('the full-page background photo is painted before masthead lettering',()=>{
 for(const source of drafts){
  const p=createProject(source.id),[iw,ih]=sampleDimensions[portrait(p).src],image={complete:true,naturalWidth:iw,naturalHeight:ih},r=recordingContext();
  paintCreative(r.c,p,{images:new Map([[portrait(p).src,{i:image}]])});
  const photoIndex=r.calls.findIndex(call=>call.kind==='image'),titleIndex=r.calls.findIndex(call=>call.kind==='fill'&&call.text===p.editorial.masthead);
  assert.ok(photoIndex>=0&&titleIndex>photoIndex,source.id+' must paint the scene before the title; subject foreground layering is reviewed separately');
 }
});

test('each revised layout exposes eight real editable fields and paints changes to each field',()=>{
 for(const source of drafts){
  const p=createProject(source.id),composition=originalComposition(p),fields=originalVisibleFields(p);
  assert.equal(fields.length,8,source.id);assert.equal(new Set(fields).size,8);assert.deepEqual(fields,composition.slots.map(s=>s.field));
  for(const field of fields){assert.ok(allowedFields.has(field),source.id+'/'+field);assert.equal(typeof get(p,field),'string');const a=clone(p),b=clone(p);set(a,field,'A');set(b,field,'B');assert.notDeepEqual(drawn(a),drawn(b),source.id+'/'+field+' must change actual painted content')}
 }
});

test('default text rectangles fit the cover, stay mutually separate and keep the speaking face clear',()=>{
 for(const source of drafts){
  const p=createProject(source.id),composition=originalComposition(p),face=pixelFace(p);
  assert.deepEqual(composition.unresolvedBodyFields,[],source.id);
  for(const [i,slot]of composition.slots.entries()){
   const[x,y,w,h]=slot.box;assert.ok(x>=0&&y>=0&&w>0&&h>0&&x+w<=WIDTH&&y+h<=HEIGHT,source.id+'/'+slot.field);
   if(slot.field!=='editorial.masthead')assert.equal(overlap(slot.box,face),false,source.id+'/'+slot.field+' overlaps face');
   for(const other of composition.slots.slice(i+1))assert.equal(overlap(slot.box,other.box),false,source.id+'/'+slot.field+' overlaps '+other.field);
  }
 }
});

test('portrait placement never shrinks or relocates the large masthead',()=>{
 for(const source of drafts){
  const p=createProject(source.id);portrait(p).src=creatorPhoto;portrait(p).crop=null;p.face=[30,10,30,30];p.faceConfirmed=true;
  const composition=originalComposition(p),masthead=composition.slots.find(s=>s.field==='editorial.masthead'),base=originalCompositions[source.sourceId].slots.find(s=>s.field==='editorial.masthead');
  assert.deepEqual(masthead.box,base.box);assert.equal(masthead.size,base.size);
 }
});

test('all visible and unused magazine words, photos and selected faces survive portable reopening',()=>{
 for(const source of drafts){
  const p=createProject(source.id);p.editorial.masthead='MY BRAND';p.hook='Our own main story';p.description='Our own supporting words.';
  p.editorial.coverLines[0].title='An optional story';p.editorial.coverLines[0].body='Hidden text still belongs to the creator.';p.editorial.coverLines[1].title='Another optional story';p.editorial.coverLines[1].body='Preserve this body even when it is not displayed.';p.cta='Our own next step';p.faceConfirmed=false;
  assert.deepEqual(unpackProject(packProject(p)),p,source.id);assert.equal(p.editorial.designKey,'original-'+source.sourceId);
 }
});

test('a creator upload replaces the whole sample photo without discarding editorial data',()=>{
 for(const source of drafts){
  const p=createProject(source.id),person=portrait(p),before=clone(p.editorial);person.src=creatorPhoto;person.crop=null;person.demo=false;p.face=[20,30,25,25];p.faceConfirmed=true;p.brandKit.logo=creatorPhoto;
  const restored=unpackProject(packProject(p));assert.deepEqual(restored,p);assert.equal(portrait(restored).src,creatorPhoto);assert.equal(portrait(restored).crop,null);assert.deepEqual(restored.editorial,before);assert.deepEqual(restored.face,p.face);
  const blank=createProject(source.id,{sampleImages:false});assert.equal(portrait(blank).src,EMPTY_IMAGE);assert.deepEqual(blank.editorial,createProject(source.id).editorial);
 }
});

test('missing, malformed and unknown revised layout keys are rejected before import',()=>{
 for(const key of [undefined,null,'',{},[],'original-unknown','reference-unknown-design']){
  const p=createProject(drafts[0].id);p.editorial.designKey=key;assert.throws(()=>validateProject(p),/composition|styling|layout|invalid/i,String(key));assert.throws(()=>unpackProject(JSON.stringify(p)),/composition|styling|layout|invalid|plain values/i,String(key));
 }
});

test('the public collection UI no longer exposes source-reference badges or approval claims',async()=>{
 const files=await Promise.all(['app.mjs','index.html','lookbook.mjs','lookbook.html'].map(file=>readFile(new URL('./public/'+file,import.meta.url),'utf8')));
 for(const source of files){assert.ok(!/See all 47|Reference-led|approved originals|Approved original|sourceReference|referenceFile|href="\/references\.html"/.test(source))}
 assert.match(files[0],/originalVisibleFields/);assert.match(files[0],/key\.startsWith\('original-'\)/);assert.ok(!/9 preview drafts|56 revised fashion drafts|500 completed/.test(files.join('\n')));assert.match(files[0],/selected|Selected/);assert.match(files[2],/selected|Selected/);
 const retired=await readFile(new URL('./public/references.html',import.meta.url),'utf8');assert.match(retired,/url=\/lookbook\.html/);assert.match(retired,/location\.replace\("\/lookbook\.html"\)/);assert.ok(!/references\.mjs|Screenshot|reference-grid/.test(retired));
});
