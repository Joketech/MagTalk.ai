import {expansionBatch002Compositions} from './expansion-batch-002.mjs';
import {expansionBatch003Compositions} from './expansion-batch-003.mjs';
import {expansionBatch004Compositions} from './expansion-batch-004.mjs';
import {expansionBatch005Compositions} from './expansion-batch-005.mjs';
import {expansionBatch006Compositions} from './expansion-batch-006.mjs';
import {expansionBatch007Compositions} from './expansion-batch-007.mjs';
import {expansionBatch008Compositions} from './expansion-batch-008.mjs';
import {expansionBatch009Compositions} from './expansion-batch-009.mjs';
import {expansionBatch010Compositions} from './expansion-batch-010.mjs';
import {expansionBatch011Compositions} from './expansion-batch-011.mjs';
import {expansionBatch012Compositions} from './expansion-batch-012.mjs';
// Independent native expansion arrangements; the selected catalogue controls approval.
const W=1080,H=1350;
const F={display:"'Baskerville Old Face','Times New Roman',Georgia,serif",classic:"Georgia,'Times New Roman',serif",sans:"'Segoe UI',Arial,sans-serif",condensed:"'Arial Narrow','Bahnschrift Condensed',Arial,sans-serif"};
const K={m:'editorial.masthead',k:'editorial.kicker',i:'editorial.issue',h:'hook',d:'description',t:'editorial.coverLines.0.title',n:'brandKit.name',u:'brandKit.website'};
const s=(field,box,size,font='classic',extra={})=>({field:K[field],box,size,font,minSize:field==='m'?190:field==='h'?32:['k','i','n','u'].includes(field)?13:20,weight:400,lineHeight:1.08,maxLines:3,color:'ink',...extra});
export const expansionCompositions={
 n102:{id:'n102',name:'Velvet Authority',defaultFont:'editorial',tone:'dark',logoBox:[920,1237,96,43],slots:[
  s('m',[60,112,960,224],238,'display',{weight:700,maxLines:1,align:'center'}),s('k',[64,72,650,25],17,'sans',{weight:700,maxLines:1}),s('i',[782,75,234,24],15,'sans',{align:'right',maxLines:1}),
  s('h',[600,920,414,264],89,'display',{weight:700,maxLines:3,align:'right',lineHeight:1.02}),s('d',[66,493,305,258],25,'classic',{dropCap:true,maxLines:8,lineHeight:1.18}),s('t',[67,1023,362,136],35,'sans',{weight:700,maxLines:3,color:'accent'}),
  s('n',[66,1295,590,25],17,'sans',{weight:700,maxLines:1}),s('u',[701,1295,315,25],15,'sans',{align:'right',maxLines:1})]},
 n103:{id:'n103',name:'Gilded Regard',defaultFont:'editorial',tone:'dark',logoBox:[924,1230,92,46],slots:[
  s('m',[60,112,960,224],242,'display',{weight:700,color:'accent',maxLines:1,align:'center'}),s('k',[65,72,650,24],16,'sans',{tracking:1.1,maxLines:1}),s('i',[794,75,220,24],15,'classic',{align:'right',maxLines:1}),
  s('h',[66,1010,948,197],111,'sans',{weight:800,maxLines:2,lineHeight:.98}),s('d',[71,1219,756,50],23,'classic',{maxLines:2,lineHeight:1.08}),s('t',[775,477,239,153],33,'classic',{align:'right',maxLines:3,color:'accent'}),
  s('n',[66,1296,562,24],16,'sans',{weight:700,maxLines:1}),s('u',[698,1296,316,24],15,'sans',{align:'right',maxLines:1})]},
 n104:{id:'n104',name:'Chrome Reign',defaultFont:'modern',tone:'dark',logoBox:[924,1234,92,47],slots:[
  s('m',[60,112,960,224],229,'sans',{weight:800,maxLines:1,align:'center'}),s('k',[66,73,643,25],17,'sans',{weight:700,maxLines:1}),s('i',[797,74,217,24],15,'sans',{align:'right',maxLines:1}),
  s('h',[67,755,408,411],103,'condensed',{weight:800,maxLines:4,lineHeight:.98}),s('d',[636,1085,378,157],26,'sans',{maxLines:5,align:'right',lineHeight:1.15}),s('t',[738,525,276,162],34,'classic',{maxLines:3,align:'right',color:'accent'}),
  s('n',[66,1295,586,25],17,'sans',{weight:700,maxLines:1}),s('u',[704,1295,310,25],15,'sans',{align:'right',maxLines:1})]},
 n105:{id:'n105',name:'Espresso Poise',defaultFont:'editorial',tone:'light',logoBox:[924,1240,92,43],slots:[
  s('m',[60,112,960,224],245,'display',{weight:700,maxLines:1,align:'center'}),s('k',[67,72,647,24],16,'sans',{tracking:1,maxLines:1}),s('i',[792,74,222,24],16,'classic',{align:'right',maxLines:1}),
  s('h',[66,947,463,258],99,'display',{weight:700,maxLines:3,lineHeight:1.03}),s('d',[665,1070,348,154],26,'classic',{maxLines:5,align:'right',lineHeight:1.17}),s('t',[66,490,261,158],33,'sans',{weight:700,maxLines:3,color:'accent'}),
  s('n',[66,1295,580,25],17,'sans',{weight:700,maxLines:1}),s('u',[698,1295,316,25],15,'sans',{align:'right',maxLines:1})]},
 n106:{id:'n106',name:'Wild Sovereignty',defaultFont:'editorial',tone:'dark',logoBox:[923,1237,92,45],slots:[
  s('m',[60,112,960,224],238,'display',{weight:700,color:'accent',maxLines:1,align:'center'}),s('k',[65,73,650,24],17,'sans',{weight:700,maxLines:1}),s('i',[793,74,221,24],15,'sans',{align:'right',maxLines:1}),
  s('h',[450,1018,564,206],85,'display',{weight:700,maxLines:3,align:'right',lineHeight:1.01}),s('d',[67,1090,315,168],25,'classic',{maxLines:5,lineHeight:1.17}),s('t',[66,455,252,162],34,'sans',{weight:700,maxLines:3,color:'accent'}),
  s('n',[65,1295,588,25],17,'sans',{weight:700,maxLines:1}),s('u',[701,1295,313,25],15,'sans',{align:'right',maxLines:1})]},
 n107:{id:'n107',name:'Pearl Current',defaultFont:'editorial',tone:'dark',logoBox:[923,1235,92,45],slots:[
  s('m',[60,112,960,224],240,'display',{weight:700,maxLines:1,align:'center'}),s('k',[66,72,650,24],16,'sans',{tracking:1.2,maxLines:1}),s('i',[792,74,222,24],16,'classic',{align:'right',maxLines:1}),
  s('h',[67,981,946,203],91,'display',{italic:true,maxLines:2,lineHeight:1.01}),s('d',[68,1204,749,64],25,'classic',{maxLines:2,lineHeight:1.15}),s('t',[786,517,228,172],32,'classic',{align:'right',maxLines:4,color:'accent'}),
  s('n',[66,1295,580,25],17,'sans',{weight:700,maxLines:1}),s('u',[698,1295,316,25],15,'sans',{align:'right',maxLines:1})]},
 n108:{id:'n108',name:'Lotus Reverie',defaultFont:'editorial',tone:'dark',logoBox:[924,1235,92,46],slots:[
  s('m',[60,112,960,224],240,'display',{weight:700,maxLines:1,align:'center'}),s('k',[65,72,650,24],16,'sans',{tracking:1.1,maxLines:1}),s('i',[792,74,222,24],16,'classic',{align:'right',maxLines:1}),
  s('h',[596,864,418,340],93,'display',{weight:700,maxLines:4,lineHeight:1.03,align:'right'}),s('d',[67,714,279,180],26,'classic',{maxLines:5,lineHeight:1.17}),s('t',[67,1059,352,134],35,'sans',{weight:700,maxLines:3,color:'accent'}),
  s('n',[66,1295,580,25],17,'sans',{weight:700,maxLines:1}),s('u',[698,1295,316,25],15,'sans',{align:'right',maxLines:1})]},
 n109:{id:'n109',name:'Pearl Dominion',defaultFont:'editorial',tone:'dark',logoBox:[923,1236,92,45],slots:[
  s('m',[60,112,960,224],238,'display',{weight:700,maxLines:1,align:'center'}),s('k',[66,72,650,24],16,'sans',{tracking:1,maxLines:1}),s('i',[792,74,222,24],16,'classic',{align:'right',maxLines:1}),
  s('h',[65,1030,950,164],77,'display',{weight:700,maxLines:2,lineHeight:1.03,align:'center'}),s('d',[216,1211,648,57],24,'classic',{maxLines:2,lineHeight:1.14,align:'center'}),s('t',[68,485,279,172],34,'classic',{maxLines:4,color:'accent'}),
  s('n',[66,1295,580,25],17,'sans',{weight:700,maxLines:1}),s('u',[698,1295,316,25],15,'sans',{align:'right',maxLines:1})]},
 ...expansionBatch002Compositions,
 ...expansionBatch003Compositions,
 ...expansionBatch004Compositions,
 ...expansionBatch005Compositions,
 ...expansionBatch006Compositions,
 ...expansionBatch007Compositions,
 ...expansionBatch008Compositions,
 ...expansionBatch009Compositions,
 ...expansionBatch010Compositions,
 ...expansionBatch011Compositions,
 ...expansionBatch012Compositions
};
const clone=x=>structuredClone(x);
const overlap=(a,b,gap=0)=>a[0]<b[0]+b[2]+gap&&a[0]+a[2]+gap>b[0]&&a[1]<b[1]+b[3]+gap&&a[1]+a[3]+gap>b[1];
const keyFor=p=>String(p?.editorial?.designKey||p?.templateId||'').replace(/^expansion-/,'').replace(/^new:/,'');
function faceRect(p){const l=p.layers?.find(l=>l.id==='person')||p.layers?.find(l=>l.role==='person'),b=l?.box||[0,0,100,100],f=p.face;if(!Array.isArray(f)||f.length!==4||!f.every(Number.isFinite))return null;return [(b[0]+f[0]*b[2]/100)*W/100,(b[1]+f[1]*b[3]/100)*H/100,f[2]*b[2]*W/10000,f[3]*b[3]*H/10000]}
function bodySafe(b,blocked){return b[0]>=60&&b[1]>=370&&b[0]+b[2]<=1020&&b[1]+b[3]<=1278&&!blocked.some(r=>overlap(b,r,16))}
function resolveBody(slot,blocked){
 if(bodySafe(slot.box,blocked))return [...slot.box];
 const [x,y,w,h]=slot.box,hero=slot.field==='hook',widths=[w,Math.min(w,430),Math.min(w,330),Math.min(w,250),Math.min(w,220)],heights=[h,Math.min(h,hero?190:134),Math.min(h,hero?145:100)],candidates=[];
 for(const nw of [...new Set(widths)])for(const nh of [...new Set(heights)])for(const nx0 of [x,64,1016-nw])for(const ny of [y,...blocked.map(r=>r[1]+r[3]+22),770,900,1010,1120,1190,385,500,630]){
  const b=[Math.max(64,Math.min(1016-nw,nx0)),ny,nw,nh];if(bodySafe(b,blocked))candidates.push({b,score:Math.abs(b[0]-x)*.6+Math.abs(ny-y)+(w-nw)*1.4+(h-nh)*1.7});
 }
 return candidates.sort((a,b)=>a.score-b.score)[0]?.b||[...slot.box];
}
export function expansionComposition(p){
 const source=expansionCompositions[keyFor(p)];if(!source)return null;
 const composition=clone(source),face=faceRect(p),blocked=[...(face?[face]:[]),...composition.slots.filter(x=>['editorial.masthead','editorial.kicker','editorial.issue','brandKit.name','brandKit.website'].includes(x.field)).map(x=>x.box)];
 for(const slot of composition.slots.filter(x=>['hook','description','editorial.coverLines.0.title'].includes(x.field))){slot.box=resolveBody(slot,blocked);blocked.push(slot.box)}
 composition.unresolvedBodyFields=face?composition.slots.filter(x=>['hook','description','editorial.coverLines.0.title'].includes(x.field)&&overlap(x.box,face,16)).map(x=>x.field):[];
 return composition;
}
export const expansionVisibleFields=p=>expansionComposition(p)?.slots.map(x=>x.field)||[];
export const expansionMastheadBox=p=>{const composition=expansionComposition(p);return composition?.monogram?[0,0,W,H]:[...(composition?.slots.find(x=>x.field==='editorial.masthead')?.box||[60,112,960,224])]};
const valueAt=(p,key)=>key==='brandKit.name'?(p.brandKit?.name||p.brand||''):key==='brandKit.website'?(p.brandKit?.website||''):key.split('.').reduce((v,k)=>v?.[k],p)||'';
const colour=(p,s)=>s.color?.startsWith('#')?s.color:p[s.color]||p.ink;
export function drawExpansionMonogram(c,p,config,text=String(p.editorial?.masthead||'')){
 const initial=Array.from(text).find(ch=>/[\p{L}\p{N}]/u.test(ch));if(!initial||!config)return null;
 const glyph=Array.from(initial.toUpperCase())[0],[x,y,w,h]=config.box,size=config.size||1200,font=F[config.font]||F.display,weight=config.weight||700;
 c.save();c.font=weight+' '+size+'px '+font;c.textBaseline='alphabetic';c.textAlign='left';c.fillStyle=colour(p,config);
 const metric=c.measureText(glyph),ascent=metric.actualBoundingBoxAscent||size*.75,descent=metric.actualBoundingBoxDescent||0,width=metric.width,scaleY=h/Math.max(1,ascent+descent),opacity=Math.max(0,Math.min(1,config.opacity??.18));
 c.globalAlpha=(Number.isFinite(c.globalAlpha)?c.globalAlpha:1)*opacity;c.shadowBlur=0;c.shadowOffsetX=0;c.shadowOffsetY=0;c.translate(x,y+ascent*scaleY);c.scale(w/Math.max(1,width),scaleY);c.fillText(glyph,0,0);c.restore();return {glyph,box:[...config.box],opacity};
}
export function drawExpansionMasthead(c,p){
 const composition=expansionComposition(p);if(!composition)return null;const slot=composition.slots[0],text=String(valueAt(p,slot.field)).replace(/\s*\n\s*/g,' ').trim();if(!text)return null;
 if(composition.monogram)drawExpansionMonogram(c,p,composition.monogram,text);
 const modern=(p.editorial?.font||composition.defaultFont)==='modern',font=modern?'sans':'display',weight=modern?800:700,[x,y,w,h]=slot.box;
 let size=304*Math.max(.8,Math.min(1.2,Number(p.editorial?.titleScale)||1)),ascent=0,descent=0,width=0;
 const measure=()=>{c.font=weight+' '+size+'px '+F[font];const m=c.measureText(text);ascent=m.actualBoundingBoxAscent||size*.75;descent=m.actualBoundingBoxDescent||size*.1;width=m.width};
 measure();while(size>190&&ascent+descent>h){size--;measure()}
 c.save();c.textBaseline='alphabetic';c.textAlign='left';c.fillStyle=colour(p,slot);c.translate(x,y+ascent);c.scale(width>0?w/width:1,1);c.fillText(text,0,0);c.restore();
 return {box:[...slot.box],size,weight,font,paintedWidth:w};
}
function wrap(c,text,width,tracking=0){
 const lines=[],measure=t=>c.measureText(t).width+Math.max(0,t.length-1)*tracking;
 for(const paragraph of String(text).split('\n')){let line='';for(const word of paragraph.trim().split(/\s+/).filter(Boolean)){const next=line?line+' '+word:word;if(measure(next)<=width){line=next;continue}if(line){lines.push(line);line=''}if(measure(word)<=width){line=word;continue}for(const ch of word){if(line&&measure(line+ch)>width){lines.push(line);line=''}line+=ch}}if(line)lines.push(line)}
 return lines;
}
function inkStyle(c,p,slot){c.fillStyle=colour(p,slot);const rgb=/^#[\da-f]{6}$/i.test(c.fillStyle)?c.fillStyle.slice(1).match(/../g).map(x=>parseInt(x,16)):null,light=rgb&&rgb.reduce((a,b)=>a+b,0)>430;c.shadowColor=light?'#080b1055':'#fff7e844';c.shadowBlur=light?2:1;c.shadowOffsetY=.5}
function dropCap(c,p,slot,text){
 const[x,y,w,h]=slot.box,chars=Array.from(text.trim()),initial=chars.shift();if(!initial)return;const size=slot.size,capSize=size*3.75,line=size*slot.lineHeight,capRows=3;
 c.save();inkStyle(c,p,slot);c.textAlign='left';c.textBaseline='alphabetic';c.font='400 '+capSize+'px '+F.display;const m=c.measureText(initial),capWidth=m.width+10;c.fillText(initial,x,y+(m.actualBoundingBoxAscent||capSize*.75));c.font='400 '+size+'px '+F[slot.font];
 const words=chars.join('').trim().split(/\s+/).filter(Boolean);let index=0,row=0;
 while(index<words.length&&row<slot.maxLines&&(row+1)*line<=h+2){const offset=row<capRows?capWidth:0,width=w-offset;let value='';while(index<words.length){const next=value?value+' '+words[index]:words[index];if(value&&c.measureText(next).width>width)break;value=next;index++}if(row===slot.maxLines-1&&index<words.length){while(value&&c.measureText(value+'…').width>width)value=value.slice(0,-1);value+='…'}c.fillText(value,x+offset,y+size*.79+row*line);row++}
 c.restore();
}
function paintSlot(c,p,slot){
 const text=String(valueAt(p,slot.field));if(!text)return;
 if(slot.dropCap){dropCap(c,p,slot,text);return}
 const[x,y,w,h]=slot.box;let size=slot.size,lines=[],ascent=0,descent=0,tracking=0;
 function measure(){tracking=(slot.tracking||0)*size/slot.size;c.font=(slot.italic?'italic ':'')+slot.weight+' '+size+'px '+F[slot.font];lines=wrap(c,text,w,tracking);const m=c.measureText('Hg');ascent=m.actualBoundingBoxAscent||size*.76;descent=m.actualBoundingBoxDescent||size*.2}
 measure();while(size>slot.minSize&&(lines.length>slot.maxLines||ascent+descent+Math.max(0,lines.length-1)*size*slot.lineHeight>h)){size--;measure()}
 const allowed=Math.max(1,Math.min(slot.maxLines,Math.floor((h-ascent-descent)/(size*slot.lineHeight))+1));if(lines.length>allowed){lines=lines.slice(0,allowed);let last=lines.at(-1);while(last&&c.measureText(last+'…').width+last.length*tracking>w)last=last.slice(0,-1);lines[lines.length-1]=last+'…'}
 c.save();inkStyle(c,p,slot);c.textAlign='left';c.textBaseline='alphabetic';
 lines.forEach((line,index)=>{const width=c.measureText(line).width+Math.max(0,line.length-1)*tracking;let left=slot.align==='right'?x+w-width:slot.align==='center'?x+(w-width)/2:x;const baseline=y+ascent+index*size*slot.lineHeight;if(tracking){for(const ch of line){c.fillText(ch,left,baseline);left+=c.measureText(ch).width+tracking}}else c.fillText(line,left,baseline)});c.restore();
}
export function drawExpansionTypography(c,p,{skipMasthead=p.editorial?.mastheadBehindModel===true}={}){
 const composition=expansionComposition(p);if(!composition)throw Error('Choose a supported expansion draft.');
 c.save();const gradient=c.createLinearGradient(0,925,0,1350),shade=composition.tone==='light'?'#f6eee4':'#071017';gradient.addColorStop(0,shade+'00');gradient.addColorStop(1,shade+(composition.tone==='light'?'24':'48'));c.fillStyle=gradient;c.fillRect(0,925,W,425);
 if(!skipMasthead)drawExpansionMasthead(c,p);
 for(const slot of composition.slots)if(slot.field!=='editorial.masthead')paintSlot(c,p,slot);
 c.restore();return composition.logoBox;
}
