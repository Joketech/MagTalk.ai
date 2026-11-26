import {createServer} from './server.mjs';
const address='http://127.0.0.1:4270';

async function running(){
 let response;
 try{response=await fetch(address+'/api/health',{signal:AbortSignal.timeout(1500)})}
 catch(error){
  if(error.cause?.code==='EACCES')throw Error('Local connection access was blocked. MagTalk.ai was not started.');
  return false;
 }
 const health=await response.json().catch(()=>null);
 if(response.ok&&health?.ok===true&&health.app==='magtalk-business-magazine-studio')return true;
 throw Error('Another service is responding on port4270. It has been left running.');
}

try{
 if(await running())console.log('MagTalk.ai is already running.');
 else{
  const server=createServer();
  await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(4270,'127.0.0.1',resolve)});
  console.log('MagTalk.ai started. Keep this window open while using the site.');
 }
 console.log('Open '+address+'/expansion.html?batch=9');
}catch(error){console.error(error.message);process.exitCode=1}
