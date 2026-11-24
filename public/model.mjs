import {templateCatalogue,sampleDimensions,importableTemplates,archivedTemplates} from './catalogue.mjs';
import {parseDesignKey} from './layout-engine.mjs';
import {expansionCompositions} from './expansion-layouts.mjs';
export const WIDTH=1080,HEIGHT=1350;
const copy=o=>structuredClone(o),hex=/^#[\da-f]{6}$/i;
const purposes=['promotion','service'],pageKinds=['cover','story','product','offer'];
export const EMPTY_IMAGE='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAC0lEQVR42mNgAAIAAAUAAarVyFEAAAAASUVORK5CYII=';
const legacyStarters=[
 {id:'business-review',name:'The Business Review',niche:'Business magazine',accent:'#254ee5',background:'#ffffff',ink:'#12151c',brand:'YOUR BUSINESS',hook:'THE BUSINESS\nBEHIND THE\nBRAND.',description:'Introduce your business, the people behind it and the products or services you provide.',cta:'Explore the business',script:'Welcome to our business magazine. Meet the people behind the brand, explore what we offer, and discover how to get in touch. Add your own business details to tell the full story.',person:[45,28,50,55],product:null,face:[25,5,50,40],purpose:'service',editorial:{masthead:'ENTERPRISE',kicker:'THE INDEPENDENT BUSINESS EDITION',issue:'BUSINESS REVIEW · ISSUE 01',font:'editorial',titleScale:1,coverLines:[{title:'THE FOUNDER\nPERSPECTIVE',body:'The people and decisions shaping the business.'},{title:'PRODUCTS.\nSERVICES.\nPURPOSE.',body:'A focused look at what your business offers.'}]}},
 {id:'product-journal',name:'The Product Journal',niche:'Product business magazine',accent:'#204bdb',background:'#f8f9fc',ink:'#101828',brand:'YOUR PRODUCT BUSINESS',hook:'PRODUCTS\nWITH A\nPOINT OF VIEW.',description:'Present your product collection through an editorial feature, with clear details and your own brand identity.',cta:'Explore the collection',script:'Take a closer look at our product collection. This magazine introduces the range, the details behind each product, and the business that brings them to you. Add your product names, verified details and ordering information.',person:[70,29,25,31],product:[6,29,58,47],face:[25,5,50,40],purpose:'promotion',editorial:{masthead:'THE PRODUCT EDIT',kicker:'A MAGAZINE FOR YOUR COLLECTION',issue:'PRODUCT JOURNAL · ISSUE 01',font:'modern',titleScale:1,coverLines:[{title:'IN THE\nDETAILS',body:'Product names, specifications and verified benefits.'},{title:'BEHIND THE\nCOLLECTION',body:'The business and ideas behind your range.'}]}},
 {id:'service-review',name:'The Service Review',niche:'Service business magazine',accent:'#2852eb',background:'#131923',ink:'#f7f9ff',brand:'YOUR SERVICE BUSINESS',hook:'EXPERTISE.\nPROCESS.\nPERSPECTIVE.',description:'Showcase your services, explain your process and introduce the team behind your business.',cta:'Explore our services',script:'Meet our service business. Explore the services we provide, learn how we work, and meet the people behind our approach. Add the actual service details, experience and contact information you want clients to know.',person:[53,30,42,53],product:null,face:[25,5,50,40],purpose:'service',editorial:{masthead:'EXPERTISE',kicker:'A CLOSER LOOK AT YOUR SERVICE BUSINESS',issue:'SERVICE REVIEW · ISSUE 01',font:'modern',titleScale:1,coverLines:[{title:'HOW WE\nWORK',body:'Explain your approach, from first conversation to delivery.'},{title:'THE PEOPLE\nBEHIND IT',body:'Introduce your team and their experience.'}]}}
];
export const starters=templateCatalogue;
const allStarters=[...importableTemplates,...legacyStarters];
function fittedBox(box,src,crop=null){const dims=crop?.slice(2)||sampleDimensions[src];if(!dims)return [...box];const [iw,ih]=dims,w=box[2]*WIDTH/100,h=box[3]*HEIGHT/100,k=Math.min(w/iw,h/ih),nw=iw*k/WIDTH*100,nh=ih*k/HEIGHT*100;return [box[0]+(box[2]-nw)/2,box[1]+box[3]-nh,nw,nh]}
function croppedFace(face,src,crop){
 if(!crop||!sampleDimensions[src])return [...face];
 const [iw,ih]=sampleDimensions[src];
 return [(face[0]*iw/100-crop[0])/crop[2]*100,(face[1]*ih/100-crop[1])/crop[3]*100,face[2]*iw/crop[2],face[3]*ih/crop[3]];
}
export function createProject(id=starters[0].id,{sampleImages=true}={}){
 const s=allStarters.find(s=>s.id===id)||starters[0];
 if(s.seedProject){
  const p=copy(s.seedProject);p.templateId=s.id;
  if(!sampleImages){
   for(const layer of p.layers)if(layer.id==='person'||layer.id==='product'){layer.src=EMPTY_IMAGE;layer.crop=null;layer.demo=false}
   p.face=[20,5,60,40];p.faceConfirmed=false;
  }
  return ensureStudio(p);
 }
 const image=role=>{const src=sampleImages?s.assets?.[role]||EMPTY_IMAGE:EMPTY_IMAGE,crop=sampleImages&&role==='person'&&s.personCrop?[...s.personCrop]:null;return {id:role,type:'image',role,src,crop,box:fittedBox(s[role]||[10,30,75,65],src,crop),opacity:1,demo:src!==EMPTY_IMAGE}};
 const background=s.assets?.background?{id:'background',role:'background',type:'image',src:s.assets.background,crop:null,box:[0,0,100,100],opacity:1,demo:true}:null;
 return ensureStudio({version:1,name:s.name,templateId:s.id,niche:s.niche,width:WIDTH,height:HEIGHT,background:s.background,ink:s.ink,accent:s.accent,brand:s.brand,hook:s.hook,description:s.description,cta:s.cta,script:s.script,brief:'',layers:[...(background?[background]:[]),image('person'),...(s.product?[image('product')]:[])],face:sampleImages?croppedFace(s.face,s.assets?.person,s.personCrop):[20,5,60,40],audio:null,duration:12,captions:true,cues:makeCues(s.script,12),selected:'person',purpose:s.purpose,editorial:copy(s.editorial)});
}
export function ensureStudio(p){
 const starter=allStarters.find(s=>s.id===p.templateId)||starters[0];
 p.editorial??=copy(starter.editorial);
 p.brandKit??={name:p.brand||starter.brand,primary:p.accent||starter.accent,secondary:p.background||starter.background,logo:null,website:''};
 p.campaign??={subject:'',details:'',offer:'',cta:''};
 p.purpose??=starter.purpose;p.pageKind??='cover';
 return p;
}
export function makeCues(script,duration){
 if(!Number.isFinite(duration)||duration<1||duration>60)throw Error('Use caption duration between 1 and 60 seconds.');
 let phrases=script.match(/[^.!?]+[.!?]?/g)?.map(s=>s.trim()).filter(Boolean)||[];
 const limit=Math.min(100,Math.floor(duration*10));
 if(phrases.length>limit||phrases.some(s=>s.length>1000)){
  const words=phrases.join(' ').split(/\s+/).flatMap(word=>word.match(/[\s\S]{1,900}/g)||[]),target=Math.ceil(words.join(' ').length/limit),grouped=[];let text='';
  for(const word of words){if(text&&text.length+word.length+1>1000){grouped.push(text);text=''}text+=(text?' ':'')+word;if(text.length>=target){grouped.push(text);text=''}}
  if(text)grouped.push(text);
  while(grouped.length>limit){let at=0;for(let i=1;i<grouped.length-1;i++)if(grouped[i].length+grouped[i+1].length<grouped[at].length+grouped[at+1].length)at=i;grouped.splice(at,2,grouped[at]+' '+grouped[at+1])}
  phrases=grouped;
 }
 if(!phrases.length)return [];
 // Allocate whole centiseconds with a minimum tick per cue to avoid zero-length cues.
 const ticks=Math.round(duration*100),total=phrases.reduce((n,p)=>n+p.length,0),available=ticks-phrases.length;
 const shares=phrases.map(text=>available*text.length/total),lengths=shares.map(n=>1+Math.floor(n));
 const remainder=ticks-lengths.reduce((sum,n)=>sum+n,0),rank=shares.map((n,i)=>({i,fraction:n-Math.floor(n)})).sort((a,b)=>b.fraction-a.fraction);
 for(let i=0;i<remainder;i++)lengths[rank[i].i]++;
 let t=0;return phrases.map((text,i)=>{const start=t;t+=lengths[i];return {start:start/100,end:t/100,text}});
}
function validText(value,max=5000){return typeof value==='string'&&value.length<=max}
const localImages=new Set([...Object.keys(sampleDimensions),...starters.flatMap(s=>Object.values(s.assets||{})),'/assets/editorial-portrait.png','/assets/0-kit.png','/assets/7-kit.png','/assets/10-kit.png']);
function imageSource(src){return typeof src==='string'&&src.length<=16e6&&(localImages.has(src)||/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=\s]+$/.test(src))}
function validatePage(p){
 if(!p||p.version!==1||p.width!==WIDTH||p.height!==HEIGHT)throw Error('This is not a supported MagTalk project.');
 for(const key of ['name','brand','hook','description','cta','script','brief','niche'])if(!validText(p[key]))throw Error('Project text is invalid.');
 if(typeof p.captions!=='boolean'||(p.customCreative!==undefined&&typeof p.customCreative!=='boolean'))throw Error('Project settings are invalid.');
 if(p.faceConfirmed!==undefined&&typeof p.faceConfirmed!=='boolean')throw Error('Face selection is invalid.');
 for(const key of ['background','ink','accent'])if(typeof p[key]!=='string'||!hex.test(p[key]))throw Error('Project colour is invalid.');
 if(!Array.isArray(p.layers)||!p.layers.length||p.layers.length>10||p.layers.some(l=>!l||typeof l!=='object')||!p.layers.some(l=>l.id==='person'))throw Error('A speaker image is required.');
 if(p.layers.some(l=>!validText(l.id,100)||!l.id)||new Set(p.layers.map(l=>l.id)).size!==p.layers.length)throw Error('Layer identifiers must be unique.');
 if(p.selected!==undefined&&!p.layers.some(l=>l.id===p.selected))throw Error('Selected layer is invalid.');
 if(p.layers.some(l=>l.opacity!==undefined&&(!Number.isFinite(l.opacity)||l.opacity<0||l.opacity>1)))throw Error('Image opacity is invalid.');
 for(const l of p.layers){
  if(l.role!==undefined&&!['background','person','product','image'].includes(l.role))throw Error('Image role is invalid.');
  if(['background','person','product'].includes(l.role)&&l.id!==l.role)throw Error('Image role does not match its identifier.');
  if(['background','person','product'].includes(l.id)&&l.role!==undefined&&l.role!==l.id)throw Error('Image role does not match its identifier.');
  if(l.demo!==undefined&&typeof l.demo!=='boolean')throw Error('Image sample flag is invalid.');
  if(l.type!=='image'||!imageSource(l.src))throw Error('Image source is invalid.');
  if(!Array.isArray(l.box)||l.box.length!==4||!l.box.every(Number.isFinite)||l.box.some(n=>Math.abs(n)>1000)||l.box[2]<=0||l.box[3]<=0)throw Error('Layer size is invalid.');
  if(l.crop&&(!Array.isArray(l.crop)||l.crop.length!==4||!l.crop.every(Number.isFinite)||l.crop.some(n=>n<0)||l.crop[2]===0||l.crop[3]===0))throw Error('Image crop is invalid.');
 }
 if(!Array.isArray(p.face)||p.face.length!==4||!p.face.every(Number.isFinite)||p.face.some(n=>n<0)||p.face[2]<3||p.face[3]<3||p.face[0]+p.face[2]>100.01||p.face[1]+p.face[3]>100.01)throw Error('The speaking area must fit inside the speaker image.');
 if(!Number.isFinite(p.duration)||p.duration<1||p.duration>60)throw Error('Use narration between 1 and 60 seconds.');
 if(p.audio!==null&&p.audio!==undefined&&(!p.audio||typeof p.audio!=='object'||typeof p.audio.data!=='string'||!/^data:audio\/[\w.+;-]+;base64,[A-Za-z0-9+/=\s]+$/.test(p.audio.data)||p.audio.data.length>30e6))throw Error('Narration is invalid.');
 if(!Array.isArray(p.cues)||p.cues.length>100||p.cues.some(c=>!c||!Number.isFinite(c.start)||!Number.isFinite(c.end)||c.start<0||c.end<=c.start||c.end>p.duration+.1||!validText(c.text,1000)))throw Error('Caption timings are invalid.');
 if(p.purpose!==undefined&&!purposes.includes(p.purpose))throw Error('Project purpose is invalid.');
 if(p.pageKind!==undefined&&!pageKinds.includes(p.pageKind))throw Error('Page type is invalid.');
 if(p.editorial!==undefined){
  const e=p.editorial;if(!e||!['masthead','kicker','issue'].every(k=>validText(e[k],300))||!['editorial','modern'].includes(e.font)||(e.layout!==undefined&&!['scene','library','curated'].includes(e.layout))||!Number.isFinite(e.titleScale)||e.titleScale<.5||e.titleScale>1.5||!Array.isArray(e.coverLines)||e.coverLines.length>6||e.coverLines.some(l=>!l||!validText(l.title,300)||!validText(l.body,1000)))throw Error('Editorial styling is invalid.');
  if(e.mastheadBehindModel!==undefined&&typeof e.mastheadBehindModel!=='boolean')throw Error('Masthead layering is invalid.');
  if(e.sourceTemplateId!==undefined&&(!validText(e.sourceTemplateId,100)||!allStarters.some(s=>s.id===e.sourceTemplateId)))throw Error('Magazine source styling is invalid.');
  const normalizedBox=value=>Array.isArray(value)&&value.length===4&&value.every(Number.isFinite)&&value[0]>=0&&value[1]>=0&&value[2]>=3&&value[3]>=3&&value[0]+value[2]<=100.001&&value[1]+value[3]<=100.001;
  if(e.layout==='curated'&&(typeof e.designKey!=='string'||!e.designKey||(![...starters,...archivedTemplates].some(s=>s.editorial.layout==='curated'&&s.editorial.designKey===e.designKey)&&!(e.designKey.startsWith('expansion-')&&Object.hasOwn(expansionCompositions,e.designKey.slice(10))))))throw Error('Magazine composition is invalid.');
  if(e.designKey?.startsWith('expansion-')&&!Object.hasOwn(expansionCompositions,e.designKey.slice(10)))throw Error('Magazine expansion composition is invalid.');
  if(e.layout==='library'){
   try{parseDesignKey(e.designKey)}catch{throw Error('Magazine layout is invalid.')}
   if(!normalizedBox(e.designFace))throw Error('Magazine face placement is invalid.');
   if(e.productFrame!==null&&!normalizedBox(e.productFrame))throw Error('Magazine product placement is invalid.');
  }
 }
 if(p.brandKit!==undefined){
  const b=p.brandKit;if(!b||!validText(b.name,300)||!validText(b.website,500)||!hex.test(b.primary)||!hex.test(b.secondary)||(b.logo!==null&&!imageSource(b.logo)))throw Error('Brand kit is invalid.');
 }
 if(p.campaign!==undefined){
  const c=p.campaign;if(!c||!validText(c.subject,160)||!validText(c.details,800)||!validText(c.offer,300)||!validText(c.cta,100))throw Error('Campaign details are invalid.');
 }
 if(p.direction!==undefined){
  if(!p.direction||typeof p.direction!=='object'||Object.values(p.direction).some(v=>!validText(v,5000)))throw Error('Creative direction is invalid.');
 }
 return p;
}
export function validateProject(p){
 validatePage(p);
 if(p.pages!==undefined){
  if(!Array.isArray(p.pages)||p.pages.length<1||p.pages.length>12||p.pages.some(q=>!q||!validText(q.id,100)||!q.id||q.pages!==undefined||q.activePageId!==undefined)||new Set(p.pages.map(q=>q.id)).size!==p.pages.length)throw Error('Magazine pages are invalid.');
  if(typeof p.activePageId!=='string'||!p.pages.some(q=>q.id===p.activePageId))throw Error('The active magazine page is invalid.');
  for(const q of p.pages)validatePage(q);
 }else if(p.activePageId!==undefined)throw Error('Magazine pages are missing.');
 return p;
}
export function faceBox(p){const b=p.layers.find(l=>l.id==='person').box,f=p.face;return [b[0]+b[2]*f[0]/100,b[1]+b[3]*f[1]/100,b[2]*f[2]/100,b[3]*f[3]/100];}
export function srt(cues){const time=t=>new Date(Math.round(t*1000)).toISOString().slice(11,23).replace('.',',');return cues.map((c,i)=>`${i+1}\n${time(c.start)} --> ${time(c.end)}\n${c.text}\n`).join('\n');}
export function renderValidation(p){validateProject(p);if(p.layers.find(l=>l.id==='person').src===EMPTY_IMAGE)throw Error('Upload your founder portrait before preparing a talking magazine.');if(p.layers.some(l=>l.id==='product'&&l.src===EMPTY_IMAGE))throw Error('Upload your product image before preparing a talking magazine.');if(p.faceConfirmed===false)throw Error('Select the face with Set speaking area before preparing a talking video.');if(!p.audio)throw Error('Upload or record narration before preparing a talking video.');if(!p.script.trim())throw Error('Add the words the character will say.');return true;}

