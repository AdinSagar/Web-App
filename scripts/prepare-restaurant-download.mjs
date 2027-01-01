import { createHash, randomUUID } from 'node:crypto';
import { createReadStream, createWriteStream } from 'node:fs';
import { chmod, mkdir, readFile, rename, rm, stat } from 'node:fs/promises';
import { pipeline } from 'node:stream/promises';
import { Readable, Transform } from 'node:stream';
import { createInflateRaw } from 'node:zlib';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { acceptedRestaurantRelease } from '../src/lib/restaurant-release-gate.mjs';

// Immutable GitHub artifact 18385783624. Extract only the tested EXE byte range
// after verifying the entire ZIP digest. Never unpack arbitrary archive paths.
export const ARTIFACT = Object.freeze({bytes:159255791, sha256:'2d78e3fd6ae1ab5f85149d5aae1e543aac3a262e6cdd63a69697c6740b7d132a', dataOffset:494, compressedBytes:159254394});
const CLOUD = 'https://restaurant-installation-api-production.up.railway.app';

export async function verifyStream(stream, expected, output, executable=false) {
  const hash=createHash('sha256'); let size=0,prefix=Buffer.alloc(0);
  const guard=new Transform({transform(chunk,_encoding,done){
    const bytes=Buffer.from(chunk); size+=bytes.length;
    if(size>expected.bytes)return done(Error('Restaurant download exceeds verified size'));
    if(prefix.length<2)prefix=Buffer.concat([prefix,bytes.subarray(0,2-prefix.length)]);
    hash.update(bytes);done(null,bytes);
  }});
  const sink=output?createWriteStream(output,{flags:'wx',mode:0o600}):new Transform({transform(_chunk,_encoding,done){done();}});
  try {
    await pipeline(stream,guard,sink);
    if(size!==expected.bytes||hash.digest('hex')!==expected.sha256||(executable&&prefix.toString('ascii')!=='MZ'))throw Error('Restaurant download integrity mismatch');
    return {bytes:size,sha256:expected.sha256};
  } catch(error) { if(output)await rm(output,{force:true});throw error; }
}
export async function extractVerifiedArtifact(zipPath,target,release) {
  await verifyStream(createReadStream(zipPath),ARTIFACT);
  const offset=ARTIFACT.dataOffset, end=offset+ARTIFACT.compressedBytes-1;
  const source=createReadStream(zipPath,{start:offset,end});
  const inflate=createInflateRaw();
  source.on('error',error=>inflate.destroy(error));
  source.pipe(inflate);
  return await verifyStream(inflate,release,target,true);
}
async function download(fetcher,url,redirect) {
  // Do not print the transient transfer URL or include it in thrown errors.
  let response;
  try { response=await fetcher(url,{signal:AbortSignal.timeout(180000),redirect}); }
  catch { throw Error('Restaurant download request failed'); }
  if(!response.ok||!response.body)throw Error('Restaurant download unavailable: HTTP '+response.status);
  return Readable.fromWeb(response.body);
}
export async function verifyBackend(fetcher=fetch) {
  const get=async path=>fetcher(CLOUD+path,{signal:AbortSignal.timeout(15000),redirect:'error',cache:'no-store'});
  const health=await get('/health');if(!health.ok)throw Error('Restaurant backend health failed');
  const h=await health.json();if(h.status!=='ok'||h.database!=='connected'||h.service!=='fahampesa-business-api')throw Error('Restaurant backend database unavailable');
  const runtime=await get('/api/v1/runtime');if(!runtime.ok||(await runtime.json()).mode!=='CLOUD')throw Error('Restaurant cloud runtime unavailable');
  const auth=await get('/api/v1/restaurant-devices/readiness');if(![401,403].includes(auth.status))throw Error('Restaurant owner authorization boundary unavailable');
  const root=await get('/');if(!root.ok||!(/app\.bundle\.[a-z0-9]+\.js/.test(await root.text())))throw Error('Restaurant POS workspace unavailable');
  console.log('Restaurant backend live checks: database connected, CLOUD runtime, protected owner endpoint, web workspace available');
}
export async function prepareRestaurantDownload(record,{directory,fetcher=fetch,transferUrl=process.env.RESTAURANT_INSTALLER_TRANSFER_URL,checkBackend=true}={}) {
  if(record===null)return {status:'HELD'};
  const release=acceptedRestaurantRelease(record);if(!release)throw Error('Incomplete Restaurant acceptance record');
  if(checkBackend)await verifyBackend(fetcher);
  directory??=fileURLToPath(new URL('../public/downloads/',import.meta.url));
  await mkdir(directory,{recursive:true});
  const target=join(directory,release.filename);
  try {await stat(target);await verifyStream(createReadStream(target),release,undefined,true);return {status:'VERIFIED',source:'existing',bytes:release.bytes,sha256:release.sha256};}
  catch(error){if(error.code!=='ENOENT')throw error;}
  const temp=join(directory,'.restaurant-'+randomUUID()+'.tmp'),zip=temp+'.zip';
  let source;
  try {
    // Durable GitHub release first. The prior public origin also supports rebuilds.
    for(const url of [release.archiveUrl,release.url]){
      try { const stream=await download(fetcher,url,url===release.url?'error':'follow');await verifyStream(stream,release,temp,true);source=url===release.archiveUrl?'archived-release':'published-origin';break; }
      catch { await rm(temp,{force:true}); }
    }
    if(!source){
      if(!transferUrl)throw Error('Restaurant release asset unavailable and no authorized transfer configured');
      const u=new URL(transferUrl);if(u.protocol!=='https:'||u.hostname!=='sdmntprcentralus.oaiusercontent.com'||u.username||u.password||!u.searchParams.has('sig'))throw Error('Invalid Restaurant transfer origin');
      await verifyStream(await download(fetcher,transferUrl,'error'),ARTIFACT,zip);
      await extractVerifiedArtifact(zip,temp,release);source='verified-original-artifact';
    }
    await rename(temp,target);
    await chmod(target,0o644);
    return {status:'VERIFIED',source,bytes:release.bytes,sha256:release.sha256};
  }finally{await rm(temp,{force:true});await rm(zip,{force:true});}
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
  try {const manifest=JSON.parse(await readFile(new URL('../src/lib/restaurant-release.json',import.meta.url),'utf8'));console.log(JSON.stringify(await prepareRestaurantDownload(manifest.release)));}
  catch(error){console.error('Restaurant publication build blocked: '+error.message);process.exitCode=1;}
}
