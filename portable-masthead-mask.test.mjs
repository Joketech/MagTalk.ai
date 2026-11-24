import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createCanvas} from '@napi-rs/canvas';
import {createProject} from './public/model.mjs';
import {packProject,unpackProject} from './public/project-io.mjs';
import {retainPortablePortraitMask,maskSourcesForProject,paintMastheadBehindSubject} from './public/subject-masthead-layer.mjs';

const source='/assets/model-replacements/previous-001-v1.png',mask='/assets/portrait-masks/test.png';
const maskIndex={[source]:{maskSrc:mask,size:[1080,1350]}};
function portable(){
 const p=createProject('previous:reference-runway'),photo=createCanvas(1080,1350),c=photo.getContext('2d');
 c.fillStyle='#182a37';c.fillRect(0,0,1080,1350);c.fillStyle='#287c68';c.fillRect(430,180,220,800);
 const layer=p.layers.find(l=>l.id==='person');layer.src=photo.toDataURL('image/png');layer.crop=null;layer.box=[0,0,100,100];
 assert.equal(retainPortablePortraitMask(p,source,{maskIndex}),true);
 return {p,photo};
}

test('exported photo aliases survive a project round trip and preserve the subject-shaped masthead cutout',()=>{
 const {p,photo}=portable(),reopened=unpackProject(packProject(p));
 assert.equal(reopened.layers[0].src,p.layers[0].src);
 assert.equal(reopened.editorial.portraitMaskSource,source);
 assert.deepEqual(maskSourcesForProject(reopened,{maskIndex}),[mask]);
 const silhouette=createCanvas(1080,1350),s=silhouette.getContext('2d');s.fillStyle='#fff';s.fillRect(430,180,220,800);
 const output=createCanvas(1080,1350),c=output.getContext('2d');c.drawImage(photo,0,0);const before=c.getImageData(0,0,1080,1350).data.slice();
 assert.equal(paintMastheadBehindSubject(c,reopened,{maskIndex,images:new Map([[mask,{i:silhouette}]]),canvasFactory:createCanvas,drawMasthead(ctx){ctx.fillStyle='#fff';ctx.fillRect(60,112,960,224)}}),true);
 const after=c.getImageData(0,0,1080,1350).data,offset=(y,x)=>(y*1080+x)*4;
 assert.deepEqual(after.slice(offset(210,540),offset(210,540)+4),before.slice(offset(210,540),offset(210,540)+4),'subject pixels stay untouched');
 assert.notDeepEqual(after.slice(offset(210,200),offset(210,200)+4),before.slice(offset(210,200),offset(210,200)+4),'background receives the masthead');
});

test('a replaced or edited portrait cannot inherit a previous photo mask',()=>{
 const {p}=portable();p.layers[0].src=p.layers[0].src.replace(/.$/,'A');
 assert.deepEqual(maskSourcesForProject(p,{maskIndex}),[]);
 p.layers[0].src='data:image/png;base64,aW1hZ2U=';
 assert.deepEqual(maskSourcesForProject(p,{maskIndex}),[]);
 p.layers[0].src='/assets/another-photo.png';
 assert.deepEqual(maskSourcesForProject(p,{maskIndex}),[]);
});

test('unknown sources, malformed aliases and covers without subject layering receive no mask alias',()=>{
 const {p}=portable();delete p.editorial.portraitMaskSource;delete p.editorial.portraitMaskFingerprint;
 assert.equal(retainPortablePortraitMask(p,'/unknown.png',{maskIndex}),false);
 assert.deepEqual(maskSourcesForProject(p,{maskIndex}),[]);
 p.editorial.portraitMaskSource=source;p.editorial.portraitMaskFingerprint='forged';
 assert.deepEqual(maskSourcesForProject(p,{maskIndex}),[]);
 p.editorial.mastheadBehindModel=false;
 assert.equal(retainPortablePortraitMask(p,source,{maskIndex}),false);
 assert.deepEqual(maskSourcesForProject(p,{maskIndex}),[]);
});
