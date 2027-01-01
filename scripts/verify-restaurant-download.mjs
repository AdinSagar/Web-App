import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { acceptedRestaurantRelease } from '../src/lib/restaurant-release-gate.mjs';

// Verify the exact immutable release asset, not a generic installer redirect.
// Windows security and automated acceptance are independent prerequisites, not
// proven by this hash check. Physical acceptance remains required before live
// restaurant operations. Never change or rebuild the accepted installer bytes.
export async function verifyInstallerBytes(response, release) {
  if (!response.ok || !response.body) throw Error('Restaurant installer download unavailable');
  const hash = createHash('sha256');
  let size = 0, prefix = Buffer.alloc(0);
  for await (const chunk of response.body) {
    const bytes = Buffer.from(chunk);
    size += bytes.length;
    if (size > release.bytes) throw Error('Restaurant installer size mismatch');
    if (prefix.length < 2) prefix = Buffer.concat([prefix, bytes.subarray(0, 2-prefix.length)]);
    hash.update(bytes);
  }
  if (size !== release.bytes || prefix.toString('ascii') !== 'MZ' || hash.digest('hex') !== release.sha256) throw Error('Restaurant installer integrity mismatch');
  return { bytes: size, sha256: release.sha256 };
}
export async function verifyRestaurantDownload(record, fetcher = fetch) {
  if (record === null) return { status: 'HELD' };
  const release = acceptedRestaurantRelease(record);
  if (!release) throw Error('Restaurant release acceptance record is incomplete');
  const response = await fetcher(release.url, { signal: AbortSignal.timeout(180000), redirect: 'follow' });
  return { status: 'VERIFIED_BYTES', ...await verifyInstallerBytes(response, release) };
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const manifest = JSON.parse(await readFile(new URL('../src/lib/restaurant-release.json', import.meta.url), 'utf8'));
  console.log(JSON.stringify(await verifyRestaurantDownload(manifest.release)));
}
