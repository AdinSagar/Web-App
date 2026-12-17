# FahamPesa 2026.12.17.3

The cashier now tracks shift collections, separates cash from M-Pesa, and keeps handover history. Cashiers start and end their own shifts. A manager or owner PIN is required to correct confirmed collection totals, with a reason and a permanent approval history. Recorded sales, customer receipts and original closed handovers remain intact.

Waiter setup supports owner-authorized recovery of expired or revoked printing access and explicit reconnection to the correct cashier. The saved print journal, cashier printer and kitchen printer assignments are preserved. The approved customer receipt layout is unchanged.

File: `FahamPesaSetup-b8992195.exe`

Source: `b8992195a522ede7518d9d3269acb68698b35d93`

Size: 243,835,392 bytes. SHA-256: `7a91c501d37ac67cc2e77caeee249166927632cf7e76af59f4038b9571299886`.

Use this same installer. Update the existing main cashier to enable shifts and collection corrections. On the waiter computer, connect to the existing cashier and set up the existing printer. Start shift tracking at a handover. Existing sales history remains available.

Validation: 78 focused checks, PostgreSQL shift and approval integration checks, Windows upgrade from schema 032, backup and restore, preserved records, native spooler and TCP printer tests, address repair, and automatic service recovery passed. All 12,168 package files were checked, including 12,166 manifest hashes. No baseline file is missing. The customer printer still needs a physical paper check after installation.

Windows evidence: https://github.com/AdinSagar/fahampesa-business-web/actions/runs/50022171057
