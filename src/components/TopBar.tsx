import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { BUSINESS } from '@/lib/data';

export function TopBar() {
  return (
    <div className="hidden lg:block bg-navy-950 text-navy-100 text-sm">
      <div className="container-px mx-auto max-w-7xl flex items-center justify-between h-10">
        <div className="flex items-center gap-6">
          <a
            href={`tel:${BUSINESS.phoneRaw}`}
            className="flex items-center gap-2 hover:text-orange-400 transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>{BUSINESS.phone}</span>
          </a>
          <a
            href={`mailto:${BUSINESS.email}`}
            className="flex items-center gap-2 hover:text-orange-400 transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>{BUSINESS.email}</span>
          </a>
          <span className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5" />
            <span>{BUSINESS.address.line2}, {BUSINESS.address.city} – {BUSINESS.address.pincode}</span>
          </span>
        </div>
        <div className="flex items-center gap-2 text-navy-300">
          <Clock className="w-3.5 h-3.5" />
          <span>Mon–Sat: 9:00 AM – 6:30 PM</span>
        </div>
      </div>
    </div>
  );
}
