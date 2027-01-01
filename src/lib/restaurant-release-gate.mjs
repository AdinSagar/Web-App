// Publication eligibility is separate from onsite operation. The owner approved
// the unsigned exception and deferred extended endurance and packet-loss checks.
export const FROZEN_SOURCE = '54f4fc6e598eade9e62e50f753973e27ce923976';
export const EXPECTED_INSTALLER = Object.freeze({
  version: '2027.01.01.1',
  sha256: 'ffc0c12cc10860a36e2ec042799cb4a10ac8d6a8900755a35205bb46dbb71c1f',
  bytes: 159924224
});
export const REQUIRED_GATES = Object.freeze([
  'postgresIntegration', 'financialOrderPrinterReconciliation', 'windowsHostedCleanInstall',
  'windowsHostedOwnerForm', 'fourPrinterRoutingDatabase', 'printerRecoveryAutomated',
  'cashierTerminalFailoverAutomated', 'oneActiveCashierHandover', 'shiftAndOwnerReconciliation',
  'backupRestoreMigrationFixture', 'automatedSecurityAndUiChecks',
  'installerIntegrityAndWindowsSecurity', 'ownerSetupAndSecureUpdates',
  'productionUpdateKeyPreserved', 'exactCandidateBytesVerified', 'productionBackupVerified',
  'productionBackendDeployed', 'productionAuthorization'
]);
const digest = value => typeof value === 'string' && /^[a-f0-9]{64}$/.test(value) && !/^0+$/.test(value);
const nonempty = value => typeof value === 'string' && value.trim().length > 0 && value.length <= 200;
/** @param {any} record */
export function acceptedRestaurantRelease(record) {
  if (!record || typeof record !== 'object' || record.status !== 'automated-accepted' || record.product !== 'restaurant-pos' || record.sourceCommit !== FROZEN_SOURCE) return null;
  if (record.physicalAcceptance !== 'PENDING' || record.liveOperations !== false) return null;
  if (record.extendedVerification !== 'PENDING' || record.extendedVerificationDeferredByOwner !== true) return null;
  if (record.version !== EXPECTED_INSTALLER.version || record.sha256 !== EXPECTED_INSTALLER.sha256 || record.bytes !== EXPECTED_INSTALLER.bytes || !digest(record.evidenceSha256)) return null;
  const signed = record.authenticodeStatus === 'Valid' && nonempty(record.publisher);
  const approvedUnsigned = record.authenticodeStatus === 'NotSigned' && record.unknownPublisherException === true && (record.publisher === null || record.publisher === undefined);
  if (!signed && !approvedUnsigned) return null;
  if (typeof record.acceptedAt !== 'string' || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?Z$/.test(record.acceptedAt) || !Number.isFinite(Date.parse(record.acceptedAt))) return null;
  if (!record.gates || !REQUIRED_GATES.every(key => Object.hasOwn(record.gates, key) && record.gates[key] === true)) return null;
  const filename = `FahamPesaSetup-${record.version}.exe`;
  const archiveFilename = `FahamPesaRestaurantSetup-${record.version}-${record.sha256.slice(0,12)}.exe`;
  const url = `https://fahampesa.com/downloads/${filename}`;
  const archiveUrl = `https://github.com/AdinSagar/Web-App/releases/download/restaurant-pos-${record.version}/${archiveFilename}`;
  return Object.freeze({version: record.version, sha256: record.sha256, bytes: record.bytes, publisher: signed ? record.publisher.trim() : null, authenticodeStatus: record.authenticodeStatus, physicalAcceptance: 'PENDING', extendedVerification:'PENDING', liveOperations:false, filename, url, archiveFilename, archiveUrl});
}
