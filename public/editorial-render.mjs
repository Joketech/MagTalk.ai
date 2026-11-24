import {previousTypographySlot} from './previous-mastheads.mjs';
// Each study has a deliberately authored hierarchy and photographic breathing room.
const fonts={serif:"'Baskerville Old Face', 'Times New Roman', Georgia, serif",classic:"Georgia, 'Times New Roman', serif",sans:"'Segoe UI', Arial, sans-serif",condensed:"'Arial Narrow', 'Bahnschrift Condensed', Arial, sans-serif",script:"'Monotype Corsiva', 'Segoe Script', 'Brush Script MT', cursive"};
const names={m:'editorial.masthead',k:'editorial.kicker',i:'editorial.issue',h:'hook',d:'description',t0:'editorial.coverLines.0.title',b0:'editorial.coverLines.0.body',t1:'editorial.coverLines.1.title',b1:'editorial.coverLines.1.body',c:'cta',n:'brandKit.name',u:'brandKit.website'};
const t=(field,box,size,font='serif',options={})=>({field:names[field],box,size,font,weight:400,minSize:field==='m'?44:field==='h'?30:14,maxLines:2,lineHeight:1.09,color:'ink',...options});
export const editorialCompositions={
 'reference-editorial-145910':{font:'editorial',shade:'paris',logoBox:[938,1234,87,47],slots:[
  t('m',[49,18,982,84],142,'serif',{color:'accent',tracking:4,align:'center',maxLines:1,display:true}),t('k',[56,225,328,48],18,'sans'),t('i',[792,230,233,51],18,'sans',{align:'right'}),
  t('h',[790,355,235,230],65,'serif',{color:'accent',align:'right',maxLines:3,display:true}),t('d',[792,615,232,124],25,'classic',{align:'right',maxLines:4}),
  t('t0',[57,433,270,76],32,'classic'),t('b0',[58,530,269,106],23,'sans',{maxLines:4}),t('t1',[791,844,234,77],32,'classic',{align:'right'}),t('b1',[791,940,234,112],23,'sans',{align:'right',maxLines:4}),
  t('c',[58,1168,281,83],30,'script'),t('n',[58,1300,581,26],18,'sans',{weight:650,maxLines:1}),t('u',[686,1300,339,26],14,'sans',{align:'right',maxLines:1})]},
 'reference-editorial-145930':{font:'editorial',shade:'city',logoBox:[939,1249,85,46],slots:[
  t('m',[46,15,990,75],155,'serif',{align:'center',tracking:8,maxLines:1,display:true}),t('k',[57,209,355,48],18,'sans'),t('i',[795,218,230,51],18,'sans',{align:'right'}),
  t('h',[57,302,354,239],80,'serif',{lineHeight:.99,maxLines:3,display:true}),t('d',[58,570,312,107],25,'classic',{maxLines:3}),
  t('t0',[804,394,221,115],32,'classic',{align:'right',maxLines:3}),t('b0',[804,532,221,106],23,'sans',{align:'right',maxLines:4}),t('t1',[58,914,272,77],33,'classic'),t('b1',[59,1012,271,110],23,'sans',{maxLines:4}),
  t('c',[769,1059,256,101],32,'script',{align:'right',maxLines:3}),t('n',[57,1305,585,24],17,'sans',{weight:650,maxLines:1}),t('u',[686,1305,339,24],14,'sans',{align:'right',maxLines:1})]},
 'reference-editorial-150015':{font:'editorial',shade:'cyan',logoBox:[940,1238,84,47],slots:[
  t('m',[45,18,991,75],155,'serif',{tracking:3,align:'center',maxLines:1,display:true}),t('k',[56,213,326,49],18,'sans',{italic:true}),t('i',[789,209,235,52],18,'sans',{italic:true,align:'right'}),
  t('h',[53,1031,973,178],121,'serif',{lineHeight:.98,maxLines:2,display:true}),t('d',[61,1226,814,50],24,'sans'),
  t('t0',[57,397,271,78],34,'classic',{italic:true,color:'accent'}),t('b0',[58,493,270,107],24,'sans',{italic:true,maxLines:4}),t('t1',[802,596,222,116],33,'classic',{italic:true,color:'accent',align:'right',maxLines:3}),t('b1',[802,733,222,113],24,'sans',{italic:true,align:'right',maxLines:4}),
  t('c',[58,914,297,77],30,'script'),t('n',[59,1310,583,23],17,'sans',{weight:650,maxLines:1}),t('u',[686,1310,338,23],14,'sans',{align:'right',maxLines:1})]},
 'reference-editorial-145712':{font:'editorial',shade:'plaster',logoBox:[941,1243,84,47],slots:[
  t('m',[43,35,108,618],112,'serif',{color:'accent',tracking:3,vertical:true,maxLines:1,display:true}),t('k',[186,42,205,73],18,'sans',{color:'accent'}),t('i',[790,42,235,67],18,'sans',{align:'right',color:'accent'}),
  t('h',[172,975,852,205],113,'serif',{italic:true,lineHeight:1.01,display:true}),t('d',[173,1200,689,72],26,'classic'),
  t('t0',[183,329,216,112],32,'classic',{color:'accent',maxLines:3}),t('b0',[184,465,215,111],23,'sans',{maxLines:4}),t('t1',[797,418,227,114],33,'classic',{align:'right',color:'accent',maxLines:3}),t('b1',[797,554,227,115],23,'sans',{align:'right',maxLines:4}),
  t('c',[173,847,356,88],28,'script'),t('n',[58,1310,581,24],17,'sans',{weight:650,maxLines:1}),t('u',[686,1310,339,24],14,'sans',{align:'right',maxLines:1})]},
 'reference-editorial-145727':{font:'editorial',shade:'red',logoBox:[939,1254,86,47],slots:[
  t('m',[46,24,990,175],195,'serif',{align:'center',tracking:1,maxLines:1,display:true}),t('k',[58,228,419,49],18,'sans',{weight:650,color:'accent'}),t('i',[805,215,220,33],17,'sans',{align:'right',maxLines:1}),
  t('h',[57,349,335,266],66,'serif',{color:'accent',maxLines:3,display:true}),t('d',[59,1044,619,93],27,'classic',{maxLines:3}),
  t('t0',[58,658,310,77],33,'classic',{color:'accent'}),t('b0',[59,756,337,109],24,'sans',{maxLines:4}),t('t1',[771,1003,253,80],33,'classic',{align:'right'}),t('b1',[771,1102,253,111],24,'sans',{align:'right',maxLines:4}),
  t('c',[59,1219,619,54],31,'script'),t('n',[59,1311,582,23],17,'sans',{weight:650,maxLines:1}),t('u',[686,1311,338,23],14,'sans',{align:'right',maxLines:1})]},
 'reference-editorial-145738':{font:'editorial',shade:'window',logoBox:[939,1240,86,47],slots:[
  t('m',[45,18,991,145],177,'serif',{color:'accent',align:'center',maxLines:1,display:true}),t('k',[738,232,287,49],18,'sans',{align:'right'}),t('i',[55,232,255,54],18,'sans'),
  t('h',[130,968,820,177],116,'serif',{align:'center',display:true}),t('d',[235,1166,610,64],25,'classic',{align:'center'}),t('c',[180,1249,720,30],25,'classic',{italic:true,align:'center',maxLines:1}),
  t('n',[56,1305,583,24],17,'sans',{weight:650,maxLines:1}),t('u',[686,1305,339,24],14,'sans',{align:'right',maxLines:1})]},
 'reference-editorial-145755':{font:'editorial',shade:'mono',logoBox:[939,1245,86,47],slots:[
  t('m',[45,25,991,180],203,'serif',{align:'center',maxLines:1,display:true}),t('k',[57,245,340,32],18,'sans',{maxLines:1}),t('i',[797,242,228,53],18,'sans',{align:'right'}),
  t('h',[245,1024,590,133],84,'serif',{align:'center',display:true}),t('d',[220,1178,640,59],24,'sans',{align:'center'}),
  t('t0',[58,397,280,79],32,'classic'),t('b0',[59,496,278,112],23,'sans',{maxLines:4}),t('t1',[821,575,203,83],30,'classic',{align:'right'}),t('b1',[821,681,203,111],22,'sans',{align:'right',maxLines:4}),
  t('c',[220,1260,640,30],25,'classic',{italic:true,align:'center',maxLines:1}),t('n',[57,1310,583,23],17,'sans',{weight:650,maxLines:1}),t('u',[686,1310,338,23],14,'sans',{align:'right',maxLines:1})]},
 'reference-editorial-145841':{font:'editorial',shade:'gown',logoBox:[939,1243,85,48],slots:[
  t('m',[45,18,991,86],164,'serif',{color:'accent',align:'center',tracking:8,maxLines:1,display:true}),t('k',[57,243,328,48],18,'sans',{color:'accent'}),t('i',[801,242,224,52],18,'sans',{align:'right'}),
  t('h',[750,1026,275,174],68,'serif',{align:'right',maxLines:3,display:true}),t('d',[58,1112,341,89],25,'classic',{maxLines:3}),
  t('t0',[58,401,270,82],33,'classic',{color:'accent'}),t('b0',[59,506,268,113],23,'sans',{maxLines:4}),t('t1',[823,588,201,80],31,'classic',{color:'accent',align:'right'}),t('b1',[823,691,201,114],22,'sans',{align:'right',maxLines:4}),
  t('c',[58,1248,561,33],28,'script',{maxLines:1}),t('n',[57,1310,582,23],17,'sans',{weight:650,maxLines:1}),t('u',[686,1310,338,23],14,'sans',{align:'right',maxLines:1})]},
 'reference-editorial-145447':{font:'editorial',shade:'curtain',logoBox:[940,1263,85,46],slots:[
  t('m',[55,31,971,157],216,'serif',{color:'accent',align:'center',tracking:12,maxLines:1,display:true}),t('k',[753,251,272,67],22,'condensed',{align:'right',weight:650}),t('i',[753,342,272,56],19,'sans',{align:'right'}),
  t('h',[57,858,968,154],81,'condensed',{weight:650,align:'center',display:true}),t('d',[754,1089,270,135],24,'classic',{maxLines:5}),
  t('t0',[58,1051,274,75],29,'condensed',{weight:650}),t('b0',[59,1147,273,98],23,'sans',{maxLines:4}),t('t1',[405,1051,274,75],29,'condensed',{weight:650}),t('b1',[406,1147,273,98],23,'sans',{maxLines:4}),
  t('c',[57,1269,799,31],24,'classic',{italic:true,maxLines:1}),t('n',[57,1311,581,23],16,'sans',{weight:650,maxLines:1}),t('u',[685,1311,240,23],14,'sans',{align:'right',maxLines:1})]},
 'reference-editorial-145514':{font:'editorial',shade:'paper',logoBox:[939,1240,85,47],slots:[
  t('m',[45,20,990,146],175,'serif',{align:'center',maxLines:1,display:true}),t('k',[700,214,325,54],31,'script',{align:'right',color:'accent'}),t('i',[57,215,301,50],18,'sans'),
  t('h',[56,453,270,289],79,'serif',{lineHeight:1.01,maxLines:3,display:true}),t('d',[57,786,261,127],25,'classic',{maxLines:4}),
  t('t0',[809,470,215,80],32,'classic',{align:'right',color:'accent'}),t('b0',[809,571,215,117],23,'sans',{align:'right',maxLines:4}),t('t1',[809,788,215,80],32,'classic',{align:'right',color:'accent'}),t('b1',[809,888,215,115],23,'sans',{align:'right',maxLines:4}),
  t('c',[58,1250,750,32],26,'classic',{italic:true,maxLines:1}),t('n',[58,1310,582,23],17,'sans',{weight:650,maxLines:1}),t('u',[686,1310,338,23],14,'sans',{align:'right',maxLines:1})]},
 'reference-editorial-145527':{font:'editorial',shade:'grid',logoBox:[937,1260,88,46],panels:[[35,266,360,976],[889,198,152,1069]],details:[{box:[285,918,190,249],crop:[.48,.22,.22,.23]},{box:[908,1095,117,158],crop:[.15,.64,.28,.29]}],slots:[
  t('m',[45,31,990,147],180,'serif',{align:'center',maxLines:1,display:true}),t('k',[55,217,441,29],16,'sans',{tracking:1,maxLines:1}),t('i',[903,213,121,65],15,'sans',{align:'right',maxLines:3}),
  t('h',[55,290,329,260],82,'serif',{lineHeight:1.01,maxLines:3,display:true}),t('d',[57,576,277,112],23,'sans',{maxLines:4}),
  t('t0',[58,727,236,67],36,'classic'),t('b0',[58,812,208,98],21,'sans',{maxLines:4}),t('t1',[908,702,117,130],29,'classic',{maxLines:4}),t('b1',[908,855,117,187],19,'sans',{maxLines:7}),
  t('c',[482,1142,382,80],46,'script',{color:'background'}),t('n',[58,1287,581,32],22,'serif',{maxLines:1}),t('u',[681,1301,344,24],14,'sans',{align:'right',maxLines:1})]},
 'reference-editorial-130411':{font:'modern',shade:'tools',logoBox:[939,1267,86,46],slots:[
  t('m',[45,18,991,172],226,'sans',{weight:750,align:'center',opacity:.15,maxLines:1,display:true}),t('k',[56,211,330,49],18,'sans',{weight:650}),t('i',[798,209,227,51],18,'sans',{align:'right'}),
  t('h',[55,1001,972,178],114,'sans',{weight:800,lineHeight:1,highlight:true,display:true}),t('d',[58,1196,929,68],26,'sans',{align:'center'}),t('c',[58,1277,800,29],23,'sans',{maxLines:1}),
  t('n',[58,1317,582,20],15,'sans',{weight:650,maxLines:1}),t('u',[686,1317,338,20],13,'sans',{align:'right',maxLines:1})]},
 'reference-editorial-130422':{font:'editorial',shade:'floating',logoBox:[940,1253,85,46],slots:[
  t('m',[46,17,990,73],132,'serif',{align:'center',maxLines:1,display:true}),t('k',[57,387,289,56],18,'sans'),t('i',[790,391,235,64],18,'sans',{align:'right'}),
  t('h',[57,698,261,174],66,'serif',{maxLines:3,lineHeight:1.01,display:true}),t('d',[57,1145,296,98],25,'classic',{maxLines:3}),t('c',[743,1128,282,96],34,'script',{align:'right',maxLines:3}),
  t('n',[335,1276,415,32],31,'serif',{align:'center',maxLines:1}),t('u',[338,1320,410,21],13,'sans',{align:'center',maxLines:1})]},
 'reference-editorial-130452':{font:'editorial',shade:'portfolio',logoBox:[940,1260,84,46],slots:[
  t('m',[45,19,991,87],171,'serif',{color:'accent',align:'center',tracking:19,maxLines:1,display:true}),t('k',[57,152,295,55],18,'sans'),t('i',[786,139,238,62],18,'sans',{align:'right'}),
  t('h',[55,374,238,222],68,'serif',{lineHeight:1.02,maxLines:3,display:true}),t('d',[67,951,229,106],24,'classic',{maxLines:4}),t('c',[57,651,240,81],26,'classic',{italic:true,maxLines:3}),
  t('n',[80,1098,248,64],34,'serif',{maxLines:2}),t('u',[80,1188,250,46],16,'sans',{maxLines:2})]}
};
const at=(p,key)=>key==='brandKit.name'?(p.brandKit?.name||p.brand||''):key==='brandKit.website'?(p.brandKit?.website||p.niche||''):key.split('.').reduce((v,k)=>v?.[k],p)||'';
function lines(c,value,width,spacing){const result=[],measure=s=>c.measureText(s).width+Math.max(0,s.length-1)*spacing;for(const para of String(value).split('\n')){let line='';for(const word of para.trim().split(/\s+/).filter(Boolean)){const joined=line?line+' '+word:word;if(measure(joined)<=width){line=joined;continue}if(line){result.push(line);line=''}if(measure(word)<=width){line=word;continue}for(const ch of word){if(line&&measure(line+ch)>width){result.push(line);line=''}line+=ch}}if(line)result.push(line)}return result}
function paintText(c,p,composition,s){const value=String(at(p,s.field));if(!value)return;c.save();let[x,y,w,h]=s.box;if(s.vertical){c.translate(x,y+h);c.rotate(-Math.PI/2);[x,y,w,h]=[0,0,h,w]}
 const changed=s.display&&p.editorial?.font&&p.editorial.font!==composition.font,font=changed?(p.editorial.font==='modern'?'sans':'serif'):s.font,weight=changed?(p.editorial.font==='modern'?750:400):s.weight;
 let size=s.size*(s.field==='editorial.masthead'?Math.max(.65,Math.min(1.25,p.editorial?.titleScale||1)):1),spacing=0,wrapped=[],ascent=0,descent=0;
 const measure=()=>{spacing=(s.tracking||0)*size/s.size;c.font=`${s.italic?'italic ':''}${weight} ${size}px ${fonts[font]}`;wrapped=lines(c,value,w,spacing);const m=c.measureText('Hg');ascent=m.actualBoundingBoxAscent||size*.76;descent=m.actualBoundingBoxDescent||size*.2};measure();while(size>s.minSize&&(wrapped.length>s.maxLines||ascent+descent+Math.max(0,wrapped.length-1)*size*s.lineHeight>h)){size--;measure()}
 const allowed=Math.max(1,Math.min(s.maxLines,Math.floor((h-ascent-descent)/(size*s.lineHeight))+1));if(wrapped.length>allowed){wrapped=wrapped.slice(0,allowed);let last=wrapped.at(-1);while(last&&c.measureText(last+'…').width+last.length*spacing>w)last=last.slice(0,-1);wrapped[wrapped.length-1]=last+'…'}
 c.textAlign='left';c.textBaseline='alphabetic';c.globalAlpha*=s.opacity??1;c.fillStyle=p[s.color]||p.ink;
 for(const[lineIndex,line]of wrapped.entries()){const length=c.measureText(line).width+Math.max(0,line.length-1)*spacing,left=s.align==='right'?x+w-length:s.align==='center'?x+(w-length)/2:x,baseline=y+ascent+lineIndex*size*s.lineHeight;
  if(!spacing&&!s.highlight){c.fillText(line,left,baseline);continue}for(let index=0;index<line.length;index++){c.fillStyle=s.highlight&&index===Math.floor(line.length*.48)?p.accent:p[s.color]||p.ink;c.fillText(line[index],left+c.measureText(line.slice(0,index)).width+index*spacing,baseline)}}c.restore()}
