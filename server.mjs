import http from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {randomUUID} from 'node:crypto';
const root=fileURLToPath(new URL('./public/',import.meta.url)),types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.png':'image/png','.svg':'image/svg+xml'};
export function validateJob(d){
 if(!d||d.version!==1||d.task!=='talking-creative'||d.width!==1080||d.height!==1350)throw Error('Invalid animation job.');
 if(typeof d.script!=='string'||!d.script.trim()||d.script.length>5000)throw Error('Add a script.');
 if(!Number.isFinite(d.duration)||d.duration<1||d.duration>60)throw Error('Narration must be 1–60 seconds.');
 for(const k of ['creative','speaker'])if(typeof d[k]!=='string'||!/^data:image\/png;base64,/.test(d[k])||d[k].length>20e6)throw Error('PNG creative and speaker crop required.');
 if(!d.narration||typeof d.narration.data!=='string'||!/^data:audio\/[\w.+;-]+;base64,/.test(d.narration.data)||d.narration.data.length>30e6)throw Error('Narration required.');
 const b=d.speakerBox;if(!Array.isArray(b)||b.length!==4||!b.every(Number.isFinite)||b.some(n=>n<0)||b[2]<16||b[3]<16||b[0]+b[2]>1080||b[1]+b[3]>1350)throw Error('Speaking area must fit inside the creative and be at least 16 pixels.');
 if(d.output?.format!=='mp4'||d.output?.composite!=='replace-speaker-box-only')throw Error('Preserve the creative outside the speaking area.');
 if(!Array.isArray(d.captions)||d.captions.length>100||d.captions.some(c=>typeof c.text!=='string'||c.text.length>1000||!Number.isFinite(c.start)||!Number.isFinite(c.end)||c.start<0||c.end<=c.start||c.end>d.duration+.1))throw Error('Invalid captions.');
 return d;
}
// Extra host names (no port) allowed besides localhost, e.g. a private Tailscale address in front of this server.
export function parseAllowedHosts(value=''){return String(value).split(',').map(s=>s.trim().toLowerCase()).filter(s=>/^[a-z0-9.-]+$/.test(s)&&s!=='localhost'&&s!=='127.0.0.1')}
export function createServer({workerURL=process.env.TALKING_WORKER_URL||'',workerToken=process.env.TALKING_WORKER_TOKEN||'',allowedHosts=parseAllowedHosts(process.env.MAGTALK_ALLOWED_HOSTS)}={}){
 const jobs=new Map(),extraHosts=new Set(allowedHosts.map(h=>h.toLowerCase()));
 const hostAllowed=host=>{const m=/^([a-z0-9.-]+)(?::(\d+))?$/i.exec(host||'');if(!m)return false;const name=m[1].toLowerCase();return ((name==='localhost'||name==='127.0.0.1')&&m[2]!==undefined)||extraHosts.has(name)};
 const originAllowed=(origin,host)=>origin==='http://'+host||(extraHosts.has(String(host).split(':')[0].toLowerCase())&&origin==='https://'+host);
 const json=(res,status,data)=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(data))};
 async function call(path,options={}){if(!workerURL)throw Error('No GPU worker configured.');const base=new URL(workerURL);if(!['http:','https:'].includes(base.protocol)||base.username||base.password)throw Error('Invalid worker address.');return fetch(new URL(path,base),{...options,redirect:'error',headers:{...(workerToken?{Authorization:'Bearer '+workerToken}:{}),...options.headers},signal:AbortSignal.timeout(30000)})}
 return http.createServer(async(req,res)=>{try{
 const host=req.headers.host;if(!hostAllowed(host))return json(res,403,{error:'Local preview only.'});
 if(req.headers.origin&&!originAllowed(req.headers.origin,host))return json(res,403,{error:'Cross-origin requests are not allowed.'});
 const url=new URL(req.url,'http://'+host);res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','no-referrer');
 if(url.pathname==='/api/health')return json(res,200,{ok:true,app:'magtalk-business-magazine-studio',generation:'external-worker-required'});
 if(url.pathname==='/api/worker'&&req.method==='GET'){
  if(!workerURL)return json(res,200,{connected:false,message:'No GPU worker connected. Edit, upload narration and rehearse locally. Lip-sync and talking MP4 rendering are not available yet.'});
  try{const r=await call('/health'),h=await r.json();return json(res,200,{connected:r.ok&&h.ready===true&&h.capabilities?.includes('talking-creative'),model:typeof h.model==='string'?h.model.slice(0,80):'Configured worker',message:h.ready?'Worker did not advertise the talking-creative capability.':'The configured worker is not ready.'})}catch{return json(res,200,{connected:false,message:'The configured worker could not be reached.'})}
 }
 if(url.pathname==='/api/jobs'&&req.method==='POST'){
  if(!workerURL)return json(res,503,{error:'No GPU worker connected. No video was generated and no job was submitted.'});
  if(!req.headers['content-type']?.startsWith('application/json'))return json(res,415,{error:'JSON required.'});
  let length=0,chunks=[];for await(const chunk of req){length+=chunk.length;if(length>65e6)return json(res,413,{error:'Animation job is too large.'});chunks.push(chunk)}
  let d;try{d=validateJob(JSON.parse(Buffer.concat(chunks).toString()))}catch(e){return json(res,400,{error:e.message})}
  const response=await call('/jobs',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)});if(!response.ok)return json(res,502,{error:'The worker rejected the job. Check its logs.'});const j=await response.json();if(typeof j.id!=='string'||!/^[-\w]{1,100}$/.test(j.id))return json(res,502,{error:'The worker returned an invalid job id.'});const id=randomUUID();jobs.set(id,j.id);return json(res,202,{id,status:'submitted'});
 }
 const m=url.pathname.match(/^\/api\/jobs\/([a-f\d-]{36})(\/video)?$/);
 if(m&&req.method==='GET'){const remote=jobs.get(m[1]);if(!remote)return json(res,404,{error:'Job not found. Jobs are kept for this preview session only.'});const r=await call('/jobs/'+remote+(m[2]||''));if(!r.ok)return json(res,502,{error:'The worker could not return this job.'});if(m[2]){if(!r.headers.get('content-type')?.startsWith('video/mp4'))return json(res,502,{error:'The worker did not return MP4 video.'});res.writeHead(200,{'Content-Type':'video/mp4','Cache-Control':'no-store'});for await(const chunk of r.body)res.write(chunk);return res.end()}const j=await r.json();if(!['queued','running','completed','failed'].includes(j.status))return json(res,502,{error:'Invalid worker job state.'});return json(res,200,{id:m[1],status:j.status,...(j.status==='failed'?{error:'The lip-sync render failed. Check worker logs.'}:{})})}
 if(req.method!=='GET')return json(res,405,{error:'Method not allowed.'});
 const path=resolve(root,'.'+decodeURIComponent(url.pathname==='/'?'/index.html':url.pathname));if(!path.startsWith(root.endsWith(sep)?root:root+sep))return json(res,404,{error:'Not found.'});const info=await stat(path).catch(()=>null);if(!info?.isFile()||!types[extname(path)])return json(res,404,{error:'Not found.'});res.writeHead(200,{'Content-Type':types[extname(path)],'Cache-Control':'no-cache'});res.end(await readFile(path));
 }catch(e){if(!res.headersSent)json(res,502,{error:'The preview could not complete this request.'});else res.destroy()}});
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){const port=Number(process.env.PORT)||4270,bind=process.env.HOST||'127.0.0.1';const server=createServer();server.listen(port,bind,()=>console.log(`MagTalk.ai preview: http://${bind}:${port}/`))}
