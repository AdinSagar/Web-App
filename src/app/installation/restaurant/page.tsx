import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Footer from '@/components/footer';
import { restaurantRelease } from '@/lib/restaurant-release';

export const metadata: Metadata = {
  title: 'Restaurant POS for Windows | FahamPesa',
  description: 'Dedicated FahamPesa Restaurant POS installer for Windows.',
  alternates: { canonical: 'https://fahampesa.com/installation/restaurant' },
  robots: restaurantRelease ? { index: true, follow: true } : { index: false, follow: false },
};
export default function RestaurantInstallationPage() {
  const release = restaurantRelease;
  if (!release) notFound();
  return <div className="min-h-screen bg-[#f8f8f9] font-dm-sans text-[#001031]">
    <main id="main-content" className="mx-auto max-w-3xl px-5 py-12 sm:py-20">
      <a href="/installation" className="text-sm font-semibold underline">All Windows installation options</a>
      <section className="mt-6 rounded-2xl border border-gray-100 bg-white p-6 sm:p-8">
        <p className="text-sm font-semibold text-[#d95700]">FAHAM PESA RESTAURANT POS</p>
        <h1 className="mt-3 text-3xl font-semibold font-archivo sm:text-4xl">Restaurant</h1>
        <p className="mt-3 text-[#475569]">Install the dedicated restaurant software on your cashier and waiter terminals. Windows 10 and 11 x64. Internet connection required.</p>
        <a href={release.url} className="mt-6 inline-flex rounded-xl bg-[#ff6b00] px-6 py-4 font-semibold text-white hover:bg-[#d95700]">Download Restaurant</a>
        <p className="mt-4 text-sm text-[#475569]">Version {release.version} · {(release.bytes / 1000000).toFixed(1)} MB</p>
        <dl className="mt-4 grid gap-2 text-sm"><dt className="font-semibold">Windows publisher</dt><dd>{release.authenticodeStatus === 'Valid' ? release.publisher : 'Unsigned installer (unknown publisher)'}</dd><dt className="font-semibold">SHA-256</dt><dd><code className="break-all">{release.sha256}</code></dd></dl>
      </section>
      <section className="mt-6 rounded-2xl border border-gray-100 bg-white p-6 sm:p-8">
        <h2 className="text-xl font-semibold">Installation</h2>
        <ol className="mt-4 list-decimal space-y-3 pl-5 text-[#475569]">
          <li>Download the Restaurant installer from this page and check its SHA-256 checksum. {release.authenticodeStatus === 'Valid' ? 'Confirm the verified publisher before approving installation.' : 'Windows may show Unknown publisher. Only approve the normal administrator confirmation after checking the download and checksum. Do not disable Windows security protections or bypass malware warnings.'}</li>
          <li>Sign in using your restaurant owner account. Select the restaurant, branch and device role.</li>
          <li>Follow automatic configuration. Keep the printers powered on and connected to the restaurant network.</li>
          <li>Confirm printer assignments with a test receipt or kitchen ticket. Staff sign in using their own PIN.</li>
        </ol>
        <p className="mt-4 text-sm text-[#475569]">If setup or printing fails, contact support@fahampesa.com. Do not delete existing data or install an older package as a workaround.</p>
      </section>
    </main><Footer />
  </div>;
}
