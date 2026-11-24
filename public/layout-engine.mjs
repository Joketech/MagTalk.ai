// Deterministic, face-aware magazine typography. Photographs stay full page.
export const LAYOUT_WIDTH=1080,LAYOUT_HEIGHT=1350;
const W=LAYOUT_WIDTH,H=LAYOUT_HEIGHT;
const fonts={serif:"'Baskerville Old Face', 'Times New Roman', Georgia, serif",modern:"'Segoe UI', Arial, sans-serif",classic:"Georgia, 'Times New Roman', serif"};
const familyData=[
 ['couture','Couture Presence','editorial','lower-left'],['city','City Authority','modern','lower-wide'],
 ['beauty','Beauty Atelier','editorial','upper-left'],['runway','Runway Report','modern','lower-wide'],
 ['newsprint','The Paper Edit','editorial','middle-left'],['monochrome','Monochrome Icon','editorial','lower-right'],
 ['gold','Gold Standard','editorial','middle-left'],['modern','Modern Edge','modern','middle-right'],
 ['founder','Founder Story','editorial','lower-left'],['creator','Creative Director','modern','lower-wide'],
 ['paris','Parisian Muse','editorial','upper-left'],['portrait','Portrait Edition','editorial','middle-right'],
 ['velvet','Velvet Evening','editorial','lower-wide'],['cultural','Cultural Authority','editorial','middle-left'],
 ['surreal','Surreal Luxury','editorial','lower-right'],['commerce','Product & People','modern','upper-left'],
 ['wellness','Wellness Edit','editorial','middle-right'],['hospitality','Table Stories','editorial','middle-left'],
 ['service','Expertise Review','modern','lower-wide'],['technology','Future Vision','modern','middle-right']
];
export const layoutFamilies=familyData.map(([id,name,defaultFont,anchor],index)=>Object.freeze({id,name,defaultFont,anchor,index,tags:[id,defaultFont==='modern'?'modern type':'editorial type']}));
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
const finiteBox=b=>Array.isArray(b)&&b.length===4&&b.every(Number.isFinite)&&b[2]>0&&b[3]>0;
const round=n=>Math.round(n*100)/100;
const overlap=(a,b,pad=0)=>a[0]<b[0]+b[2]+pad&&a[0]+a[2]+pad>b[0]&&a[1]<b[1]+b[3]+pad&&a[1]+a[3]+pad>b[1];
function pixels(b){if(b==null)return null;if(!finiteBox(b))throw Error('A valid percentage face or product rectangle is required.');return b.map((n,i)=>n*(i%2?H:W)/100)}
function safeBox(b){return finiteBox(b)&&b[0]>=32&&b[1]>=20&&b[0]+b[2]<=W-32&&b[1]+b[3]<=H-70}
const fields=['editorial.masthead','editorial.kicker','editorial.issue','hook','description','editorial.coverLines.0.title','editorial.coverLines.0.body','editorial.coverLines.1.title','editorial.coverLines.1.body','cta','brandKit.name','brandKit.website'];

export function parseDesignKey(key){
 if(typeof key!=='string')throw Error('Choose a supported magazine design.');
 const match=/^([a-z]+):(\d{2})$/.exec(key),familyIndex=match?layoutFamilies.findIndex(f=>f.id===match[1]):-1,editionIndex=match?Number(match[2])-1:-1;
 if(familyIndex<0||editionIndex<0||editionIndex>=25)throw Error('Choose a supported magazine design.');
 return {familyIndex,editionIndex};
}
export function recipeForDesignKey(key,faceBox,productBox=null){const {familyIndex,editionIndex}=parseDesignKey(key);return buildLayoutRecipe(familyIndex,editionIndex,faceBox,productBox)}

