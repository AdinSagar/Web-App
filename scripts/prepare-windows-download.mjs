import { createHash } from 'node:crypto';
import { mkdir, writeFile, rename, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

export const archiveName = 'FahamPesaSetup-0bf1de16.exe';
export const expectedSha256 = '42b562ca733aed3c1ded3824f098d35da4be345b607398fd4419ba098b02695d';
export const source = `https://github.com/AdinSagar/Web-App/releases/download/windows-setup-0bf1de16/FahamPesaSetup.exe`;
export function verifyArchive(bytes) {
  if (bytes.length !== 243331072 || createHash('sha256').update(bytes).digest('hex') !== expectedSha256) {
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
  await writeFile(new URL('SHA256SUMS.txt', directory), `${expectedSha256}  FahamPesaSetup.exe\n`);
  console.log(`Verified Windows download: ${bytes.length} bytes, SHA-256 ${expectedSha256}`);
}
if (process.argv[1] === fileURLToPath(import.meta.url)) await prepareDownload();
