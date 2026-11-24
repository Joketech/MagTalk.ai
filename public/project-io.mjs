import {ensureStudio,validateProject} from './model.mjs';

export const MAX_PROJECT_LENGTH=80e6;
const scalarKeys=['version','id','name','templateId','niche','width','height','background','ink','accent','brand','hook','description','cta','script','brief','duration','captions','selected','purpose','pageKind','customCreative','faceConfirmed'];
const owns=(value,key)=>Object.prototype.hasOwnProperty.call(value,key);
function record(value){if(!value||typeof value!=='object'||Array.isArray(value))throw Error('Project data is invalid.');return value}
function pick(value,keys){record(value);return Object.fromEntries(keys.filter(key=>owns(value,key)).map(key=>{const item=value[key];if(item!==null&&typeof item==='object')throw Error('Project fields must contain plain values.');return [key,item]}))}
function list(value,max){if(!Array.isArray(value)||value.length>max)throw Error('Project data is invalid.');return value}
function vector(value){return value===null?null:[...list(value,4)]}

// Copy known fields only; imported metadata cannot introduce recursive structures.
function copyPage(source){
 record(source);const p=pick(source,scalarKeys);
 p.face=vector(source.face);
 p.layers=list(source.layers,10).map(layer=>{const l=pick(layer,['id','type','role','src','opacity','demo']);l.box=vector(layer.box);if(owns(layer,'crop'))l.crop=vector(layer.crop);return l});
 p.cues=list(source.cues,100).map(cue=>pick(cue,['start','end','text']));
 if(owns(source,'audio'))p.audio=source.audio===null?null:pick(source.audio,['name','data','type']);
 if(owns(source,'editorial')){p.editorial=pick(source.editorial,['masthead','kicker','issue','font','titleScale','layout','designKey','mastheadBehindModel','sourceTemplateId','portraitMaskSource','portraitMaskFingerprint']);p.editorial.coverLines=list(source.editorial.coverLines,6).map(line=>pick(line,['title','body']));for(const field of ['designFace','productFrame'])if(owns(source.editorial,field))p.editorial[field]=vector(source.editorial[field])}
 if(owns(source,'brandKit'))p.brandKit=pick(source.brandKit,['name','primary','secondary','logo','website']);
 if(owns(source,'campaign'))p.campaign=pick(source.campaign,['subject','details','offer','cta']);
 if(owns(source,'direction'))p.direction=pick(source.direction,['id','title','summary','wardrobe','pose','makeup','background','lighting']);
 return p;
}
function copyProject(source){
 const p=copyPage(source);
 if(owns(source,'pages')){
  p.pages=list(source.pages,12).map(page=>{if(owns(record(page),'pages')||owns(page,'activePageId'))throw Error('Nested magazine pages are not supported.');return copyPage(page)});
  p.activePageId=source.activePageId;
 }else if(owns(source,'activePageId'))throw Error('Magazine pages are missing.');
 return p;
}
function visitAssets(p,transform){
 const visit=page=>{
  for(const layer of page.layers)layer.src=transform(layer.src,'image');
  if(page.audio)page.audio.data=transform(page.audio.data,'audio');
  if(page.brandKit?.logo!==null&&page.brandKit?.logo!==undefined)page.brandKit.logo=transform(page.brandKit.logo,'image');
 };
 visit(p);for(const page of p.pages||[])visit(page);
}
function validAsset(value,kind){return typeof value==='string'&&(kind==='image'?/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=\s]+$/:/^data:audio\/[\w.+;-]+;base64,[A-Za-z0-9+/=\s]+$/).test(value)}
function upgraded(p){ensureStudio(p);for(const page of p.pages||[])ensureStudio(page);return validateProject(p)}

export function packProject(source){
 validateProject(source);const project=upgraded(copyProject(source)),assets=[],indices=new Map();
 visitAssets(project,(value,kind)=>{
  if(typeof value!=='string'||!value.startsWith('data:'))return value;
  if(!validAsset(value,kind))throw Error('Project asset is invalid.');
  if(!indices.has(value)){indices.set(value,assets.length);assets.push(value)}
  return 'asset:'+indices.get(value);
 });
 const text=JSON.stringify({format:'magtalk-publication',version:1,assets,project});
 if(text.length>MAX_PROJECT_LENGTH)throw Error('This project exceeds the 80 MB save limit. Use smaller images or narration.');
 return text;
}

export function unpackProject(text){
 if(typeof text!=='string'||text.length>MAX_PROJECT_LENGTH)throw Error('Project file exceeds the 80 MB limit.');
 let parsed;try{parsed=JSON.parse(text)}catch{throw Error('This file does not contain valid project JSON.')}
 record(parsed);
 if(!owns(parsed,'format'))return upgraded(copyProject(parsed));
 if(parsed.format!=='magtalk-publication'||parsed.version!==1)throw Error('This project format is not supported.');
 const assets=list(parsed.assets,160);for(const asset of assets)if(!validAsset(asset,'image')&&!validAsset(asset,'audio'))throw Error('Project asset is invalid.');
 const p=copyProject(parsed.project);
 visitAssets(p,(value,kind)=>{
  if(typeof value!=='string'||!value.startsWith('asset:'))return value;
  if(!/^asset:(0|[1-9]\d*)$/.test(value))throw Error('Project asset reference is invalid.');
  const index=Number(value.slice(6));if(!Number.isSafeInteger(index)||index>=assets.length||!validAsset(assets[index],kind))throw Error('Project asset reference is invalid.');
  return assets[index];
 });
 return upgraded(p);
}
