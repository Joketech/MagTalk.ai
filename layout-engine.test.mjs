import {test} from 'node:test';
import assert from 'node:assert/strict';
import {layoutFamilies,buildLayoutRecipe,parseDesignKey,recipeForDesignKey,drawLayout} from './public/layout-engine.mjs';
import {generatedVariations} from './public/catalogue.mjs';

const faceZones=[[40,18,20,20],[40.5,6.8,11,10.8],[46,18,29,30],[56,8,14,13],[25,17,40,38]];
const products={2:[4,74,50,21],15:[4,52,22,23],16:[4,74,50,21],17:[7,76,61,20]};
const overlap=(a,b)=>a[0]<b[0]+b[2]&&a[0]+a[2]>b[0]&&a[1]<b[1]+b[3]&&a[1]+a[3]>b[1];
const pixel=b=>b.map((n,i)=>n*(i%2?1350:1080)/100);

test('historical recipe keys and editable fields remain reproducible',()=>{
 assert.equal(layoutFamilies.length,20);const signatures=new Set,keys=new Set;
 for(let familyIndex=0;familyIndex<20;familyIndex++)for(let editionIndex=0;editionIndex<25;editionIndex++){
  const face=faceZones[familyIndex%faceZones.length],product=products[familyIndex]||null;
  const recipe=buildLayoutRecipe(familyIndex,editionIndex,face,product);
  assert.deepEqual(parseDesignKey(recipe.designKey),{familyIndex,editionIndex});
  assert.deepEqual(recipeForDesignKey(recipe.designKey,face,product),recipe);
  assert.equal(recipe.hiddenFields.length,0);assert.equal(recipe.slots.length,12);
  assert.equal(new Set(recipe.slots.map(s=>s.field)).size,12);
  keys.add(recipe.designKey);signatures.add(JSON.stringify(recipe.slots.map(s=>s.box)));
 }
 assert.equal(keys.size,500);assert.equal(signatures.size,500,'check historical recipe serialization; this is not evidence of 500 original designs');
});

test('historical text arrangements avoid faces, products, other text and cover edges',()=>{
 for(let family=0;family<20;family++)for(let edition=0;edition<25;edition++){
  const face=faceZones[family%faceZones.length],product=products[family]||null,recipe=buildLayoutRecipe(family,edition,face,product),blocked=[pixel(face),...(product?[pixel(product)]:[])];
  for(const [index,slot]of recipe.slots.entries()){
   const [x,y,w,h]=slot.box;assert.ok(x>=0&&y>=0&&w>0&&h>0&&x+w<=1080&&y+h<=1350,recipe.designKey+'/'+slot.id);
   for(const exclusion of blocked)assert.equal(overlap(slot.box,exclusion),false,recipe.designKey+'/'+slot.id+' must clear speaking face and product');
   for(const other of recipe.slots.slice(index+1))assert.equal(overlap(slot.box,other.box),false,recipe.designKey+'/'+slot.id+' must not collide with '+other.id);
   assert.equal(overlap(slot.box,recipe.logoBox),false,recipe.designKey+'/'+slot.id+' must keep the business logo separate');
  }
 }
});

test('invalid layout requests fail before rendering imported data',()=>{
 for(const key of ['',null,'couture:00','couture:26','unknown:01','city:1','city:01:extra','../city:01'])assert.throws(()=>parseDesignKey(key));
 for(const args of [[-1,0],[20,0],[0,-1],[0,25],[.5,1],[0,1,[0,0,0,10]],[0,1,[0,0,10,NaN]]])assert.throws(()=>buildLayoutRecipe(...args));
});