function desiredAnchor(anchor,edition,family){
 const col=edition%5,row=Math.floor(edition/5),nudge=(col-2)*19,vertical=(row-2)*21;
 const anchors={
  'upper-left':[47+nudge/3,320+vertical,350+row*12,310-col*7],
  'middle-left':[48+nudge/3,520+vertical,370+row*9,290-col*8],
  'middle-right':[650+nudge/3,480+vertical,380-row*8,300-col*7],
  'lower-left':[48+nudge/3,890+vertical,620+row*12,275-col*7],
  'lower-right':[360+nudge/3,880+vertical,665-row*12,280-col*8],
  'lower-wide':[48+nudge/3,950+vertical,970-row*11,250-col*6]
 };
 const value=anchors[anchor].slice();
 // The five rows alter the cover's actual composition rather than just its palette.
 if(row===1&&family%3===0){value[0]=W-value[0]-value[2]}
 if(row===3&&value[2]<700){value[2]=Math.min(760,value[2]+115);value[0]=clamp(value[0]-55,42,W-value[2]-42)}
 if(row===4){value[1]-=88;value[3]+=30}
 value[0]+=((family%4)-1.5)*14;value[1]+=Math.floor(family/4)*7;value[2]-=(family%3)*18;value[3]-=(family%4)*5;
 value[0]=clamp(value[0],40,W-value[2]-40);value[1]=clamp(value[1],245,H-value[3]-100);
 return value;
}
function place(preferred,kind,blocked,occupied,edition){
 const isTitle=kind==='masthead',isMain=kind==='main',isStory=kind==='story';
 const widths=isTitle?[preferred[2],990,720,520,390]:isMain?[preferred[2],Math.min(preferred[2],650),460,350]:isStory?[preferred[2],310,270,235]:[preferred[2],Math.min(preferred[2],360),240];
 const heights=isTitle?[preferred[3],125,94,70]:isMain?[preferred[3],250,220,190]:isStory?[preferred[3],165,145,125]:[preferred[3]];
 let best=null,bestScore=Infinity;
 function consider(b){
  if(!safeBox(b)||blocked.some(item=>overlap(b,item,15))||occupied.some(item=>overlap(b,item,12)))return;
  const loss=Math.max(0,(preferred[2]*preferred[3]-b[2]*b[3])/(preferred[2]*preferred[3]));
  const score=Math.abs(b[0]-preferred[0])*.7+Math.abs(b[1]-preferred[1])+loss*(isMain?730:400)+Math.abs(b[2]-preferred[2])*.22;
  if(score<bestScore){bestScore=score;best=b.map(round)}
 }
 consider(preferred);
 for(const width of [...new Set(widths.map(n=>Math.min(990,Math.max(170,n))))])for(const height of [...new Set(heights)]){
  const xs=[preferred[0],42+(edition%5)*3,W-width-42-(edition%5)*3,(W-width)/2];
  const ys=[preferred[1],24+Math.floor(edition/5)*3,210,300,420,540,660,780,900,1020,1180-height];
  for(const x of xs)for(const y of ys)consider([x,y,width,height]);
 }
 // A compact free-space scan is used only if the designed anchor locations cannot fit.
 if(!best)for(const width of [...new Set(widths)].slice().sort((a,b)=>b-a))for(const height of [...new Set(heights)])for(let y=24;y+height<=H-80;y+=42)for(let x=42;x+width<=W-42;x+=42)consider([x,y,width,height]);
 if(best)occupied.push(best);return best;
}

