import {expectedSelection} from './qa-fixtures/selection-contract.mjs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import http from 'node:http';
import {createProject,validateProject,makeCues,faceBox,srt,renderValidation,starters,EMPTY_IMAGE,ensureStudio,createDirections,applyDirection,publicationPages,createPublication,switchPage,addPage,removePage,movePage} from './public/model.mjs';
import {createServer,validateJob} from './server.mjs';
import {selectedTemplateKeys,selectionSnapshot} from './public/selected-template-data.mjs';
test('published catalogue starters have bounded independent speaker/product layers and valid editable copy',()=>{assert.equal(starters.length,expectedSelection.total);for(const s of starters){const p=createProject(s.id);validateProject(p);assert.ok(p.script.length>30);const originalProduct=structuredClone(p.layers.find(l=>l.id==='product')),originalBackground=structuredClone(p.layers.find(l=>l.id==='background'));p.layers.find(l=>l.id==='person').src='data:image/png;base64,AA==';assert.deepEqual(p.layers.find(l=>l.id==='product'),originalProduct);assert.deepEqual(p.layers.find(l=>l.id==='background'),originalBackground);const b=faceBox(p);assert.ok(b[0]>=0&&b[1]>=0&&b[0]+b[2]<=100&&b[1]+b[3]<=100)}});

test('new catalogue defaults use revised fashion artwork while retaining business workflows',()=>{
 assert.equal(starters.length,selectionSnapshot.total);assert.deepEqual(starters.map(s=>s.id),selectedTemplateKeys);
 assert.ok(starters.every(s=>s.reviewStatus==='selected'&&s.sourceCollection&&s.sourceId&&!s.sourceReference&&!s.referenceFile));
 for(const starter of starters){const p=createProject(starter.id);assert.ok(['promotion','service'].includes(p.purpose));assert.ok(p.layers.filter(l=>l.id!=='background').every(l=>l.src!==EMPTY_IMAGE&&l.demo===true));assert.ok(!/invitation|celebrat|personal magazine|GSN|\/assets\/[071]+-kit/.test(JSON.stringify(p)));const blank=createProject(starter.id,{sampleImages:false});assert.ok(blank.layers.filter(l=>l.id!=='background').every(l=>l.src===EMPTY_IMAGE&&l.demo===false));validateProject(blank);}
 const pages=createPublication(createProject('service-review'));assert.equal(pages.pages.at(-1).name,'Business directory');assert.equal(pages.pages.at(-1).editorial.kicker,'BUSINESS DIRECTORY');
});

test('caption estimates span the duration and SRT has proper cue timestamps',()=>{const cues=makeCues('Hello there. Welcome to our magazine!',8);assert.equal(cues[0].start,0);assert.equal(cues.at(-1).end,8);assert.match(srt(cues),/00:00:00,000 --> /);assert.match(srt(cues),/Welcome to our magazine!/)});
test('invalid uploads, crop and caption payloads are rejected before imports',()=>{for(const mutate of [p=>p.layers[0].src='https://untrusted.invalid/image',p=>p.face=[95,0,30,30],p=>p.cues[0].end=999,p=>p.layers[0].crop=[0,0,-1,5],p=>p.background='url(http://bad)']){const p=createProject();mutate(p);assert.throws(()=>validateProject(p))}});
test('render requires an uploaded portrait and narration; layout or script alone cannot be a video',()=>{const p=createProject('couture-founder',{sampleImages:false});assert.throws(()=>renderValidation(p),/portrait/);p.layers.find(l=>l.id==='person').src='data:image/png;base64,AA==';assert.throws(()=>renderValidation(p),/narration/)});
test('imports reject ambiguous layers and invalid display settings',()=>{for(const mutate of [p=>p.layers.push(structuredClone(p.layers[0])),p=>p.layers.unshift(null),p=>p.selected='missing',p=>p.layers[0].opacity=2,p=>p.niche=null,p=>p.captions='yes']){const p=createProject();mutate(p);assert.throws(()=>validateProject(p))}const p=createProject('product-journal');assert.deepEqual(validateProject(JSON.parse(JSON.stringify(p))),p)});

test('legacy version 1 edits survive the addition of studio defaults',()=>{
 const old=createProject('service-review');for(const key of ['editorial','brandKit','purpose','pageKind','campaign'])delete old[key];
 old.hook='My original cover';old.layers[0].box[0]=37;
 const before=structuredClone(old);validateProject(old);ensureStudio(old);validateProject(old);
 assert.equal(old.hook,before.hook);assert.deepEqual(old.layers,before.layers);
 assert.equal(old.brandKit.name,before.brand);assert.equal(old.pageKind,'cover');assert.deepEqual(old.campaign,{subject:'',details:'',offer:'',cta:''});
});

