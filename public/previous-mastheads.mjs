// The earlier collection gets a new masthead pass without changing its photographs
// or authored story arrangements. Only explicitly opted-in projects use this pass.
import {curatedCompositions} from './curated-render.mjs';
import {referenceCompositions} from './reference-render.mjs';
import {editorialCompositions} from './editorial-render.mjs';
import {campaignCompositions} from './campaign-render.mjs';

const HEADER=Object.freeze([60,112,960,224]);
const SERIF="'Baskerville Old Face', 'Times New Roman', Georgia, serif";
const SANS="'Segoe UI', Arial, sans-serif";
const enabled=p=>p?.editorial?.mastheadBehindModel===true;
const overlaps=(a,b)=>a[0]<b[0]+b[2]&&a[0]+a[2]>b[0]&&a[1]<b[1]+b[3]&&a[1]+a[3]>b[1];
const overlapsColumn=(a,b)=>a[0]<b[0]+b[2]&&a[0]+a[2]>b[0];
const metadata=slot=>['editorial.kicker','editorial.issue'].includes(slot.field);
const footer=slot=>['brandKit.name','brandKit.website'].includes(slot.field)||(slot.field==='cta'&&slot.box[1]>=1100);
const layoutCache=new WeakMap();

export function previousMastheadBox(){return [...HEADER]}

function sourceComposition(p){
 const key=p.editorial?.designKey||p.templateId;
 return curatedCompositions[key]||referenceCompositions[key]||editorialCompositions[key]||campaignCompositions[key];
}

function sourceMasthead(p){return sourceComposition(p)?.slots.find(slot=>slot.field==='editorial.masthead')}

export function previousMastheadStyle(p){
 const source=sourceMasthead(p),modern=p.editorial?.font==='modern'||['sans','condensed'].includes(source?.font);
 return {box:previousMastheadBox(),color:p[source?.color]||p.ink||'#fff8e9',family:modern?SANS:SERIF,weight:modern?800:700,minSize:190};
}

function metadataRow(slot){
 const issue=slot.field==='editorial.issue';
 return {box:issue?[766,74,254,25]:[60,74,646,25],size:issue?15:17,minSize:12,maxLines:1,lineHeight:1.08,align:issue?'right':'left',tracking:0,vertical:false,display:false};
}

// Move only text displaced by the lower masthead. Resolve the complete authored
// column before returning any one slot, so render order cannot change the result.
function layoutAdjustments(composition){
 if(layoutCache.has(composition))return layoutCache.get(composition);
 const adjustments=new Map(),body=composition.slots.map((slot,index)=>({slot,index,box:[...slot.box],moved:false}))
  .filter(node=>node.slot.field!=='editorial.masthead'&&!metadata(node.slot)&&!footer(node.slot))
  .sort((a,b)=>a.slot.box[1]-b.slot.box[1]||a.index-b.index);
 for(const [index,node]of body.entries()){
  let top=overlaps(node.box,HEADER)?360:node.box[1];
  for(const earlier of body.slice(0,index))if(earlier.moved&&overlapsColumn(earlier.box,node.box))top=Math.max(top,earlier.box[1]+earlier.box[3]+12);
  if(top!==node.box[1]){node.box[1]=top;node.moved=true;adjustments.set(node.slot,{box:node.box})}
 }
 const labels=composition.slots.filter(metadata);
 for(const slot of labels)if(overlaps(slot.box,HEADER)||body.some(node=>node.moved&&overlaps(node.box,slot.box)))adjustments.set(slot,metadataRow(slot));
 for(let first=0;first<labels.length;first++)for(let second=first+1;second<labels.length;second++){
  const a=labels[first],b=labels[second];
  if((adjustments.has(a)||adjustments.has(b))&&overlaps(adjustments.get(a)?.box||a.box,adjustments.get(b)?.box||b.box)){
   adjustments.set(a,metadataRow(a));adjustments.set(b,metadataRow(b));
  }
 }
 layoutCache.set(composition,adjustments);return adjustments;
}

// Shared composition tables and all unaffected slots stay unchanged. Changed
// slots receive independent boxes; person positions/crops never enter this flow.
export function previousTypographySlot(p,slot){
 if(!enabled(p))return slot;
 if(slot.field==='editorial.masthead')return null;
 const composition=sourceComposition(p),change=composition?layoutAdjustments(composition).get(slot):metadata(slot)&&overlaps(slot.box,HEADER)?metadataRow(slot):null;
 return change?{...slot,...change,box:[...change.box]}:slot;
}

export function drawPreviousMasthead(c,p){
 if(!enabled(p))return null;
 const text=String(p.editorial?.masthead||p.brandKit?.name||p.brand||'MagTalk.ai').replace(/\s+/g,' ').trim();
 if(!text)return null;
 const style=previousMastheadStyle(p),[x,y,w,h]=style.box;
 let size=320*Math.max(.8,Math.min(1.2,p.editorial?.titleScale||1)),width=0,ascent=0,descent=0;
 function measure(){
  c.font=style.weight+' '+size+'px '+style.family;
  const metrics=c.measureText(text);
  width=metrics.width||1;ascent=metrics.actualBoundingBoxAscent||size*.76;descent=metrics.actualBoundingBoxDescent||size*.2;
 }
 c.save();measure();
 while(size>style.minSize&&ascent+descent>h){size--;measure()}
 const scaleX=w/width,baseline=y+ascent;
 c.textBaseline='alphabetic';c.textAlign='left';c.globalAlpha=1;c.fillStyle=style.color;
 c.shadowColor='transparent';c.shadowBlur=0;c.shadowOffsetX=0;c.shadowOffsetY=0;
 c.beginPath();c.rect(x,y,w,h);c.clip();c.translate(x,baseline);c.scale(scaleX,1);c.fillText(text,0,0);c.restore();
 return {text,box:[...style.box],size,weight:style.weight,color:style.color,ascent,descent,baseline,scaleX};
}
