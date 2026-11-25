import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {createCanvas,loadImage} from '@napi-rs/canvas';
import {expansionDrafts,expansionMaskIndex} from './public/expansion-data.mjs';
const root=path.dirname(fileURLToPath(import.meta.url)),asset=src=>path.join(root,'public',src),hash=bytes=>createHash('sha256').update(bytes).digest('hex');
const revisions=JSON.parse(await fs.readFile(new URL('./qa-fixtures/batch-006-header-mask-revisions.json',import.meta.url),'utf8'));
test('dense braids and gloved fingers remain opaque beneath native titles while original photos and masks stay preserved',async()=>{
 assert.deepEqual(revisions.repairs.map(r=>r.id),['n151','n157']);
 for(const r of revisions.repairs){
  const d=expansionDrafts.find(d=>d.id===r.id);assert.equal(d.photo,r.photoSrc);assert.equal(expansionMaskIndex[d.photo].maskSrc,r.maskSrc,'the current source must resolve to its repaired silhouette');
  assert.equal(hash(await fs.readFile(asset(d.photo))),r.sourceSha256);assert.equal(hash(await fs.readFile(asset(r.previousMaskSrc))),r.previousMaskSha256);assert.equal(hash(await fs.readFile(asset(r.previousMaskSrc.replace(/\.png$/,'.json')))),r.previousSidecarSha256);assert.equal(hash(await fs.readFile(asset(r.maskSrc))),r.maskSha256);
  async function alpha(src){const image=await loadImage(asset(src)),c=createCanvas(image.width,image.height),ctx=c.getContext('2d');ctx.drawImage(image,0,0);const bytes=ctx.getImageData(0,0,c.width,c.height).data;return point=>bytes[(point[1]*c.width+point[0])*4+3]}
  const oldAlpha=await alpha(r.previousMaskSrc),fixedAlpha=await alpha(r.maskSrc);let newlyProtected=0,background=0;
  for(const [name,p]of Object.entries(r.probes)){assert.equal(oldAlpha(p.point),p.previousAlpha,r.id+' original '+name);assert.equal(fixedAlpha(p.point),p.expectedAlpha,r.id+' repaired '+name);if(p.expectedAlpha===255&&p.previousAlpha<250)newlyProtected++;if(p.expectedAlpha===0)background++}
  assert.ok(newlyProtected>=2&&background>=1,'protect actual previously missed human edges without filling adjacent scenery');
 }
});