export function buildLayoutRecipe(familyIndex,editionIndex,faceBox=[40,18,20,20],productBox=null){
 if(!Number.isInteger(familyIndex)||familyIndex<0||familyIndex>=layoutFamilies.length||!Number.isInteger(editionIndex)||editionIndex<0||editionIndex>=25)throw Error('Choose a supported magazine design.');
 const family=layoutFamilies[familyIndex],face=pixels(faceBox),product=pixels(productBox),blocked=[face,product].filter(Boolean),occupied=[],slots=[];
 const col=editionIndex%5,row=Math.floor(editionIndex/5),alignment=['left','center','right','left','right'][(familyIndex+row)%5];
 const key=family.id+':'+String(editionIndex+1).padStart(2,'0');
 const slot=(id,field,box,style={})=>{if(!box)return;slots.push({id,field,box:box.map(round),font:'serif',size:25,minSize:17,weight:400,italic:false,color:'ink',align:'left',maxLines:2,lineHeight:1.1,...style})};
 // Brand and contact details occupy their own baseline below image/product areas.
 const footerY=1301+(editionIndex%3)*2;
 slot('brand','brandKit.name',[45,footerY,450,25],{font:'modern',size:17,minSize:13,weight:650,maxLines:1});
 slot('website','brandKit.website',[550,footerY,485,25],{font:'modern',size:16,minSize:13,align:'right',maxLines:1});
 occupied.push([40,1292,1000,42]);
 const logoBox=[940,1225,95,58];occupied.push(logoBox);
 const topPreferred=[43+col*2+(familyIndex%4)*2,25+row*3+Math.floor(familyIndex/4)*2,994-col*4-(familyIndex%4)*4,146+row*5+familyIndex];
 const header=place(topPreferred,'masthead',blocked,occupied,editionIndex);
 slot('masthead','editorial.masthead',header,{font:family.defaultFont==='modern'?'modern':'serif',size:205+col*7,minSize:36,weight:family.defaultFont==='modern'?800:400,align:alignment,maxLines:1,lineHeight:1,display:true});
 const main=place(desiredAnchor(family.anchor,editionIndex,familyIndex),'main',blocked,occupied,editionIndex);
 if(main){
  const [x,y,w,h]=main,deckHeight=Math.min(63,h*.25),gap=17,headlineHeight=h-deckHeight-gap;
  slot('headline','hook',[x,y,w,headlineHeight],{font:family.defaultFont==='modern'?'modern':row%2?'classic':'serif',size:86+col*5+(w>700?10:0),minSize:36,weight:family.defaultFont==='modern'?750:400,italic:family.defaultFont==='editorial'&&(familyIndex+row)%4===2,align:(familyIndex+row)%7===0?'right':'left',maxLines:row===3?4:3,lineHeight:1.01,display:true,mixedAccent:col===3});
  slot('deck','description',[x,y+headlineHeight+gap,w,deckHeight],{font:row%3===0?'classic':'modern',size:24,minSize:18,maxLines:2,lineHeight:1.2});
 }
 const sideRight=(familyIndex+row)%2===0;
 const storyA=place([sideRight?735-col*4:45+col*4,330+row*75,300+col*4,170+row*4],'story',blocked,occupied,editionIndex);
 const storyB=place([sideRight?45+col*5:735-col*5,735-row*47,300+row*5,166+col*3],'story',blocked,occupied,editionIndex);
 for(const [index,box]of [[0,storyA],[1,storyB]])if(box){
  const [x,y,w,h]=box,titleH=Math.min(72,h*.45),gap=10;
  slot('story-'+index,'editorial.coverLines.'+index+'.title',[x,y,w,titleH],{font:(familyIndex+index+row)%3===0?'serif':'modern',size:32+col,minSize:20,weight:(familyIndex+row)%3===0?400:650,italic:(familyIndex+index)%5===0,color:index===1?'accent':'ink',maxLines:2,lineHeight:1.04});
  slot('story-body-'+index,'editorial.coverLines.'+index+'.body',[x,y+titleH+gap,w,h-titleH-gap],{font:'modern',size:23,minSize:17,maxLines:3,lineHeight:1.16,opacity:.92});
 }
 const metadataY=header&&header[1]<120?header[1]+header[3]+19:25;
 const kicker=place([45,metadataY,625-col*12,24],'meta',blocked,occupied,editionIndex);
 const issue=place([795,metadataY,240,24],'meta',blocked,occupied,editionIndex);
 slot('kicker','editorial.kicker',kicker,{font:'modern',size:17,minSize:13,weight:650,color:'accent',maxLines:1});
 slot('issue','editorial.issue',issue,{font:'modern',size:15,minSize:12,align:'right',maxLines:1});
 const cta=place([45+col*4,1240-row*3,700-col*30,35],'meta',blocked,occupied,editionIndex);
 slot('cta','cta',cta,{font:family.defaultFont==='modern'?'modern':'classic',size:23,minSize:17,italic:family.defaultFont==='editorial',maxLines:1});
 const visibleFields=slots.map(item=>item.field),hiddenFields=fields.filter(field=>!visibleFields.includes(field));
 return {version:1,designKey:key,familyId:family.id,familyIndex,editionIndex,fontChoice:family.defaultFont,theme:{align:alignment,contrast:familyIndex%5===4?'paper':'dark',topShade:.16+row*.025,bottomShade:.35+col*.035},face:face?.map(round)||null,product:product?.map(round)||null,logoBox,slots,visibleFields,hiddenFields};
}

