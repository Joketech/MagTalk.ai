import {previousTypographySlot} from './previous-mastheads.mjs';
// Individually placed typography for fourteen reference-specific photographic scenes.
const families={serif:"'Baskerville Old Face', 'Times New Roman', Georgia, serif",classic:"Georgia, 'Times New Roman', serif",sans:"'Segoe UI', Arial, sans-serif",condensed:"'Arial Narrow', 'Bahnschrift Condensed', Arial, sans-serif",script:"'Monotype Corsiva', 'Segoe Script', 'Brush Script MT', cursive"};
const fieldNames={m:'editorial.masthead',k:'editorial.kicker',i:'editorial.issue',h:'hook',d:'description',t0:'editorial.coverLines.0.title',b0:'editorial.coverLines.0.body',t1:'editorial.coverLines.1.title',b1:'editorial.coverLines.1.body',c:'cta',n:'brandKit.name',u:'brandKit.website'};
const text=(field,box,size,font='serif',options={})=>({field:fieldNames[field],box,size,font,weight:400,minSize:field==='m'?44:field==='h'?30:14,maxLines:2,lineHeight:1.1,color:'ink',...options});
export const campaignCompositions={
 'reference-campaign-130553':{font:'modern',shade:'pink',logoBox:[936,1262,88,48],roundNote:[730,1074,325,230],slots:[
  text('m',[49,28,981,99],112,'sans',{weight:800,color:'accent',maxLines:1,display:true}),text('k',[58,216,300,36],17,'sans',{weight:650,maxLines:1}),text('i',[841,211,184,53],17,'sans',{align:'right'}),
  text('h',[58,340,300,279],76,'condensed',{weight:800,lineHeight:.97,maxLines:3,display:true}),text('d',[60,648,300,94],24,'sans',{maxLines:3}),
  text('t0',[61,792,300,66],30,'condensed',{weight:700}),text('b0',[61,878,300,91],23,'sans',{maxLines:3}),text('t1',[765,1101,237,61],28,'condensed',{weight:750,color:'background',align:'center'}),text('b1',[765,1181,237,74],21,'sans',{color:'background',align:'center',maxLines:3}),
  text('c',[58,1313,580,25],24,'script',{maxLines:1}),text('n',[57,1263,598,29],22,'sans',{weight:700,maxLines:1}),text('u',[671,1297,250,27],15,'sans',{align:'right',maxLines:1})]},
 'reference-campaign-130603':{font:'editorial',shade:'satin',logoBox:[937,1284,88,45],slots:[
  text('m',[49,30,981,173],219,'serif',{color:'accent',maxLines:1,align:'center',tracking:10,display:true}),text('k',[57,228,220,51],18,'sans',{tracking:1}),text('i',[805,222,219,48],17,'sans',{align:'right'}),
  text('h',[824,306,200,221],45,'classic',{italic:true,maxLines:3,align:'right',display:true}),text('d',[59,1039,357,85],25,'classic',{maxLines:3}),
  text('t0',[57,444,233,80],31,'classic',{italic:true}),text('b0',[58,543,232,100],23,'sans',{maxLines:3}),text('t1',[827,749,197,78],28,'classic',{align:'right'}),text('b1',[827,847,197,108],22,'sans',{align:'right',maxLines:4}),
  text('c',[441,1124,582,96],47,'script',{align:'right',color:'accent'}),text('n',[58,1286,602,30],21,'serif',{maxLines:1}),text('u',[665,1248,359,27],16,'sans',{align:'right',maxLines:1})]},
 'reference-campaign-130201':{font:'modern',shade:'burgundy',logoBox:[938,1261,86,47],slots:[
  text('m',[45,29,991,191],223,'condensed',{weight:800,tracking:3,maxLines:1,display:true}),text('k',[58,252,460,34],18,'sans',{weight:650,maxLines:1}),text('i',[797,251,228,47],18,'sans',{align:'right'}),
  text('h',[54,966,969,216],90,'serif',{lineHeight:1.01,maxLines:3,display:true}),text('d',[59,1197,850,42],25,'sans',{maxLines:1}),
  text('t0',[58,396,311,78],35,'condensed',{weight:650}),text('b0',[59,494,309,97],23,'sans',{maxLines:3}),text('t1',[837,744,187,76],29,'classic',{align:'right'}),text('b1',[837,840,187,103],22,'sans',{align:'right',maxLines:4}),
  text('c',[58,1252,795,33],25,'classic',{italic:true,maxLines:1}),text('n',[57,1306,591,24],16,'sans',{weight:650,maxLines:1}),text('u',[686,1306,338,24],14,'sans',{align:'right',maxLines:1})]},
 'reference-campaign-130301':{font:'modern',shade:'lavender',logoBox:[938,1260,87,49],badge:[828,271,209,178],slots:[
  text('m',[49,100,380,135],130,'condensed',{weight:850,color:'accent',depth:true,maxLines:1,display:true}),text('k',[57,25,380,49],31,'script',{maxLines:1}),text('i',[856,303,152,106],29,'serif',{align:'center',maxLines:3,color:'accent'}),
  text('h',[57,1105,551,105],61,'classic',{italic:true,display:true}),text('d',[58,976,543,89],25,'sans',{maxLines:3}),
  text('t0',[825,500,198,74],30,'condensed',{weight:650,color:'accent'}),text('b0',[825,591,198,111],23,'sans',{maxLines:4}),text('t1',[825,762,198,74],29,'condensed',{weight:650,color:'accent'}),text('b1',[825,854,198,103],23,'sans',{maxLines:4}),
  text('c',[825,1015,199,103],31,'script',{maxLines:3}),text('n',[57,1261,649,43],36,'serif',{maxLines:1}),text('u',[57,1310,866,22],15,'sans',{maxLines:1})]},
 'reference-campaign-130317':{font:'modern',shade:'bridge',logoBox:[937,1264,87,47],slots:[
  text('m',[49,33,390,138],77,'sans',{weight:750,color:'accent',maxLines:2,display:true}),text('k',[760,43,265,53],17,'sans',{weight:650}),text('i',[760,122,265,53],18,'sans'),
  text('h',[760,288,265,221],57,'script',{lineHeight:1.05,maxLines:3,display:true}),text('d',[58,1140,552,78],26,'classic',{maxLines:3}),
  text('t0',[58,593,310,74],31,'sans',{weight:650}),text('b0',[58,685,310,102],23,'sans',{maxLines:3}),text('t1',[59,925,309,75],31,'sans',{weight:650}),text('b1',[59,1017,309,96],23,'sans',{maxLines:3}),
  text('c',[650,1155,375,70],32,'script',{align:'right'}),text('n',[57,1296,588,28],18,'sans',{weight:700,maxLines:1}),text('u',[678,1296,246,28],14,'sans',{align:'right',maxLines:1})]},
 'reference-campaign-130332':{font:'modern',shade:'coffee',logoBox:[935,1199,89,46],band:[0,787,560,157],slots:[
  text('m',[54,27,365,112],115,'sans',{weight:650,maxLines:1,display:true}),text('k',[800,49,225,53],18,'sans',{weight:650,align:'right'}),text('i',[800,143,225,57],18,'sans',{align:'right'}),
  text('h',[54,810,494,85],48,'sans',{weight:500,color:'background',display:true}),text('d',[57,910,491,25],18,'sans',{color:'background',maxLines:1}),
  text('t0',[805,291,218,75],31,'classic',{italic:true,align:'right'}),text('b0',[805,389,218,109],23,'sans',{align:'right',maxLines:4}),text('t1',[805,539,218,75],30,'sans',{weight:650,align:'right'}),text('b1',[805,635,218,108],23,'sans',{align:'right',maxLines:4}),
  text('c',[55,197,350,70],31,'script'),text('n',[599,1299,426,26],17,'sans',{weight:650,maxLines:1}),text('u',[599,1257,426,25],14,'sans',{align:'right',maxLines:1})]},
 'reference-campaign-130343':{font:'modern',shade:'technology',logoBox:[937,1250,87,49],bullets:[[67,653,15],[67,870,15]],slots:[
  text('m',[53,26,392,105],104,'sans',{weight:500,maxLines:1,display:true}),text('k',[56,482,350,46],18,'sans',{weight:650}),text('i',[56,549,351,47],19,'sans'),
  text('h',[54,178,390,276],73,'sans',{weight:650,lineHeight:1.02,maxLines:3,split:.41,display:true}),text('d',[691,1015,333,109],24,'sans',{maxLines:4}),
  text('t0',[104,640,271,71],30,'sans',{weight:650}),text('b0',[105,728,269,100],22,'sans',{maxLines:4}),text('t1',[104,854,271,71],30,'sans',{weight:650}),text('b1',[105,943,269,106],22,'sans',{maxLines:4}),
  text('c',[56,1138,355,70],31,'sans',{weight:650,color:'accent'}),text('n',[56,1270,578,34],25,'sans',{weight:650,maxLines:1}),text('u',[56,1310,861,22],15,'sans',{maxLines:1})]},
 'reference-campaign-130358':{font:'modern',shade:'green',logoBox:[937,1260,87,49],slots:[
  text('m',[51,38,977,150],163,'condensed',{weight:750,maxLines:1,align:'center',tracking:13,display:true}),text('k',[57,237,360,49],18,'sans',{weight:650}),text('i',[805,237,220,49],18,'sans',{align:'right'}),
  text('h',[756,898,268,135],59,'script',{align:'right',display:true}),text('d',[756,1054,268,106],24,'classic',{align:'right',maxLines:4}),
  text('t0',[57,423,255,75],31,'sans',{weight:650}),text('b0',[57,516,255,112],23,'sans',{maxLines:4}),text('t1',[58,891,309,74],32,'classic'),text('b1',[58,984,309,104],23,'sans',{maxLines:3}),
  text('c',[58,1167,559,49],28,'classic',{italic:true}),text('n',[57,1269,586,28],20,'sans',{weight:650,maxLines:1}),text('u',[57,1310,859,22],15,'sans',{maxLines:1})]},
 'reference-campaign-130041':{font:'modern',shade:'smoky',logoBox:[936,1267,88,47],slots:[
  text('m',[49,42,980,172],190,'condensed',{weight:800,split:.62,maxLines:1,display:true}),text('k',[58,241,600,32],18,'sans',{weight:650,maxLines:1}),text('i',[780,296,245,47],18,'sans',{align:'right'}),
  text('h',[56,1010,850,183],83,'serif',{lineHeight:1.02,display:true}),text('d',[60,1210,850,43],25,'sans',{maxLines:1}),
  text('t0',[58,442,315,77],34,'classic'),text('b0',[59,539,313,117],24,'sans',{maxLines:4}),text('t1',[60,754,320,78],34,'classic'),text('b1',[61,853,319,104],24,'sans',{maxLines:3}),
  text('c',[60,1267,762,31],25,'classic',{italic:true,maxLines:1}),text('n',[60,1310,573,23],15,'sans',{weight:650,maxLines:1}),text('u',[682,1310,242,23],14,'sans',{align:'right',maxLines:1})]},
 'reference-campaign-130057':{font:'editorial',shade:'grey',logoBox:[937,1266,88,48],slots:[
  text('m',[92,36,896,135],156,'serif',{maxLines:1,align:'center',tracking:4,display:true}),text('k',[62,214,280,45],17,'sans'),text('i',[801,223,224,52],19,'classic',{align:'right'}),
  text('h',[58,908,967,230],130,'serif',{lineHeight:.99,display:true}),text('d',[64,1160,890,62],24,'sans'),
  text('t0',[59,389,273,77],32,'classic',{italic:true}),text('b0',[60,484,272,104],23,'sans',{maxLines:3}),text('t1',[823,640,200,75],29,'classic',{italic:true,align:'right'}),text('b1',[823,736,200,107],22,'sans',{align:'right',maxLines:4}),
  text('c',[63,1255,800,32],25,'classic',{italic:true,maxLines:1}),text('n',[62,1308,586,24],16,'sans',{weight:650,maxLines:1}),text('u',[682,1308,243,24],14,'sans',{align:'right',maxLines:1})]},
 'reference-campaign-130123':{font:'editorial',shade:'chocolate',logoBox:[936,1137,88,50],slots:[
  text('m',[45,15,991,75],115,'serif',{color:'accent',maxLines:1,align:'center',display:true}),text('k',[58,253,329,61],18,'sans',{tracking:1.2}),text('i',[782,253,243,57],18,'sans',{align:'right'}),
  text('h',[57,672,312,236],69,'serif',{lineHeight:1.02,maxLines:3,display:true}),text('d',[58,937,341,106],25,'classic',{maxLines:3}),
  text('t0',[58,388,300,143],42,'condensed',{weight:600,maxLines:3}),text('b0',[59,550,299,91],23,'sans',{maxLines:3}),text('t1',[784,515,239,93],29,'classic',{italic:true,align:'right',maxLines:3}),text('b1',[784,633,239,119],23,'classic',{italic:true,align:'right',maxLines:4}),
  text('c',[59,1124,354,52],26,'classic',{italic:true}),text('n',[57,1216,968,69],62,'serif',{maxLines:1}),text('u',[57,1306,967,24],15,'sans',{maxLines:1,align:'center'})]},
 'reference-campaign-130135':{font:'editorial',shade:'taupe',logoBox:[936,1254,88,49],slots:[
  text('m',[54,29,400,145],172,'serif',{maxLines:1,reverseEnd:.48,display:true}),text('k',[59,224,301,53],18,'sans'),text('i',[792,224,233,51],18,'sans',{align:'right'}),
  text('h',[59,990,515,165],91,'serif',{lineHeight:1.03,display:true}),text('d',[62,1178,521,70],26,'classic'),
  text('t0',[60,442,283,74],32,'classic'),text('b0',[60,535,283,104],23,'sans',{maxLines:3}),text('t1',[804,683,220,78],32,'classic',{align:'right'}),text('b1',[804,783,220,108],23,'sans',{align:'right',maxLines:4}),
  text('c',[660,1169,364,70],26,'classic',{italic:true,align:'right'}),text('n',[61,1298,590,27],18,'sans',{weight:650,maxLines:1}),text('u',[683,1298,240,27],14,'sans',{align:'right',maxLines:1})]},
 'reference-campaign-130148':{font:'editorial',shade:'gold',logoBox:[936,1248,88,47],slots:[
  text('m',[47,38,989,122],175,'serif',{split:.49,maxLines:1,align:'center',display:true}),text('k',[57,9,666,23],16,'sans',{weight:650,maxLines:1}),text('i',[783,259,242,57],18,'sans',{align:'right'}),
  text('h',[55,1008,966,164],85,'script',{lineHeight:1.02,display:true}),text('d',[58,1188,831,56],24,'sans'),
  text('t0',[56,422,317,84],33,'sans',{weight:650}),text('b0',[57,527,315,117],24,'sans',{maxLines:4}),text('t1',[810,670,214,88],34,'classic',{align:'right'}),text('b1',[810,782,214,113],23,'sans',{align:'right',maxLines:4}),
  text('c',[58,1259,741,33],25,'classic',{italic:true,maxLines:1}),text('n',[57,1308,588,24],16,'sans',{weight:650,maxLines:1}),text('u',[683,1308,241,24],14,'sans',{align:'right',maxLines:1})]},
 'reference-campaign-130213':{font:'editorial',shade:'crimson',logoBox:[938,1259,87,47],slots:[
  text('m',[46,19,990,70],137,'serif',{outlineFrom:.3,maxLines:1,align:'center',tracking:1,display:true}),text('k',[58,248,213,66],17,'sans',{tracking:1}),text('i',[860,244,165,67],17,'sans',{align:'right'}),
  text('h',[54,1015,809,179],112,'serif',{color:'accent',lineHeight:.99,display:true}),text('d',[60,1210,803,40],24,'sans',{maxLines:1}),
  text('t0',[59,398,204,83],29,'classic'),text('b0',[59,501,204,115],22,'sans',{maxLines:4}),text('t1',[866,615,159,94],31,'script',{align:'right',maxLines:3}),text('b1',[866,730,159,115],21,'sans',{align:'right',maxLines:4}),
  text('c',[60,1264,850,32],28,'script',{maxLines:1}),text('n',[60,1308,584,24],16,'sans',{weight:650,maxLines:1}),text('u',[682,1308,242,24],14,'sans',{align:'right',maxLines:1})]}
};

