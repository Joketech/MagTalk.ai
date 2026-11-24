import {starters,createProject} from './model.mjs';
import {catalogueFacts} from './catalogue.mjs';
import {paintCreative} from './render.mjs';
import {referenceBriefs} from './reference-map.mjs';
const $=id=>document.getElementById(id),PAGE_SIZE=12,images=new Map();
const originalMatches={'145922':'paris-muse','145639':'scarlet-couture','145611':'couture-founder','145627':'midnight-gold'};
const sourceId=s=>String(s.sourceReference||s.referenceFile||s.referenceFilename||s.reference||'').match(/(\d{6})(?:\.png)?/)?.[1];
const rows=referenceBriefs.map(r=>{const candidates=starters.filter(s=>sourceId(s)===r.sourceId);const template=candidates.at(-1)||starters.find(s=>s.id===originalMatches[r.sourceId]);return {...r,template,status:template?(template.reviewStatus==='approved-original'?'approved':'draft'):'missing'}});
let page=1,run=0,pages=1,timer;
const covered=rows.filter(r=>r.template).length;
$('reference-summary').textContent=covered+' of '+rows.length+' reference directions linked to individually composed designs: '+rows.filter(r=>r.status==='draft').length+' new drafts and '+rows.filter(r=>r.status==='approved').length+' original matches.';
$('target-progress').textContent=catalogueFacts.designs+' designs available · 500-design target unfinished';
function preload(src){if(!images.has(src)){const i=new Image,ready=new Promise((resolve,reject)=>{i.onload=resolve;i.onerror=()=>reject(Error('A sample image could not load.'))});images.set(src,{i,ready});i.src=src}return images.get(src).ready}
function el(tag,text,className){const e=document.createElement(tag);if(text)e.textContent=text;if(className)e.className=className;return e}
async function render(){
 const token=++run,q=$('reference-search').value.toLowerCase().trim(),filter=$('reference-filter').value,choices=rows.filter(r=>(filter==='all'||r.status===filter)&&(!q||[r.fileName,r.patternName,r.composition,r.typography,r.template?.name].join(' ').toLowerCase().includes(q)));
 pages=Math.max(1,Math.ceil(choices.length/PAGE_SIZE));page=Math.min(page,pages);const start=(page-1)*PAGE_SIZE;
 $('reference-status').textContent=choices.length?'Showing '+(start+1)+'–'+Math.min(start+PAGE_SIZE,choices.length)+' of '+choices.length+' directions':'No matching directions';
 $('reference-page').textContent='Page '+page+' of '+pages;$('reference-first').disabled=$('reference-prev').disabled=page===1;$('reference-next').disabled=$('reference-last').disabled=page===pages;
 const cards=await Promise.all(choices.slice(start,start+PAGE_SIZE).map(async r=>{
 const article=el('article');if(r.template){const p=createProject(r.template.id);await Promise.all(p.layers.map(l=>preload(l.src)));const canvas=el('canvas');canvas.width=432;canvas.height=540;canvas.setAttribute('aria-label',r.patternName+' · '+r.template.name);const c=canvas.getContext('2d');c.scale(.4,.4);paintCreative(c,p,{images});article.append(canvas)}
 else article.append(el('div','Design still to be built','missing-image'));
 article.append(el('span',r.status==='draft'?'New design draft':r.status==='approved'?'Original match':'Still unbuilt','review-label'+(r.status==='approved'?' original':'')),el('h2',r.template?.name||r.patternName),el('p',r.patternName,'reference-pattern'),el('p',r.fileName,'reference-source'));
 const detail=el('details',null,'reference-detail');detail.append(el('summary','View this reference brief'),el('p',r.composition),el('p',r.typography),el('p',r.businessAdaptation));article.append(detail);
 if(r.template){const link=el('a','Preview editable design','edit-link');link.href='/?template='+encodeURIComponent(r.template.id);article.append(link)}return article}));
 if(token===run)$('reference-grid').replaceChildren(...cards);
}
function jump(n){page=Math.max(1,Math.min(pages,n));render().catch(e=>$('reference-status').textContent=e.message);$('reference-controls').scrollIntoView({block:'start'})}
$('reference-first').onclick=()=>jump(1);$('reference-prev').onclick=()=>jump(page-1);$('reference-next').onclick=()=>jump(page+1);$('reference-last').onclick=()=>jump(pages);
$('reference-filter').onchange=()=>{page=1;render()};$('reference-search').oninput=()=>{clearTimeout(timer);timer=setTimeout(()=>{page=1;render()},160)};
render().catch(e=>$('reference-status').textContent=e.message);