test('director provides two distinct branded drafts appropriate to the creator purpose',()=>{
 const p=createProject('product-journal');p.brandKit.name='Luma Studio';p.campaign.cta='Shop the launch';p.brief='Launch a new body butter';
 const directions=createDirections(p,p.brief);assert.equal(directions.length,2);
 assert.notEqual(directions[0].headline,directions[1].headline);assert.notEqual(directions[0].script,directions[1].script);
 assert.notEqual(directions[0].backgroundColor,directions[1].backgroundColor);assert.notEqual(directions[0].wardrobe,directions[1].wardrobe);
 for(const d of directions){assert.match(d.script,/Luma Studio/);assert.match(d.script,/collection/);assert.match(d.script,/Shop the launch/);assert.match(d.summary,/body butter/)}
 p.purpose='service';const service=createDirections(p);assert.ok(service.every(d=>/services/.test(d.script)));
 for(const unsupported of ['announcement','personal']){p.purpose=unsupported;assert.throws(()=>createDirections(p),/product or service/);assert.throws(()=>validateProject(p),/purpose/)}
});

test('director scripts use supplied campaign details and purpose-appropriate calls to action',()=>{
 const p=createProject();p.purpose='promotion';p.campaign={subject:'Luma Body Butter',details:'Available in a 200 ml jar',offer:'Launch price ₦9,500 until Friday',cta:'Order through our website'};
 for(const d of createDirections(p)){
  for(const value of Object.values(p.campaign))assert.ok(d.script.includes(value));
  assert.equal(d.cta,p.campaign.cta);assert.equal(applyDirection(p,d).cta,p.campaign.cta);
 }
 p.campaign={subject:'',details:'',offer:'',cta:''};p.cta='Discover the story';
 for(const [purpose,cta]of [['promotion','Explore the collection'],['service','Explore our services']]){p.purpose=purpose;assert.ok(createDirections(p).every(d=>d.cta===cta&&d.script.includes(cta)))}
});

test('very short narration with many sentences produces valid nonzero caption cues',()=>{
 const p=createProject();p.script='A. '.repeat(120);p.duration=1;p.cues=makeCues(p.script,p.duration);validateProject(p);
 assert.ok(p.cues.length<=10);assert.ok(p.cues.every(c=>c.end>c.start));assert.equal(p.cues[0].start,0);assert.equal(p.cues.at(-1).end,1);
 p.script='A'.repeat(5000);p.cues=makeCues(p.script,1);assert.ok(p.cues.every(c=>c.text.length<=1000));validateProject(p);
});

test('choosing a new direction changes editable styling and script without pretending to restyle photos',()=>{
 const p=createProject('product-journal');p.audio={name:'Old narration.wav',data:'data:audio/wav;base64,AA==',type:'audio/wav'};p.duration=8;p.cues=makeCues(p.script,8);
 p.layers.find(l=>l.id==='product').src='data:image/png;base64,AA==';p.brandKit.logo='data:image/png;base64,AA==';
 const before=structuredClone(p),d=createDirections(p)[1],next=applyDirection(p,d);
 assert.deepEqual(p,before);assert.deepEqual(next.layers,before.layers);assert.deepEqual(next.face,before.face);assert.deepEqual(next.brandKit,before.brandKit);
 assert.equal(next.script,d.script);assert.equal(next.editorial.font,'modern');assert.equal(next.background,d.backgroundColor);
 assert.equal(next.audio,null);assert.equal(next.cues.at(-1).end,next.duration);validateProject(next);
});

test('magazine page switching preserves individual copy and narration and exports the current brand',()=>{
 let p=createPublication(createProject('product-journal'));assert.deepEqual(p.pages.map(q=>q.pageKind),['cover','story','product','offer']);
 const cover=p.activePageId,story=p.pages[1].id;
 p.hook='A custom cover';p.audio={name:'Cover.wav',data:'data:audio/wav;base64,AA==',type:'audio/wav'};p.duration=8;p.cues=makeCues(p.script,8);
 p=switchPage(p,story);assert.equal(p.audio,null);p.description='The founder story in our own words.';p.audio={name:'Story.wav',data:'data:audio/wav;base64,AQ==',type:'audio/wav'};
 p.brandKit.name='Our shared brand';p.brandKit.logo='data:image/png;base64,AA==';
 p=switchPage(p,cover);assert.equal(p.hook,'A custom cover');assert.equal(p.audio.name,'Cover.wav');assert.equal(p.duration,8);
 const exported={...p,pages:publicationPages(p)},roundtrip=JSON.parse(JSON.stringify(exported));validateProject(roundtrip);
 assert.equal(roundtrip.pages.find(q=>q.id===story).description,'The founder story in our own words.');
 assert.equal(roundtrip.pages.find(q=>q.id===story).audio.name,'Story.wav');
 assert.ok(roundtrip.pages.every(q=>q.brandKit.name==='Our shared brand'&&q.brandKit.logo==='data:image/png;base64,AA=='));
 assert.ok(roundtrip.pages.every(q=>q.pages===undefined));
});

