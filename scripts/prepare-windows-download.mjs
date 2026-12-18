import { createHash } from 'node:crypto';
import { mkdir, writeFile, rename, readFile, readdir, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

export const archiveName = 'FahamPesaSetup-f1606edb.exe';
export const expectedSha256 = '269d231b229b7fcad41359673a50b1927f57e558d21c283e6c0cb27fe0b65659';
export const source = `https://github.com/AdinSagar/Web-App/releases/download/windows-printing-f1606edb/FahamPesaSetup-f1606edb.exe`;
export function verifyArchive(bytes) {
  if (bytes.length !== 243854848 || createHash('sha256').update(bytes).digest('hex') !== expectedSha256) {
    throw new Error('Windows package integrity verification failed');
  }
}
export async function prepareDownload() {
  const directory = new URL('../public/downloads/', import.meta.url);
  await mkdir(directory, { recursive: true });
  const target = new URL(archiveName, directory);
  let bytes;
  try { bytes = await readFile(target); verifyArchive(bytes); }
  catch {
    const response = await fetch(source, { signal: AbortSignal.timeout(120000) });
    if (!response.ok) throw new Error(`Windows package download failed: ${response.status}`);
    bytes = Buffer.from(await response.arrayBuffer());
    verifyArchive(bytes);
    const temporary = new URL(`${archiveName}.tmp`, directory);
    await writeFile(temporary, bytes);
    await rename(temporary, target);
  }
  for (const name of await readdir(directory)) {
    if (/^FahamPesaSetup.*\.exe$/i.test(name) && name !== archiveName) await rm(new URL(name, directory));
  }
  await writeFile(new URL('SHA256SUMS.txt', directory), `${expectedSha256}  ${archiveName}\n`);
  console.log(`Verified Windows download: ${bytes.length} bytes, SHA-256 ${expectedSha256}`);
}
if (process.argv[1] === fileURLToPath(import.meta.url)) await prepareDownload();