const valueAt=(p,key)=>key==='brandKit.name'?(p.brandKit?.name||p.brand||''):key==='brandKit.website'?(p.brandKit?.website||p.niche||''):key.split('.').reduce((v,k)=>v?.[k],p)||'';
function wrap(c,value,width,tracking){const result=[],measure=s=>c.measureText(s).width+Math.max(0,s.length-1)*tracking;for(const paragraph of String(value).split('\n')){let line='';for(const word of paragraph.trim().split(/\s+/).filter(Boolean)){const joined=line?line+' '+word:word;if(measure(joined)<=width){line=joined;continue}if(line){result.push(line);line=''}if(measure(word)<=width){line=word;continue}for(const ch of word){if(line&&measure(line+ch)>width){result.push(line);line=''}line+=ch}}if(line)result.push(line)}return result}
function drawType(c,p,composition,s){
 const value=String(valueAt(p,s.field));if(!value)return;const [x,y,w,h]=s.box,change=s.display&&p.editorial?.font&&p.editorial.font!==composition.font;
 const family=change?(p.editorial.font==='modern'?'sans':'serif'):s.font,weight=change?(p.editorial.font==='modern'?750:400):s.weight;
 let size=s.size*(s.field==='editorial.masthead'?Math.max(.65,Math.min(1.25,p.editorial?.titleScale||1)):1),spacing=0,lines=[],ascent=0,descent=0;
 const measure=()=>{spacing=(s.tracking||0)*size/s.size;c.font=`${s.italic?'italic ':''}${weight} ${size}px ${families[family]}`;lines=wrap(c,value,w,spacing);const m=c.measureText('Hg');ascent=m.actualBoundingBoxAscent||size*.76;descent=m.actualBoundingBoxDescent||size*.2};
 measure();while(size>s.minSize&&(lines.length>s.maxLines||ascent+descent+Math.max(0,lines.length-1)*size*s.lineHeight>h)){size--;measure()}
 const allowed=Math.max(1,Math.min(s.maxLines,Math.floor((h-ascent-descent)/(size*s.lineHeight))+1));if(lines.length>allowed){lines=lines.slice(0,allowed);let last=lines.at(-1);while(last&&c.measureText(last+'…').width+last.length*spacing>w)last=last.slice(0,-1);lines[lines.length-1]=last+'…'}
 c.save();c.textAlign='left';c.textBaseline='alphabetic';const primary=p[s.color]||p.ink;c.lineWidth=Math.max(1,size/150);c.lineJoin='round';
 lines.forEach((line,index)=>{const lineWidth=c.measureText(line).width+Math.max(0,line.length-1)*spacing,left=s.align==='right'?x+w-lineWidth:s.align==='center'?x+(w-lineWidth)/2:x,baseline=y+ascent+index*size*s.lineHeight;let cursor=left;const splitAt=Math.round(line.length*(s.split??s.reverseEnd??s.outlineFrom??1));
  if(s.reverseEnd!==undefined){const prefix=line.slice(0,splitAt),prefixWidth=c.measureText(prefix).width+Math.max(0,prefix.length)*spacing;c.fillStyle=p.accent;c.fillRect(left+prefixWidth-6,y+index*size*s.lineHeight,Math.min(lineWidth-prefixWidth+12,w-prefixWidth+6),Math.min(size*1.05,h-index*size*s.lineHeight))}
  if(s.depth){c.save();c.fillStyle=p.background;for(let depth=9;depth>0;depth--)c.fillText(line,left+depth*.7,baseline+depth*.9);c.restore()}
  if(!spacing&&s.split===undefined&&s.reverseEnd===undefined&&s.outlineFrom===undefined){c.fillStyle=primary;c.fillText(line,left,baseline);return}
  for(let i=0;i<line.length;i++){const ch=line[i],tail=i>=splitAt;cursor=left+c.measureText(line.slice(0,i)).width+i*spacing;c.fillStyle=s.split!==undefined&&tail?p.accent:s.reverseEnd!==undefined&&tail?p.ink:primary;c.strokeStyle=c.fillStyle;
   if(s.outlineFrom!==undefined&&tail)c.strokeText(ch,cursor,baseline);else c.fillText(ch,cursor,baseline)}
 });c.restore();
}
function fade(c,start,end,color,alpha,horizontal=false){const g=c.createLinearGradient(horizontal?start:0,horizontal?0:start,horizontal?end:0,horizontal?0:end);g.addColorStop(0,color+Math.round(alpha*255).toString(16).padStart(2,'0'));g.addColorStop(1,color+'00');c.fillStyle=g;c.fillRect(0,0,1080,1350)}
function rounded(c,[x,y,w,h],radius){c.beginPath();c.moveTo(x+radius,y);c.lineTo(x+w-radius,y);c.quadraticCurveTo(x+w,y,x+w,y+radius);c.lineTo(x+w,y+h);c.lineTo(x,y+h);c.lineTo(x,y+radius);c.quadraticCurveTo(x,y,x+radius,y);c.closePath();c.fill()}
export const campaignComposition=p=>campaignCompositions[p.editorial?.designKey||p.templateId]||null;
export const campaignVisibleFields=p=>campaignComposition(p)?.slots.map(s=>s.field)||[];
export function drawCampaignTypography(c,p){const composition=campaignComposition(p);if(!composition)throw Error('Choose a supported campaign composition.');c.save();
 if(['technology','lavender','bridge'].includes(composition.shade))fade(c,0,475,'#fff7ef',.3);else fade(c,0,290,'#09090f',.16);
 if(['satin','burgundy','smoky','grey','chocolate','crimson','green'].includes(composition.shade))fade(c,1350,963,'#0c0710',composition.shade==='grey'?.76:.43);
 if(['taupe','gold'].includes(composition.shade))fade(c,1350,1100,'#231912',.3);
 if(composition.shade==='technology')fade(c,0,490,'#fffdf7',.73,true);
 if(composition.shade==='pink'){fade(c,0,487,'#b92e61',.18,true);c.fillStyle=p.accent;rounded(c,composition.roundNote,103)}
 if(composition.badge){c.save();c.strokeStyle=p.accent;c.lineWidth=2;c.beginPath();c.ellipse(composition.badge[0]+composition.badge[2]/2,composition.badge[1]+composition.badge[3]/2,composition.badge[2]/2,composition.badge[3]/2,0,0,Math.PI*2);c.stroke();c.restore()}
 if(composition.band){c.fillStyle=p.ink+'ed';c.fillRect(...composition.band)}
 for(const [x,y,radius]of composition.bullets||[]){c.fillStyle=p.accent;c.beginPath();c.arc(x,y,radius,0,Math.PI*2);c.fill()}
 for(const originalSlot of composition.slots){const slot=previousTypographySlot(p,originalSlot);if(slot)drawType(c,p,composition,slot)}c.restore();return composition.logoBox}
