import {test} from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import {once} from 'node:events';
import {createServer,parseAllowedHosts} from './server.mjs';

// Raw request so the Host and Origin headers can be set exactly as a proxy would send them.
function request(port,headers,path='/api/health'){
 return new Promise((resolve,reject)=>{const req=http.request({host:'127.0.0.1',port,path,headers,setHost:false},res=>{let body='';res.on('data',c=>body+=c);res.on('end',()=>resolve({status:res.statusCode,body}))});req.on('error',reject);req.end()});
}
async function start(options){const server=createServer(options);server.listen(0,'127.0.0.1');await once(server,'listening');return {server,port:server.address().port}}

test('allowed host list ignores blanks, ports, odd characters and localhost',()=>{
 assert.deepEqual(parseAllowedHosts(''),[]);
 assert.deepEqual(parseAllowedHosts(' The-S-Mission-Control.tail23d602.ts.net , ,localhost,127.0.0.1,bad host,evil.com:80'),['the-s-mission-control.tail23d602.ts.net']);
});

test('without an allowed host the server stays local-only exactly as before',async t=>{
 const {server,port}=await start();t.after(()=>server.close());
 assert.equal((await request(port,{Host:'127.0.0.1:'+port})).status,200);
 assert.equal((await request(port,{Host:'localhost:'+port})).status,200);
 assert.equal((await request(port,{Host:'127.0.0.1'})).status,403);
 assert.equal((await request(port,{Host:'the-s-mission-control.tail23d602.ts.net:8460'})).status,403);
 assert.equal((await request(port,{Host:'127.0.0.1:'+port,Origin:'https://127.0.0.1:'+port})).status,403);
 assert.equal((await request(port,{Host:'127.0.0.1:'+port,Origin:'http://evil.example'})).status,403);
});

test('a configured private address is accepted over HTTPS, with or without a port, and nothing else is',async t=>{
 const name='the-s-mission-control.tail23d602.ts.net';
 const {server,port}=await start({allowedHosts:[name]});t.after(()=>server.close());
 for(const host of [name+':8460',name,'THE-S-MISSION-CONTROL.tail23d602.ts.net:8460']){
  const ok=await request(port,{Host:host});assert.equal(ok.status,200,host);assert.equal(JSON.parse(ok.body).app,'magtalk-business-magazine-studio');
  assert.equal((await request(port,{Host:host,Origin:'https://'+host})).status,200,host+' https origin');
 }
 assert.equal((await request(port,{Host:name+':8460',Origin:'https://evil.example'})).status,403);
 assert.equal((await request(port,{Host:'evil.example:8460'})).status,403);
 assert.equal((await request(port,{Host:name+'.evil.example'})).status,403);
 assert.equal((await request(port,{Host:'127.0.0.1:'+port})).status,200);
 assert.equal((await request(port,{Host:name+':8460'},'/')).status,200);
});
