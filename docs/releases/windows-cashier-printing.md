# Cashier local printing update

The cashier screen already opens through localhost, but its print service still used the saved LAN address. Disabling Wi-Fi therefore prevented USB print jobs from reaching the cashier print service.

This update changes only the installed cashier print supervisor and adds its local connection entry point. The existing agent, receipt renderer, printer destinations, credentials, durable journal, server, database and waiter files remain unchanged. The updater verifies a new authenticated heartbeat before reporting success, with rollback on failure.

Requires installed cashier startup build c76899f8. Update the cashier only. No waiter update or reconnection is needed. Network printers and remote waiter access still require the local network.

Validation: exact installer payload, Windows native print spooler output with network adapters disabled, exact receipt bytes, service recovery, repeat installation without duplicate receipts, saved configuration and records, unchanged waiter LAN PIN endpoint. Physical customer printer output remains a customer-side check.
