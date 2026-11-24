import {test} from 'node:test';
import assert from 'node:assert/strict';
import {withReadableText} from './public/layout-engine.mjs';

const palette={ink:'#17191b',accent:'#ad1726',background:'#fff7e8'};
const channels=hex=>hex.slice(1).match(/../g).map(value=>parseInt(value,16));

// This fixture represents an already-painted thumbnail. Native text records the
// actual ink received, rather than reproducing the engine's contrast algorithm.
function thumbnail(photo){
 const c={
  canvas:{width:108,height:135},matrix:{a:.1,b:0,c:0,d:.1,e:0,f:0},
  font:'600 40px Georgia',textAlign:'left',fillStyle:palette.ink,
  strokeStyle:'#734953',lineWidth:3.5,lineJoin:'bevel',reads:[],painted:[],fail:null,
  getTransform(){return {...this.matrix}},
  getImageData(x,y,width,height){
   this.reads.push({x,y,width,height});
   const data=new Uint8ClampedArray(width*height*4);
   for(let row=0;row<height;row++)for(let column=0;column<width;column++){
    const offset=(row*width+column)*4;
    data.set([...channels(photo(x+column,y+row)),255],offset);
   }
   return {data,width,height};
  },
  measureText(value){
   const size=Number(/([\d.]+)px/.exec(this.font)?.[1]||40);
   return {width:String(value).length*size*.5,actualBoundingBoxAscent:size*.8,actualBoundingBoxDescent:size*.2};
  },
  fillText(...args){
   if(this.fail==='fill')throw Error('Native fill failed');
   this.painted.push({kind:'fill',text:args[0],colour:this.fillStyle,args});
  },
  strokeText(...args){
   if(this.fail==='stroke')throw Error('Native stroke failed');
   this.painted.push({kind:'stroke',text:args[0],colour:this.strokeStyle,args});
  }
 };
 return c;
}

function nativeState(c){return {fillText:c.fillText,strokeText:c.strokeText,fillStyle:c.fillStyle,strokeStyle:c.strokeStyle,lineWidth:c.lineWidth,lineJoin:c.lineJoin}}
function restored(c,before){for(const [key,value]of Object.entries(before))assert.equal(c[key],value,key+' must be restored')}

test('photo-aware type uses ivory on red and black jackets while keeping black on light gray',()=>{
 const c=thumbnail(x=>x<36?'#950f1e':x<72?'#080a0c':'#d0d1d2'),before=nativeState(c);
 const result=withReadableText(c,palette,()=>{
  c.fillText('BUSINESS',100,300);
  c.fillText('BUSINESS',400,300);
  c.fillText('BUSINESS',800,300);
  return 'cover complete';
 });
 assert.equal(result,'cover complete');
 assert.deepEqual(c.painted.filter(call=>call.kind==='fill').map(call=>call.colour),['#fff7e8','#fff7e8','#17191b']);
 restored(c,before);
});

test('thumbnail text reuses one painted-photo snapshot and restores native methods and styles after errors',()=>{
 const c=thumbnail(()=>'#080a0c'),before=nativeState(c);
 withReadableText(c,palette,()=>{
  for(let line=0;line<12;line++)c.fillText('Cover line',60,130+line*75);
  c.strokeText('Outline',60,1150);
 });
 assert.deepEqual(c.reads,[{x:0,y:0,width:108,height:135}],'a full-resolution cover read is unnecessary for a scaled thumbnail');
 restored(c,before);

 c.fail='fill';
 assert.throws(()=>withReadableText(c,palette,()=>c.fillText('Headline',60,300)),/Native fill failed/);
 restored(c,before);
 c.fail='stroke';
 assert.throws(()=>withReadableText(c,palette,()=>c.strokeText('Headline',60,300)),/Native stroke failed/);
 restored(c,before);
 c.fail=null;
 assert.throws(()=>withReadableText(c,palette,()=>{c.fillText('Headline',60,300);throw Error('Cover callback failed')}),/Cover callback failed/);
 restored(c,before);
 assert.equal(c.reads.length,4,'each cover invocation takes its own snapshot, including interrupted renders');
 assert.ok(c.reads.every(read=>read.width===108&&read.height===135));
});

test('a first rotated masthead samples its device-space photo region within the original cover extent',()=>{
 const c=thumbnail((x,y)=>x>=47&&x<=55&&y>=29&&y<=39?'#950f1e':'#d0d1d2');
 withReadableText(c,palette,()=>{
  // A vertical masthead moves this logical text box onto the red jacket.
  // Its unrotated coordinates would lie on gray and incorrectly retain black.
  c.matrix={a:0,b:.1,c:-.1,d:0,e:100,f:0};
  c.fillText('TURN',300,500);
  c.matrix={a:.1,b:0,c:0,d:.1,e:0,f:0};
  c.fillText('BASE',700,100);
 });
 assert.deepEqual(c.painted.filter(call=>call.kind==='fill').map(call=>call.colour),['#fff7e8','#17191b']);
 assert.equal(c.reads.length,1,'rotation reuses the cover snapshot');
});
