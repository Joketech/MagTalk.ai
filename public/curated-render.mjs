import {previousTypographySlot} from './previous-mastheads.mjs';
// Deliberately separate compositions, one per reference study. No edition generator.
const DISPLAY="'Baskerville Old Face', 'Times New Roman', Georgia, serif";
const CLASSIC="Georgia, 'Times New Roman', serif";
const SANS="'Segoe UI', Arial, sans-serif";
const CONDENSED="'Arial Narrow', 'Bahnschrift Condensed', Arial, sans-serif";
const fields={m:'editorial.masthead',k:'editorial.kicker',i:'editorial.issue',h:'hook',d:'description',t0:'editorial.coverLines.0.title',b0:'editorial.coverLines.0.body',t1:'editorial.coverLines.1.title',b1:'editorial.coverLines.1.body',c:'cta',n:'brandKit.name',u:'brandKit.website'};
function slot(field,box,size,font='serif',extra={}){return {field:fields[field],box,size,font,minSize:field==='m'?52:field==='h'?36:field==='i'||field==='n'||field==='u'?12:18,weight:400,lineHeight:1.08,maxLines:2,color:'ink',...extra}}
const footer=[slot('c',[56,1255,780,34],23,'classic',{italic:true,maxLines:1}),slot('n',[55,1303,560,25],15,'sans',{weight:650,maxLines:1}),slot('u',[650,1303,375,25],14,'sans',{align:'right',maxLines:1})];
export const curatedCompositions={
 'reference-runway':{defaultFont:'editorial',shade:'dark',logoBox:[929,1232,96,55],slots:[
  slot('m',[45,26,991,182],223,'serif',{align:'center',tracking:2.2,maxLines:1,display:true}),
  slot('k',[55,234,380,24],17,'sans',{weight:650,maxLines:1}),slot('i',[750,234,275,24],16,'sans',{align:'right',maxLines:1}),
  slot('h',[628,1015,398,174],83,'sans',{weight:650,align:'right',lineHeight:.98,display:true}),
  slot('d',[57,1199,838,39],25,'sans',{maxLines:1}),
  slot('t0',[57,423,264,84],33,'sans',{weight:650,maxLines:2}),slot('b0',[57,523,264,91],23,'sans',{maxLines:3}),
  slot('t1',[789,672,235,78],31,'sans',{weight:650,align:'right'}),slot('b1',[789,768,235,92],23,'sans',{align:'right',maxLines:3}),...footer]},
 'reference-paper-room':{defaultFont:'modern',shade:'paper-room',logoBox:[929,1232,96,55],slots:[
  slot('m',[45,13,990,110],171,'condensed',{tracking:29,align:'center',weight:800,maxLines:1,display:true}),
  slot('k',[55,168,295,46],18,'sans',{weight:650}),slot('i',[752,162,274,49],20,'classic',{align:'right'}),
  slot('h',[52,490,344,340],99,'condensed',{weight:800,maxLines:3,lineHeight:.96,display:true}),
  slot('d',[56,856,302,102],27,'classic',{maxLines:3,lineHeight:1.12}),
  slot('t0',[780,420,243,73],30,'sans',{weight:650,align:'right'}),slot('b0',[780,510,243,100],23,'classic',{align:'right',maxLines:3}),
  slot('t1',[62,1070,365,72],31,'classic',{color:'accent'}),slot('b1',[62,1158,557,64],23,'sans',{maxLines:2}),...footer]},
 'reference-blue-lounge':{defaultFont:'editorial',shade:'dark',logoBox:[929,1232,96,55],slots:[
  slot('m',[46,30,988,172],199,'serif',{align:'center',tracking:3.5,maxLines:1,display:true}),
  slot('k',[62,250,294,51],18,'sans',{color:'accent',maxLines:2}),slot('i',[824,245,202,57],18,'classic',{align:'right'}),
  slot('h',[614,1014,410,180],87,'serif',{italic:true,align:'right',lineHeight:1.04,display:true}),
  slot('d',[65,1132,374,87],26,'classic',{maxLines:3}),
  slot('t0',[792,446,233,68],28,'classic',{color:'accent',align:'right'}),slot('b0',[792,533,233,95],22,'sans',{align:'right',maxLines:3}),
  slot('t1',[59,753,260,77],28,'classic',{color:'accent'}),slot('b1',[59,850,260,84],22,'sans',{maxLines:3}),...footer]},
 'reference-cultural-authority':{defaultFont:'modern',shade:'dark',logoBox:[929,1232,96,55],slots:[
  slot('m',[44,24,991,184],225,'condensed',{weight:800,tracking:5,color:'accent',maxLines:1,align:'center',display:true}),
  slot('k',[55,263,321,50],19,'sans',{weight:700}),slot('i',[777,273,248,57],23,'classic',{align:'right'}),
  slot('h',[55,651,327,294],88,'sans',{weight:750,color:'accent',maxLines:3,lineHeight:.98,display:true}),
  slot('d',[58,973,339,100],25,'classic',{maxLines:3}),
  slot('t0',[801,496,223,74],30,'sans',{weight:700,align:'right'}),slot('b0',[801,590,223,110],22,'sans',{align:'right',maxLines:4}),
  slot('t1',[618,1013,406,75],42,'classic',{align:'right',color:'accent'}),slot('b1',[618,1107,406,92],23,'sans',{align:'right',maxLines:3}),...footer]},
 'reference-monochrome-lime':{defaultFont:'editorial',shade:'contrast',logoBox:[929,1232,96,55],slots:[
  slot('m',[45,37,991,169],207,'serif',{color:'accent',tracking:2.2,maxLines:1,align:'center',display:true}),
  slot('k',[57,248,401,47],17,'sans',{weight:650}),slot('i',[794,249,231,49],19,'sans',{align:'right'}),
  slot('h',[54,1035,970,167],107,'serif',{color:'accent',maxLines:2,lineHeight:.98,display:true}),
  slot('d',[60,1209,853,33],25,'sans',{maxLines:1}),
  slot('t0',[58,382,274,71],31,'sans',{weight:650}),slot('b0',[58,472,274,92],23,'sans',{maxLines:3}),
  slot('t1',[812,639,213,78],31,'classic',{align:'right'}),slot('b1',[812,735,213,104],22,'sans',{align:'right',maxLines:4}),...footer]},
 'reference-ivory-salon':{defaultFont:'editorial',shade:'ivory',logoBox:[929,1232,96,55],slots:[
  slot('m',[45,29,991,171],218,'serif',{color:'accent',tracking:3,maxLines:1,align:'center',display:true}),
  slot('k',[57,247,296,51],18,'sans',{color:'accent'}),slot('i',[789,244,235,50],19,'classic',{align:'right',color:'accent'}),
  slot('h',[57,973,568,182],84,'serif',{italic:true,maxLines:2,lineHeight:1.03,display:true}),
  slot('d',[62,1177,544,58],25,'classic',{maxLines:2}),
  slot('t0',[58,426,259,75],31,'classic'),slot('b0',[58,519,259,103],23,'sans',{maxLines:3}),
  slot('t1',[807,790,217,78],31,'classic',{align:'right',color:'accent'}),slot('b1',[807,889,217,103],22,'sans',{align:'right',maxLines:4}),...footer]},
 'reference-onyx-executive':{defaultFont:'modern',shade:'dark',logoBox:[929,1232,96,55],slots:[
  slot('m',[46,13,989,109],161,'condensed',{weight:700,tracking:4,maxLines:1,display:true}),
  slot('k',[56,167,304,51],18,'sans',{weight:650,color:'accent'}),slot('i',[791,166,234,56],18,'sans',{align:'right'}),
  slot('h',[56,932,700,193],91,'condensed',{weight:700,maxLines:2,lineHeight:.98,display:true}),
  slot('d',[59,1154,619,73],27,'classic',{maxLines:2}),
  slot('t0',[57,370,265,79],32,'sans',{weight:650}),slot('b0',[57,468,265,113],24,'classic',{maxLines:4}),
  slot('t1',[805,538,220,74],29,'sans',{weight:650,align:'right',color:'accent'}),slot('b1',[805,633,220,112],23,'classic',{align:'right',maxLines:4}),...footer]},
 'reference-teal-sculpture':{defaultFont:'editorial',shade:'teal',logoBox:[929,1232,96,55],slots:[
  slot('m',[44,25,992,161],239,'serif',{tracking:20,color:'accent',maxLines:1,align:'center',display:true}),
  slot('k',[58,249,303,48],18,'sans',{color:'accent'}),slot('i',[789,248,235,50],19,'classic',{align:'right',color:'accent'}),
  slot('h',[58,560,309,190],81,'serif',{italic:true,maxLines:2,lineHeight:1.03,display:true}),
  slot('d',[61,780,308,91],25,'classic',{maxLines:3}),
  slot('t0',[788,422,237,76],34,'serif',{align:'right',color:'accent'}),slot('b0',[788,520,237,108],23,'sans',{align:'right',maxLines:3}),
  slot('t1',[59,1033,330,76],32,'serif',{color:'accent'}),slot('b1',[59,1128,330,95],23,'sans',{maxLines:3}),...footer]}
};
const fontFamilies={serif:DISPLAY,classic:CLASSIC,sans:SANS,condensed:CONDENSED};
const valueAt=(p,field)=>field==='brandKit.name'?(p.brandKit?.name||p.brand||''):field==='brandKit.website'?(p.brandKit?.website||p.niche||''):field.split('.').reduce((value,key)=>value?.[key],p)||'';
function linesFor(c,value,width,spacing){
 const lines=[],measure=text=>c.measureText(text).width+Math.max(0,text.length-1)*spacing;
 for(const paragraph of String(value).split('\n')){let line='';for(const word of paragraph.trim().split(/\s+/).filter(Boolean)){const next=line?line+' '+word:word;if(measure(next)<=width){line=next;continue}if(line){lines.push(line);line=''}if(measure(word)<=width){line=word;continue}for(const character of word){if(line&&measure(line+character)>width){lines.push(line);line=''}line+=character}}if(line)lines.push(line)}
 return lines;
}
function paintSlot(c,p,composition,s){
 const text=String(valueAt(p,s.field));if(!text)return;
 const [x,y,w,h]=s.box,override=s.display&&p.editorial?.font&&p.editorial.font!==composition.defaultFont;
 const font=override?(p.editorial.font==='modern'?'sans':'serif'):s.font,weight=override?(p.editorial.font==='modern'?750:400):s.weight;
 const scale=s.field==='editorial.masthead'?Math.max(.65,Math.min(1.25,p.editorial?.titleScale||1)):1;
 let size=s.size*scale,spacing=0,lines=[],ascent=0,descent=0;
 function measure(){spacing=(s.tracking||0)*size/s.size;c.font=`${s.italic?'italic ':''}${weight} ${size}px ${fontFamilies[font]}`;lines=linesFor(c,text,w,spacing);const metrics=c.measureText('Hg');ascent=Number(metrics.actualBoundingBoxAscent)||size*.76;descent=Number(metrics.actualBoundingBoxDescent)||size*.2}
 measure();while(size>s.minSize&&(lines.length>s.maxLines||ascent+descent+Math.max(0,lines.length-1)*size*s.lineHeight>h)){size--;measure()}
 const allowed=Math.max(1,Math.min(s.maxLines,Math.floor((h-ascent-descent)/(size*s.lineHeight))+1));
 if(lines.length>allowed){lines=lines.slice(0,allowed);let last=lines.at(-1);while(last&&c.measureText(last+'…').width+last.length*spacing>w)last=last.slice(0,-1);lines[lines.length-1]=last+'…'}
 c.save();c.textAlign='left';c.textBaseline='alphabetic';c.fillStyle=p[s.color]||p.ink;
 const ink=c.fillStyle,light=/^#[\da-f]{6}$/i.test(ink)&&ink.slice(1).match(/../g).reduce((total,hex)=>total+parseInt(hex,16),0)>480;
 c.shadowColor=light?'#080b1099':'#fff7e855';c.shadowBlur=light?3:1;c.shadowOffsetY=1;
 lines.forEach((line,index)=>{const width=c.measureText(line).width+Math.max(0,line.length-1)*spacing;let left=s.align==='right'?x+w-width:s.align==='center'?x+(w-width)/2:x;const baseline=y+ascent+index*size*s.lineHeight;if(spacing){for(const character of line){c.fillText(character,left,baseline);left+=c.measureText(character).width+spacing}}else c.fillText(line,left,baseline)});
 c.restore();
}
function fade(c,start,end,color,opacity,horizontal=false){const gradient=c.createLinearGradient(horizontal?start:0,horizontal?0:start,horizontal?end:0,horizontal?0:end);gradient.addColorStop(0,color+Math.round(opacity*255).toString(16).padStart(2,'0'));gradient.addColorStop(1,color+'00');c.fillStyle=gradient;c.fillRect(0,0,1080,1350)}
export function curatedComposition(p){return curatedCompositions[p.editorial?.designKey||p.templateId]||null}
export function curatedVisibleFields(p){return curatedComposition(p)?.slots.map(s=>s.field)||[]}
export function drawCuratedTypography(c,p){
 const composition=curatedComposition(p);if(!composition)throw Error('Choose a supported individually composed template.');
 c.save();
 if(composition.shade==='ivory'){fade(c,1350,930,'#f4ece0',.54);fade(c,0,260,'#f4ece0',.2)}
 else{fade(c,1350,965,'#07101a',composition.shade==='contrast'?.6:.4);fade(c,0,260,'#07101a',.18)}
 if(composition.shade==='paper-room')fade(c,0,600,'#111c26',.62,true);
 if(composition.shade==='teal')fade(c,0,510,'#062e34',.5,true);
 for(const originalSlot of composition.slots){const textSlot=previousTypographySlot(p,originalSlot);if(textSlot)paintSlot(c,p,composition,textSlot)}
 c.restore();
 return composition.logoBox;
}