function fade(c,start,end,colour,opacity,horizontal=false){const g=c.createLinearGradient(horizontal?start:0,horizontal?0:start,horizontal?end:0,horizontal?0:end);g.addColorStop(0,colour+Math.round(opacity*255).toString(16).padStart(2,'0'));g.addColorStop(1,colour+'00');c.fillStyle=g;c.fillRect(0,0,1080,1350)}
function detailWindows(c,p,composition,images){const person=p.layers?.find(l=>l.id==='person'),source=images?.get(person?.src)?.i;if(!source?.complete||!source.naturalWidth)return;for(const detail of composition.details||[]){const[x,y,w,h]=detail.box,[sx,sy,sw,sh]=detail.crop;c.fillStyle=p.background;c.fillRect(x-5,y-5,w+10,h+10);const sourceW=source.naturalWidth,sourceH=source.naturalHeight;c.drawImage(source,sx*sourceW,sy*sourceH,sw*sourceW,sh*sourceH,x,y,w,h)}}
export const editorialComposition=p=>editorialCompositions[p.editorial?.designKey||p.templateId]||null;
export const editorialVisibleFields=p=>editorialComposition(p)?.slots.map(s=>s.field)||[];
export function drawEditorialTypography(c,p,{images}={}){const composition=editorialComposition(p);if(!composition)throw Error('Choose a supported individually composed editorial template.');c.save();
 if(['paris','city','cyan','gown','curtain','mono','window'].includes(composition.shade))fade(c,1350,1010,'#0b0b0b',composition.shade==='curtain'?.62:.37);
 if(['paris','city','cyan','gown','mono'].includes(composition.shade))fade(c,0,220,'#111419',.14);
 if(['paper','red','portfolio'].includes(composition.shade))fade(c,1350,1190,p.background,.38);
 if(composition.shade==='tools')fade(c,1350,880,p.background,.94);
 if(composition.shade==='grid'){for(const box of composition.panels){c.fillStyle=p.background+'ee';c.fillRect(...box)}detailWindows(c,p,composition,images)}
 for(const originalSlot of composition.slots){const slot=previousTypographySlot(p,originalSlot);if(slot)paintText(c,p,composition,slot)}c.restore();return composition.logoBox}