test('hidden historical variations retain every copy field and their saved face and product areas',()=>{
 let checked=0;
 for(const source of generatedVariations){
  if(source.editorial.layout!=='library')continue;
  const {designKey,designFace,productFrame}=source.editorial,recipe=recipeForDesignKey(designKey,designFace,productFrame),blocked=[pixel(designFace),...(productFrame?[pixel(productFrame)]:[])];
  assert.equal(recipe.slots.length,12,source.id);assert.deepEqual(recipe.hiddenFields,[],source.id);
  for(const [index,slot]of recipe.slots.entries()){
   for(const exclusion of blocked)assert.equal(overlap(slot.box,exclusion),false,source.id+'/'+slot.id+' collides with its real image face/product area');
   for(const other of recipe.slots.slice(index+1))assert.equal(overlap(slot.box,other.box),false,source.id+'/'+slot.id+' collides with '+other.id);
   const [x,y,w,h]=slot.box;assert.ok(x>=0&&y>=0&&x+w<=1080&&y+h<=1350,source.id+'/'+slot.id);
  }
  checked++;
 }
 assert.equal(checked,488,'historical variations remain compatible outside the public gallery');
});

test('rendered copy stays inside its assigned rectangle and typography choice reaches the canvas',()=>{
 const painted=[];let activeSlot;
 const c={font:'',fillStyle:'',save(){},restore(){},measureText(value){const size=Number(/([\d.]+)px/.exec(this.font)?.[1]||20);return {width:String(value).length*size*.47}},fillText(value,x,y){painted.push({value,x,y,font:this.font,slot:activeSlot})}};
 const recipe=buildLayoutRecipe(0,3,[40,18,20,20]);
 const p={ink:'#fff7ef',accent:'#cfad62',background:'#292420',brand:'Your business',hook:'YOUR BUSINESS HAS A POINT OF VIEW AND A STORY THAT DESERVES TO BE SHARED',description:'Introduce your approach and the people behind your business. '.repeat(30),cta:'Discover our story',niche:'Business magazine',brandKit:{name:'Your business',website:'yourbusiness.example'},editorial:{font:'modern',titleScale:1,masthead:'MAGTALK.AI',issue:'THE BUSINESS EDITION',kicker:'A BUSINESS WITH A VOICE',coverLines:[{title:'YOUR SERVICES AND YOUR EXPERTISE',body:'Explain the way you work. '.repeat(20)},{title:'MEET THE BUSINESS OWNER',body:'Introduce the people behind the work. '.repeat(20)}]}};
 for(const slot of recipe.slots){activeSlot=slot;drawLayout(c,p,{...recipe,slots:[slot]})}
 assert.ok(painted.length>12);
 for(const item of painted){const [x,y,w,h]=item.slot.box,size=Number(/([\d.]+)px/.exec(item.font)[1]);assert.ok(item.y>=y&&item.y+size*.2<=y+h+.01,JSON.stringify(item));const width=c.measureText.call({font:item.font},item.value).width;const left=item.slot.align==='center'?item.x-width/2:item.slot.align==='right'?item.x-width:item.x;assert.ok(left>=x-.01&&left+width<=x+w+.01)}
 assert.ok(painted.filter(item=>item.slot.display).every(item=>item.font.includes('Segoe UI')),'modern choice should affect masthead and main headline');
 painted.length=0;p.editorial.font='editorial';const modernRecipe=buildLayoutRecipe(7,3,[40,18,20,20]);
 for(const slot of modernRecipe.slots.filter(s=>s.display)){activeSlot=slot;drawLayout(c,p,{...modernRecipe,slots:[slot]})}
 assert.ok(painted.length>=2);assert.ok(painted.every(item=>!item.font.includes('Segoe UI')&&item.font.includes('400 ')),'editorial choice should restore serif type in a modern-default family');
});