test('magazine editing respects ordering, maximum pages and the last-page boundary',()=>{
 const standalone=addPage(createProject(),'story');assert.equal(standalone.pages.length,2);assert.deepEqual(standalone.pages.map(q=>q.pageKind),['cover','story']);
 let p=createPublication(createProject());const first=p.pages[0].id,last=p.pages.at(-1).id;
 assert.deepEqual(movePage(p,first,-1).pages.map(q=>q.id),p.pages.map(q=>q.id));
 assert.deepEqual(movePage(p,last,1).pages.map(q=>q.id),p.pages.map(q=>q.id));
 p=addPage(p,'story');const added=p.activePageId;assert.equal(p.pages[1].id,added);
 p=movePage(p,added,1);assert.equal(p.pages[2].id,added);
 p=removePage(p,added);assert.equal(p.pages.length,4);assert.ok(p.pages.some(q=>q.id===p.activePageId));
 while(p.pages.length<12)p=addPage(p,'offer');assert.throws(()=>addPage(p,'story'),/12/);
 assert.throws(()=>movePage(p,p.activePageId,2));assert.throws(()=>switchPage(p,'unknown'));
 while(p.pages.length>1)p=removePage(p,p.activePageId);assert.throws(()=>removePage(p,p.activePageId),/at least one/);validateProject(p);
});

test('magazine imports reject nested pages, missing active pages and unsafe brand or editorial data',()=>{
 for(const mutate of [
  p=>p.pages[0].pages=[],p=>p.pages[0].activePageId='nested',p=>p.activePageId='missing',p=>p.pages[1].id=p.pages[0].id,
  p=>p.pages[1].brandKit.logo='https://untrusted.invalid/logo.png',p=>p.brandKit.primary='red',p=>p.editorial.titleScale=4,
  p=>p.pages[2].editorial.coverLines=[{title:4,body:'Invalid'}],p=>p.pages[1].audio={data:null},p=>p.pages[1].cues=[null],p=>p.purpose='invented',p=>p.campaign.subject='x'.repeat(161),p=>p.pages[1].campaign.details=5
 ]){const p=createPublication(createProject());mutate(p);assert.throws(()=>validateProject(p))}
});
const job=()=>({version:1,task:'talking-creative',width:1080,height:1350,duration:8,script:'Hello world',creative:'data:image/png;base64,AA==',speaker:'data:image/png;base64,AA==',speakerBox:[10,20,200,250],narration:{data:'data:audio/wav;base64,AA=='},captions:[],output:{format:'mp4',composite:'replace-speaker-box-only'}});
test('job contract preserves the creative outside the speaking area',()=>{validateJob(job());const d=job();d.output.composite='replace-whole-image';assert.throws(()=>validateJob(d));d.output.composite='replace-speaker-box-only';d.speakerBox=[1000,0,200,200];assert.throws(()=>validateJob(d))});
async function start(server){server.listen(0,'127.0.0.1');await once(server,'listening');return 'http://127.0.0.1:'+server.address().port}
test('offline worker is truthful, blocks jobs and serves local assets',async t=>{const server=createServer(),url=await start(server);t.after(()=>server.close());assert.equal((await fetch(url)).status,200);assert.equal((await fetch(url+'/model.mjs')).status,200);const state=await fetch(url+'/api/worker').then(r=>r.json());assert.equal(state.connected,false);const r=await fetch(url+'/api/jobs',{method:'POST',body:'{}'});assert.equal(r.status,503);assert.match((await r.json()).error,/No video was generated/);assert.equal((await fetch(url+'/api/worker',{headers:{Origin:'https://untrusted.invalid'}})).status,403);assert.equal((await fetch(url+'/%2e%2e%2fserver.mjs')).status,404)});
test('configured worker bridge passes real jobs and reports only returned job state',async t=>{let received=null;const worker=http.createServer(async(req,res)=>{res.setHeader('Content-Type','application/json');if(req.url==='/health')return res.end(JSON.stringify({ready:true,model:'Test adapter',capabilities:['talking-creative']}));if(req.url==='/jobs'&&req.method==='POST'){let raw='';for await(const c of req)raw+=c;received=JSON.parse(raw);return res.end(JSON.stringify({id:'test-job'}))}res.end(JSON.stringify({status:'completed'}))});const upstream=await start(worker),server=createServer({workerURL:upstream}),url=await start(server);t.after(()=>{server.close();worker.close()});assert.equal((await fetch(url+'/api/worker').then(r=>r.json())).connected,true);const response=await fetch(url+'/api/jobs',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(job())});assert.equal(response.status,202);assert.deepEqual(received,job());const {id}=await response.json();assert.equal((await fetch(url+'/api/jobs/'+id).then(r=>r.json())).status,'completed');assert.equal((await fetch(url+'/api/jobs/'+id+'/video')).status,502)});
