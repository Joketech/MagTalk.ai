import {test} from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createCanvas,loadImage} from '@napi-rs/canvas';
import {expansionDrafts,projectForExpansionDraft} from './public/expansion-data.mjs';
import {expansionComposition} from './public/expansion-layouts.mjs';
import {paintCreative} from './public/render.mjs';
import {maskSourcesForProject} from './public/subject-masthead-layer.mjs';

const root=path.dirname(fileURLToPath(import.meta.url)),W=1080,H=1350;
const overlaps=(a,b)=>a[0]<b[0]+b[2]&&a[0]+a[2]>b[0]&&a[1]<b[1]+b[3]&&a[1]+a[3]>b[1];
const inside=(a,b)=>a[0]>=b[0]&&a[1]>=b[1]&&a[0]+a[2]<=b[0]+b[2]&&a[1]+a[3]<=b[1]+b[3];
function render(project,images){
 const canvas=createCanvas(W,H),previous=globalThis.OffscreenCanvas;
 globalThis.OffscreenCanvas=class{constructor(width,height){return createCanvas(width,height)}};
 try{paintCreative(canvas.getContext('2d'),project,{images});return canvas}
 finally{if(previous===undefined)delete globalThis.OffscreenCanvas;else globalThis.OffscreenCanvas=previous}
}

test('all twenty Batch12 studio covers paint an uploaded logo in a reserved box without obscuring faces, words or the rest of the photograph',async()=>{
 const drafts=expansionDrafts.filter(draft=>draft.batch===12);
 assert.equal(drafts.length,20);
 const sample=createCanvas(20,8),sampleContext=sample.getContext('2d');
 sampleContext.fillStyle='#e3138f';sampleContext.fillRect(0,0,20,8);
 const logoSrc=sample.toDataURL('image/png'),logo=await loadImage(logoSrc),expected=sampleContext.getImageData(10,4,1,1).data;
 for(const draft of drafts){
  const original=projectForExpansionDraft(draft),originalBefore=structuredClone(original),composition=expansionComposition(original),box=composition.logoBox;
  assert.ok(inside(box,[0,0,W,H]),draft.id+' logo leaves the page');
  const face=original.face.map((value,index)=>value*(index%2?H:W)/100);
  assert.equal(overlaps(box,face),false,draft.id+' logo intersects speaking face');
  assert.equal(composition.slots.length,8);
  for(const slot of composition.slots)assert.equal(overlaps(box,slot.box),false,draft.id+' logo overlaps '+slot.field);
  const images=new Map();
  for(const src of new Set([...original.layers.map(layer=>layer.src),...maskSourcesForProject(original)]))images.set(src,{i:await loadImage(path.join(root,'public',src))});
  const withoutLogo=render(original,images),withLogo=structuredClone(original);
  withLogo.brandKit.logo=logoSrc;images.set(logoSrc,{i:logo});
  const withLogoBefore=structuredClone(withLogo),painted=render(withLogo,images),context=painted.getContext('2d');
  assert.deepEqual(context.getImageData(Math.floor(box[0]+box[2]/2),Math.floor(box[1]+box[3]/2),1,1).data,expected,draft.id+' actual studio painter omitted or altered the uploaded logo');
  const before=withoutLogo.getContext('2d').getImageData(0,0,W,H).data,after=context.getImageData(0,0,W,H).data;
  let changed=0;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
   const at=(y*W+x)*4;
   const differs=before[at]!==after[at]||before[at+1]!==after[at+1]||before[at+2]!==after[at+2]||before[at+3]!==after[at+3];
   if(!differs)continue;
   changed++;assert.ok(x>=box[0]&&x<box[0]+box[2]&&y>=box[1]&&y<box[1]+box[3],draft.id+' uploading a logo repainted pixels outside its reserved box');
  }
  assert.ok(changed>100,draft.id+' upload made no visible pixel change');
  assert.deepEqual(original,originalBefore,draft.id+' rendering mutated the default project');
  assert.deepEqual(withLogo,withLogoBefore,draft.id+' rendering mutated the creator project');
 }
});
