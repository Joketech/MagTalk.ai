import {expectedSelection} from './qa-fixtures/selection-contract.mjs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile,stat} from 'node:fs/promises';
import {createProject,validateProject,faceBox,renderValidation,EMPTY_IMAGE,starters,createPublication,publicationPages,switchPage} from './public/model.mjs';
import {sampleDimensions,catalogueFacts,generatedVariations,importableTemplates,archivedTemplates,legacyFashionTemplates} from './public/catalogue.mjs';
import {templateCatalogue as archived} from './public/templates.mjs';
import {packProject,unpackProject} from './public/project-io.mjs';
import {selectedTemplates,selectedTemplateKeys,selectionSnapshot} from './public/selected-template-data.mjs';
import {reviewCovers} from './public/review-data.mjs';
import {previousReviewCovers} from './public/previous-review-data.mjs';
import {expansionDrafts} from './public/expansion-data.mjs';

const stablePrefixIds=['couture-founder','scarlet-couture','beauty-atelier','executive-profile','product-sculpture','expertise-dossier','taste-enterprise','paris-muse','midnight-gold','studio-power','azure-founder','plum-atelier'];
const ids=starters.map(s=>s.id);
const clone=value=>structuredClone(value);
const layer=(p,id)=>p.layers.find(item=>item.id===id);

test('replacement photos keep face confirmation through save and cannot render with a guessed speaking area',()=>{
 const p=createProject('beauty-atelier');p.audio={name:'Voice.wav',type:'audio/wav',data:'data:audio/wav;base64,AA=='};p.faceConfirmed=false;
 const restored=unpackProject(packProject(p));assert.equal(restored.faceConfirmed,false);
 assert.throws(()=>renderValidation(restored),/Select the face/);
 restored.faceConfirmed=true;assert.equal(renderValidation(restored),true);assert.equal(unpackProject(packProject(restored)).faceConfirmed,true);
 delete restored.faceConfirmed;assert.equal(renderValidation(restored),true,'older manually selected face areas remain compatible');
 p.faceConfirmed='yes';assert.throws(()=>validateProject(p),/Face selection/);assert.throws(()=>unpackProject(JSON.stringify(p)));
});
const sceneStarters=()=>starters.filter(s=>['scene','curated'].includes(s.editorial.layout));
const near=(actual,expected,message)=>assert.ok(Math.abs(actual-expected)<1e-8,message||`${actual} != ${expected}`);

