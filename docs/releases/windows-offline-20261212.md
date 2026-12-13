# Guided Windows installer publication

The website replaces the technical ZIP with a single unsigned Windows EXE.
Every restaurant owner uses the same installer and signs into their own account.
Current scope: one active branch per business, one cashier host and LAN waiter terminals.
No certificate purchase, terminal commands or manual dependency installation is required.
Windows administrator and unknown-publisher prompts remain possible.

Source: AdinSagar/fahampesa-business-web, cb7922221e55f2c43ce99ae9a3e8a3ca8c51cdc8.
Both jobs passed: https://github.com/AdinSagar/fahampesa-business-web/actions/runs/49063462881.
947 regression tests passed, one platform test skipped. 54 real PostgreSQL workflow tests
passed. Windows guided sign-in, interrupted setup/resume, account import, local persistence,
service/database restart and real cloud catch-up passed. No physical paper output was tested.

Public release: https://github.com/AdinSagar/Web-App/releases/tag/windows-setup-cb792222.
Website file: /downloads/FahamPesaSetup-cb792222.exe.
Download filename: FahamPesaSetup.exe. Size: 243249152 bytes.
SHA256: 90cdf28e0d4b508692aa66cfd8f48dcd547d113092870d3e62c3715252d45744.
The website verifies size and SHA256 during build. A mismatch stops publication.
Older ZIP URLs redirect to the EXE. Existing local installations are not overwritten.

The dedicated restaurant integration API uses the existing production account database.
Its migrations were tested against a restored consistent snapshot of all 112 tables,
preserving all original column values and rows. Production owner account routing and
schema compatibility were verified using an isolated release test account. Cloud subscription
renewals remain authoritative and refresh locally. Active local print services renew leases.

Remaining acceptance: actual Windows 10/11 POS terminals, Ethernet/USB paper output,
printer failure states, physical network interruption and complete Windows power restart.
The website build retains the repository's existing global lint/type-check configuration.
The page build and 28 website regression tests are checked separately.
