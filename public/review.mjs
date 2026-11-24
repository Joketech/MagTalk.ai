import {selectedTemplates,selectionSnapshot} from './selected-template-data.mjs';
import {createProject} from './model.mjs';
import {paintCreative} from './render.mjs';
import {maskSourcesForProject} from './subject-masthead-layer.mjs';

const $=id=>document.getElementById(id),images=new Map(),PAGE_SIZE=24;
const params=new URLSearchParams(location.search);
let collection=['current','previous','expansion','selected'].includes(params.get('collection'))?params.get('collection'):'selected',page=1,pages=1,run=0,timer;
const versionLabel=s=>s.sourceCollection==='previous'?'Previous':s.sourceCollection==='expansion'?'New':'Current';
const numberLabel=s=>(s.sourceCollection==='previous'?'P':'#')+String(s.sourceNumber).padStart(3,'0');
const coverLabel=s=>s.sourceLabel||versionLabel(s)+' '+numberLabel(s);
const keptText=()=>selectedTemplates.map(s=>coverLabel(s)+' — '+s.name).join('\n');
function preload(src){
 if(!images.has(src)){const i=new Image,ready=new Promise((resolve,reject)=>{i.onload=resolve;i.onerror=()=>reject(Error('A cover image could not load.'))});images.set(src,{i,ready});i.src=src}
 return images.get(src).ready;
}
function showKept(scroll=true){$('kept-text').value=keptText();$('kept-panel').hidden=false;$('show-kept').setAttribute('aria-expanded','true');if(scroll)$('kept-panel').scrollIntoView({block:'center'})}
async function render(){
 const token=++run,q=$('review-search').value.trim().toLowerCase(),rows=selectedTemplates.filter(s=>(collection==='selected'||s.sourceCollection===collection)&&(!q||[s.name,s.editorial?.masthead,coverLabel(s),String(s.sourceNumber).padStart(3,'0')].join(' ').toLowerCase().includes(q)));
 pages=Math.max(1,Math.ceil(rows.length/PAGE_SIZE));page=Math.min(page,pages);const start=(page-1)*PAGE_SIZE;
 $('review-status').textContent='Showing '+(rows.length?start+1:0)+'–'+Math.min(start+PAGE_SIZE,rows.length)+' of '+rows.length+' selected designs · '+selectionSnapshot.current+' current + '+selectionSnapshot.previous+' previous'+(selectionSnapshot.expansion?' + '+selectionSnapshot.expansion+' new':'');
 $('kept-count').textContent=selectionSnapshot.total;
 for(const c of ['current','previous','expansion','selected'])$('review-'+c).setAttribute('aria-pressed',String(collection===c));
 $('review-heading').textContent=collection==='selected'?'Your selected designs.':collection==='previous'?'Your selected previous designs.':collection==='expansion'?'Your selected new designs.':'Your selected current designs.';
 $('review-intro').textContent='Your chosen high-fashion covers, with their AI models and magazine styling preserved. Open any design in the studio to make it yours.';
 const query=new URLSearchParams(location.search);query.set('collection',collection);history.replaceState(null,'',location.pathname+'?'+query);
 $('review-page').textContent='Page '+page+' of '+pages;$('review-prev').disabled=page<=1;$('review-next').disabled=page>=pages;$('review-first').disabled=page<=1;$('review-last').disabled=page>=pages;
 $('review-grid').setAttribute('aria-busy','true');
 try{
  const cards=await Promise.all(rows.slice(start,start+PAGE_SIZE).map(async s=>{
   const p=createProject(s.id);await Promise.all([...p.layers.map(l=>l.src),...maskSourcesForProject(p)].map(preload));
   const article=document.createElement('article');article.dataset.reviewCollection=s.sourceCollection;article.dataset.reviewId=s.sourceId;
   const caption=document.createElement('div');caption.className='caption';const number=document.createElement('span');number.className='number';number.textContent=coverLabel(s);const title=document.createElement('h2');title.textContent=s.name;caption.append(number,title);
   const canvas=document.createElement('canvas');canvas.width=432;canvas.height=540;canvas.setAttribute('aria-label',coverLabel(s)+' '+s.name);const ctx=canvas.getContext('2d');ctx.scale(.4,.4);paintCreative(ctx,p,{images});
   const open=document.createElement('a');open.className='open-design';open.href='/?template='+encodeURIComponent(s.id);open.textContent='Open in the studio';open.setAttribute('aria-label','Open '+coverLabel(s)+' '+s.name+' in the studio');article.append(caption,canvas,open);return article;
  }));
  if(token!==run)return;$('review-grid').replaceChildren(...cards);if(!cards.length){const empty=document.createElement('p');empty.textContent='No selected covers match. Try another name or design number.';$('review-grid').append(empty)}
 }catch(error){if(token===run)$('review-status').textContent=error.message}finally{if(token===run)$('review-grid').setAttribute('aria-busy','false')}
}
function switchCollection(next){clearTimeout(timer);collection=next;page=1;$('review-search').value='';render()}
for(const name of ['current','previous','expansion','selected'])$('review-'+name).onclick=()=>switchCollection(name);
$('review-search').oninput=()=>{clearTimeout(timer);timer=setTimeout(()=>{page=1;render()},180)};
function jump(next){page=next;render();window.scrollTo({top:0})}
$('review-first').onclick=()=>jump(1);$('review-prev').onclick=()=>jump(page-1);$('review-next').onclick=()=>jump(page+1);$('review-last').onclick=()=>jump(pages);
$('show-kept').onclick=()=>{if($('kept-panel').hidden)showKept();else{$('kept-panel').hidden=true;$('show-kept').setAttribute('aria-expanded','false')}};
$('download-kept').onclick=()=>{const data={...selectionSnapshot,designs:selectedTemplates.map(({id,name,sourceCollection,sourceNumber,sourceLabel})=>({id,name,collection:sourceCollection,number:sourceNumber,label:sourceLabel}))};const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='MagTalk-selected-designs.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
render();
