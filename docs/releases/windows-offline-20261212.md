# Waiter bill Windows installer publication

Source: AdinSagar/fahampesa-business-web, 6c2ee505fdb5940cf0a5806b5fd840efc7e5daf1.
Verification: https://github.com/AdinSagar/fahampesa-business-web/actions/runs/49070739016.

This release adds a dedicated WAITER printer assignment and one-tap Print bill actions
in Open Orders and Kitchen. Bills show UNPAID, prices, prior collections and amount due.
They do not record payment. Kitchen tickets remain separate and price-free. The cashier
retains payment receipt printing and reprinting. Waiters only access their own orders.

Bill requests persist their retry identity. Unchanged bills reuse the original queued job,
including after lost responses. Changed order contents or balances produce a new snapshot.
Printing and payment calculation use the same database order lock. Printer outcomes remain
subject to the existing persistent queue, safe retries and uncertain-outcome verification.

A browser acceptance run exposed a queue race during rapid item entry and kitchen submission.
Queue planning, immutable delivery reservations and acknowledgment now use IndexedDB
transactions. Kitchen submissions follow their exact order revision. Later edits preserve
the acknowledged server version and never reuse an earlier request identity.

Validation: 954 regression tests passed, one Windows-only test skipped on Ubuntu.
All 55 real PostgreSQL workflow tests passed, including authenticated Chromium flows,
multiple waiters, concurrent cashier attempts, partial payments and synchronization recovery.
Nine IndexedDB atomicity tests passed, including the two new ordering/acknowledgment cases.
The production web bundle and API TypeScript build passed.
Windows guided owner sign-in, interrupted setup/resume, account import, offline persistence,
database/process restart and real cloud catch-up passed. The installed Windows print task
sent UNPAID ESC/POS bytes to a real loopback TCP receiver during a cloud HTTPS outage.
Repeat taps and print-task restart produced no duplicate bytes. This is transport evidence,
not physical paper output or a full Windows power-cycle test.

Public release: https://github.com/AdinSagar/Web-App/releases/tag/windows-setup-6c2ee505.
Website file: /downloads/FahamPesaSetup-6c2ee505.exe.
Download filename: FahamPesaSetup.exe. Size: 243259392 bytes.
SHA256: aca5b8e79ec308d57ff3351eea7330b7a68437be4b56d1e1aff358d11b4e4472.
The website checks the exact size and hash during build and rejects mismatches.
Older installer URLs redirect to this release.

Every restaurant uses the same unsigned EXE and signs into its own owner account.
Scope: one active branch per business, one cashier host, LAN waiter terminals and dedicated
kitchen, waiter bill and cashier printers. The installer bundles its dependencies.
Use Ethernet for the waiter printer. USB needs a configured Windows print station and driver.
Existing installations from another release are preserved and require a supported migration.
This release does not provide an automatic upgrade for already-installed cashier databases.

Remaining acceptance: physical Windows 10/11 terminals, paper output on the selected printers,
printer failure states, physical LAN interruption and full Windows power restart.
The website build retains the repository's existing global lint/type-check configuration.
Website build and its 28 regression checks are verified separately before publication.
