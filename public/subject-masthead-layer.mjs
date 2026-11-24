// Keep title pixels off the actual model silhouette without repainting, moving or
// resampling the photograph already on the main cover canvas.
import {portraitMaskIndex} from './portrait-mask-index.mjs';
import {expansionMaskIndex} from './expansion-data.mjs';

const WIDTH=1080,HEIGHT=1350;
const defaultBox=[60,112,960,224];
const enabled=p=>p?.editorial?.mastheadBehindModel===true;
const validBox=value=>Array.isArray(value)&&value.length===4&&value.every(Number.isFinite)&&value[2]>0&&value[3]>0;
const personLayer=p=>p?.layers?.find(layer=>layer.id==='person')||p?.layers?.find(layer=>layer.role==='person');
const knownPortraitMasks={...portraitMaskIndex,...expansionMaskIndex};
const portableImage=src=>typeof src==='string'&&/^data:image\/(png|jpeg|webp);base64,/.test(src);
const fingerprintCache=new Map();

// Export re-encodes a known photo as a data URL. Match that exact exported value
// to its source mask without duplicating a second copy of the photograph.
function portraitFingerprint(src){
 if(!portableImage(src))return null;
 if(fingerprintCache.has(src))return fingerprintCache.get(src);
 let first=0x811c9dc5,second=0x9e3779b9;
 for(let i=0;i<src.length;i++){const code=src.charCodeAt(i);first=Math.imul(first^code,0x01000193);second=Math.imul(second^code,0x85ebca6b)}
 const hex=n=>(n>>>0).toString(16).padStart(8,'0'),value='mt1:'+hex(first)+':'+hex(second)+':'+src.length.toString(16);
 // Keep only two photo strings; previews must not accumulate encoded assets.
 if(fingerprintCache.size>=2)fingerprintCache.delete(fingerprintCache.keys().next().value);
 fingerprintCache.set(src,value);return value;
}

export function retainPortablePortraitMask(p,sourceSrc,{maskIndex=knownPortraitMasks}={}){
 if(!enabled(p))return false;
 const person=personLayer(p),source=typeof sourceSrc==='string'&&Object.hasOwn(maskIndex,sourceSrc)?maskIndex[sourceSrc]:null;
 if(!person||!source||typeof source.maskSrc!=='string'||!source.maskSrc||!portableImage(person.src))return false;
 p.editorial.portraitMaskSource=sourceSrc;
 p.editorial.portraitMaskFingerprint=portraitFingerprint(person.src);
 return true;
}

function maskEntry(p,maskIndex){
 if(!enabled(p))return null;
 const person=personLayer(p);let entry=maskIndex?.[person?.src];
 if(!entry&&person&&portableImage(person.src)){
  const source=p.editorial.portraitMaskSource,fingerprint=p.editorial.portraitMaskFingerprint;
  if(typeof source==='string'&&typeof fingerprint==='string'&&Object.hasOwn(maskIndex,source)&&fingerprint===portraitFingerprint(person.src))entry=maskIndex[source];
 }
 if(!person||!entry||typeof entry.maskSrc!=='string'||!entry.maskSrc)return null;
 if(!Array.isArray(entry.size)||entry.size.length!==2||!entry.size.every(n=>Number.isFinite(n)&&n>0))return null;
 return {person,entry};
}

export function maskSourcesForProject(p,{maskIndex=knownPortraitMasks}={}){
 const match=maskEntry(p,maskIndex);return match?[match.entry.maskSrc]:[];
}

function makeCanvas(width,height){
 if(typeof OffscreenCanvas!=='undefined')return new OffscreenCanvas(width,height);
 if(typeof document!=='undefined'){
  const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;return canvas;
 }
 return null;
}

export function paintMastheadBehindSubject(c,p,{images,drawMasthead,box=defaultBox,canvasFactory=makeCanvas,maskIndex=knownPortraitMasks}={}){
 const match=maskEntry(p,maskIndex);
 if(!match||!validBox(box)||!validBox(match.person.box)||typeof drawMasthead!=='function')return false;
 const stored=images?.get(match.entry.maskSrc),mask=stored?.i||stored;
 if(!mask||mask.complete===false)return false;
 const maskWidth=Number(mask.naturalWidth??mask.width??0),maskHeight=Number(mask.naturalHeight??mask.height??0);
 if(maskWidth!==match.entry.size[0]||maskHeight!==match.entry.size[1])return false;
 const crop=match.person.crop?[...match.person.crop]:[0,0,maskWidth,maskHeight];
 if(!validBox(crop))return false;
 const destination=match.person.box.map((value,index)=>value*(index%2?HEIGHT:WIDTH)/100);
 let titleCanvas,titleContext,surfaceSaved=false;
 try{
  titleCanvas=canvasFactory(WIDTH,HEIGHT);if(!titleCanvas)return false;
  titleCanvas.width=WIDTH;titleCanvas.height=HEIGHT;
  titleContext=titleCanvas.getContext('2d');if(!titleContext)return false;
  titleContext.clearRect(0,0,WIDTH,HEIGHT);
  titleContext.save();surfaceSaved=true;
  titleContext.beginPath();titleContext.rect(...box);titleContext.clip();
  titleContext.globalCompositeOperation='source-over';titleContext.globalAlpha=1;
  drawMasthead(titleContext,p);
  titleContext.globalCompositeOperation='destination-out';titleContext.globalAlpha=1;
  titleContext.drawImage(mask,...crop,...destination);
  titleContext.globalCompositeOperation='source-over';
  titleContext.restore();surfaceSaved=false;
  c.save();
  try{c.globalCompositeOperation='source-over';c.globalAlpha=1;c.drawImage(titleCanvas,0,0,WIDTH,HEIGHT)}finally{c.restore()}
  return true;
 }catch{
  if(surfaceSaved)titleContext.restore();
  return false;
 }
}
