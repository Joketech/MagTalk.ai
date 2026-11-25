import {expansionDrafts,projectForExpansionDraft,expansionMaskIndex} from './expansion-data.mjs';
import {paintExpansionCover} from './expansion-painter.mjs';
import {expansionVisibleFields} from './expansion-layouts.mjs';
import {maskSourcesForProject} from './subject-masthead-layer.mjs';
import {selectionSnapshot,selectedTemplateKeys} from './selected-template-data.mjs';
const $=id=>document.getElementById(id),PAGE_SIZE=24;
const batchOf=d=>Number.isInteger(Number(d.batch))&&Number(d.batch)>0?Number(d.batch):1;
const availableBatches=[...new Set(expansionDrafts.map(batchOf))].sort((a,b)=>a-b),requestedBatch=Number(new URLSearchParams(location.search).get('batch'));
const batch=availableBatches.includes(requestedBatch)?requestedBatch:availableBatches.at(-1)||1,batchLabel=String(batch).padStart(3,'0');
const selectedKeys=new Set(selectedTemplateKeys),batchFinalized=selectionSnapshot.reviewedExpansionBatches?.includes(batch)===true;
const batchDrafts=expansionDrafts.filter(d=>batchOf(d)===batch&&(!batchFinalized||selectedKeys.has('expansion:'+d.id)));
const batchSelectedCount=batchDrafts.filter(d=>selectedKeys.has('expansion:'+d.id)).length,batchPendingCount=batchDrafts.length-batchSelectedCount,batchAlreadySelected=batchDrafts.length>0&&batchPendingCount===0;
const KEPT_KEY='magtalk-kept-expansion-'+batchLabel+'-v1',EDITS_KEY='magtalk-expansion-'+batchLabel+'-edits';
const images=new Map(),cardCanvases=new Map(),records=new Map(batchDrafts.map(d=>[d.id,d]));
for(const value of availableBatches){const rows=expansionDrafts.filter(d=>batchOf(d)===value),numbers=rows.map(d=>d.number),option=document.createElement('option');option.value=value;option.textContent='Batch '+value+' · '+Math.min(...numbers)+'–'+Math.max(...numbers);$('batch-select').append(option)}
$('batch-select').value=batch;
$('batch-select').onchange=()=>{const address=new URL(location.href);address.searchParams.set('batch',$('batch-select').value);location.assign(address.href)};
$('batch-footer').textContent=batchAlreadySelected?'This batch is already in your selected collection. Your approved covers stay preserved.':batchSelectedCount?'Your selected covers stay preserved. The remaining designs are available for review.':'New designs remain separate from your selected collection until review is complete.';
const fieldDefinitions=[
 {key:'editorial.masthead',label:'Magazine title',max:24},
 {key:'editorial.kicker',label:'Edition line',max:100,wide:true},
 {key:'editorial.issue',label:'Issue / date',max:70},
 {key:'hook',label:'Main headline',max:150,rows:3,wide:true},
 {key:'description',label:'Supporting copy',max:500,rows:4,wide:true},
 {key:'editorial.coverLines.0.title',label:'Cover story',max:80,rows:3,wide:true},
 {key:'brandKit.name',label:'Brand name',max:70},
 {key:'brandKit.website',label:'Website',max:150}
];
let page=1,pages=1,run=0,searchTimer,activeId=null,previewFrame=null,storage;
try{storage=localStorage}catch{storage=null}
const plain=value=>Boolean(value)&&typeof value==='object'&&!Array.isArray(value);
function readKept(){
 if(!storage)throw Error('Your choices could not be saved on this browser.');
 const raw=storage.getItem(KEPT_KEY);if(raw===null)return new Set(batchDrafts.filter(d=>selectedKeys.has('expansion:'+d.id)).map(d=>d.id));
 let parsed;try{parsed=JSON.parse(raw)}catch{throw Error('Your saved choices could not be read. They have been left unchanged.')}
 const ids=Array.isArray(parsed)?parsed:plain(parsed)&&Array.isArray(parsed.ids)?parsed.ids:null;
 if(!ids||ids.some(id=>typeof id!=='string'))throw Error('Your saved choices could not be read. They have been left unchanged.');
 return new Set(ids);
}
function readEdits(){
 if(!storage)throw Error('Your words could not be saved on this browser.');
 const raw=storage.getItem(EDITS_KEY);if(raw===null)return {};
 let parsed;try{parsed=JSON.parse(raw)}catch{throw Error('Your saved words could not be read. They have been left unchanged.')}
 if(!plain(parsed)||Object.values(parsed).some(value=>!plain(value)))throw Error('Your saved words could not be read. They have been left unchanged.');
 return parsed;
}
let kept=new Set,edits={};
function reportError(error){$('save-message').textContent=error?.message||'This change could not be saved. Your earlier choices remain unchanged.';$('save-message').hidden=false}
try{kept=readKept()}catch(error){reportError(error)}
try{edits=readEdits()}catch(error){reportError(error)}
function getField(p,key){return key.split('.').reduce((value,part)=>value?.[part],p)||''}
function setField(p,key,value){const keys=key.split('.');let target=p;for(const part of keys.slice(0,-1)){if(!target[part]||typeof target[part]!=='object')target[part]={};target=target[part]}target[keys.at(-1)]=value}
function projectFor(recordOrId){
 const record=typeof recordOrId==='string'?records.get(recordOrId):recordOrId;
 const p=projectForExpansionDraft(record);
 for(const field of fieldDefinitions){const value=edits[record.id]?.[field.key];if(typeof value==='string')setField(p,field.key,value.slice(0,field.max))}
 return p;
}
function preload(src){
 if(!images.has(src)){const i=new Image,ready=new Promise((resolve,reject)=>{i.onload=resolve;i.onerror=()=>reject(Error('A cover picture could not load. Refresh the page to try again.'))});images.set(src,{i,ready});i.src=src}
 return images.get(src).ready;
}
async function prepare(p){await Promise.all([...p.layers.map(l=>l.src),...maskSourcesForProject(p,{maskIndex:expansionMaskIndex}),...(p.brandKit?.logo?[p.brandKit.logo]:[])].filter(Boolean).map(preload))}
function paint(canvas,p){const c=canvas.getContext('2d');c.setTransform(canvas.width/1080,0,0,canvas.height/1350,0,0);paintExpansionCover(c,p,{images})}
const number=d=>(selectedKeys.has('expansion:'+d.id)?'Design ':'New ')+String(d.number).padStart(3,'0');
const batchKept=()=>batchDrafts.filter(d=>kept.has(d.id));
function keptText(){const rows=batchKept();return rows.length?rows.map(d=>number(d)+' — '+d.name).join('\n'):'No new designs kept yet.'}
function updateSummary(){
 $('goal-status').textContent=selectionSnapshot.total+' selected · '+(batchAlreadySelected?batchDrafts.length+' designs in this batch (already selected)':batchSelectedCount?batchSelectedCount+' selected + '+batchPendingCount+' to review in this batch':batchDrafts.length+' new designs to review')+' · '+Math.max(0,500-selectionSnapshot.total)+' to reach 500';
 $('kept-count').textContent=batchKept().length;
 if(!$('kept-panel').hidden)$('kept-text').value=keptText();
}
function saveChoice(d,checked,input,article){
 try{const latest=readKept();if(checked)latest.add(d.id);else latest.delete(d.id);storage.setItem(KEPT_KEY,JSON.stringify([...latest]));kept=latest;article.classList.toggle('kept',checked);updateSummary();render()}
 catch(error){input.checked=kept.has(d.id);reportError(error)}
}
function showKept(){const hidden=$('kept-panel').hidden;$('kept-panel').hidden=!hidden;$('show-kept').setAttribute('aria-expanded',String(hidden));if(hidden){$('kept-text').value=keptText();$('kept-panel').scrollIntoView({block:'nearest'})}}
async function render(){
 const token=++run,q=$('draft-search').value.trim().toLowerCase(),rows=batchDrafts.filter(d=>(!$('only-kept').checked||kept.has(d.id))&&(!q||[d.id,d.name,d.number,String(d.number).padStart(3,'0'),number(d),projectFor(d).editorial?.masthead].join(' ').toLowerCase().includes(q)));
 pages=Math.max(1,Math.ceil(rows.length/PAGE_SIZE));page=Math.max(1,Math.min(pages,page));const start=(page-1)*PAGE_SIZE,end=Math.min(start+PAGE_SIZE,rows.length);updateSummary();
 $('draft-status').textContent='Showing '+(rows.length?start+1:0)+'–'+end+' of '+rows.length+(batchAlreadySelected?' designs in this batch':' new designs')+' · '+batchKept().length+' kept from this batch';
 $('page-label').textContent='Page '+page+' of '+pages;$('page-first').disabled=$('page-prev').disabled=page<=1;$('page-next').disabled=$('page-last').disabled=page>=pages;$('draft-grid').setAttribute('aria-busy','true');
 const cards=await Promise.all(rows.slice(start,end).map(async d=>{
  const article=document.createElement('article');article.className='draft-card';article.dataset.draftId=d.id;article.classList.toggle('kept',kept.has(d.id));
  const caption=document.createElement('div');caption.className='draft-caption';const label=document.createElement('span');label.className='draft-number';label.textContent=number(d);const title=document.createElement('h2');title.textContent=d.name;caption.append(label,title);article.append(caption);
  const p=projectFor(d),art=document.createElement('button');art.className='cover-button';art.setAttribute('aria-label','Edit words on '+number(d)+' '+d.name);
  const canvas=document.createElement('canvas');canvas.width=648;canvas.height=810;canvas.setAttribute('role','img');canvas.setAttribute('aria-label',number(d)+' '+d.name+' full magazine cover');art.append(canvas);
  try{await prepare(p);paint(canvas,p);cardCanvases.set(d.id,canvas);art.onclick=()=>openEditor(d.id).catch(reportError)}catch(error){art.disabled=true;const message=document.createElement('p');message.className='draft-error';message.textContent=error.message;art.replaceChildren(message)}
  const actions=document.createElement('div');actions.className='draft-actions';const keepLabel=document.createElement('label');keepLabel.className='keep';const box=document.createElement('input');box.type='checkbox';box.checked=kept.has(d.id);box.setAttribute('aria-label','Keep '+number(d)+' '+d.name);box.onchange=()=>saveChoice(d,box.checked,box,article);keepLabel.append(box,document.createTextNode('Keep this design'));
  const edit=document.createElement('button');edit.className='edit-button';edit.textContent='Edit words';edit.setAttribute('aria-label','Edit words for '+number(d)+' '+d.name);edit.disabled=art.disabled;edit.onclick=()=>openEditor(d.id).catch(reportError);actions.append(keepLabel,edit);article.append(art,actions);return article;
 }));
 if(token!==run)return;$('draft-grid').replaceChildren(...cards);
 if(!cards.length){const empty=document.createElement('p');empty.textContent=$('only-kept').checked?'No kept designs match. Turn off the kept filter to review the full batch.':'No matching designs. Try another name or number.';$('draft-grid').append(empty)}
 $('draft-grid').setAttribute('aria-busy','false');
}
function saveWord(id,field,value){
 const latest=readEdits(),row=plain(latest[id])?{...latest[id]}:{};row[field]=value;latest[id]=row;storage.setItem(EDITS_KEY,JSON.stringify(latest));edits=latest;
}
function repaintEditor(){
 if(!activeId)return;if(previewFrame!==null)cancelAnimationFrame(previewFrame);
 previewFrame=requestAnimationFrame(()=>{previewFrame=null;const p=projectFor(activeId);paint($('edit-canvas'),p);const card=cardCanvases.get(activeId);if(card)paint(card,p)});
}
function populateFields(p){
 const visible=new Set(expansionVisibleFields(p));$('word-fields').replaceChildren();
 for(const field of fieldDefinitions.filter(item=>visible.has(item.key))){
  const label=document.createElement('label');if(field.wide)label.className='wide';const text=document.createElement('span');text.textContent=field.label;const input=document.createElement(field.rows?'textarea':'input');if(field.rows)input.rows=field.rows;else input.type='text';input.value=getField(p,field.key);input.maxLength=field.max;input.dataset.wordField=field.key;input.setAttribute('aria-label',field.label);
  input.oninput=()=>{try{saveWord(activeId,field.key,input.value);$('editor-save-status').textContent='Words saved on this device.';repaintEditor()}catch(error){$('editor-save-status').textContent=error.message;reportError(error)}};
  label.append(text,input);$('word-fields').append(label);
 }
}
async function openEditor(id){
 const d=records.get(id);if(!d)return;const p=projectFor(d);await prepare(p);activeId=id;$('edit-number').textContent=number(d);$('edit-title').textContent=d.name;$('editor-save-status').textContent='Your words stay separate for each design.';populateFields(p);paint($('edit-canvas'),p);if(!$('edit-dialog').open)$('edit-dialog').showModal();
}
$('close-editor').onclick=()=>$('edit-dialog').close();$('edit-dialog').addEventListener('close',()=>{activeId=null;if(previewFrame!==null){cancelAnimationFrame(previewFrame);previewFrame=null}});
$('edit-form').onsubmit=event=>event.preventDefault();
$('reset-words').onclick=()=>{if(!activeId)return;try{const latest=readEdits(),row={...(latest[activeId]||{})};for(const field of fieldDefinitions)delete row[field.key];if(Object.keys(row).length)latest[activeId]=row;else delete latest[activeId];storage.setItem(EDITS_KEY,JSON.stringify(latest));edits=latest;const p=projectFor(activeId);populateFields(p);repaintEditor();$('editor-save-status').textContent='Sample words restored.'}catch(error){reportError(error)}};
$('show-kept').onclick=showKept;
$('only-kept').onchange=()=>{page=1;render().catch(reportError)};
$('draft-search').oninput=()=>{clearTimeout(searchTimer);searchTimer=setTimeout(()=>{page=1;render().catch(reportError)},160)};
function jump(next){page=next;render().catch(reportError);window.scrollTo({top:0})}
$('page-first').onclick=()=>jump(1);$('page-prev').onclick=()=>jump(page-1);$('page-next').onclick=()=>jump(page+1);$('page-last').onclick=()=>jump(pages);
$('download-kept').onclick=()=>{const data={version:1,batch:'expansion-'+batchLabel,batchNumber:batch,existingSelected:selectionSnapshot.total,goal:500,kept:batchKept().map(d=>({id:d.id,number:d.number,name:d.name})),words:Object.fromEntries(batchDrafts.filter(d=>edits[d.id]).map(d=>[d.id,edits[d.id]]))};const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download='MagTalk-batch-'+batchLabel+'-choices.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
window.addEventListener('storage',event=>{try{if(event.key===KEPT_KEY){kept=readKept();render().catch(reportError)}else if(event.key===EDITS_KEY){edits=readEdits();render().catch(reportError)}}catch(error){reportError(error)}});
render().catch(error=>{reportError(error);$('draft-grid').setAttribute('aria-busy','false')});
