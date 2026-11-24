// Frozen earlier collection for an additional local review, without changing current selections.
// The first 47 entries reproduce the earlier reference overview order, followed by its nine other covers.
import {archivedTemplates,sampleDimensions} from './catalogue.mjs';
import {referenceBriefs} from './reference-map.mjs';
import {WIDTH,HEIGHT,EMPTY_IMAGE,makeCues} from './model.mjs';

const clone=value=>structuredClone(value);
const originalMatches={'145922':'paris-muse','145639':'scarlet-couture','145611':'couture-founder','145627':'midnight-gold'};
const sourceId=source=>String(source.sourceReference||source.referenceFile||source.referenceFilename||source.reference||'').match(/(\d{6})(?:\.png)?/)?.[1];
const ordered=[],seen=new Set();
for(const brief of referenceBriefs){
 const candidates=archivedTemplates.filter(source=>sourceId(source)===brief.sourceId);
 const source=candidates.at(-1)||archivedTemplates.find(source=>source.id===originalMatches[brief.sourceId]);
 if(!source)throw Error('The earlier review is missing its saved design for '+brief.sourceId);
 if(!seen.has(source.id)){ordered.push(source);seen.add(source.id)}
}
for(const source of archivedTemplates)if(!seen.has(source.id)){ordered.push(source);seen.add(source.id)}
export const previousReviewCovers=ordered.map((source,index)=>({
 id:source.id,reviewKey:'previous:'+source.id,number:index+1,name:source.name,category:source.category,purpose:source.purpose,
 masthead:source.editorial.masthead,primaryImage:source.assets.person,source:clone(source)
}));
export const previousReferenceCount=referenceBriefs.length;

function fittedBox(box,src,crop=null){
 const dims=crop?.slice(2)||sampleDimensions[src];if(!dims)return [...box];
 const [iw,ih]=dims,w=box[2]*WIDTH/100,h=box[3]*HEIGHT/100,k=Math.min(w/iw,h/ih),nw=iw*k/WIDTH*100,nh=ih*k/HEIGHT*100;
 return [box[0]+(box[2]-nw)/2,box[1]+box[3]-nh,nw,nh];
}
function croppedFace(face,src,crop){
 if(!crop||!sampleDimensions[src])return [...face];
 const [iw,ih]=sampleDimensions[src];
 return [(face[0]*iw/100-crop[0])/crop[2]*100,(face[1]*ih/100-crop[1])/crop[3]*100,face[2]*iw/crop[2],face[3]*ih/crop[3]];
}
// This deliberately does not call createProject(id): that now selects the revised edition.
export function projectForPreviousReview(value){
 const record=typeof value==='string'?previousReviewCovers.find(cover=>cover.id===value||cover.reviewKey===value):value;
 const source=record?.source||record;if(!source?.assets||!source.editorial)throw Error('Choose an available earlier cover.');
 const image=role=>{
  const src=source.assets[role]||EMPTY_IMAGE,crop=role==='person'&&source.personCrop?[...source.personCrop]:null;
  return {id:role,type:'image',role,src,crop,box:fittedBox(source[role]||[10,30,75,65],src,crop),opacity:1,demo:src!==EMPTY_IMAGE};
 };
 const background=source.assets.background?{id:'background',role:'background',type:'image',src:source.assets.background,crop:null,box:[0,0,100,100],opacity:1,demo:true}:null;
 return {
  version:1,name:source.name,templateId:source.id,niche:source.niche,width:WIDTH,height:HEIGHT,
  background:source.background,ink:source.ink,accent:source.accent,brand:source.brand,hook:source.hook,description:source.description,cta:source.cta,
  script:source.script,brief:'',layers:[...(background?[background]:[]),image('person'),...(source.product?[image('product')]:[])],
  face:croppedFace(source.face,source.assets.person,source.personCrop),audio:null,duration:12,captions:true,cues:makeCues(source.script,12),
  selected:'person',purpose:source.purpose,pageKind:'cover',editorial:{...clone(source.editorial),mastheadBehindModel:true},
  brandKit:{name:source.brand,primary:source.accent,secondary:source.background,logo:null,website:''},
  campaign:{subject:'',details:'',offer:'',cta:''}
 };
}