function textValue(p,field){
 const value=field.split('.').reduce((part,key)=>part?.[key],p);
 if(typeof value==='string')return value;
 if(field==='brandKit.name')return p.brand||'';
 if(field==='brandKit.website')return p.niche||'';
 return '';
}
function wrap(c,value,width){
 const lines=[];
 for(const paragraph of String(value).split('\n')){
  let line='';
  for(const word of paragraph.trim().split(/\s+/).filter(Boolean)){
   const next=line?line+' '+word:word;if(c.measureText(next).width<=width){line=next;continue}
   if(line){lines.push(line);line=''}
   if(c.measureText(word).width<=width){line=word;continue}
   for(const character of word){if(line&&c.measureText(line+character).width>width){lines.push(line);line=''}line+=character}
  }
  if(line)lines.push(line);
 }
 return lines;
}
const hexColour=value=>typeof value==='string'&&/^#[\da-f]{6}$/i.test(value);
function rgb(value){return value.slice(1).match(/../g).map(n=>parseInt(n,16))}
function luminance(channels){return channels.map(n=>{const channel=n/255;return channel<=.04045?channel/12.92:Math.pow((channel+.055)/1.055,2.4)}).reduce((sum,n,index)=>sum+n*[.2126,.7152,.0722][index],0)}
function contrast(a,b){return (Math.max(a,b)+.05)/(Math.min(a,b)+.05)}
function colourDistance(a,b){const left=rgb(a),right=rgb(b);return left.reduce((sum,n,index)=>sum+Math.pow(n-right[index],2)*[.2126,.7152,.0722][index],0)}
function photoSnapshot(c,matrixOverride=null){
 if(typeof c.getImageData!=='function')return null;
 try{
  const matrix=matrixOverride||(typeof c.getTransform==='function'?c.getTransform():{a:1,b:0,c:0,d:1,e:0,f:0});
  const transform={a:Number(matrix.a),b:Number(matrix.b||0),c:Number(matrix.c||0),d:Number(matrix.d),e:Number(matrix.e||0),f:Number(matrix.f||0)};
  if(!Object.values(transform).every(Number.isFinite)||!transform.a||!transform.d)return null;
  const point=(x,y)=>[transform.a*x+transform.c*y+transform.e,transform.b*x+transform.d*y+transform.f];
  const corners=[[0,0],[W,0],[0,H],[W,H]].map(([x,y])=>point(x,y));
  const left=Math.max(0,Math.floor(Math.min(...corners.map(p=>p[0])))),top=Math.max(0,Math.floor(Math.min(...corners.map(p=>p[1]))));
  const right=Math.min(Number(c.canvas?.width)||Infinity,Math.ceil(Math.max(...corners.map(p=>p[0])))),bottom=Math.min(Number(c.canvas?.height)||Infinity,Math.ceil(Math.max(...corners.map(p=>p[1]))));
  const width=right-left,height=bottom-top;
  if(width<=0||height<=0||width*height>16e6)return null;
  // Read the already-painted photo once, before any text is applied. Slot samples reuse it.
  const image=c.getImageData(left,top,width,height);if(!image?.data||image.data.length<width*height*4)return null;
  return {data:image.data,width,height,left,top,point};
 }catch{return null}
}
function slotLuminance(snapshot,box){
 if(!snapshot)return null;const [x,y,w,h]=box,values=[];
 for(let row=0;row<5;row++)for(let column=0;column<7;column++){
  const [screenX,screenY]=snapshot.point(x+w*(column+.5)/7,y+h*(row+.5)/5),px=Math.floor(screenX)-snapshot.left,py=Math.floor(screenY)-snapshot.top;
  if(px<0||py<0||px>=snapshot.width||py>=snapshot.height)continue;
  const at=(py*snapshot.width+px)*4;if(snapshot.data[at+3]<128)continue;
  values.push(luminance([snapshot.data[at],snapshot.data[at+1],snapshot.data[at+2]]));
 }
 if(!values.length)return null;values.sort((a,b)=>a-b);return {values,median:values[Math.floor(values.length/2)]};
}
function readableColour(p,requested,background,large){
 if(background===null||!hexColour(requested))return requested;
 const minimum=large?4:4.5,quality=colour=>{const ink=luminance(rgb(colour)),ratios=background.values.map(value=>contrast(ink,value)).sort((a,b)=>a-b);return ratios[Math.floor(ratios.length*.25)]};
 const requestedContrast=quality(requested);
 if(requestedContrast>=minimum)return requested;
 const palette=[p.ink,p.accent,p.background].filter(hexColour),fallbacks=['#fff7e8','#17191b'];
 const score=colour=>quality(colour),fallbackScore=colour=>contrast(luminance(rgb(colour)),background.median);
 // Keep the nearest usable magazine palette colour before considering neutral fallbacks.
 for(const options of [palette,fallbacks]){
  const usable=[...new Set(options)].filter(colour=>score(colour)>=minimum).sort((a,b)=>colourDistance(a,requested)-colourDistance(b,requested));
  if(usable.length)return usable[0];
 }
 return [...new Set([...palette,...fallbacks])].sort((a,b)=>fallbackScore(b)-fallbackScore(a))[0]||requested;
}
function type(c,p,s,snapshot){
 const value=textValue(p,s.field);if(!value)return;
 const [x,y,w,h]=s.box,modernOverride=s.display&&p.editorial?.font==='modern',editorialOverride=s.display&&p.editorial?.font==='editorial'&&s.font==='modern';
 const font=modernOverride?'modern':editorialOverride?'serif':s.font,weight=modernOverride?800:editorialOverride?400:s.weight;
 const scale=s.id==='masthead'?clamp(p.editorial?.titleScale||1,.65,1.25):1;
 let size=s.size*scale,lines=[];
 function measure(){c.font=`${s.italic?'italic ':''}${weight} ${size}px ${fonts[font]||fonts.serif}`;lines=wrap(c,value,w)}
 measure();while(size>s.minSize&&(lines.length>s.maxLines||lines.length*size*s.lineHeight>h||lines.some(line=>c.measureText(line).width>w))){size--;measure()}
 const allowed=Math.max(1,Math.min(s.maxLines,Math.floor(h/(size*s.lineHeight))));
 if(lines.length>allowed){lines=lines.slice(0,allowed);let last=lines.at(-1);while(last&&c.measureText(last+'…').width>w)last=last.slice(0,-1);lines[lines.length-1]=last+'…'}
 c.save();c.globalAlpha=s.opacity??1;c.textAlign=s.align;c.textBaseline='alphabetic';
 const anchor=s.align==='right'?x+w:s.align==='center'?x+w/2:x;
 const requestedInk=p[s.color]||p.ink||'#fff7e8';c.fillStyle=requestedInk;
 // A very soft photo contrast edge is confined to type and never creates boxed panels.
 lines.forEach((line,index)=>{
  const width=c.measureText(line).width,left=s.align==='right'?anchor-width:s.align==='center'?anchor-width/2:anchor,lineY=y+index*size*s.lineHeight;
  const background=slotLuminance(snapshot,[left,lineY,width,size*1.05]),requested=s.mixedAccent&&index===lines.length-1?p.accent||requestedInk:requestedInk;
  const colour=readableColour(p,requested,background,!!s.display),light=hexColour(colour)&&luminance(rgb(colour))>.5,baseline=lineY+size*.79;
  c.fillStyle=colour;c.shadowColor=light?'#08060490':'#ffffff55';c.shadowBlur=light?3:1;c.shadowOffsetY=1;
  const mixed=background&&hexColour(colour)&&background.values.filter(value=>contrast(luminance(rgb(colour)),value)<(s.display?4:4.5)).length>background.values.length*.2;
  if(mixed&&typeof c.strokeText==='function'){c.strokeStyle=light?'#17191b':'#fff7e8';c.lineWidth=clamp(size*.024,.8,2.2);c.lineJoin='round';c.strokeText(line,anchor,baseline)}
  c.fillText(line,anchor,baseline);
 });
 c.restore();
}
export function drawLayoutBackdrop(c,p,recipe){
 const ink=/^#[\da-f]{6}$/i.test(p.ink||'')?(p.ink.slice(1).match(/../g)||[]).reduce((sum,n)=>sum+parseInt(n,16),0):null;
 const pale=ink===null?recipe.theme.contrast==='paper':ink<420,color=pale?'#f4f2ed':'#100d0b';
 c.save();
 for(const [start,end,alpha,reverse]of [[0,300,recipe.theme.topShade,true],[930,H,recipe.theme.bottomShade,false]]){
  const gradient=c.createLinearGradient(0,start,0,end),shade=color+Math.round(alpha*255).toString(16).padStart(2,'0');
  gradient.addColorStop(0,reverse?shade:color+'00');gradient.addColorStop(1,reverse?color+'00':shade);c.fillStyle=gradient;c.fillRect(0,start,W,end-start);
 }
 c.restore();
}
export function drawLayout(c,p,recipe){
 if(!recipe||recipe.version!==1||!Array.isArray(recipe.slots))throw Error('A magazine layout recipe is required.');
 const snapshot=photoSnapshot(c);c.save();for(const slot of recipe.slots)type(c,p,slot,snapshot);c.restore();
}

