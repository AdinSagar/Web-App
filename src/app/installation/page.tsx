'use client'

import { useState } from 'react'
import { Download, Monitor, ShieldCheck } from 'lucide-react'
import { DownloadModal } from '@/components/DownloadModal'
import Footer from '@/components/footer'
import PublicHeader from '@/components/public-header'
import { BUSINESS_INSTALL_URL } from '@/lib/business-app'

export default function InstallationPage() {
  const [downloadModalOpen, setDownloadModalOpen] = useState(false)
  return <div className="min-h-screen bg-[#f8f8f9] font-dm-sans">
    <DownloadModal open={downloadModalOpen} onOpenChange={setDownloadModalOpen} />
    <PublicHeader onOpenDownload={() => setDownloadModalOpen(true)} />
    <main id="main-content" className="max-w-4xl mx-auto px-5 pt-32 pb-12 sm:pb-20 text-[#001031]">
      <section className="text-center">
        <Monitor className="mx-auto mb-4 text-[#ff6b00]" size={36}/>
        <p className="text-sm font-semibold tracking-wider mb-3">FAHAMPESA WINDOWS OFFLINE</p>
        <h1 className="font-archivo text-3xl sm:text-5xl font-semibold mb-5">Your restaurant. Connected locally.</h1>
        <p className="text-lg text-[#64748b] mb-7">One Windows installer for your cashier, waiters, managers and owner. Connect each terminal to the main cashier over the restaurant network.</p>
        <a href={BUSINESS_INSTALL_URL} download className="inline-flex items-center gap-2 bg-[#ff6b00] hover:bg-[#e65f00] text-white px-7 py-4 rounded-xl font-semibold"><Download size={20}/>Download FahamPesa for Windows</a>
        <p className="text-sm text-[#64748b] mt-4">Windows 10/11 x64 · 243.4 MB · Version 2026.12.16.2 · Build 93570caa</p>
        <p className="mt-3 text-sm font-semibold">Receipt and order update: update the main cashier first, then update waiter printing with this same installer. New cashier receipts and waiter bills include your saved phone and M-Pesa details. Both screens include Clear / New order. Saved unpaid orders remain in Open Orders.</p>
        <p className="mt-3 text-sm">Existing print jobs no longer block setup. They are preserved for review in Settings, Printers. Unfinished old jobs do not print automatically.</p>
        <p className="mt-3 text-sm">Previous setup stopped during database initialization? Close the old setup and run this replacement. It safely recovers an empty failed setup while preserving your saved account details. No PowerShell commands or folder deletion are needed.</p>
      </section>
      <section className="bg-white border border-gray-100 rounded-2xl p-6 sm:p-8 mt-6"><h2 className="text-2xl font-semibold mb-3">Update both computers once</h2><ol className="list-decimal pl-6 space-y-3"><li>Finish service and close FahamPesa screens on all terminals. Run this installer on the existing main cashier. Choose Update application and wait for completion.</li><li>Run the same installer on the waiter computer. Choose Connect to existing cashier, reuse its saved connection, select the existing waiter printer, and choose Set up waiter printer. Keep the printer in receipt mode.</li><li>Reopen FahamPesa. If the old screen remains, wait a few seconds, close every FahamPesa window on that computer and open it again to activate the downloaded screen update. The owner saves the restaurant phone under Settings, Business, and the M-Pesa Paybill or Till under Payment settings. Add the account instructions when needed.</li><li>Print a new unpaid bill and a new payment receipt. Confirm your phone and payment details on both. Older saved receipts retain their original details.</li></ol><p className="mt-4">Clear / New order resets the waiter or cashier screen. It preserves unpaid orders in Open Orders and keeps payment history. Cancelling food still requires approval. This update also removes repeated sales-history and sync-queue reads from order screen rendering.</p></section>
      <section className="bg-white border border-gray-100 rounded-2xl p-6 sm:p-8 mt-6"><h2 className="text-2xl font-semibold mb-3">USB printer beside the waiter</h2><p className="mb-4">Open this installer on the waiter computer. Choose Connect to existing cashier. Setup reuses the trusted FahamPesa desktop connection when available. Select the Windows printer connected to this computer and enter the local owner password once. Select Set up waiter printer. This assigns waiter bills to this computer. Cashier receipts and kitchen assignments stay as configured.</p><p className="mb-4">Open FahamPesa Settings, then Test waiter printer. Confirm paper comes from the waiter printer. Select the exact installed queue name. A dual label and receipt printer must use receipt mode for ESC/POS output.</p><p>Windows spooler routing, saved authorization and automatic print service recovery are tested for this installer. Physical paper output still needs confirmation on your printer.</p></section>
      <section className="bg-white border border-gray-100 rounded-2xl p-6 sm:p-8 mt-6"><h2 className="text-2xl font-semibold mb-3">When power returns</h2><p className="mb-4">After Windows starts and the restaurant network returns, the waiter printing service starts automatically and reconnects to the cashier. Staff reopen FahamPesa and sign in with their existing PINs. Normal restart recovery does not require owner sign-in.</p><p>Saved orders and the print journal remain on disk. Jobs with uncertain paper output stay for review instead of automatically printing twice. Check the paper before requesting a labelled reprint. An interrupted action which was never saved needs review. Software does not turn on a powered-off computer or router, or prevent hardware damage from power loss.</p></section>
      <section className="bg-white border border-gray-100 rounded-2xl p-6 sm:p-8 mt-10">
        <h2 className="text-2xl font-semibold mb-3">Repair an existing cashier connection</h2>
        <p className="mb-5">Close all sales screens. Run this installer on the main cashier and choose Repair cashier connection. Select the detected restaurant network and wait for the verified address and connection code. Run the installer again and choose Update application. On each waiter, use the same installer, choose Connect to existing cashier, and enter the repaired address and code. Saved server orders, staff accounts and printer assignments are preserved. No USB or router password is needed for this repair.</p>
        <p className="mb-5 text-sm">The repair uses the current Windows address. Future address changes require another repair and waiter reconnection. Browser drafts at an old address remain there and are not migrated. Ask your network administrator to reserve the cashier address for long-term stability.</p>
        <h2 className="text-2xl font-semibold mb-5">Installation steps</h2><p className="mb-5"><a href="/downloads/FahamPesa-Windows-Setup-Guide.txt" download className="underline">Download the team setup guide</a></p>
        <ol className="list-decimal pl-6 space-y-4 text-[#475569]">
          <li>Connect the main cashier to your restaurant network and internet. Close other sales screens.</li>
          <li>Download and open FahamPesaSetup.exe. Approve the Windows administrator prompt. On the first computer, choose Set up the main cashier. Required software is included.</li>
          <li>Enter your restaurant owner email and password, then select Continue. The cashier address is detected automatically. Printer and connection options are optional.</li>
          <li>Confirm this is the main cashier and click Install FahamPesa. After setup, choose Owner access with the same password, then open Staff, then Add Staff to create cashiers, waiters and managers.</li>
          <li>Before connecting other computers, reserve the cashier and printer addresses in your router. On every other computer, run the same installer and choose Connect to existing cashier. Enter the address and 16 character code shown in the main cashier desktop folder, FahamPesa Waiter Setup, START-HERE.txt.</li>
          <li>Open the FahamPesa POS desktop shortcut. The owner opens Staff, selects Add Staff, enters the employee name, chooses the role and sets a private PIN. Wait for the ready-to-sign-in confirmation. If login setup is incomplete, finish Set PIN for the existing employee. Test all printers from Settings. From Current Order, tap Print Bill beside Send to Kitchen. It prints an UNPAID bill with M-Pesa cashier instructions. Open Orders and Kitchen also support bill printing. The assigned cashier printer prints automatically after payment. Use Print Receipt for a requested copy. Complete the equipment checks below before serving customers.</li>
        </ol>
        <p className="mt-6 text-sm text-[#64748b]">Initial sign-in needs internet and an existing owner account. This installer supports one active branch per account and one cashier host. Close previous sales screens during setup. Existing supported cashier installations receive an update with a database backup and preserved printer settings. This release is unsigned, so Windows might display a publisher warning.</p>
      </section>
      <section className="bg-white border border-gray-100 rounded-2xl p-6 sm:p-8 mt-6"><h2 className="text-2xl font-semibold mb-3">Secure cancellation approval</h2><p className="text-[#475569]">Cashiers collect payments and print receipts. Waiters and cashiers request cancellations with a reason. Authorized managers use their existing four digit Staff PIN to approve cancellations. No separate manager approval PIN is required. Owners retain their own approval PIN under Settings. Approved changes keep an audit history and send cancellation tickets to the kitchen for submitted items. These controls also work during internet outages.</p><h3 className="font-semibold mt-5 mb-2">Updating an existing cashier</h3><p className="text-[#475569]">Finish service and close all sales screens. Run this installer on the cashier, choose Update application, approve the update and wait for completion. If the cashier address changed, use Repair cashier connection first. Your orders, printer assignments, existing local owner password and local identity are preserved. Reopen the cashier and waiter screens after the update.</p></section>
      <section className="grid sm:grid-cols-2 gap-5 mt-6">
        <article className="bg-white border border-gray-100 rounded-2xl p-6"><h2 className="text-xl font-semibold mb-3">During an internet outage</h2><p className="text-[#475569]">Supported restaurant orders and payments continue through the cashier computer over the local network. Synchronization resumes automatically when internet access returns. Keep the cashier computer and router powered on.</p></article>
        <article className="bg-white border border-gray-100 rounded-2xl p-6"><h2 className="text-xl font-semibold mb-3">Equipment requirements</h2><p className="text-[#475569]">Windows 10/11 x64, 4 to 8 GB RAM, 128 GB SSD, administrator access for installation, a shared private network and 80mm ESC/POS USB or Ethernet printers. Exact printer models require physical acceptance.</p></article>
      </section>
      <section className="bg-[#001031] text-white rounded-2xl p-6 sm:p-8 mt-6">
        <h2 className="text-xl font-semibold flex items-center gap-2 mb-3"><ShieldCheck size={22}/>Verify your download</h2>
        <p className="text-sm text-slate-300 mb-3">The downloaded EXE must match this SHA-256 checksum. The installer verifies its bundled files automatically.</p>
        <code className="block break-all text-xs sm:text-sm">9de80fc6f92f893793596b6c826ad76ad296a45c75da8fcaa27427b53af1a16e</code>
        <a href="/downloads/SHA256SUMS.txt" className="inline-block underline mt-4">Download checksum</a>
        <p className="text-sm text-slate-300 mt-4">Before service, test a new order, additional items, a cancellation, partial and final payments, printer disconnection, internet loss and a Windows restart on your actual equipment. Keep the cashier and router powered on. Reinstalling never authorizes deleting existing sales.</p>
      </section>
    </main>
    <Footer />
  </div>
}

