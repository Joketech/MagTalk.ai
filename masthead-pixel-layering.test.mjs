import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createCanvas} from '@napi-rs/canvas';
import {paintMastheadBehindSubject} from './public/subject-masthead-layer.mjs';


test('a lowered masthead stays behind the actual head and shoulders while background inside the same rectangle still receives letters',()=>{
 const photo=createCanvas(1080,1350),c=photo.getContext('2d'),mask=createCanvas(1080,1350),m=mask.getContext('2d');
 c.fillStyle='#182a37';c.fillRect(0,0,1080,1350);
 const silhouette=ctx=>{ctx.beginPath();ctx.arc(540,210,100,0,Math.PI*2);ctx.fill();ctx.fillRect(430,275,220,650)};
 c.fillStyle='#287c68';silhouette(c);m.fillStyle='#fff';silhouette(m);
 const before=c.getImageData(0,0,1080,1350).data.slice();
 const project={editorial:{mastheadBehindModel:true},layers:[{id:'person',role:'person',src:'/test/photo.png',crop:[0,0,1080,1350],box:[0,0,100,100]}]},snapshot=structuredClone(project);
 const index={'/test/photo.png':{maskSrc:'/test/mask.png',size:[1080,1350]}},images=new Map([['/test/mask.png',{i:mask}]]);
 assert.equal(paintMastheadBehindSubject(c,project,{images,maskIndex:index,canvasFactory:createCanvas,drawMasthead:ctx=>{ctx.fillStyle='#fff';ctx.fillRect(60,112,960,224)}}),true);
 const pixel=(x,y)=>[...c.getImageData(x,y,1,1).data];
 for(const [x,y]of [[540,150],[540,210],[500,210],[540,310]])assert.deepEqual(pixel(x,y),[40,124,104,255],'the existing model pixel is unchanged');
 assert.deepEqual(pixel(450,125),[255,255,255,255],'background inside the head bounding rectangle retains the masthead');
 assert.deepEqual(pixel(800,210),[255,255,255,255],'the masthead continues beside the subject');
 const after=c.getImageData(0,0,1080,1350).data;
 for(let y=0;y<1350;y++)if(y<112||y>=336)assert.deepEqual(after.slice(y*1080*4,(y+1)*1080*4),before.slice(y*1080*4,(y+1)*1080*4),'no photo/body pixel changes outside the title band');
 assert.deepEqual(project,snapshot,'model position, size and crop are never rewritten');
});
