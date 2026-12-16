# FahamPesa Windows restaurant update

This installer adds saved restaurant phone and M-Pesa Paybill or Till details to new automatic cashier receipts and unpaid waiter bills. Partial-payment receipts include the same details. Reprints retain the original document snapshot.

Both cashier and waiter screens have a Clear / New order button. It resets the selected screen while preserving unpaid orders in Open Orders. It does not cancel food, delete sales, or bypass cancellation approval.

The order screen no longer reads all sales history and three sync-queue status lists during each render. Local business receipt settings now save through the cashier service with owner authorization.

Update the existing main cashier first using Update application. Then use the same installer on the waiter computer, choose Connect to existing cashier and update the waiter print station. Keep existing records and printer assignments. Dual label/receipt printers need receipt mode for ESC/POS output.

After updating, the owner saves the phone under Settings > Business and Paybill/Till under Payment settings. Print a new waiter bill and a new cashier receipt to check the actual paper.

Normal Windows service recovery retains saved printing authorization and does not require another owner login. Physical power-cut, hardware durability and physical paper output require on-site verification.