/** Preserve each cover's palette where readable and adapt type to its actual photo. */
export function withReadableText(c,p,draw){
 if(typeof c.getImageData!=='function')return draw();
 const originalFill=c.fillText,originalStroke=c.strokeText,coverMatrix=typeof c.getTransform==='function'?c.getTransform():null;let snapshot;
 function paint(method,args,isOutline=false){
  snapshot??=photoSnapshot(c,coverMatrix);if(!snapshot)return method.apply(c,args);
  const [value,x,y]=args,metrics=c.measureText(String(value)),size=Number(/([\d.]+)px/.exec(c.font)?.[1]||24);
  const width=metrics.width,ascent=metrics.actualBoundingBoxAscent||size*.76,descent=metrics.actualBoundingBoxDescent||size*.2;
  const left=c.textAlign==='right'||c.textAlign==='end'?x-width:c.textAlign==='center'?x-width/2:x;
  const matrix=typeof c.getTransform==='function'?c.getTransform():null;
  const current=matrix?{...snapshot,point:(px,py)=>[matrix.a*px+matrix.c*py+matrix.e,matrix.b*px+matrix.d*py+matrix.f]}:snapshot;
  const background=slotLuminance(current,[left,y-ascent,width,ascent+descent]),requested=isOutline?c.strokeStyle:c.fillStyle,large=size>=34;
  const colour=readableColour(p,requested,background,large),oldFill=c.fillStyle,oldStroke=c.strokeStyle,oldWidth=c.lineWidth,oldJoin=c.lineJoin;
  const light=hexColour(colour)&&luminance(rgb(colour))>.5;
  const mixed=background&&hexColour(colour)&&background.values.filter(v=>contrast(luminance(rgb(colour)),v)<(large?4:4.5)).length>background.values.length*.2;
  try{
   if(isOutline)c.strokeStyle=colour;
   else{
    c.fillStyle=colour;
    if(mixed&&typeof originalStroke==='function'){c.strokeStyle=light?'#17191b':'#fff7e8';c.lineWidth=Math.max(.8,Math.min(2,size*.022));c.lineJoin='round';originalStroke.apply(c,args)}
   }
   return method.apply(c,args);
  }finally{c.fillStyle=oldFill;c.strokeStyle=oldStroke;c.lineWidth=oldWidth;c.lineJoin=oldJoin}
 }
 c.fillText=function(...args){return paint(originalFill,args)};
 if(typeof originalStroke==='function')c.strokeText=function(...args){return paint(originalStroke,args,true)};
 try{return draw()}finally{c.fillText=originalFill;if(typeof originalStroke==='function')c.strokeText=originalStroke}
}