// Local editorial drafts propose a look without pretending to create new photos.
export function createDirections(p,brief=p.brief||''){
 p=ensureStudio(copy(p));if(!purposes.includes(p.purpose))throw Error('Choose a product or service business.');
 const brand=p.brandKit.name.trim()||p.brand,context=String(brief).trim().slice(0,1500),product=p.purpose==='promotion';
 const subject=p.campaign.subject.trim()||(product?'our product collection':'our services');
 const cta=p.campaign.cta.trim()||(product?'Explore the collection':'Explore our services');
 const sentence=value=>{value=value.trim();return value?value+(/[.!?]$/.test(value)?'':'.'):''};
 const supplied=[sentence(p.campaign.details),sentence(p.campaign.offer)].filter(Boolean).join(' '),ending=[supplied,sentence(cta)].filter(Boolean).join(' ');
 const reviewScript=product?`Inside this edition of ${brand}, explore ${subject}. Meet the business behind the collection and take a closer look at its details. ${ending}`:`Meet ${brand}. This business magazine introduces ${subject}, the people who deliver them, and the way we work. ${ending}`;
 const journalScript=product?`The product story starts with ${brand}. Discover ${subject}, examine the details, and learn how to get in touch with the business. ${ending}`:`A closer look at ${subject} from ${brand}. Explore our approach, understand the process, and meet the team behind the service. ${ending}`;
 return [
  {id:'review',title:'The Boardroom Review',summary:`A structured business magazine for ${brand}, with a serif masthead, a founder feature and clear editorial columns.${context?' Business brief: '+context:''}`,wardrobe:'Business attire aligned with the brand; keep logos and product details accurate.',pose:'A direct, professional portrait with a clear face and room for magazine cover lines.',makeup:'A natural studio finish chosen by the business owner.',background:'A clean white business editorial setting with a restrained brand-colour accent.',lighting:'Balanced studio light with clear detail.',headline:product?'THE PRODUCT\nPERSPECTIVE.':'THE BUSINESS\nOF EXPERTISE.',script:reviewScript,cta,masthead:brand.split(/[\/|]/)[0].trim().toUpperCase().slice(0,24)||'BUSINESS REVIEW',accent:p.brandKit.primary,backgroundColor:'#ffffff',ink:'#141922',templateId:p.templateId},
  {id:'journal',title:'The Industry Journal',summary:`A contemporary business magazine for ${brand}, with a bold masthead, strong section labels and a focused product or service feature.${context?' Business brief: '+context:''}`,wardrobe:'Contemporary business attire in a complementary brand colour.',pose:product?'Place the product prominently and keep the founder portrait separate.':'A professional portrait beside a concise explanation of the service.',makeup:'A neutral, camera-ready finish chosen by the business owner.',background:'A dark editorial field with a precise grid and a cobalt or brand-colour accent.',lighting:'Controlled directional light with readable product and portrait detail.',headline:product?'A CLOSER\nLOOK AT THE\nCOLLECTION.':'YOUR SERVICE.\nIN FOCUS.',script:journalScript,cta,masthead:brand.split(/[\/|]/)[0].trim().toUpperCase().slice(0,24)||'INDUSTRY JOURNAL',accent:p.brandKit.primary,backgroundColor:'#141b2b',ink:'#f7f9ff',templateId:p.templateId}
 ];
}
export function applyDirection(p,d){
 const next=ensureStudio(copy(p));
 if(!d||!validText(d.headline)||!validText(d.script)||!hex.test(d.accent)||!hex.test(d.backgroundColor)||!hex.test(d.ink))throw Error('Creative direction is invalid.');
 next.hook=d.headline;next.script=d.script;next.accent=d.accent;next.background=d.backgroundColor;next.ink=d.ink;if(d.cta!==undefined){if(!validText(d.cta,100))throw Error('Creative direction call to action is invalid.');next.cta=d.cta}
 next.editorial.masthead=d.masthead;next.editorial.font=d.id==='journal'?'modern':'editorial';
 next.editorial.kicker=d.id==='journal'?'THE INDUSTRY JOURNAL':'THE BOARDROOM REVIEW';
 next.editorial.coverLines=next.purpose==='promotion'?[{title:'THE DETAILS\nTHAT MATTER',body:'Take a closer look at the collection.'},{title:'MEET THE\nBRAND',body:'The vision behind your next favourite.'}]:[{title:'HOW THE BUSINESS\nWORKS',body:'Explain your services and your approach.'},{title:'MEET THE\nTEAM',body:'The people behind your business.'}];
 next.direction=Object.fromEntries(['id','title','summary','wardrobe','pose','makeup','background','lighting'].map(k=>[k,typeof d[k]==='string'?d[k]:'']));
 next.audio=null;next.duration=12;next.cues=makeCues(next.script,next.duration);validateProject(next);return next;
}

