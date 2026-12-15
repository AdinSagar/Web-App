# FahamPesa printing acceptance candidate

Version 2026.12.15.1, build 06186be9db0e07461a655bcf2b9b87b472e9ed99.

For the installation team's physical hardware acceptance. This is not a claim of production readiness. The normal website installer remains unchanged pending physical approval.

The installer replaces scripted USB printing with native Windows spooler calls, starts the background print station when optional printer setup is skipped, and supports printer selection and role assignment in Settings. Existing cashier updates preserve data, printer assignments and the durable print journal.

Verified on hosted Windows:
- 36 printing regressions passed with zero skipped tests.
- The exact downloaded EXE passed package verification and installation, transactions, print service, service/database restart, backup/restore, stopped-service recovery and data checks.
- Its native helper detected an installed Windows queue and delivered exact RAW bytes under LOCAL SERVICE with restricted script policy and no PowerShell on PATH. The destination was a virtual file port, not physical paper.
- Guided setup with no printer selections started the station. Settings API assignment and a waiter bill worked with WAN blocked.
- Existing-installation upgrade checks passed without losing customer fixture records or printer settings.

Evidence: https://github.com/AdinSagar/fahampesa-business-web/actions/runs/49641725839 and https://github.com/AdinSagar/fahampesa-business-web/actions/runs/49642020853 . These source test logs require repository access. The attached installer and checklist download without GitHub login.

Physical USB and Ethernet paper output, paper-out/reconnection, full offline Windows reboot and controlled power interruption remain NOT EXECUTED. No 24-hour reliability result is claimed. Complete the attached checklist before customer service.

SHA-256: 486e04134df795c8d331c0c13e894131e4c2254896af9564b40a256e94565101
Size: 243406336 bytes.

Run on the existing cashier and choose Update application. Do not uninstall or create a new cashier. Close both terminals' sales screens during the update. Reopen Settings and test each assigned printer.
