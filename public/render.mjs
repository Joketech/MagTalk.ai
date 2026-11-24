import {drawOriginalTypography} from './original-layouts.mjs';
import {WIDTH,HEIGHT,faceBox,EMPTY_IMAGE} from './model.mjs';
import {recipeForDesignKey,drawLayoutBackdrop,drawLayout,withReadableText} from './layout-engine.mjs';
import {drawCuratedTypography} from './curated-render.mjs';
import {editorialCompositions,drawEditorialTypography} from './editorial-render.mjs';
import {referenceCompositions,drawReferenceTypography} from './reference-render.mjs';
import {campaignCompositions,drawCampaignTypography} from './campaign-render.mjs';
import {drawPreviousMasthead,previousMastheadBox} from './previous-mastheads.mjs';
import {paintMastheadBehindSubject,maskSourcesForProject} from './subject-masthead-layer.mjs';
import {paintExpansionCover} from './expansion-painter.mjs';
import {expansionComposition,drawExpansionTypography,drawExpansionMasthead,expansionMastheadBox} from './expansion-layouts.mjs';

// One canvas renderer for the editable magazine, page previews and exported artwork.
const SERIF="Georgia, 'Times New Roman', serif",SANS="'Segoe UI', Arial, sans-serif";
const str=value=>typeof value==='string'?value:'';
const upper=value=>str(value).replace(/\s+/g,' ').trim().toUpperCase();
const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
function setFont(c,size,{family=SANS,weight=400,italic=false}={}){c.font=`${italic?'italic ':''}${weight} ${size}px ${family}`}
function fit(c,value,x,y,width,size,options={}){const content=str(value);setFont(c,size,options);while(size>13&&c.measureText(content).width>width)setFont(c,--size,options);c.fillText(content,x,y);return size}
function wrapLines(c,value,width){
 const lines=[];
 for(const paragraph of str(value).split('\n')){
  const words=paragraph.trim().split(/\s+/).filter(Boolean);let current='';
  for(const word of words){
   const next=(current+' '+word).trim();
   if(c.measureText(next).width<=width){current=next;continue}
   if(current){lines.push(current);current=''}
   if(c.measureText(word).width<=width){current=word;continue}
   for(const letter of word){if(current&&c.measureText(current+letter).width>width){lines.push(current);current=''}current+=letter}
  }
  if(current)lines.push(current);
 }
 return lines;
}
function block(c,value,x,y,width,{size=30,minSize=18,maxLines=4,lineHeight=1.25,...options}={}){
 let lines=[],actual=size;const words=str(value).split(/\s+/).filter(Boolean);
 for(;;){setFont(c,actual,options);lines=wrapLines(c,value,width);if((lines.length<=maxLines&&words.every(word=>c.measureText(word).width<=width))||actual<=minSize)break;actual--}
 if(lines.length>maxLines){lines=lines.slice(0,maxLines);let last=lines.at(-1);while(last&&c.measureText(last+'…').width>width)last=last.slice(0,-1);lines[lines.length-1]=last+'…'}
 lines.forEach((line,index)=>c.fillText(line,x,y+index*actual*lineHeight));
 return {height:lines.length*actual*lineHeight,size:actual,lines:lines.length};
}
function rule(c,x,y,width,color,thickness=1){c.save();c.strokeStyle=color;c.lineWidth=thickness;c.beginPath();c.moveTo(x,y);c.lineTo(x+width,y);c.stroke();c.restore()}
function tag(c,value,x,y,width=960,size=18){fit(c,upper(value),x,y,width,size,{weight:650})}
function palette(p){return {paper:p.background||'#ffffff',ink:p.ink||'#17191d',accent:p.accent||'#254ad7'}}
function family(p){return p.editorial?.font==='modern'?SANS:SERIF}
function image(images,src){return images?.get(src)?.i}
function placeholder(c,l,p){
 const {ink,accent}=palette(p),[x,y,w,h]=l.box.map((n,i)=>n*(i%2?HEIGHT:WIDTH)/100);
 const product=l.id==='product'||l.role==='product';
 c.save();c.fillStyle=ink;c.globalAlpha=.06;c.fillRect(x,y,w,h);c.globalAlpha=.22;c.strokeStyle=ink;c.lineWidth=2;c.setLineDash([12,10]);c.strokeRect(x+2,y+2,w-4,h-4);c.setLineDash([]);
 if(!product&&['library','curated'].includes(p.editorial?.layout)){c.restore();return}
 c.globalAlpha=1;c.fillStyle=accent;c.textAlign='center';const scenePhoto=!product&&p.editorial?.layout==='scene';
 const labelX=x+w*(scenePhoto ? .76 : .5),labelY=y+h*(scenePhoto ? .3 : .5),labelWidth=scenePhoto?w*.43:Math.max(30,w-48);
 if(scenePhoto){block(c,'FULL-PAGE\nCOVER PHOTO',labelX,labelY-17,labelWidth,{size:40,minSize:30,maxLines:2,lineHeight:1.08,weight:650});c.fillStyle=ink;fit(c,'Text sits over your photo',labelX,labelY+78,labelWidth,22)}
 else{fit(c,product?'PRODUCT OVERLAY':'YOUR PORTRAIT',labelX,labelY-6,labelWidth,Math.min(26,w/12),{weight:650});c.fillStyle=ink;fit(c,product?'Separate product image':'Replace with your image',labelX,labelY+29,labelWidth,Math.min(20,w/16))}
 c.restore();
}
function layer(c,l,p,images,{showPlaceholder=true}={}){
 const im=image(images,l.src),[x,y,w,h]=l.box.map((n,i)=>n*(i%2?HEIGHT:WIDTH)/100);
 if(!im?.complete||im.naturalWidth<=1){if(showPlaceholder)placeholder(c,l,p);return}
 c.save();c.globalAlpha=l.opacity??1;const crop=l.crop||[0,0,im.naturalWidth,im.naturalHeight];c.drawImage(im,...crop,x,y,w,h);c.restore();
}
function isBackground(l){return l.role==='background'||l.id==='background'}
function backgroundLayers(c,p,images){for(const l of p.layers.filter(isBackground))layer(c,l,p,images,{showPlaceholder:false})}
function layers(c,p,images,options){for(const l of p.layers.filter(l=>!isBackground(l)))layer(c,l,p,images,options)}
function protectFace(c,p,draw){
 if(p.layers.find(l=>l.id==='person')?.src===EMPTY_IMAGE||p.faceConfirmed===false){draw();return}
 const b=faceBox(p).map((n,i)=>n*(i%2?HEIGHT:WIDTH)/100),pad=10;
 c.save();c.beginPath();c.rect(0,0,WIDTH,HEIGHT);c.rect(b[0]-pad,b[1]-pad,b[2]+pad*2,b[3]+pad*2);c.clip('evenodd');draw();c.restore();
}
function brandLogo(c,p,images){
 const im=image(images,p.brandKit?.logo);if(!im?.complete||!im.naturalWidth)return;
 const width=86,height=52,ratio=Math.min(width/im.naturalWidth,height/im.naturalHeight);c.drawImage(im,1020-im.naturalWidth*ratio,35,im.naturalWidth*ratio,im.naturalHeight*ratio);
}
function issueLine(c,p,images,{section='BUSINESS MAGAZINE'}={}){
 const {ink,accent}=palette(p);c.fillStyle=ink;tag(c,p.editorial?.issue||'THE BUSINESS EDITION',60,57,710,17);brandLogo(c,p,images);
 c.fillStyle=accent;tag(c,section,60,88,710,16);rule(c,60,112,960,ink,1.25);
}
function masthead(c,p,{y=242,size=177}={}){
 const {ink}=palette(p);c.fillStyle=ink;
 fit(c,upper(p.editorial?.masthead||p.brandKit?.name||p.brand||'MagTalk.ai'),57,y,966,size*clamp(p.editorial?.titleScale||1,.65,1.25),{family:family(p),weight:p.editorial?.font==='modern'?800:400});
}
function folio(c,p,{number='01'}={}){
 const {ink,accent}=palette(p);rule(c,60,1281,960,ink,1.5);c.fillStyle=ink;tag(c,p.brandKit?.name||p.brand,60,1314,650,17);
 c.textAlign='right';fit(c,p.brandKit?.website||'BUSINESS / PEOPLE / IDEAS',1019,1314,730,16);c.textAlign='left';
 c.fillStyle=accent;c.fillRect(1028,1296,3,22);
}
function feature(c,p,item,x,y,width,{size=30,bodyLines=3}={}){
 const {ink,accent}=palette(p);c.fillStyle=accent;const heading=block(c,item?.title,x,y,width,{size,minSize:23,maxLines:2,lineHeight:1.06,weight:700});
 c.fillStyle=ink;block(c,item?.body,x,y+heading.height+15,width,{size:24,minSize:20,maxLines:bodyLines,lineHeight:1.24});
}
function description(c,p,x,y,width,{size=29,maxLines=4}={}){c.fillStyle=p.ink;return block(c,p.description,x,y,width,{size,minSize:22,maxLines,lineHeight:1.29,family:SERIF})}
function coverReview(c,p,images){
 const {ink,accent}=palette(p);issueLine(c,p,images,{section:'THE BUSINESS REVIEW'});masthead(c,p,{y:246,size:175});
 c.fillStyle=accent;tag(c,p.editorial?.kicker,60,279,960,18);layers(c,p,images);
 c.fillStyle=ink;block(c,p.hook,60,412,365,{size:83,minSize:51,maxLines:4,lineHeight:1.02,family:family(p),weight:p.editorial?.font==='modern'?800:400});
 rule(c,60,741,77,accent,4);description(c,p,60,790,355,{size:29,maxLines:5});
 feature(c,p,p.editorial?.coverLines?.[0],60,1030,350,{size:27,bodyLines:2});
 rule(c,60,1170,960,ink);const second=p.editorial?.coverLines?.[1];
 c.fillStyle=ink;tag(c,second?.title,60,1210,450,23);block(c,second?.body,557,1205,463,{size:23,minSize:19,maxLines:2});folio(c,p);
}
function coverProduct(c,p,images){
 const {ink,accent}=palette(p);issueLine(c,p,images,{section:'PRODUCT BUSINESS / THE JOURNAL'});masthead(c,p,{y:227,size:151});
 c.fillStyle=accent;tag(c,p.editorial?.kicker,60,264,960,18);
 c.fillStyle=ink;tag(c,'THE COLLECTION / A CLOSER LOOK',60,335,960,24);rule(c,60,368,960,ink);
 layers(c,p,images);c.fillStyle=ink;block(c,p.hook,726,871,290,{size:51,minSize:31,maxLines:4,lineHeight:1.02,family:family(p),weight:750});c.fillStyle=accent;tag(c,p.editorial?.coverLines?.[0]?.title,60,1072,626,19);
 rule(c,60,1102,960,accent,3);description(c,p,60,1149,960,{size:28,maxLines:2});
 c.fillStyle=ink;tag(c,p.editorial?.coverLines?.[1]?.title,60,1245,960,23);folio(c,p);
}
function coverService(c,p,images){
 const {paper,ink,accent}=palette(p);issueLine(c,p,images,{section:'SERVICE BUSINESS / INSIGHT & EXPERTISE'});
 c.fillStyle=accent;c.fillRect(60,142,10,110);masthead(c,p,{y:241,size:158});
 c.fillStyle=ink;tag(c,p.editorial?.kicker,60,285,960,18);layers(c,p,images);
 c.fillStyle=ink;block(c,p.hook,60,398,447,{size:86,minSize:50,maxLines:4,lineHeight:1.03,family:family(p),weight:p.editorial?.font==='modern'?800:400});
 rule(c,60,757,93,accent,4);description(c,p,60,808,445,{size:29,maxLines:5});
 c.fillStyle=paper;c.fillRect(0,1130,WIDTH,151);rule(c,60,1130,960,ink);
 feature(c,p,p.editorial?.coverLines?.[0],60,1172,440,{size:26,bodyLines:2});feature(c,p,p.editorial?.coverLines?.[1],580,1172,440,{size:26,bodyLines:2});folio(c,p);
}
// Premium cover collection: six independently composed editorial grids.
const DISPLAY="'Baskerville Old Face', 'Times New Roman', Georgia, serif";
function coverIssue(c,p,images,{color=p.ink,section='THE BUSINESS EDITION'}={}){
 c.fillStyle=color;tag(c,p.editorial?.issue||section,60,51,720,17);brandLogo(c,p,images);
}
function coverTitle(c,p,{y=239,size=209,color=p.ink,modern=p.editorial?.font==='modern'}={}){
 if(p.editorial?.mastheadBehindModel===true)return;
 c.fillStyle=color;fit(c,upper(p.editorial?.masthead||p.brand),49,y,982,size*clamp(p.editorial?.titleScale||1,.65,1.25),{family:modern?SANS:DISPLAY,weight:modern?800:400});
}
function coverFooter(c,p,{color=p.ink,websiteColor=color,cta=true}={}){
 c.fillStyle=color;if(cta)fit(c,p.cta,60,1279,755,24,{family:SERIF,italic:true});
 c.fillStyle=color;tag(c,p.brandKit?.name||p.brand,60,1321,650,15);
 c.textAlign='right';c.fillStyle=websiteColor;fit(c,p.brandKit?.website||p.niche,1020,1321,665,15);c.textAlign='left';
}
function coverFeature(c,p,item,x,y,width,{color=p.ink,size=31,body=true,maxLines=2,bodyLines=3}={}){
 c.fillStyle=color;const heading=block(c,item?.title,x,y,width,{family:SANS,size,minSize:20,maxLines,lineHeight:1.08,weight:650});
 if(body){c.save();c.globalAlpha=.86;c.fillStyle=color;block(c,item?.body,x,y+heading.height+14,width,{size:24,minSize:20,maxLines:bodyLines,lineHeight:1.22});c.restore()}
}
function coutureFounder(c,p,images){
 const floor=c.createLinearGradient(0,965,0,HEIGHT);floor.addColorStop(0,p.background+'00');floor.addColorStop(1,p.background+'f0');c.fillStyle=floor;c.fillRect(0,965,WIDTH,385);
 coverIssue(c,p,images);coverTitle(c,p,{y:245,size:222});
 c.fillStyle=p.accent;tag(c,p.editorial?.kicker,60,p.editorial?.mastheadBehindModel?78:291,940,18);
 layers(c,p,images);
 protectFace(c,p,()=>{
  c.fillStyle=p.ink;block(c,p.hook,60,520,365,{family:p.editorial?.font==='modern'?SANS:DISPLAY,weight:p.editorial?.font==='modern'?750:400,size:88,minSize:45,maxLines:4,lineHeight:1.03});
  coverFeature(c,p,p.editorial?.coverLines?.[0],61,943,307,{size:30,color:p.accent,bodyLines:2});
  c.fillStyle=p.ink;block(c,p.description,60,1123,380,{size:26,minSize:21,maxLines:3,lineHeight:1.25});
  c.save();c.textAlign='right';coverFeature(c,p,p.editorial?.coverLines?.[1],1018,1137,280,{size:28,color:p.accent,body:false,maxLines:3});c.restore();
  coverFooter(c,p);
 });
}
function beautyAtelier(c,p,images){
 coverIssue(c,p,images);coverTitle(c,p,{y:225,size:193});
 c.fillStyle=p.accent;tag(c,p.editorial?.kicker,60,271,940,18);
 layers(c,p,images);
 protectFace(c,p,()=>{
  c.fillStyle=p.ink;block(c,p.hook,60,408,455,{family:DISPLAY,size:99,minSize:46,maxLines:3,lineHeight:1.02});
  c.fillStyle=p.ink;block(c,p.description,61,688,380,{size:25,minSize:20,maxLines:2,lineHeight:1.23});
  c.fillStyle=p.ink;tag(c,p.editorial?.coverLines?.[0]?.title,61,782,410,24);
  c.fillStyle=p.accent;tag(c,p.editorial?.coverLines?.[1]?.title,61,821,410,23);
  coverFooter(c,p);
 });
}
function executiveProfile(c,p,images){
 coverIssue(c,p,images);coverTitle(c,p,{y:232,size:188,modern:true});
 c.fillStyle=p.accent;tag(c,p.editorial?.kicker,60,281,940,18);
 layers(c,p,images);
 protectFace(c,p,()=>{
  const shade=c.createLinearGradient(0,600,0,HEIGHT);shade.addColorStop(0,'#05060800');shade.addColorStop(.53,'#0506089c');shade.addColorStop(1,'#050608ec');c.fillStyle=shade;c.fillRect(0,600,WIDTH,750);
  coverFeature(c,p,p.editorial?.coverLines?.[0],60,435,280,{size:34,color:p.ink,bodyLines:3});
  coverFeature(c,p,p.editorial?.coverLines?.[1],60,659,280,{size:32,color:p.accent,body:false,maxLines:3});
  c.fillStyle=p.ink;block(c,p.hook,57,933,815,{family:SANS,weight:750,size:99,minSize:53,maxLines:3,lineHeight:1.01});
  c.fillStyle=p.ink;block(c,p.description,60,1227,855,{size:25,minSize:21,maxLines:2,lineHeight:1.2});
  coverFooter(c,p,{cta:false});
 });
}
function productSculpture(c,p,images){
 c.fillStyle=p.ink;c.fillRect(0,0,WIDTH,321);c.fillRect(0,320,384,1030);
 coverIssue(c,p,images,{color:p.background});coverTitle(c,p,{y:236,size:191,color:p.background});
 c.fillStyle=p.accent;tag(c,p.editorial?.kicker,60,281,940,18);
 const portrait=p.layers.find(l=>l.id==='person');
 if(portrait){const [x,y,w,h]=portrait.box.map((n,i)=>n*(i%2?HEIGHT:WIDTH)/100);c.save();c.fillStyle=p.background;c.globalAlpha=.14;c.fillRect(x,y,w,h);c.restore()}
 layers(c,p,images);
 protectFace(c,p,()=>{
  c.fillStyle=p.background;block(c,p.hook,59,934,284,{family:DISPLAY,size:67,minSize:39,maxLines:4,lineHeight:1.03});
  c.fillStyle=p.background;block(c,p.description,60,1178,280,{size:23,minSize:19,maxLines:4,lineHeight:1.22});
  c.fillStyle=p.ink;tag(c,p.editorial?.coverLines?.[0]?.title,443,1194,573,22);
  block(c,p.editorial?.coverLines?.[0]?.body,443,1234,573,{size:24,minSize:20,maxLines:2,lineHeight:1.23});
  c.fillStyle=p.background;tag(c,p.brandKit?.name||p.brand,60,1321,295,14);
  c.fillStyle=p.ink;c.textAlign='right';fit(c,p.brandKit?.website||p.cta,1020,1321,595,20,{family:SERIF,italic:true});c.textAlign='left';
 });
}
function expertiseDossier(c,p,images){
 coverIssue(c,p,images);coverTitle(c,p,{y:227,size:180});
 c.fillStyle=p.accent;tag(c,p.editorial?.kicker,60,272,940,18);
 layers(c,p,images);
 protectFace(c,p,()=>{
  c.fillStyle=p.ink;block(c,p.hook,58,449,425,{family:DISPLAY,size:92,minSize:48,maxLines:4,lineHeight:1.03});
  c.fillStyle=p.ink;block(c,p.description,61,889,410,{family:SERIF,size:30,minSize:22,maxLines:5,lineHeight:1.26});
  coverFeature(c,p,p.editorial?.coverLines?.[0],60,1120,410,{size:27,color:p.accent,bodyLines:2});
  c.fillStyle=p.accent;tag(c,p.editorial?.coverLines?.[1]?.title,60,1267,410,24);
  coverFooter(c,p,{cta:false});
 });
}
function tasteEnterprise(c,p,images){
 coverIssue(c,p,images);coverTitle(c,p,{y:225,size:209});
 c.fillStyle=p.accent;tag(c,p.editorial?.kicker,60,274,940,18);
 const portrait=p.layers.find(l=>l.id==='person');
 if(portrait){const [x,y,w,h]=portrait.box.map((n,i)=>n*(i%2?HEIGHT:WIDTH)/100);c.save();c.fillStyle=p.ink;c.globalAlpha=.11;c.fillRect(x,y,w,h);c.restore()}
 layers(c,p,images);
 protectFace(c,p,()=>{
  c.fillStyle=p.ink;block(c,p.hook,57,436,510,{family:DISPLAY,size:103,minSize:51,maxLines:3,lineHeight:1.01});
  c.fillStyle=p.accent;tag(c,p.editorial?.coverLines?.[0]?.title,60,682,500,23);
  c.fillStyle=p.ink;block(c,p.description,60,736,455,{size:26,minSize:21,maxLines:2,lineHeight:1.22});
  c.fillStyle=p.accent;tag(c,p.editorial?.coverLines?.[1]?.title,60,825,455,24);
  coverFooter(c,p);
 });
}
function sceneCover(c,p,images){
 for(const l of p.layers.filter(l=>!isBackground(l)&&l.id!=='product'))layer(c,l,p,images);
 const pale=p.templateId==='expertise-dossier',base=pale?'#edf0ed':'#100d0b';
 const top=c.createLinearGradient(0,0,0,310);top.addColorStop(0,base+'65');top.addColorStop(1,base+'00');c.fillStyle=top;c.fillRect(0,0,WIDTH,310);
 const shadeTop=pale?730:930,bottom=c.createLinearGradient(0,shadeTop,0,HEIGHT);bottom.addColorStop(0,base+'00');if(pale)bottom.addColorStop(.55,base+'ed');bottom.addColorStop(1,base+(pale?'ff':'b5'));c.fillStyle=bottom;c.fillRect(0,shadeTop,WIDTH,HEIGHT-shadeTop);
 for(const l of p.layers.filter(l=>l.id==='product'))layer(c,l,p,images);
 const settings={
  'scarlet-couture':{titleY:178,titleSize:195,hook:[59,472,316,65,3],story:[765,912,255],second:[61,1074,305]},
  'beauty-atelier':{titleY:205,titleSize:260,hook:[59,482,395,82,3],story:[61,780,350],second:[742,1052,276]},
  'executive-profile':{titleY:123,titleSize:155,hook:[59,1015,860,90,2],story:[61,447,310],second:[61,824,320]},
  'product-sculpture':{titleY:172,titleSize:204,hook:[60,414,350,70,3],story:[737,927,280],second:[60,1090,320]},
  'expertise-dossier':{titleY:188,titleSize:222,hook:[55,1042,970,98,2],story:[60,440,290],second:[785,750,235]},
  'taste-enterprise':{titleY:177,titleSize:240,hook:[59,458,380,90,3],story:[61,817,330],second:[62,1007,330]},
  'paris-muse':{titleY:170,titleSize:230,hook:[60,468,320,72,3],story:[769,645,250],second:[61,1054,310]},
  'midnight-gold':{titleY:205,titleSize:233,hook:[59,1040,890,94,2],story:[61,466,305],second:[789,814,230]},
  'studio-power':{titleY:192,titleSize:255,hook:[59,1055,940,102,2],story:[61,466,296],second:[799,734,220]},
  'azure-founder':{titleY:133,titleSize:191,hook:[59,1035,890,97,2],story:[61,473,310],second:[794,730,225]},
  'plum-atelier':{titleY:128,titleSize:171,hook:[59,419,355,81,3],story:[61,730,306],second:[63,1036,300]}
 }[p.templateId];
 if(!settings)return;
 // Editorial copy is never painted over the speaking face, including the masthead.
 protectFace(c,p,()=>{
  coverTitle(c,p,{y:settings.titleY,size:settings.titleSize});
  const metadataY=p.editorial?.mastheadBehindModel?78:settings.titleY+35;
  c.fillStyle=p.accent;tag(c,p.editorial?.kicker,59,metadataY,600,16);
  c.save();c.textAlign='right';c.fillStyle=p.ink;tag(c,p.editorial?.issue,1020,metadataY,330,14);c.restore();
  const [x,y,w,size,lines]=settings.hook;
  c.fillStyle=p.ink;const heading=block(c,p.hook,x,y,w,{family:p.editorial?.font==='modern'?SANS:DISPLAY,weight:p.editorial?.font==='modern'?750:400,size,minSize:42,maxLines:lines,lineHeight:1.01});
  const deckY=y+heading.height-heading.size*.7+28,deck=block(c,p.description,x,deckY,w,{size:22,minSize:18,maxLines:2,lineHeight:1.2});
  const [sx,sy,sw]=settings.story,storyY=sy>=y&&sx<x+w&&sx+sw>x?Math.max(sy,deckY+deck.height+35):sy;coverFeature(c,p,p.editorial?.coverLines?.[0],sx,storyY,sw,{color:p.ink,size:28,bodyLines:3});
  const [tx,ty,tw]=settings.second;coverFeature(c,p,p.editorial?.coverLines?.[1],tx,ty,tw,{color:p.accent,size:26,body:false,maxLines:3});
  const logo=image(images,p.brandKit?.logo);if(logo?.complete&&logo.naturalWidth){const scale=Math.min(86/logo.naturalWidth,52/logo.naturalHeight);c.drawImage(logo,1020-logo.naturalWidth*scale,1233,logo.naturalWidth*scale,logo.naturalHeight*scale)}
  coverFooter(c,p);
 });
}
function curatedCover(c,p,images){
 for(const l of p.layers.filter(l=>!isBackground(l)&&l.id!=='product'))layer(c,l,p,images);
 for(const l of p.layers.filter(l=>l.id==='product'))layer(c,l,p,images);
 let logoBox;protectFace(c,p,()=>withReadableText(c,p,()=>{logoBox=(p.editorial.designKey?.startsWith('original-')?drawOriginalTypography:editorialCompositions[p.editorial.designKey]?drawEditorialTypography:referenceCompositions[p.editorial.designKey]?drawReferenceTypography:campaignCompositions[p.editorial.designKey]?drawCampaignTypography:drawCuratedTypography)(c,p,{images})}));
 const logo=image(images,p.brandKit?.logo);if(logo?.complete&&logo.naturalWidth){const [x,y,w,h]=logoBox||[929,1232,96,55],scale=Math.min(w/logo.naturalWidth,h/logo.naturalHeight);c.drawImage(logo,x+(w-logo.naturalWidth*scale)/2,y+(h-logo.naturalHeight*scale)/2,logo.naturalWidth*scale,logo.naturalHeight*scale)}
}
function expansionCover(c,p,images){
 const person=p.layers.find(l=>l.id==='person'),empty=person?.src===EMPTY_IMAGE;
 const originalFrame=person?.box?.every((n,i)=>n===[0,0,100,100][i])&&(person.opacity===undefined||person.opacity===1);
 if(!empty&&originalFrame&&maskSourcesForProject(p).length){
  // Keep the selected review's exact painting path for the unchanged full-page photo.
  paintExpansionCover(c,p,{images});
 }else{
  // Native layer edits retain their actual position/crop, and the subject mask
  // follows the same geometry. An empty photo space has no face to obscure.
  if(person)layer(c,person,p,images);
  const monogram=Boolean(expansionComposition(p)?.monogram),title=()=>empty?drawExpansionMasthead(c,p):paintMastheadBehindSubject(c,p,{images,drawMasthead:drawExpansionMasthead,box:expansionMastheadBox(p)});
  if(monogram)title();
  withReadableText(c,p,()=>drawExpansionTypography(c,p,{skipMasthead:monogram||!empty}));
  if(!monogram&&!empty)title();
 }
 for(const l of p.layers.filter(l=>!isBackground(l)&&l.id!=='person'))layer(c,l,p,images);
 const logo=image(images,p.brandKit?.logo);if(logo?.complete&&logo.naturalWidth){const [x,y,w,h]=expansionComposition(p).logoBox,scale=Math.min(w/logo.naturalWidth,h/logo.naturalHeight);c.drawImage(logo,x+(w-logo.naturalWidth*scale)/2,y+(h-logo.naturalHeight*scale)/2,logo.naturalWidth*scale,logo.naturalHeight*scale)}
}
function libraryCover(c,p,images){
 const person=p.layers.find(l=>l.id==='person'),face=person.src===EMPTY_IMAGE||p.faceConfirmed===false?p.editorial.designFace:faceBox(p);
 const recipe=recipeForDesignKey(p.editorial.designKey,face,p.editorial.productFrame);
 for(const l of p.layers.filter(l=>!isBackground(l)&&l.id!=='product'))layer(c,l,p,images);
 drawLayoutBackdrop(c,p,recipe);
 for(const l of p.layers.filter(l=>l.id==='product'))layer(c,l,p,images);
 protectFace(c,p,()=>drawLayout(c,p,recipe));
 const logo=image(images,p.brandKit?.logo);if(logo?.complete&&logo.naturalWidth){const [x,y,w,h]=recipe.logoBox||[934,1228,86,52],scale=Math.min(w/logo.naturalWidth,h/logo.naturalHeight);c.drawImage(logo,x+(w-logo.naturalWidth*scale)/2,y+(h-logo.naturalHeight*scale)/2,logo.naturalWidth*scale,logo.naturalHeight*scale)}
}
function insideHeading(c,p,images,section){
 const {ink,accent}=palette(p);issueLine(c,p,images,{section});
 c.fillStyle=accent;tag(c,p.editorial?.kicker,60,164,960,19);
 c.fillStyle=ink;block(c,p.hook,58,261,960,{size:96,minSize:52,maxLines:2,lineHeight:1.05,family:family(p),weight:p.editorial?.font==='modern'?800:400});
 rule(c,60,389,960,ink,2);
}
function story(c,p,images){
 const {ink,accent}=palette(p);insideHeading(c,p,images,'THE FOUNDER / BUSINESS PROFILE');layers(c,p,images);
 c.fillStyle=accent;tag(c,'THE STORY BEHIND THE BUSINESS',60,445,435,18);description(c,p,60,505,430,{size:33,maxLines:10});
 const lines=p.editorial?.coverLines||[];rule(c,60,1087,960,ink);
 feature(c,p,lines[0],60,1137,440,{size:29,bodyLines:2});feature(c,p,lines[1],580,1137,440,{size:29,bodyLines:2});folio(c,p,{number:'02'});
}
function detail(c,p,images){
 const {ink,accent}=palette(p),service=p.purpose==='service';insideHeading(c,p,images,service?'THE PRACTICE / SERVICES IN FOCUS':'THE COLLECTION / PRODUCT IN FOCUS');layers(c,p,images);
 if(service){c.fillStyle=accent;tag(c,'OUR EXPERTISE',60,458,600,19);description(c,p,60,520,600,{size:35,maxLines:8});rule(c,60,945,600,ink);feature(c,p,p.editorial?.coverLines?.[0],60,996,600,{size:29,bodyLines:2});rule(c,60,1130,960,ink);c.fillStyle=accent;tag(c,p.editorial?.coverLines?.[1]?.title,60,1180,960,26);c.fillStyle=ink;block(c,p.editorial?.coverLines?.[1]?.body,60,1222,960,{size:26,minSize:21,maxLines:2});}
 else{c.fillStyle=accent;tag(c,'THE DETAILS, UP CLOSE',60,1090,620,19);rule(c,60,1130,960,ink);description(c,p,60,1174,960,{size:28,maxLines:2});}
 folio(c,p,{number:'03'});
}
function directory(c,p,images){
 const {ink,accent}=palette(p);insideHeading(c,p,images,'BUSINESS DIRECTORY');layers(c,p,images);
 c.fillStyle=accent;tag(c,'CONTACT THE BUSINESS',60,453,390,18);description(c,p,60,510,375,{size:32,maxLines:8});
 rule(c,60,979,330,ink);c.fillStyle=ink;tag(c,p.brandKit?.name||p.brand,60,1024,370,25);
 block(c,p.brandKit?.website||'Add your website in Brand Kit.',60,1072,370,{size:27,minSize:21,maxLines:3,lineHeight:1.25});
 rule(c,60,1174,960,ink);c.fillStyle=accent;tag(c,p.cta||'EXPLORE THE BUSINESS',60,1225,960,26);folio(c,p,{number:'04'});
}
function captions(c,p,at){
 const cue=p.cues.find(item=>at>=item.start&&at<item.end);if(!cue)return;
 c.fillStyle='#14171df2';c.fillRect(60,1082,960,139);c.fillStyle='#fff';block(c,cue.text,84,1127,912,{size:31,minSize:24,maxLines:3,lineHeight:1.23});
}
function speakingOverlay(c,p){
 const [x,y,w,h]=faceBox(p).map((n,i)=>n*(i%2?HEIGHT:WIDTH)/100);c.save();c.fillStyle='#131b3680';c.beginPath();c.rect(0,0,WIDTH,HEIGHT);c.rect(x,y,w,h);c.fill('evenodd');c.strokeStyle='#5d83ff';c.lineWidth=4;c.setLineDash([12,8]);c.strokeRect(x,y,w,h);c.setLineDash([]);c.fillStyle='#254ad7';const top=Math.max(0,y-36);c.fillRect(x,top,Math.min(285,WIDTH-x),36);c.fillStyle='#fff';fit(c,'SPEAKING AREA',x+10,top+25,Math.min(265,WIDTH-x-20),20,{weight:650});c.restore();
}
export function paintCreative(c,p,{images,overlays=false,faceMode=false,at=0,withCaptions=false,playing=false}={}){
 // The selected edition has a unique project ID; its authored scene keeps its original renderer.
 if(p.editorial?.sourceTemplateId)p={...p,templateId:p.editorial.sourceTemplateId};
 c.save();c.textAlign='left';c.textBaseline='alphabetic';c.clearRect(0,0,WIDTH,HEIGHT);c.fillStyle=p.background;c.fillRect(0,0,WIDTH,HEIGHT);
 if(!p.customCreative)backgroundLayers(c,p,images);
 if(p.customCreative){backgroundLayers(c,p,images);layers(c,p,images,{showPlaceholder:false})}
 else if(p.pageKind==='story')story(c,p,images);
 else if(p.pageKind==='product')detail(c,p,images);
 else if(p.pageKind==='offer')directory(c,p,images);
 else if(p.editorial?.designKey?.startsWith('expansion-'))expansionCover(c,p,images);
 else if(p.editorial?.layout==='curated')curatedCover(c,p,images);
 else if(p.editorial?.layout==='library')libraryCover(c,p,images);
 else if(p.editorial?.layout==='scene')sceneCover(c,p,images);
 else if(p.templateId==='couture-founder')coutureFounder(c,p,images);
 else if(p.templateId==='beauty-atelier')beautyAtelier(c,p,images);
 else if(p.templateId==='executive-profile')executiveProfile(c,p,images);
 else if(p.templateId==='product-sculpture')productSculpture(c,p,images);
 else if(p.templateId==='expertise-dossier')expertiseDossier(c,p,images);
 else if(p.templateId==='taste-enterprise')tasteEnterprise(c,p,images);
 else if(p.templateId==='product-journal')coverProduct(c,p,images);
 else if(p.templateId==='service-review')coverService(c,p,images);
 else coverReview(c,p,images);
 if(p.pageKind==='cover'&&p.editorial?.mastheadBehindModel===true&&!p.editorial?.designKey?.startsWith('expansion-'))paintMastheadBehindSubject(c,p,{images,drawMasthead:drawPreviousMasthead,box:previousMastheadBox()});
 if(p.captions&&playing&&withCaptions)captions(c,p,at);
 if(overlays&&faceMode)speakingOverlay(c,p);
 c.restore();
}