function contrastRatio(hex,channels){
 const light=values=>values.map(value=>{const n=value/255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4}).reduce((sum,n,index)=>sum+n*[.2126,.7152,.0722][index],0);
 const colour=light(hex.slice(1).match(/../g).map(n=>parseInt(n,16))),background=light(channels);return (Math.max(colour,background)+.05)/(Math.min(colour,background)+.05);
}
function sampledCanvas(scale,background){
 const records=[],strokes=[],reads=[];
 const c={canvas:{width:Math.round(1080*scale),height:Math.round(1350*scale)},font:'',fillStyle:'',save(){},restore(){},getTransform(){return {a:scale,b:0,c:0,d:scale,e:0,f:0}},measureText(value){const size=Number(/([\d.]+)px/.exec(this.font)?.[1]||20);return {width:String(value).length*size*.47}},fillText(value,x,y){records.push({value,x,y,colour:this.fillStyle})},strokeText(value,x,y){strokes.push({value,x,y,colour:this.strokeStyle})},getImageData(left,top,width,height){
  reads.push([left,top,width,height]);const data=new Uint8ClampedArray(width*height*4);
  for(let y=0;y<height;y++)for(let x=0;x<width;x++){const at=(y*width+x)*4,rgb=background((left+x)/scale,(top+y)/scale);data[at]=rgb[0];data[at+1]=rgb[1];data[at+2]=rgb[2];data[at+3]=255}
  return {data,width,height};
 }};
 return {c,records,strokes,reads};
}

test('thumbnail contrast follows the photo under each text line while keeping legible palette colours',()=>{
 const {c,records,reads}=sampledCanvas(.4,(_x,y)=>y<260?[218,220,219]:[18,18,18]);
 const source=generatedVariations.find(s=>s.id==='mag-technology-13'),p={...source,hook:'BUILDING\nYOUR NEXT\nCHAPTER',editorial:{...source.editorial,masthead:'VISION'},brandKit:{name:'Your business',website:'yourbusiness.example'}};
 const base=buildLayoutRecipe(19,12,p.editorial.designFace),masthead={...base.slots.find(s=>s.id==='masthead'),box:[45,35,990,150]},headline={...base.slots.find(s=>s.id==='headline'),box:[650,450,380,260],maxLines:3,mixedAccent:true},body={...base.slots.find(s=>s.id==='deck'),box:[650,750,350,100]};
 const recipe={...base,slots:[masthead,headline,body]};drawLayout(c,p,recipe);
 assert.deepEqual(reads,[[0,0,432,540]],'sample the painted thumbnail once at its actual scaled dimensions');
 assert.equal(records.find(item=>item.value==='VISION').colour,p.ink,'dark type must remain dark on the light studio wall');
 for(const item of records.filter(item=>item.value!=='VISION'))assert.ok(contrastRatio(item.colour,[18,18,18])>=(['BUILDING','YOUR NEXT','CHAPTER'].includes(item.value)?4:4.5),item.value+' needs readable contrast on a black jacket');
 assert.notEqual(records.find(item=>item.value==='CHAPTER').colour,p.accent,'mixed accent lines need the same contrast correction');
 records.length=0;p.ink='#dcec49';drawLayout(c,p,{...base,slots:[headline]});
 assert.equal(records.find(item=>item.value==='BUILDING').colour,p.ink,'keep a requested palette colour that is already legible');
});

test('mixed photographic lines receive a subtle contrasting edge without opaque panels',()=>{
 const {c,records,strokes}=sampledCanvas(.25,(x,_y)=>x<800?[32,32,32]:[230,232,231]);
 const recipe=buildLayoutRecipe(19,12,[39,21,20,20]),slot={...recipe.slots.find(s=>s.id==='headline'),box:[640,450,380,260],align:'left',mixedAccent:true,maxLines:3};
 const p={ink:'#182622',accent:'#226454',background:'#d8dcdb',hook:'BUILDING\nYOUR NEXT\nCHAPTER',editorial:{font:'modern',titleScale:1}};
 drawLayout(c,p,{...recipe,slots:[slot]});assert.equal(records.length,3);assert.ok(strokes.length>0,'an edge keeps light type readable where a line also crosses a light wall');
 assert.equal(records.find(item=>item.value==='CHAPTER').colour,'#fff7e8','when no colour passes across the mixed black/grey line, choose the strongest fill for its black median background');
 const fallback=sampledCanvas(.25,()=>[15,15,15]);fallback.c.getImageData=()=>{throw Error('Unavailable image data')};
 assert.doesNotThrow(()=>drawLayout(fallback.c,p,{...recipe,slots:[slot]}));assert.equal(fallback.records[0].colour,p.ink,'unavailable pixel reads retain the requested colour');
});
