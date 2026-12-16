Adds local USB printing to the existing terminal connection option. Install on the waiter computer. The existing cashier build 06186be9 requires no update for this fix.

The waiter print task starts at Windows startup, reconnects to the existing cashier, retains its authorization and print journal, and resumes without owner sign-in. One local owner sign-in authorizes initial pairing. Only the WAITER printer assignment changes.

Windows validation: 19 checks passed. The final executable payload was exercised against the previously released cashier API, through a native Windows spooler queue running as LOCAL SERVICE. Repeated setup reused the printer identity. Restart and cashier disconnection recovered automatically. Cashier and kitchen assignments were unchanged. Accepted jobs were not sent twice.

The cashier application, web app, and native transport files are byte-identical to build 06186be9. Saved server orders and staff remain on the cashier.

Physical printer output and an actual power cut were not performed on customer hardware. Run one waiter test and confirm paper appears at the waiter printer. Use receipt mode for dual-mode label/receipt printers. Windows and the router must be running before services reconnect.

Source: AdinSagar/fahampesa-business-web commit 785d496a1c18d9d0b46894dcaaae2f65f9626a42.
Windows validation run: https://github.com/AdinSagar/fahampesa-business-web/actions/runs/49760740594.
SHA-256: 9de80fc6f92f893793596b6c826ad76ad296a45c75da8fcaa27427b53af1a16e
