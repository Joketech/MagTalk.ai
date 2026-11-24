import {test} from 'node:test';
import assert from 'node:assert/strict';
import {maskSourcesForProject,paintMastheadBehindSubject} from './public/subject-masthead-layer.mjs';

const index={'/photo.png':{maskSrc:'/mask.png',size:[1200,1600]}};
const project=()=>({editorial:{masthead:'COUTURE',mastheadBehindModel:true},layers:[{id:'person',role:'person',src:'/photo.png',box:[8,12,80,75],crop:[20,30,1000,1250],opacity:1}],face:[40,20,20,15]});
function recordingContext(label,events){
 const state={globalCompositeOperation:'source-over',globalAlpha:1},stack=[];
 return Object.assign(state,{
  save(){events.push([label,'save']);stack.push({globalCompositeOperation:state.globalCompositeOperation,globalAlpha:state.globalAlpha})},
  restore(){events.push([label,'restore']);Object.assign(state,stack.pop())},
  clearRect(...args){events.push([label,'clear',...args])},beginPath(){events.push([label,'beginPath'])},
  rect(...args){events.push([label,'rect',...args])},clip(){events.push([label,'clip'])},
  drawImage(image,...args){events.push([label,'image',image,...args,state.globalCompositeOperation,state.globalAlpha])},
  fillText(text,...args){events.push([label,'text',text,...args,state.globalCompositeOperation])},
 });
}
function setup(){
 const events=[],main=recordingContext('main',events),surface=recordingContext('surface',events),canvas={width:0,height:0,getContext(type){assert.equal(type,'2d');return surface}},mask={complete:true,naturalWidth:1200,naturalHeight:1600};
 const factory=(w,h)=>{events.push(['factory',w,h]);return canvas};
 return {events,main,surface,canvas,mask,options:{maskIndex:index,images:new Map([['/mask.png',{i:mask}]]),canvasFactory:factory,box:[60,112,960,224],drawMasthead(c,p){c.fillText(p.editorial.masthead,60,300)}}};
}

test('title is painted once then cut by the matching silhouette using the original model crop and destination',()=>{
 const p=project(),before=structuredClone(p),s=setup();
 assert.deepEqual(maskSourcesForProject(p,{maskIndex:index}),['/mask.png']);
 assert.equal(paintMastheadBehindSubject(s.main,p,s.options),true);
 assert.deepEqual(p,before,'no model source, crop, position, size, face or project field changes');
 assert.deepEqual(s.events.find(e=>e[0]==='factory'),['factory',1080,1350]);
 assert.deepEqual(s.events.find(e=>e[1]==='rect'),['surface','rect',60,112,960,224]);
 const cut=s.events.find(e=>e[0]==='surface'&&e[1]==='image');
 assert.deepEqual(cut,['surface','image',s.mask,20,30,1000,1250,86.4,162,864,1012.5,'destination-out',1]);
 assert.ok(s.events.findIndex(e=>e[1]==='text')<s.events.indexOf(cut),'type comes before silhouette removal');
 const composite=s.events.find(e=>e[0]==='main'&&e[1]==='image');
 assert.deepEqual(composite,['main','image',s.canvas,0,0,1080,1350,'source-over',1]);
 assert.equal(s.surface.globalCompositeOperation,'source-over');assert.equal(s.main.globalCompositeOperation,'source-over');
 assert.equal(s.canvas.width,1080);assert.equal(s.canvas.height,1350);
});

test('uncropped transparent subjects use their complete mask but retain the original percentage box',()=>{
 const p=project();p.layers[0].crop=null;const s=setup();
 assert.equal(paintMastheadBehindSubject(s.main,p,s.options),true);
 assert.deepEqual(s.events.find(e=>e[0]==='surface'&&e[1]==='image').slice(3,11),[0,0,1200,1600,86.4,162,864,1012.5]);
});

test('only opted-in projects request masks or receive the new masthead',()=>{
 for(const value of [false,undefined,'true']){
  const p=project();p.editorial.mastheadBehindModel=value;const s=setup();
  assert.deepEqual(maskSourcesForProject(p,{maskIndex:index}),[]);
  assert.equal(paintMastheadBehindSubject(s.main,p,s.options),false);assert.deepEqual(s.events,[]);
 }
});

test('missing, unloaded, wrong-size and malformed masks never put unsafe title pixels over a model',()=>{
 for(const change of [s=>s.options.maskIndex={},s=>s.options.images.clear(),s=>s.mask.complete=false,s=>s.mask.naturalWidth=0,s=>s.mask.naturalHeight=100,s=>s.options.maskIndex={'/photo.png':{maskSrc:'/mask.png',size:[0,1600]}}]){
  const s=setup();change(s);assert.equal(paintMastheadBehindSubject(s.main,project(),s.options),false);assert.deepEqual(s.events,[]);
 }
 const p=project();p.layers[0].crop=[0,0,-10,200];const s=setup();assert.equal(paintMastheadBehindSubject(s.main,p,s.options),false);assert.deepEqual(s.events,[]);
});

test('failed offscreen drawing never paints a partial title onto the cover and restores surface state',()=>{
 const s=setup();s.options.drawMasthead=()=>{throw Error('Drawing failed')};
 assert.equal(paintMastheadBehindSubject(s.main,project(),s.options),false);
 assert.equal(s.events.filter(e=>e[0]==='main').length,0);
 assert.equal(s.surface.globalCompositeOperation,'source-over');
 const missing=setup();missing.options.canvasFactory=()=>null;
 assert.equal(paintMastheadBehindSubject(missing.main,project(),missing.options),false);assert.deepEqual(missing.events,[]);
});
