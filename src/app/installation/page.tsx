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
        <p className="text-lg text-[#64748b] mb-7">Download the Windows package for the cashier computer. Connect waiter terminals and kitchen printers over the same local network.</p>
        <a href={BUSINESS_INSTALL_URL} download className="inline-flex items-center gap-2 bg-[#ff6b00] hover:bg-[#e65f00] text-white px-7 py-4 rounded-xl font-semibold"><Download size={20}/>Download Windows Offline ZIP</a>
        <p className="text-sm text-[#64748b] mt-4">Windows 10/11 x64 · 23.3 MB · Release 61eee875 · December 12, 2026</p>
        <p className="mt-3 text-sm">No GitHub account required. Technician setup required.</p>
      </section>
      <section className="bg-white border border-gray-100 rounded-2xl p-6 sm:p-8 mt-10">
        <h2 className="text-2xl font-semibold mb-5">Installation steps</h2>
        <ol className="list-decimal pl-6 space-y-4 text-[#475569]">
          <li>Download and extract the ZIP on the cashier computer. Open <code>tools/windows-pos/README.md</code> inside the extracted folder.</li>
          <li>Your installer verifies the package, installs the required Node.js and PostgreSQL versions, and configures a stable cashier address with a trusted HTTPS certificate.</li>
          <li>Follow the protected setup instructions to connect the authorized restaurant and install the cashier and printer services.</li>
          <li>Connect the waiter terminals to the cashier address. Configure the 80mm USB or Ethernet printers.</li>
          <li>Complete equipment acceptance before opening service: staff access, orders, payments, receipts, internet interruption, printer failure, backup restoration and power recovery.</li>
        </ol>
        <p className="mt-6 text-sm text-[#64748b]">This is an installation package, not a single-click setup wizard. Downloading does not activate a restaurant. Customer activation follows equipment acceptance and release authorization.</p>
      </section>
      <section className="grid sm:grid-cols-2 gap-5 mt-6">
        <article className="bg-white border border-gray-100 rounded-2xl p-6"><h2 className="text-xl font-semibold mb-3">During an internet outage</h2><p className="text-[#475569]">Supported restaurant orders and payments continue through the cashier computer over the local network. Synchronization resumes automatically when internet access returns. Keep the cashier computer and router powered on.</p></article>
        <article className="bg-white border border-gray-100 rounded-2xl p-6"><h2 className="text-xl font-semibold mb-3">Equipment requirements</h2><p className="text-[#475569]">Windows 10/11 x64, 4 to 8 GB RAM, 128 GB SSD, administrator access for installation, a shared private network and 80mm ESC/POS USB or Ethernet printers. Exact printer models require physical acceptance.</p></article>
      </section>
      <section className="bg-[#001031] text-white rounded-2xl p-6 sm:p-8 mt-6">
        <h2 className="text-xl font-semibold flex items-center gap-2 mb-3"><ShieldCheck size={22}/>Verify your download</h2>
        <p className="text-sm text-slate-300 mb-3">The ZIP should match this SHA-256 checksum. The installer also verifies the package manifest.</p>
        <code className="block break-all text-xs sm:text-sm">546460f3037a3299357cdfb7b4aa80c83673f51ed945ec38c77eac2100fe9285</code>
        <a href="/downloads/SHA256SUMS.txt" className="inline-block underline mt-4">Download checksum</a>
        <p className="text-sm text-slate-300 mt-4">Windows installation, recovery, synchronization and simulated printing passed automated checks. Test your physical terminals and printers before customer activation. Local service upgrades require a verified package and the installation procedure.</p>
      </section>
    </main>
    <Footer />
  </div>
}
