import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {archiveName,expectedSha256,source} from '../scripts/prepare-windows-download.mjs';
test('installation page checksum and all download references match the packaged release',async()=>{
 const page=await readFile(new URL('../src/app/installation/page.tsx',import.meta.url),'utf8');
 const links=await readFile(new URL('../src/lib/business-app.ts',import.meta.url),'utf8');
 const checksums=page.match(/\b[0-9a-f]{64}\b/g);
 assert.deepEqual(checksums,[expectedSha256]);
 assert.ok(links.includes('/downloads/'+archiveName));
 assert.ok(source.endsWith('/'+archiveName));
 assert.ok(page.includes('Build '+archiveName.match(/Setup-([^.]+)/)[1]));
 const modal=await readFile(new URL('../src/components/DownloadModal.tsx',import.meta.url),'utf8');
 const config=await readFile(new URL('../next.config.ts',import.meta.url),'utf8');
 assert.ok(modal.includes("triggerDownload(BUSINESS_INSTALL_URL, '"+archiveName+"')"));
 assert.ok(config.includes('filename="'+archiveName+'"'));
});

