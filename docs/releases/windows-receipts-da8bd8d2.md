Approved FahamPesa receipt layout update, version 2026.12.17.2.

File: FahamPesaSetup-da8bd8d2.exe
Source: da8bd8d21b66e44e1f9fc6c32f2b8484c5eec70f
SHA-256: d381905862990c1269598f477a3948850981b722ef88645a1b29c6dbbe73c9f8
Size: 243427328 bytes

Waiter guest bills show UNPAID. Cashier receipts preserve payment, change, partial-payment and refund values. Both use centered merchant details, aligned item columns, clear totals and a Powered by FahamPesa footer.

The package retains the published 4b727d1b application and dependencies. The only changed application file is tools/print-agent/agent.mjs. The manifest and launcher are rebuilt to verify the updated payload.

Use Update application on the existing cashier. On the waiter use Connect to existing cashier and Set up waiter printer with the existing connection and printer. Use the same installer on both computers for both layouts. Saved sales, staff, printer assignments and recovery behavior are preserved.

Windows automated printing, reconnection, duplicate prevention and cashier upgrade checks use isolated test machines. Confirm physical paper output on the restaurant printers before service.
