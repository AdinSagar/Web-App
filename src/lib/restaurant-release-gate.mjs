// Publication metadata only. It is populated by the authorized release operator
// after independent Windows integrity, hardware and database acceptance.
// The owner accepts NotSigned for this release only; never accept an invalid signature.
export const FROZEN_SOURCE = '9904713aff166081d4ae5c12b5273b429c8c0d28';
export const REQUIRED_GATES = Object.freeze([
  'postgresIntegration', 'financialOrderPrinterReconciliation', 'fourHourEndurance',
  'threeKernelLossProfiles', 'windows10CleanInstall', 'windows11CleanInstall',
  'physicalTwoCashiersThreeWaitersFourPrinters', 'printerDiscoveryAndRecovery',
  'cashierTerminalFailover', 'oneActiveCashierHandover',
  'shiftAndOwnerReconciliation', 'customerBackupAndMigration',
  'securityPerformanceUiAudit', 'installerIntegrityAndWindowsSecurity',
  'ownerSetupAndSecureUpdates', 'exactDownloadVerified', 'productionAuthorization'
]);
const digest = value => typeof value === 'string' && /^[a-f0-9]{64}$/.test(value) && !/^0+$/.test(value);
const nonempty = value => typeof value === 'string' && value.trim().length > 0 && value.length <= 200;
/** @param {any} record */
export function acceptedRestaurantRelease(record) {
  if (!record || typeof record !== 'object' || record.status !== 'accepted' || record.product !== 'restaurant-pos' || record.sourceCommit !== FROZEN_SOURCE) return null;
  if (typeof record.version !== 'string' || !/^20\d{2}\.(0[1-9]|1[0-2])\.(0[1-9]|[12]\d|3[01])\.[1-9]\d?$/.test(record.version)) return null;
  const [year, month, day, revision] = record.version.split('.').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day || year * 1000000 + month * 10000 + day * 100 + revision <= 2026122405) return null;
  if (!digest(record.sha256) || !digest(record.evidenceSha256) || !Number.isSafeInteger(record.bytes) || record.bytes < 2) return null;
  const signed = record.authenticodeStatus === 'Valid' && nonempty(record.publisher);
  const approvedUnsigned = record.authenticodeStatus === 'NotSigned' && record.unknownPublisherException === true && (record.publisher === null || record.publisher === undefined);
  if (!signed && !approvedUnsigned) return null;
  if (typeof record.acceptedAt !== 'string' || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?Z$/.test(record.acceptedAt) || !Number.isFinite(Date.parse(record.acceptedAt))) return null;
  if (!record.gates || !REQUIRED_GATES.every(key => Object.hasOwn(record.gates, key) && record.gates[key] === true)) return null;
  const filename = `FahamPesaRestaurantSetup-${record.version}-${record.sha256.slice(0,12)}.exe`;
  const url = `https://github.com/AdinSagar/Web-App/releases/download/restaurant-pos-${record.version}/${filename}`;
  return Object.freeze({ version: record.version, sha256: record.sha256, bytes: record.bytes, publisher: signed ? record.publisher.trim() : null, authenticodeStatus: record.authenticodeStatus, filename, url });
}
