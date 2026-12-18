# Cashier local startup

This release changes startup for existing b8992195 cashiers only. The cashier desktop shortcut opens a readiness screen and then https://localhost:18443. The server accepts that alias only for loopback connections and keeps the existing LAN host and origin checks for waiter terminals.

The dedicated startup updater verifies the complete installer, checks the installed application hash, backs up the affected files, atomically replaces the host-validation module, installs the standard-user launcher, and verifies local HTTPS health. It restores the previous startup files on an update failure. It does not run migrations or change coordinator identity, TLS credentials, printer configuration, shifts, payments or receipts.

The complete previous installer is retained, including the existing waiter payload. A working waiter does not need an update. The restaurant network is still required for waiter communication and existing network printing.

Before updating, save current orders and finish payments. Choose Update application on the existing cashier. Afterward, open FahamPesa POS on the desktop. Old pinned browser shortcuts still use their previous address. Choose Cashier or other staff and use the existing PIN if a new sign-in is requested. Browser drafts at the old origin are retained there and are not migrated by this startup update.

Automated verification is recorded in startup-verification.json and package-evidence.json. No physical power-cut or physical printer test is claimed.

Additional local browser verification used the unchanged released web bundle in a fresh Chromium profile. External requests were blocked and navigator.onLine was forced false. The staff screen rendered, Cashier or other staff opened, and the cashier PIN form sent its request to the local service. Real credential validation and database preservation are covered separately by the Windows acceptance run.
