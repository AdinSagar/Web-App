# Installer startup correction

This release changes only the outer Windows installer. Initial folder checks and payload verification run off the UI thread, with separate phase labels, percentage and elapsed time. Existing correct directory permissions are reused. Child exits are saved to a diagnostic log and unsuccessful exits display a visible message.

The embedded package is identical to release 357ff504, including all 12,174 files, printing, waiter code and the existing update script. Validation covers first and repeated interactive launch, visible menu, failure messages, log persistence, checksum rejection and permission preservation. The customer PC has not been tested remotely.

## Included previous cashier printing correction

The cashier screen already opens through localhost, but its print service still used the saved LAN address. Disabling Wi-Fi therefore prevented USB print jobs from reaching the cashier print service.

This update changes only the installed cashier print supervisor and adds its local connection entry point. The existing agent, receipt renderer, printer destinations, credentials, durable journal, server, database and waiter files remain unchanged. The updater verifies a new authenticated heartbeat before reporting success, with rollback on failure.

Requires installed cashier startup build c76899f8. Update the cashier only. No waiter update or reconnection is needed. Network printers and remote waiter access still require the local network.

Validation: exact installer payload, Windows native print spooler output with network adapters disabled, exact receipt bytes, service recovery, repeat installation without duplicate receipts, saved configuration and records, unchanged waiter LAN PIN endpoint. Physical customer printer output remains a customer-side check.

Installer correction: wait up to 30 seconds for a protected maintenance mutex to close when another Windows account denies access. Keep the same shared lock and its permissions. A SYSTEM-owned restricted mutex reproduces the reported access denial. The exact bundled updater must leave printing files unchanged while blocked and complete once SYSTEM closes the lock. Printing implementation and application files remain unchanged.

Installer verification update: check each shared parent directory once, verify every file hash on a background worker, display file count and current filename, and fail safely after two minutes without verification progress. The printing update script and all three printing modules are unchanged from b071c639. No cashier application, receipt, waiter, data or printer configuration changes.
