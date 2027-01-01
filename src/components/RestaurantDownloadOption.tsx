import { restaurantRelease } from '@/lib/restaurant-release';

export default function RestaurantDownloadOption({ onSelect }: { onSelect?: () => void }) {
  if (!restaurantRelease) return null;
  return <section className="rounded-xl border border-[#ff6b00] bg-white p-4 text-left">
    <h3 className="text-lg font-semibold text-[#001031]">Restaurant</h3>
    <p className="mt-1 text-sm text-[#64748b]">Dedicated cloud restaurant POS. Internet connection required. Onsite technician acceptance before live use.</p>
    <a href="/installation/restaurant" onClick={onSelect} className="mt-3 inline-flex rounded-xl bg-[#ff6b00] px-5 py-3 font-semibold text-white hover:bg-[#d95700]">Restaurant download</a>
  </section>;
}
