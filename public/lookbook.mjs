import {starters,createProject} from './model.mjs';
import {paintCreative} from './render.mjs';
import {maskSourcesForProject} from './subject-masthead-layer.mjs';

const PAGE_SIZE=24,$=id=>document.getElementById(id),images=new Map(),params=new URLSearchParams(location.search);
const categories=[...new Set(starters.map(s=>s.category).filter(Boolean))].sort((a,b)=>a.localeCompare(b));
let page=Math.max(1,Number(params.get('page'))||1),pages=1,run=0,searchTimer,filter=['all','shoot','promotion','service'].includes(params.get('type'))?params.get('type'):'all';
$('lookbook-search').value=params.get('q')||'';
for(const value of categories){const option=document.createElement('option');option.value=value;option.textContent=value;$('lookbook-category').append(option)}
$('lookbook-category').value=categories.includes(params.get('category'))?params.get('category'):'all';
$('collection-count').textContent=`${starters.length} selected high-fashion templates`;

function number(s){return s.catalogueNo||starters.indexOf(s)+1}
function label(s){return s.sourceLabel||'Design '+String(number(s)).padStart(3,'0')}
function preload(src){
 if(!images.has(src)){
  const i=new Image,ready=new Promise((resolve,reject)=>{i.onload=()=>resolve(i);i.onerror=()=>reject(Error('A sample photo could not load.'))});
  images.set(src,{i,ready});i.src=src;
 }
 return images.get(src).ready;
}
function matching(s){
 const category=$('lookbook-category').value,query=$('lookbook-search').value.trim().toLowerCase().replace(/^#(?=\d)/,'');
 const words=[s.id,s.name,s.sourceLabel,s.category,s.family,s.niche,...(s.tags||[]),number(s),String(number(s)).padStart(3,'0')].join(' ').toLowerCase();
 return (filter==='all'||filter==='shoot'&&!s.product||s.purpose===filter)&&(category==='all'||s.category===category)&&(!query||words.includes(query));
}
function updateAddress(){
 const query=new URLSearchParams();if(page>1)query.set('page',page);if(filter!=='all')query.set('type',filter);
 if($('lookbook-search').value.trim())query.set('q',$('lookbook-search').value.trim());if($('lookbook-category').value!=='all')query.set('category',$('lookbook-category').value);
 const text=query.toString();history.replaceState(null,'',location.pathname+(text?'?'+text:''));
}
function updateNavigation(count,start,end){
 $('status').textContent=count?`Showing ${start+1}–${end} of ${count} selected templates`:'No matching templates';
 $('lookbook-page-label').textContent=`Page ${page} of ${pages}`;$('lookbook-page').value=page;$('lookbook-page').max=pages;
 $('lookbook-first').disabled=$('lookbook-prev').disabled=page<=1;$('lookbook-next').disabled=$('lookbook-last').disabled=page>=pages;
 $('lookbook-page').disabled=$('lookbook-go').disabled=count===0;
 document.querySelectorAll('[data-lookbook-filter]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.lookbookFilter===filter)));
}
async function render(){
 const token=++run,choices=starters.filter(matching);pages=Math.max(1,Math.ceil(choices.length/PAGE_SIZE));page=Math.max(1,Math.min(pages,Math.floor(page)));
 const start=(page-1)*PAGE_SIZE,end=Math.min(start+PAGE_SIZE,choices.length),visible=choices.slice(start,end);updateNavigation(choices.length,start,end);updateAddress();$('collection').setAttribute('aria-busy','true');
 try{
  // Image loading and canvas creation are bounded to this page, never the whole catalogue.
  const cards=await Promise.all(visible.map(async s=>{
   const project=createProject(s.id);await Promise.all([...project.layers.map(layer=>layer.src),...maskSourcesForProject(project)].map(preload));if(token!==run)return null;
   const article=document.createElement('article'),canvas=document.createElement('canvas');canvas.width=432;canvas.height=540;canvas.setAttribute('aria-label',label(s)+' · '+s.name+' cover');
   const context=canvas.getContext('2d');context.scale(.4,.4);paintCreative(context,project,{images});
   const design=document.createElement('p');design.className='design-number';design.textContent=label(s);
   const badge=document.createElement('span');badge.className='template-review-badge';badge.textContent='Revised fashion draft';badge.style.cssText='display:inline-block;padding:4px 7px;margin:0 0 9px;background:var(--brand-soft,#ffede4);color:var(--brand-ink,#2a1a14);font-size:11px;font-weight:700;letter-spacing:.3px;border-radius:3px';
   const title=document.createElement('h2');title.textContent=s.name;const category=document.createElement('p');category.className='category';category.textContent=s.category+' / '+(s.purpose==='service'?'Service business':'Product business');
   const description=document.createElement('p');description.className='description';description.textContent=s.summary;
   const open=document.createElement('a');open.className='edit-link';open.href='/?template='+encodeURIComponent(s.id);open.textContent='Preview in the studio';open.setAttribute('aria-label','Preview '+label(s)+' in the studio');
   article.append(canvas,design,title,category,description,open);return article;
  }));
  if(token!==run)return;$('collection').replaceChildren(...cards.filter(Boolean));
  if(!cards.length){const empty=document.createElement('p');empty.className='empty';empty.textContent='Try a different design number, style, category or business type.';$('collection').append(empty)}
 }catch(error){if(token===run)$('status').textContent=error.message}
 finally{if(token===run)$('collection').setAttribute('aria-busy','false')}
}
function jump(value){clearTimeout(searchTimer);page=Math.max(1,Math.min(pages,Number(value)||1));render();$('lookbook-controls').scrollIntoView({block:'start'})}
document.querySelectorAll('[data-lookbook-filter]').forEach(button=>button.onclick=()=>{clearTimeout(searchTimer);filter=button.dataset.lookbookFilter;page=1;render()});
$('lookbook-search').oninput=()=>{clearTimeout(searchTimer);page=1;searchTimer=setTimeout(render,180)};
$('lookbook-category').onchange=()=>{clearTimeout(searchTimer);page=1;render()};
$('lookbook-first').onclick=()=>jump(1);$('lookbook-prev').onclick=()=>jump(page-1);$('lookbook-next').onclick=()=>jump(page+1);$('lookbook-last').onclick=()=>jump(pages);$('lookbook-go').onclick=()=>jump($('lookbook-page').value);
$('lookbook-page').onkeydown=event=>{if(event.key==='Enter'){event.preventDefault();jump($('lookbook-page').value)}};
render();