test('the public collection follows captured approvals and excludes all unpicked reviewed looks',()=>{
 assert.equal(starters.length,expectedSelection.total);assert.equal(catalogueFacts.designs,starters.length);assert.equal(catalogueFacts.selectedDesigns,expectedSelection.total);assert.equal(catalogueFacts.selectedCurrent,54);assert.equal(catalogueFacts.selectedPrevious,47);assert.equal(catalogueFacts.selectedExpansion,expectedSelection.expansion);
 assert.deepEqual(ids,selectedTemplateKeys);assert.deepEqual(starters,selectedTemplates);assert.equal(new Set(ids).size,expectedSelection.total);
 assert.equal(selectionSnapshot.total,expectedSelection.total);assert.equal(selectionSnapshot.expansion,expectedSelection.expansion);assert.equal(selectionSnapshot.excluded.length,expectedSelection.excludedCount);
 const numbers=Array.from({length:56},(_,i)=>i+1);
 assert.deepEqual(starters.filter(s=>s.sourceCollection==='current').map(s=>s.sourceNumber),numbers.filter(n=>![43,55].includes(n)));
 assert.deepEqual(starters.filter(s=>s.sourceCollection==='previous').map(s=>s.sourceNumber),numbers.filter(n=>![23,34,35,36,37,38,39,52,55].includes(n)));
 assert.deepEqual(starters.filter(s=>s.sourceCollection==='expansion').map(s=>s.sourceNumber),expectedSelection.expansionNumbers);
 const reviewed=[...reviewCovers.map(s=>'current:'+s.id),...previousReviewCovers.map(s=>'previous:'+s.id),...expansionDrafts.map(s=>'expansion:'+s.id)];
 const pendingExpansion=expansionDrafts.filter(s=>!selectedTemplateKeys.includes('expansion:'+s.id)).map(s=>'expansion:'+s.id);
 assert.deepEqual(new Set([...ids,...selectionSnapshot.excluded.map(s=>s.key),...pendingExpansion]),new Set(reviewed));
 for(const pending of pendingExpansion)assert.equal(ids.includes(pending),false,'a new review draft is not a selected design');
 for(const excluded of selectionSnapshot.excluded)assert.equal(ids.includes(excluded.key),false,excluded.key+' must not return to browsing');
 assert.equal(ids.includes('previous:couture-founder'),false,'deselected P023 stays removed');
 for(const source of starters){
  assert.equal(source.reviewStatus,'selected');assert.equal(source.id,source.sourceCollection+':'+source.sourceId);assert.ok(source.sourceNumber>=1&&(source.sourceCollection==='expansion'?expectedSelection.expansionNumbers.includes(source.sourceNumber):source.sourceNumber<=56));assert.match(source.sourceLabel,/^(Current #|Previous P|New )\d{3}$/);
  assert.equal(source.sourceReference,undefined);assert.equal(source.referenceFile,undefined);
  const p=createProject(source.id);validateProject(p);assert.equal(p.templateId,source.id);assert.deepEqual(p.layers,source.seedProject.layers);assert.deepEqual(p.editorial,source.seedProject.editorial);assert.deepEqual(p.face,source.seedProject.face);
  assert.ok(['promotion','service'].includes(p.purpose));assert.ok(p.editorial.masthead.trim().length>0&&p.editorial.masthead.length<=24&&p.editorial.coverLines.length>=(source.sourceCollection==='expansion'?1:2));
  const palette=[p.background,p.ink,p.accent];p.brandKit.primary='#FA754E';assert.deepEqual([p.background,p.ink,p.accent],palette,'app branding must not recolour artwork');
 }
 for(const id of stablePrefixIds)assert.equal(createProject(id).templateId,id,'old saved-project identifier remains compatible');
 assert.equal(createProject().templateId,ids[0]);
 const pair=starters.filter(s=>s.sourceId==='scarlet-couture');assert.equal(pair.length,2);assert.notEqual(pair[0].id,pair[1].id);assert.notEqual(pair[0].assets.person,pair[1].assets.person);
});

test('historical generated variations remain importable without being counted as public originals',()=>{
 assert.equal(generatedVariations.length,488,'preserve historical IDs for saved-project compatibility');
 assert.equal(catalogueFacts.unreviewedVariations,generatedVariations.length);
 assert.equal(new Set(importableTemplates.map(s=>s.id)).size,importableTemplates.length);
 assert.deepEqual(new Set(importableTemplates.map(s=>s.id)),new Set([...ids,...archivedTemplates.map(s=>s.id),...generatedVariations.map(s=>s.id)]));
 for(const source of generatedVariations){
  assert.equal(ids.includes(source.id),false);assert.equal(source.reviewStatus,'unreviewed-variation');
  assert.equal(source.editorial.layout,'library');
  const p=createProject(source.id);assert.equal(p.templateId,source.id);validateProject(p);
  p.hook='My saved campaign headline';assert.deepEqual(unpackProject(packProject(p)),p);
 }
});

test('every active photograph fills the cover and keeps its speaking area on the image',()=>{
 for(const source of sceneStarters()){
  const p=createProject(source.id),person=layer(p,'person'),speaker=faceBox(p);
  person.box.forEach((n,i)=>near(n,[0,0,100,100][i],source.id+' must fill the cover instead of using a portrait inset'));
  assert.equal(person.role,'person');
  assert.ok(speaker[2]>=3&&speaker[3]>=3,source.id+' needs a usable speaking area');
  assert.ok(speaker[0]>=0&&speaker[1]>=0&&speaker[0]+speaker[2]<=100&&speaker[1]+speaker[3]<=100,source.id);
  assert.notEqual(person.src,EMPTY_IMAGE);
 }
});

test('all sample assets exist with accurate dimensions and cover crops preserve natural proportions',async()=>{
 const sources=new Set(starters.flatMap(s=>Object.values(s.assets)));
 for(const src of sources){
  assert.match(src,/^\/assets\/(?:(?:collection|templates|library|references|couture|model-replacements|expansion)\/[a-z0-9-]+|emerald-camera-model|dark-editorial-studio)\.png$/);
  const url=new URL('./public'+src,import.meta.url);assert.ok((await stat(url)).size>1000);
  const data=await readFile(url);assert.equal(data.subarray(1,4).toString(),'PNG');
  const dimensions=sampleDimensions[src];assert.ok(dimensions,src+' needs declared dimensions');
  assert.deepEqual([data.readUInt32BE(16),data.readUInt32BE(20)],dimensions,src);
 }
 for(const id of ids){
  const p=createProject(id);
  for(const image of p.layers){
   const sourceDimensions=sampleDimensions[image.src];
   if(image.crop){
    const [x,y,w,h]=image.crop;
    assert.ok(x>=0&&y>=0&&w>0&&h>0&&x+w<=sourceDimensions[0]+1e-8&&y+h<=sourceDimensions[1]+1e-8,id+' crop must stay in the source image');
   }
   if(image.role==='background')continue;
   const dimensions=image.crop?.slice(2)||sourceDimensions;
   near(image.box[2]*p.width/(image.box[3]*p.height),dimensions[0]/dimensions[1],id+'/'+image.id+' must not stretch the photograph');
  }
 }
});

test('all scene speaking areas map back to the source face after crop, export and page creation',()=>{
 for(const source of sceneStarters()){
  const p=createProject(source.id),portrait=layer(p,'person');
  assert.ok(portrait.crop);const [iw,ih]=sampleDimensions[portrait.src],[cx,cy,cw,ch]=portrait.crop;
  const sourceFace=source.face.map((n,i)=>n*(i%2?ih:iw)/100);
  assert.ok(sourceFace[0]>=cx&&sourceFace[1]>=cy&&sourceFace[0]+sourceFace[2]<=cx+cw&&sourceFace[1]+sourceFace[3]<=cy+ch,source.id+' crop must include the entire face');
  const recovered=[cx+p.face[0]*cw/100,cy+p.face[1]*ch/100,p.face[2]*cw/100,p.face[3]*ch/100];
  recovered.forEach((n,i)=>near(n,sourceFace[i],source.id+' speaker crop must correspond to the original face'));
  const restored=unpackProject(packProject(p));
  assert.equal(restored.editorial.layout,source.editorial.layout);assert.deepEqual(restored.layers,p.layers);assert.deepEqual(restored.face,p.face);
  for(const page of createPublication(p).pages.slice(1)){
   const person=layer(page,'person');assert.equal(person.crop,null);assert.deepEqual(page.face,source.face);
   near(person.box[2]*page.width/(person.box[3]*page.height),iw/ih,source.id+' inside-page portrait must keep its source proportions');
  }
 }
});

test('speaking areas remain inside both the portrait and the creative in every design',()=>{
 for(const id of ids){const p=createProject(id),speaker=layer(p,'person'),f=p.face,b=faceBox(p);
  assert.ok(f[0]>=0&&f[1]>=0&&f[2]>=3&&f[3]>=3&&f[0]+f[2]<=100&&f[1]+f[3]<=100,id);
  assert.ok(b[0]>=speaker.box[0]&&b[1]>=speaker.box[1]);
  assert.ok(b[0]>=0&&b[1]>=0&&b[0]+b[2]<=100&&b[1]+b[3]<=100,id);
  assert.equal(speaker.demo,true);assert.notEqual(speaker.src,EMPTY_IMAGE);
 }
});

test('creator-photo mode clears sample portrait and product images while retaining editable styling',()=>{
 for(const id of ids){
  const sample=createProject(id),blank=createProject(id,{sampleImages:false});validateProject(blank);
  assert.deepEqual(blank.editorial,sample.editorial);assert.deepEqual([blank.background,blank.ink,blank.accent],[sample.background,sample.ink,sample.accent]);
  for(const image of blank.layers){if(image.id==='background'){assert.deepEqual(image,layer(sample,'background'));continue}assert.equal(image.src,EMPTY_IMAGE);assert.equal(image.demo,false);assert.equal(image.crop,null)}
  assert.throws(()=>renderValidation(blank),/portrait/);
 }
 const p=createProject('product-journal',{sampleImages:false});layer(p,'person').src='data:image/png;base64,AA==';layer(p,'person').demo=false;
 assert.throws(()=>renderValidation(p),/product image/);
 layer(p,'product').src='data:image/png;base64,AQ==';layer(p,'product').demo=false;
 assert.throws(()=>renderValidation(p),/narration/);
});

test('business-shoot covers avoid forced product boxes while selected product compositions retain their original overlays',()=>{
 const products=starters.filter(s=>s.product),shoots=starters.filter(s=>!s.product);
 assert.equal(catalogueFacts.productOverlays,products.length);assert.equal(catalogueFacts.businessShoots,shoots.length);assert.equal(products.length,2);assert.equal(shoots.length,expectedSelection.total-2);
 assert.ok(starters.filter(s=>s.sourceCollection==='current').every(s=>s.product===null));
 for(const source of starters)for(const sampleImages of [true,false])assert.equal(createProject(source.id,{sampleImages}).layers.some(l=>l.id==='product'),Boolean(source.product),source.id);
 const legacy=createProject('product-journal');assert.ok(layer(legacy,'product'));assert.equal(legacy.purpose,'promotion');assert.notEqual(layer(legacy,'person'),layer(legacy,'product'));
});

test('historical recipe metadata survives project and publication round trips',()=>{
 for(const source of generatedVariations){
  const p=createProject(source.id),speaker=faceBox(p);p.editorial.designFace.forEach((value,index)=>near(value,speaker[index],source.id+' design face must match the speaker'));assert.deepEqual(p.editorial.productFrame,source.product);
  const restored=unpackProject(packProject(p));
  for(const key of ['layout','designKey','designFace','productFrame'])assert.deepEqual(restored.editorial[key],p.editorial[key],source.id+'/'+key);
  const blank=createProject(source.id,{sampleImages:false});assert.deepEqual(blank.editorial.designFace,p.editorial.designFace,'empty-photo mode retains intended design placement');
 }
 let p=createPublication(createProject(generatedVariations.find(s=>s.product).id));const coverId=p.activePageId;
 p.editorial.masthead='MY CUSTOM COVER';p=switchPage(p,p.pages[1].id);
 const restored=unpackProject(packProject({...p,pages:publicationPages(p)})),cover=restored.pages.find(page=>page.id===coverId);
 assert.equal(cover.editorial.layout,'library');assert.ok(cover.editorial.designKey);assert.equal(cover.editorial.masthead,'MY CUSTOM COVER');assert.ok(cover.editorial.designFace.length===4&&cover.editorial.productFrame.length===4);
});

test('portrait and product replacement stays independent in every product composition',()=>{
 for(const source of generatedVariations.filter(s=>s.product)){
  const p=createProject(source.id),before=clone(p),product=clone(layer(p,'product'));
  layer(p,'person').src='data:image/png;base64,AA==';layer(p,'person').demo=false;layer(p,'person').box[0]+=3;
  assert.deepEqual(layer(p,'product'),product);assert.deepEqual(createProject(source.id),before);
  const portrait=clone(layer(p,'person'));layer(p,'product').src='data:image/png;base64,AQ==';layer(p,'product').demo=false;
  assert.deepEqual(layer(p,'person'),portrait);validateProject(p);
  const speaker=faceBox(p);p.selected='product';
  assert.deepEqual(faceBox(p),speaker,'selecting the product must not turn it into the speaker');
 }
 const p=archivedProject(archivedTemplates.find(s=>s.id==='couture-founder')),portrait=clone(layer(p,'person'));
 layer(p,'background').src='data:image/png;base64,Ag==';assert.deepEqual(layer(p,'person'),portrait);validateProject(p);
});

test('scene layouts, sample flags and each page survive portable project round trips',()=>{
 for(const id of ids){const p=createProject(id);p.editorial.masthead='MY CUSTOM ISSUE';
  const json=JSON.parse(JSON.stringify(p));validateProject(json);assert.deepEqual(json,p);
  const reopened=unpackProject(packProject(p));assert.deepEqual(reopened,p,id);
 }
 let magazine=createPublication(createProject('current:beauty-atelier'));const coverId=magazine.activePageId;
 layer(magazine,'person').src='data:image/png;base64,AA==';layer(magazine,'person').demo=false;
 magazine=switchPage(magazine,magazine.pages[1].id);
 const exported={...magazine,pages:publicationPages(magazine)},restored=unpackProject(packProject(exported));
 const cover=restored.pages.find(page=>page.id===coverId);
 assert.equal(cover.editorial.layout,'curated');assert.equal(cover.editorial.designKey,'original-beauty-atelier');assert.equal(layer(cover,'person').demo,false);assert.equal(layer(cover,'person').src,'data:image/png;base64,AA==');
 assert.equal(layer(cover,'product'),undefined);
});

test('the six archived cover artworks stay importable without returning their old layouts to the gallery',()=>{
 for(const source of archived){
  const p=createProject(source.id);p.name=source.name;p.hook='My saved original cover';p.editorial=clone(source.editorial);
  p.layers=Object.entries(source.assets).map(([role,src])=>({id:role,role,type:'image',src,box:role==='background'?[0,0,100,100]:clone(source[role]),crop:null,demo:true,opacity:1}));
  p.face=[20,5,60,40];validateProject(p);
  const restored=unpackProject(packProject(p));assert.deepEqual(restored,p);assert.equal(restored.editorial.layout,undefined);
 }
 assert.equal(starters.find(s=>s.id==='current:product-sculpture').editorial.layout,'curated');
 assert.notEqual(starters.find(s=>s.id==='current:expertise-dossier').name,'The Creative Alchemist');
});

test('imports reject invalid layouts, image roles, sample flags and unapproved asset references',()=>{
 for(const mutate of [
  p=>p.editorial.layout='script',p=>layer(p,'person').role='script',p=>layer(p,'person').role='background',p=>layer(p,'person').demo='true',p=>layer(p,'person').demo=null,
  p=>layer(p,'person').src='asset:999',p=>layer(p,'person').src='/assets/collection/../magtalk-mark.svg',p=>layer(p,'person').src='/assets/collection/not-in-catalogue.png',
  p=>layer(p,'person').src='https://untrusted.invalid/founder.png'
 ]){const p=createProject();mutate(p);assert.throws(()=>validateProject(p));assert.throws(()=>unpackProject(JSON.stringify(p)))}
 const legacy=createProject('service-review');delete layer(legacy,'person').role;delete layer(legacy,'person').demo;validateProject(legacy);
});

test('imports reject unsupported library keys and malformed placement metadata',()=>{
 const source=generatedVariations.find(s=>s.product);
 for(const mutate of [
  p=>p.editorial.designKey='script:01',p=>p.editorial.designKey='couture:99',p=>p.editorial.designKey='couture:00',
  p=>p.editorial.designFace='face',p=>p.editorial.designFace=[0,0,0,12],p=>p.editorial.designFace=[95,0,12,12],
  p=>p.editorial.productFrame='product',p=>p.editorial.productFrame=[0,0,-1,20],p=>p.editorial.productFrame=[0,95,20,20]
 ]){const p=createProject(source.id);mutate(p);assert.throws(()=>validateProject(p));assert.throws(()=>unpackProject(JSON.stringify(p)))}
});

function archivedProject(s){
 const p=createProject(s.id);
 for(const key of ['name','niche','background','ink','accent','brand','hook','description','cta','script','purpose'])if(s[key]!==undefined)p[key]=clone(s[key]);
 p.editorial=clone(s.editorial);p.brandKit={name:s.brand,primary:s.accent,secondary:s.background,logo:null,website:''};p.duration=12;p.cues=[];p.audio=null;p.pageKind='cover';
 p.layers=Object.entries(s.assets||{}).map(([role,src])=>({id:role,role,type:'image',src,box:role==='background'?[0,0,100,100]:clone(s[role]),crop:role==='person'&&s.personCrop?clone(s.personCrop):null,demo:true,opacity:1}));
 const person=layer(p,'person'),dims=sampleDimensions[person.src],crop=person.crop;
 p.face=crop?[(s.face[0]*dims[0]/100-crop[0])/crop[2]*100,(s.face[1]*dims[1]/100-crop[1])/crop[3]*100,s.face[2]*dims[0]/crop[2],s.face[3]*dims[1]/crop[3]]:clone(s.face);
 p.selected='person';return p;
}
test('all 56 earlier saved cover styles remain importable without returning to the public collection',()=>{
 assert.equal(archivedTemplates.length,56);
 for(const s of archivedTemplates){const p=archivedProject(s);p.hook='My saved cover words';validateProject(p);assert.deepEqual(unpackProject(packProject(p)),p,s.id);assert.equal(starters.some(n=>n.id===s.id),false,'legacy IDs stay outside the selected gallery')}
});
