import { BUSINESS } from '@/lib/data';
import { WhatsAppIcon } from './WhatsAppIcon';

export function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${BUSINESS.whatsapp}?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20your%20services.`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-green-600 text-white shadow-[0_8px_22px_rgba(22,163,74,0.38)] transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-green-700 hover:shadow-[0_12px_28px_rgba(22,163,74,0.45)] focus-visible:outline-white motion-reduce:transform-none motion-reduce:transition-none"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
