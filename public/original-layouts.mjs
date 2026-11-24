// Independent MagTalk.ai editorial arrangements. Stable IDs preserve creator projects.
// Mastheads deliberately share a strong magazine convention; the story arrangements are authored separately.
const W=1080,H=1350;
const families={display:"'Baskerville Old Face','Times New Roman',Georgia,serif",classic:"Georgia,'Times New Roman',serif",sans:"'Segoe UI',Arial,sans-serif",condensed:"'Arial Narrow','Bahnschrift Condensed',Arial,sans-serif",script:"'Monotype Corsiva','Segoe Script','Brush Script MT',cursive"};
const names={m:'editorial.masthead',k:'editorial.kicker',i:'editorial.issue',h:'hook',d:'description',t0:'editorial.coverLines.0.title',t1:'editorial.coverLines.1.title',c:'cta',n:'brandKit.name',u:'brandKit.website'};
function type(field,box,size,font,extra={}){return {field:names[field],box,size,font,minSize:field==='m'?190:field==='h'?34:['k','i','n','u'].includes(field)?12:18,maxLines:field==='m'?1:field==='h'?3:3,lineHeight:1.06,weight:400,color:'ink',...extra}}
function D(id,y,size,font,hbox,hsize,hfont,align,italic,dbox,nfield,nbox,nsize,nfont,tone='dark'){
 return [id,{id,defaultFont:font,headerMinimumInset:100,neverShrinkHeaderForFaces:true,artDirection:'Independently arranged MagTalk.ai business editorial; large lowered masthead, prominent photograph and distinct story rhythm.',tone,logoBox:[920,1238,96,46],slots:[
 type('m',[60,y,960,224],size,font==='modern'?'sans':'display',{display:true,weight:font==='modern'?750:400,align:'center',tracking:font==='modern'?1:1.8}),
 type('k',[64,74,677,24],17,'sans',{weight:650,maxLines:1,tracking:1}),
 type('i',[814,76,202,24],15,'sans',{align:'right',maxLines:1}),
 type('h',hbox,hsize,hfont,{display:true,align,italic,weight:hfont==='condensed'?700:400,lineHeight:hfont==='condensed'?.98:1.03}),
 type('d',dbox,25,'classic',{maxLines:4,lineHeight:1.16}),
 type(nfield,nbox,nsize,nfont,{color:'accent',weight:nfont==='sans'?650:400,maxLines:3,lineHeight:1.09}),
 type('n',[64,1295,510,26],17,'sans',{weight:650,maxLines:1}),
 type('u',[637,1295,379,26],15,'sans',{align:'right',maxLines:1})]}]
}
const studies=[
 D('couture-founder',118,226,'editorial',[70,926,610,192],98,'display','left',false,[74,1145,539,102],'t0',[785,668,229,133],34,'classic','dark'),
 D('scarlet-couture',126,234,'editorial',[553,930,462,190],91,'display','right',true,[62,1086,379,140],'t1',[68,572,261,146],35,'classic','dark'),
 D('beauty-atelier',112,238,'modern',[66,794,412,235],100,'condensed','left',false,[590,1114,424,127],'t0',[782,535,232,160],32,'sans','light'),
 D('executive-profile',124,212,'modern',[72,946,920,174],111,'condensed','left',false,[76,1150,702,99],'t1',[74,636,271,155],35,'classic','dark'),
 D('product-sculpture',120,224,'editorial',[598,943,417,220],87,'display','right',false,[601,1176,414,81],'t0',[65,393,245,121],32,'script','dark'),
 D('expertise-dossier',130,206,'modern',[66,1022,950,173],103,'sans','left',false,[66,1205,809,63],'t1',[790,646,225,159],32,'condensed','light'),
 D('taste-enterprise',116,230,'editorial',[68,712,369,267],85,'display','left',true,[725,1051,290,177],'t0',[762,709,253,165],32,'sans','dark'),
 D('paris-muse',122,240,'editorial',[488,985,527,177],93,'display','right',false,[66,1091,352,155],'c',[71,639,241,132],30,'script','dark'),
 D('midnight-gold',128,236,'editorial',[70,1004,892,178],109,'display','left',true,[72,1201,744,65],'t1',[783,602,232,141],35,'classic','dark'),
 D('studio-power',114,243,'modern',[582,901,434,224],102,'condensed','right',false,[67,1092,391,160],'t0',[67,559,290,139],34,'sans','dark'),
 D('azure-founder',124,218,'modern',[67,1008,947,181],109,'sans','left',false,[69,1208,742,57],'t1',[787,565,229,156],33,'classic','dark'),
 D('plum-atelier',118,231,'editorial',[72,931,432,230],94,'display','left',false,[591,1108,424,143],'c',[728,638,286,148],32,'script','dark'),
 D('reference-runway',130,225,'editorial',[68,941,935,200],118,'display','center',false,[269,1167,651,87],'t1',[67,625,286,123],36,'sans','dark'),
 D('reference-paper-room',120,238,'modern',[604,930,412,238],97,'condensed','right',false,[66,1086,378,166],'t0',[71,536,255,157],35,'classic','dark'),
 D('reference-blue-lounge',126,217,'editorial',[69,994,611,196],102,'display','left',true,[696,1097,320,151],'t1',[765,623,248,152],33,'classic','dark'),
 D('reference-cultural-authority',114,235,'modern',[68,873,424,290],104,'condensed','left',false,[592,1109,423,140],'t0',[771,577,245,160],34,'sans','dark'),
 D('reference-monochrome-lime',122,222,'editorial',[584,918,431,233],91,'display','right',false,[71,1088,394,165],'c',[66,621,298,124],32,'script','dark'),
 D('reference-ivory-salon',120,234,'editorial',[67,1000,952,180],109,'display','center',true,[277,1193,634,68],'t0',[69,660,258,148],32,'classic','light'),
 D('reference-onyx-executive',128,209,'modern',[65,897,454,273],102,'condensed','left',false,[610,1090,404,156],'t1',[791,570,225,155],33,'sans','dark'),
 D('reference-teal-sculpture',116,244,'editorial',[567,963,447,205],98,'display','right',true,[65,1088,391,167],'t0',[64,600,278,145],34,'classic','dark'),
 D('reference-paparazzi-focus',124,221,'modern',[68,976,948,197],110,'sans','left',false,[69,1190,778,70],'c',[793,660,222,141],31,'script','dark'),
 D('reference-rose-window',118,239,'editorial',[568,898,447,250],101,'display','right',false,[69,1099,401,154],'t1',[71,642,263,131],34,'classic','light'),
 D('reference-rouge-leather',130,224,'modern',[68,1011,936,184],110,'condensed','left',false,[70,1211,765,56],'t0',[789,553,226,171],34,'sans','dark'),
 D('reference-opera-velvet',112,246,'editorial',[67,952,448,225],98,'display','left',true,[591,1106,423,144],'c',[774,620,239,143],31,'script','dark'),
 D('reference-heirloom-gold',124,226,'editorial',[540,1001,475,190],95,'display','right',false,[70,1103,363,149],'t0',[65,689,254,160],33,'classic','dark'),
 D('reference-aurelle-duality',128,232,'editorial',[66,901,463,251],101,'display','left',false,[608,1099,406,151],'t1',[790,578,225,157],34,'classic','dark'),
 D('reference-peach-muse',116,241,'editorial',[68,987,950,195],111,'display','center',true,[281,1200,626,64],'c',[67,668,284,129],31,'script','light'),
 D('reference-burgundy-command',122,218,'modern',[594,926,422,243],99,'condensed','right',false,[72,1094,404,160],'t1',[67,581,273,145],35,'sans','dark'),
 D('reference-campaign-130553',120,238,'modern',[67,858,401,275],100,'sans','left',false,[587,1100,426,151],'t0',[791,632,222,157],32,'condensed','light'),
 D('reference-campaign-130603',126,229,'editorial',[570,978,445,207],97,'display','right',true,[70,1107,386,146],'c',[68,631,282,129],31,'script','dark'),
 D('reference-campaign-130201',114,220,'modern',[67,1013,950,178],105,'condensed','left',false,[70,1203,792,61],'t0',[784,610,230,163],34,'classic','dark'),
 D('reference-campaign-130301',128,241,'modern',[568,908,448,261],97,'sans','right',false,[68,1101,391,152],'t1',[67,584,282,154],35,'condensed','dark'),
 D('reference-campaign-130317',118,225,'editorial',[66,965,442,220],99,'display','left',true,[590,1109,425,145],'c',[789,577,225,145],30,'script','light'),
 D('reference-campaign-130332',124,237,'editorial',[68,1006,946,179],107,'display','center',false,[275,1201,642,63],'t0',[66,648,272,155],34,'sans','light'),
 D('reference-campaign-130343',112,244,'modern',[570,937,445,239],96,'sans','right',false,[68,1098,397,158],'t1',[68,575,278,161],35,'condensed','light'),
 D('reference-campaign-130358',130,215,'modern',[68,890,436,279],102,'condensed','left',false,[598,1107,416,146],'c',[784,630,232,134],31,'script','dark'),
 D('reference-campaign-130041',120,232,'modern',[68,1001,949,190],111,'sans','left',false,[72,1209,749,57],'t0',[67,614,278,153],33,'classic','dark'),
 D('reference-campaign-130057',126,226,'editorial',[582,952,431,229],97,'display','right',false,[68,1100,404,151],'t1',[67,584,274,160],35,'classic','dark'),
 D('reference-campaign-130123',114,241,'editorial',[67,957,433,228],101,'display','left',true,[601,1110,413,141],'c',[785,606,231,132],31,'script','dark'),
 D('reference-campaign-130135',128,219,'modern',[68,1011,946,175],106,'condensed','center',false,[267,1200,641,63],'t0',[70,633,267,148],34,'sans','dark'),
 D('reference-campaign-130148',118,235,'editorial',[578,929,437,247],99,'display','right',true,[68,1104,393,149],'t1',[67,583,284,155],33,'classic','dark'),
 D('reference-campaign-130213',124,224,'editorial',[68,927,451,246],100,'display','left',false,[606,1106,407,145],'c',[789,614,225,135],30,'script','dark'),
 D('reference-editorial-145910',122,239,'editorial',[68,1002,950,179],108,'display','center',false,[271,1199,645,64],'t0',[70,648,270,147],33,'classic','dark'),
 D('reference-editorial-145930',116,227,'modern',[583,898,430,264],103,'condensed','right',false,[69,1099,390,153],'t1',[68,571,278,159],35,'sans','dark'),
 D('reference-editorial-150015',130,218,'modern',[68,925,446,246],99,'sans','left',false,[601,1107,413,144],'c',[786,644,230,132],31,'script','dark'),
 D('reference-editorial-145712',118,243,'editorial',[67,1004,947,181],111,'display','left',true,[69,1203,769,64],'t0',[787,586,229,158],34,'classic','light'),
 D('reference-editorial-145727',126,221,'modern',[581,939,434,235],101,'condensed','right',false,[69,1096,395,158],'t1',[69,614,268,145],34,'sans','light'),
 D('reference-editorial-145738',112,245,'editorial',[67,954,444,223],99,'display','left',true,[598,1102,416,151],'c',[788,607,227,137],30,'script','dark'),
 D('reference-editorial-145755',128,228,'editorial',[67,1010,951,178],107,'display','center',false,[269,1204,648,61],'t0',[70,650,265,143],33,'classic','dark'),
 D('reference-editorial-145841',120,234,'editorial',[583,923,433,244],100,'display','right',false,[69,1097,395,155],'t1',[69,575,274,158],34,'sans','dark'),
 D('reference-editorial-145447',124,217,'modern',[68,893,434,278],103,'condensed','left',false,[599,1105,416,147],'c',[786,631,230,130],31,'script','dark'),
 D('reference-editorial-145514',116,241,'editorial',[67,989,950,196],110,'display','left',true,[68,1200,776,67],'t0',[790,592,224,159],33,'classic','light'),
 D('reference-editorial-145527',130,223,'modern',[581,945,434,235],98,'sans','right',false,[69,1108,395,144],'t1',[69,624,274,153],34,'classic','light'),
 D('reference-editorial-130411',120,236,'modern',[68,929,441,246],102,'condensed','left',false,[601,1101,412,151],'c',[791,589,223,145],31,'script','light'),
 D('reference-editorial-130422',126,229,'editorial',[67,1000,950,184],112,'display','center',false,[268,1200,646,64],'t0',[69,651,265,144],34,'sans','dark'),
 D('reference-editorial-130452',114,243,'editorial',[582,930,433,245],102,'display','right',true,[68,1102,395,150],'t1',[69,602,276,157],33,'classic','light')
];
export const originalCompositions=Object.fromEntries(studies);
const overlap=(a,b,gap=0)=>a[0]<b[0]+b[2]+gap&&a[0]+a[2]+gap>b[0]&&a[1]<b[1]+b[3]+gap&&a[1]+a[3]+gap>b[1];
function faceRect(p){const person=p.layers?.find(l=>l.id==='person'),b=person?.box||[0,0,100,100],f=p.face||[40,30,20,20];return [(b[0]+f[0]*b[2]/100)*W/100,(b[1]+f[1]*b[3]/100)*H/100,f[2]*b[2]*W/10000,f[3]*b[3]*H/10000]}
function safe(box,blocked){return box[0]>=62&&box[1]>=370&&box[0]+box[2]<=1018&&box[1]+box[3]<=1272&&!blocked.some(b=>overlap(box,b,14))}
function chooseBodyBox(slot,blocked){
 if(safe(slot.box,blocked))return [...slot.box];
 const [x,y,w,h]=slot.box,isFeature=slot.field==='hook',minW=isFeature?252:172,minH=isFeature?110:64,candidates=[];
 const xs=[x,64,1016-w,604,Math.max(64,blocked[0][0]-w-22),Math.min(1016-w,blocked[0][0]+blocked[0][2]+22)];
 const ys=[y,...blocked.map(b=>b[1]+b[3]+23),780,890,995,1090,1170,370,485,595,695];
 const widths=[w,Math.min(w,430),Math.min(w,330),Math.min(w,252),Math.min(w,198)];
 const heights=[h,Math.max(minH,Math.min(h,160)),Math.max(minH,Math.min(h,112))];
 for(const nw of widths)for(const nh of heights)if(nw>=minW&&nh>=minH)for(const nx0 of xs)for(const ny of ys){const nx=Math.max(64,Math.min(1016-nw,nx0)),b=[nx,ny,nw,nh];if(safe(b,blocked))candidates.push({b,score:Math.abs(nx-x)*.65+Math.abs(ny-y)+(w-nw)*1.2+(h-nh)*1.6})}
 if(!candidates.length){
  const xx=[64,1016,...blocked.flatMap(b=>[Math.max(64,b[0]-18),Math.min(1016,b[0]+b[2]+18)])].sort((a,b)=>a-b);
  const yy=[370,1272,...blocked.flatMap(b=>[Math.max(370,b[1]-18),Math.min(1272,b[1]+b[3]+18)])].sort((a,b)=>a-b);
  for(let l=0;l<xx.length-1;l++)for(let r=l+1;r<xx.length;r++)for(let t=0;t<yy.length-1;t++)for(let b=t+1;b<yy.length;b++){const aw=xx[r]-xx[l],ah=yy[b]-yy[t];if(aw<minW||ah<minH)continue;const nw=Math.min(w,aw),nh=Math.min(h,ah),box=[Math.max(xx[l],Math.min(x,xx[r]-nw)),Math.max(yy[t],Math.min(y,yy[b]-nh)),nw,nh];if(safe(box,blocked))candidates.push({b:box,score:Math.abs(box[0]-x)*.65+Math.abs(box[1]-y)+(w-nw)*1.2+(h-nh)*1.6})}
 }
 return candidates.sort((a,b)=>a.score-b.score)[0]?.b||[...slot.box];
}
const resolvedCache=new Map;
export function originalComposition(p){
 const key=String(typeof p.editorial?.designKey==='string'&&p.editorial.designKey.startsWith('original-')?p.editorial.designKey:p.templateId||'').replace(/^original-/,''),source=originalCompositions[key];if(!source)return null;
 const face=faceRect(p),products=(p.layers||[]).filter(l=>l.id==='product').map(l=>l.box.map((n,i)=>n*(i%2?H:W)/100)),cacheKey=key+JSON.stringify([face,products]);
 if(resolvedCache.has(cacheKey))return resolvedCache.get(cacheKey);
 const composition=structuredClone(source),blocked=[face,...products,...composition.slots.filter(s=>['editorial.masthead','editorial.kicker','editorial.issue','brandKit.name','brandKit.website'].includes(s.field)).map(s=>s.box)];
 for(const slot of composition.slots.filter(s=>['hook','description','editorial.coverLines.0.title','editorial.coverLines.1.title','cta'].includes(s.field))){slot.box=chooseBodyBox(slot,blocked);blocked.push(slot.box)}
 composition.headerNeedsNewPortrait=overlap(composition.slots[0].box,face,18);
 composition.unresolvedBodyFields=composition.slots.filter(s=>!['editorial.masthead','editorial.kicker','editorial.issue','brandKit.name','brandKit.website'].includes(s.field)).filter(s=>overlap(s.box,face,14)||products.some(b=>overlap(s.box,b,14))).map(s=>s.field);
 if(resolvedCache.size>200)resolvedCache.clear();resolvedCache.set(cacheKey,composition);return composition;
}
export const originalVisibleFields=p=>originalComposition(p)?.slots.map(s=>s.field)||[];
const valueAt=(p,key)=>key==='brandKit.name'?(p.brandKit?.name||p.brand||''):key==='brandKit.website'?(p.brandKit?.website||p.niche||''):key.split('.').reduce((v,k)=>v?.[k],p)||'';
function wrap(c,value,width,tracking){const lines=[],measure=s=>c.measureText(s).width+Math.max(0,s.length-1)*tracking;for(const paragraph of String(value).split('\n')){let line='';for(const word of paragraph.trim().split(/\s+/).filter(Boolean)){const next=line?line+' '+word:word;if(measure(next)<=width){line=next;continue}if(line){lines.push(line);line=''}if(measure(word)<=width){line=word;continue}for(const ch of word){if(line&&measure(line+ch)>width){lines.push(line);line=''}line+=ch}}if(line)lines.push(line)}return lines}
function paintText(c,p,composition,s){
 const value=String(valueAt(p,s.field));if(!value)return;
 if(s.field==='editorial.masthead'){
  const [x,y,w,h]=s.box,content=value.replace(/\s*\n\s*/g,' '),font=p.editorial?.font==='modern'?'sans':'display',weight=font==='sans'?750:400;
  let size=320*Math.max(.8,Math.min(1.2,p.editorial?.titleScale||1)),ascent=0,descent=0;
  const metrics=()=>{c.font=weight+' '+size+'px '+families[font];const m=c.measureText(content);ascent=m.actualBoundingBoxAscent||size*.73;descent=m.actualBoundingBoxDescent||size*.06;return m.width};
  let width=metrics();while(size>190&&ascent+descent>h){size--;width=metrics()}
  const scale=width>0?w/width:1;
  c.save();c.textBaseline='alphabetic';c.textAlign='left';c.fillStyle=p.ink;c.translate(x,y+ascent);c.scale(scale,1);c.fillText(content,0,0);c.restore();return;
 }
 const[x,y,w,h]=s.box,display=s.field==='editorial.masthead'||s.field==='hook',override=display&&p.editorial?.font&&p.editorial.font!==composition.defaultFont;
 const font=override?(p.editorial.font==='modern'?'sans':'display'):s.font,weight=override?(p.editorial.font==='modern'?750:400):s.weight;
 let size=s.size*(s.field==='editorial.masthead'?Math.max(.8,Math.min(1.2,p.editorial?.titleScale||1)):1),tracking=0,lines=[],ascent=0,descent=0;
 function measure(){tracking=(s.tracking||0)*size/s.size;c.font=(s.italic?'italic ':'')+weight+' '+size+'px '+families[font];lines=wrap(c,value,w,tracking);const m=c.measureText('Hg');ascent=m.actualBoundingBoxAscent||size*.76;descent=m.actualBoundingBoxDescent||size*.2}
 measure();while(size>s.minSize&&(lines.length>s.maxLines||ascent+descent+(lines.length-1)*size*s.lineHeight>h)){size--;measure()}
 if(s.field==='editorial.masthead'&&lines.length>1){ // Preserve the complete selling-point name on one large line.
  lines=[value.replace(/\s*\n\s*/g,' ')];
  while(size>140&&(c.measureText(lines[0]).width+Math.max(0,lines[0].length-1)*tracking>w)){size--;c.font=weight+' '+size+'px '+families[font];tracking=(s.tracking||0)*size/s.size}
  const m=c.measureText('Hg');ascent=m.actualBoundingBoxAscent||size*.76;descent=m.actualBoundingBoxDescent||size*.2;
 }
 const allowed=Math.max(1,Math.min(s.maxLines,Math.floor((h-ascent-descent)/(size*s.lineHeight))+1));
 if(lines.length>allowed&&s.field!=='editorial.masthead'){lines=lines.slice(0,allowed);let last=lines.at(-1);while(last&&c.measureText(last+'…').width+last.length*tracking>w)last=last.slice(0,-1);lines[lines.length-1]=last+'…'}
 c.save();c.textBaseline='alphabetic';c.textAlign='left';c.fillStyle=p[s.color]||p.ink;const light=/^#[\da-f]{6}$/i.test(c.fillStyle)&&c.fillStyle.slice(1).match(/../g).reduce((sum,h)=>sum+parseInt(h,16),0)>430;c.shadowColor=light?'#080b1066':'#ffffff44';c.shadowBlur=light?2:1;c.shadowOffsetY=.7;
 for(const [index,line]of lines.entries()){const length=c.measureText(line).width+Math.max(0,line.length-1)*tracking;let left=s.align==='right'?x+w-length:s.align==='center'?x+(w-length)/2:x;const baseline=y+ascent+index*size*s.lineHeight;if(tracking){for(const ch of line){c.fillText(ch,left,baseline);left+=c.measureText(ch).width+tracking}}else c.fillText(line,left,baseline)}
 c.restore();
}
export function drawOriginalTypography(c,p,{images}={}){
 const composition=originalComposition(p);if(!composition)throw Error('Choose a supported MagTalk.ai original layout.');
 c.save();const pale=composition.tone==='light',shade=pale?'#f7f0e5':'#080e14',gradient=c.createLinearGradient(0,870,0,1350);gradient.addColorStop(0,shade+'00');gradient.addColorStop(1,shade+(pale?'58':'75'));c.fillStyle=gradient;c.fillRect(0,870,W,480);
 for(const slot of composition.slots)paintText(c,p,composition,slot);c.restore();return composition.logoBox;
}