function newPageId(){return 'page-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,9)}
function snapshot(p,id){const {pages,activePageId,...source}=p;const q=copy(source);q.id=id||q.id||newPageId();return q}
export function publicationPages(p){
 if(!p.pages)return [snapshot(ensureStudio(copy(p)),p.id||'cover')];
 return p.pages.map(q=>{const page=q.id===p.activePageId?snapshot(p,q.id):copy(q);page.brandKit=copy(p.brandKit||ensureStudio(copy(p)).brandKit);return page});
}
function placePortrait(p,box){
 const portrait=p.layers.find(l=>l.id==='person'),source=allStarters.find(s=>s.id===p.templateId);
 // Inside pages have room for the complete sample figure, including an inset cover's source.
 if(portrait.demo&&portrait.crop&&source?.assets?.person===portrait.src){portrait.crop=null;p.face=[...source.face]}
 const dimensions=sampleDimensions[portrait.src];
 const sizing=portrait.crop||(dimensions?[0,0,...dimensions]:[0,0,portrait.box[2]*WIDTH,portrait.box[3]*HEIGHT]);
 portrait.box=fittedBox(box,portrait.src,sizing);
}
function pageFrom(p,kind){
 const q=snapshot(ensureStudio(copy(p)),newPageId());q.pageKind=kind;q.customCreative=false;q.audio=null;q.cues=[];
 const brand=q.brandKit.name||q.brand;
 if(kind==='story'){q.name='Company profile';q.hook='PEOPLE.\nOPERATIONS.\nPURPOSE.';q.description=`Introduce ${brand}: the business history, the team, the customers you serve and the way you operate. Replace this editorial draft with accurate company information.`;q.cta='Read the company profile';q.script=`This is the company profile of ${brand}. Meet our team, learn how the business operates and explore the products or services we provide.`;q.editorial.kicker='COMPANY PROFILE / INSIDE THE BUSINESS';q.layers=q.layers.filter(l=>l.id!=='product');placePortrait(q,[52,32,43,49]);}
 if(kind==='product'){q.name=q.purpose==='service'?'Service feature':'Product feature';q.hook=q.purpose==='service'?'SERVICES.\nEXPLAINED.':'THE COLLECTION\nIN DETAIL.';q.description=q.purpose==='service'?'Introduce your services. Explain what each service includes, who it helps and how to get started. Add your actual details here.':'Introduce your featured product. Add the product name, its key details and what makes it special. Use only benefits you can support.';q.cta=q.purpose==='service'?'Explore our services':'Discover the details';q.script=`Take a closer look at ${brand}. Explore the details, meet the story behind them, and find the right fit for you. ${q.cta}.`;q.editorial.kicker=q.purpose==='service'?'SERVICES / THE DETAIL EDIT':'PRODUCT / THE DETAIL EDIT';placePortrait(q,[66,32,29,42]);const product=q.layers.find(l=>l.id==='product');if(product)product.box=[5,35,58,42];}
 if(kind==='offer'){q.name='Business directory';q.hook='CONTACT\nTHE BUSINESS.';q.description='Add your business website, contact details, location and enquiry information. Include only details you are ready to share with clients.';q.cta='Contact the business';q.script=`To learn more about ${brand}, visit our website or contact the team using the details in this business directory.`;q.editorial.kicker='BUSINESS DIRECTORY';q.layers=q.layers.filter(l=>l.id!=='product');placePortrait(q,[44,32,51,50]);}
 if(kind==='cover')q.name='New cover';
 if(!q.layers.some(l=>l.id===q.selected))q.selected='person';q.cues=makeCues(q.script,q.duration);return q;
}
export function createPublication(p){
 let next=ensureStudio(copy(p));if(next.pages)return next;
 const cover=snapshot(next,newPageId());cover.pageKind='cover';
 const pages=[cover,...['story','product','offer'].map(kind=>pageFrom(next,kind))];
 next={...copy(cover),pages,activePageId:cover.id};validateProject(next);return next;
}
export function switchPage(p,id){
 const pages=publicationPages(p),target=pages.find(q=>q.id===id);if(!target)throw Error('Page not found.');
 const next={...copy(target),pages,activePageId:id};validateProject(next);return next;
}
export function addPage(p,kind='story'){
 if(!pageKinds.includes(kind))throw Error('Choose a supported page type.');
 let next=ensureStudio(copy(p));if(!next.pages){const cover=snapshot(next,newPageId());next={...copy(cover),pages:[cover],activePageId:cover.id}}let pages=publicationPages(next);
 if(pages.length>=12)throw Error('This preview supports up to 12 magazine pages.');
 const page=pageFrom(next,kind);pages.splice(pages.findIndex(q=>q.id===next.activePageId)+1,0,page);
 next={...copy(page),pages,activePageId:page.id};validateProject(next);return next;
}
export function removePage(p,id){
 const pages=publicationPages(p);if(pages.length<=1)throw Error('Keep at least one magazine page.');
 const index=pages.findIndex(q=>q.id===id);if(index<0)throw Error('Page not found.');pages.splice(index,1);
 const target=pages.find(q=>q.id===p.activePageId)||pages[Math.min(index,pages.length-1)];
 const next={...copy(target),pages,activePageId:target.id};validateProject(next);return next;
}
export function movePage(p,id,delta){
 const pages=publicationPages(p),index=pages.findIndex(q=>q.id===id);if(index<0)throw Error('Page not found.');
 if(![-1,1].includes(delta))throw Error('Move a page one position at a time.');
 const to=Math.max(0,Math.min(pages.length-1,index+delta));[pages[index],pages[to]]=[pages[to],pages[index]];
 const active=pages.find(q=>q.id===p.activePageId)||pages[0],next={...copy(active),pages,activePageId:active.id};validateProject(next);return next;
}
