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
        <p className="text-sm text-[#64748b] mt-4">Windows 10/11 x64 · 243.3 MB · Release 24575ca7 · December 14, 2026</p>
        <p className="mt-3 text-sm">One installer for every terminal. Staff access follows their assigned roles.</p>
      </section>
      <section className="bg-white border border-gray-100 rounded-2xl p-6 sm:p-8 mt-10">
        <h2 className="text-2xl font-semibold mb-5">Installation steps</h2><p className="mb-5"><a href="/downloads/FahamPesa-Windows-Setup-Guide.txt" download className="underline">Download the team setup guide</a></p>
        <ol className="list-decimal pl-6 space-y-4 text-[#475569]">
          <li>Connect the cashier, waiter terminal, kitchen printer and waiter bill printer to the same private network. Reserve the cashier, kitchen and waiter printer addresses in your router.</li>
          <li>Download and open FahamPesaSetup.exe. Approve the Windows administrator prompt. On the first computer, choose Set up the main cashier. Required software is included.</li>
          <li>Sign in with your restaurant owner account. Choose your cashier address, create a local owner password, enter the kitchen and waiter printer IPs and select the cashier receipt printer.</li>
          <li>Click Install cashier. Keep the window open until setup finishes. Your existing restaurant records are imported.</li>
          <li>On every other computer, run the same installer and choose Connect to existing cashier. Enter the address and 16 character code shown in the main cashier desktop folder, FahamPesa Waiter Setup, START-HERE.txt.</li>
          <li>Open the FahamPesa POS desktop shortcut. The owner opens Staff, selects Add Staff, enters the employee name, chooses the role and sets a private PIN. Wait for the ready-to-sign-in confirmation. If login setup is incomplete, finish Set PIN for the existing employee. Test all printers from Settings. From Open Orders or Kitchen, tap Print bill to print an UNPAID bill beside the waiter. After payment, use Print Receipt on the confirmation screen. Complete the equipment checks below before serving customers.</li>
        </ol>
        <p className="mt-6 text-sm text-[#64748b]">Initial sign-in needs internet and an existing owner account. This installer supports one active branch per account and one cashier host. Close previous sales screens during setup. Existing supported cashier installations receive an update with a database backup and preserved printer settings. This release is unsigned, so Windows might display a publisher warning.</p>
      </section>
      <section className="bg-white border border-gray-100 rounded-2xl p-6 sm:p-8 mt-6"><h2 className="text-2xl font-semibold mb-3">Secure cancellation approval</h2><p className="text-[#475569]">Cashiers collect payments and print receipts. Waiters and cashiers request cancellations with a reason. An authorized manager or owner enters an approval PIN before food items or orders are cancelled. Approved changes keep an audit history and send cancellation tickets to the kitchen for submitted items. These controls also work during internet outages.</p><h3 className="font-semibold mt-5 mb-2">Updating an existing cashier</h3><p className="text-[#475569]">Finish service and close all sales screens. Run this installer on the cashier, approve the update and wait for completion. Your orders, printer assignments and local identity are preserved. Reopen the cashier and waiter screens after the update.</p></section>
      <section className="grid sm:grid-cols-2 gap-5 mt-6">
        <article className="bg-white border border-gray-100 rounded-2xl p-6"><h2 className="text-xl font-semibold mb-3">During an internet outage</h2><p className="text-[#475569]">Supported restaurant orders and payments continue through the cashier computer over the local network. Synchronization resumes automatically when internet access returns. Keep the cashier computer and router powered on.</p></article>
        <article className="bg-white border border-gray-100 rounded-2xl p-6"><h2 className="text-xl font-semibold mb-3">Equipment requirements</h2><p className="text-[#475569]">Windows 10/11 x64, 4 to 8 GB RAM, 128 GB SSD, administrator access for installation, a shared private network and 80mm ESC/POS USB or Ethernet printers. Exact printer models require physical acceptance.</p></article>
      </section>
      <section className="bg-[#001031] text-white rounded-2xl p-6 sm:p-8 mt-6">
        <h2 className="text-xl font-semibold flex items-center gap-2 mb-3"><ShieldCheck size={22}/>Verify your download</h2>
        <p className="text-sm text-slate-300 mb-3">The downloaded EXE must match this SHA-256 checksum. The installer verifies its bundled files automatically.</p>
        <code className="block break-all text-xs sm:text-sm">e2a8d401f9845b41a272bf5080f6963058c7ebd2d60328d3da42820d426621c8</code>
        <a href="/downloads/SHA256SUMS.txt" className="inline-block underline mt-4">Download checksum</a>
        <p className="text-sm text-slate-300 mt-4">Before service, test a new order, additional items, a cancellation, partial and final payments, printer disconnection, internet loss and a Windows restart on your actual equipment. Keep the cashier and router powered on. Reinstalling never authorizes deleting existing sales.</p>
      </section>
    </main>
    <Footer />
  </div>
}
