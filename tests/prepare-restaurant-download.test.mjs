import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { mkdtemp,rm,readFile,stat } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { Readable } from 'node:stream';
import { FROZEN_SOURCE,EXPECTED_INSTALLER,REQUIRED_GATES,acceptedRestaurantRelease } from '../src/lib/restaurant-release-gate.mjs';
import { verifyStream,prepareRestaurantDownload,verifyBackend,extractVerifiedArtifact } from '../scripts/prepare-restaurant-download.mjs';
const record=()=>({status:'automated-accepted',product:'restaurant-pos',sourceCommit:FROZEN_SOURCE,...EXPECTED_INSTALLER,physicalAcceptance:'PENDING',liveOperations:false,extendedVerification:'PENDING',extendedVerificationDeferredByOwner:true,evidenceSha256:'a'.repeat(64),publisher:null,authenticodeStatus:'NotSigned',unknownPublisherException:true,acceptedAt:'2027-01-01T07:01:48Z',gates:Object.fromEntries(REQUIRED_GATES.map(k=>[k,true]))});
test('release gate only defers extended checks under explicit approval and requires physical acceptance before operations',()=>{
 assert.ok(acceptedRestaurantRelease(record()));for(const p of [{extendedVerificationDeferredByOwner:false},{extendedVerification:'PASSED'},{liveOperations:true},{physicalAcceptance:'PASSED'},{authenticodeStatus:'HashMismatch'},{unknownPublisherException:false},{sourceCommit:'b'.repeat(40)}])assert.equal(acceptedRestaurantRelease({...record(),...p}),null);
 for(const key of REQUIRED_GATES){const r=record();r.gates[key]=false;assert.equal(acceptedRestaurantRelease(r),null);}
});
test('hash and executable marker are checked before a file becomes available',async t=>{
 const dir=await mkdtemp(join(tmpdir(),'fp-release-test-'));t.after(()=>rm(dir,{recursive:true,force:true}));const bytes=Buffer.from('MZ synthetic');const expected={bytes:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex')};const target=join(dir,'fixture.exe');await verifyStream(Readable.from([bytes]),expected,target,true);assert.deepEqual(await readFile(target),bytes);
 const bad=join(dir,'bad.exe');await assert.rejects(()=>verifyStream(Readable.from([Buffer.from('XX synthetic')]),expected,bad,true),/integrity/);await assert.rejects(()=>stat(bad),{code:'ENOENT'});
});
test('null manifest performs no network access',async()=>assert.deepEqual(await prepareRestaurantDownload(null,{fetcher:()=>assert.fail('network')}),{status:'HELD'}));
test('backend verifies actual endpoints and protected setup without writes',async()=>{const paths=[];const f=async url=>{const p=new URL(url).pathname;paths.push(p);return p==='/health'?Response.json({status:'ok',database:'connected',service:'fahampesa-business-api'}):p==='/api/v1/runtime'?Response.json({mode:'CLOUD'}):p==='/api/v1/restaurant-devices/readiness'?new Response('',{status:401}):new Response('<script src="/app.bundle.123abc.js"></script>');};await verifyBackend(f);assert.deepEqual(paths,['/health','/api/v1/runtime','/api/v1/restaurant-devices/readiness','/']);await assert.rejects(()=>verifyBackend(async()=>Response.json({status:'ok',database:'disconnected'})),/database/);});
test('extract exact real Windows artifact with no executable rebuild',{skip:!process.env.RESTAURANT_LOCAL_ZIP},async t=>{const dir=await mkdtemp(join(tmpdir(),'fp-real-'));t.after(()=>rm(dir,{recursive:true,force:true}));const target=join(dir,'installer.exe');const r=await extractVerifiedArtifact(process.env.RESTAURANT_LOCAL_ZIP,target,EXPECTED_INSTALLER);assert.deepEqual(r,{bytes:EXPECTED_INSTALLER.bytes,sha256:EXPECTED_INSTALLER.sha256});});
