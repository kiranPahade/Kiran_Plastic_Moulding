import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { BUSINESS } from '@/lib/data';
import { BrandMark } from './BrandMark';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-navy-200">
      <div className="container-px mx-auto max-w-7xl pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company */}
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <BrandMark />
              <div>
                <p className="font-display font-bold text-white text-lg leading-tight">Kiran Plastic</p>
                <p className="font-display font-bold text-white text-lg leading-tight">Moulding</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-navy-300">
              Precision plastic injection moulding based in Pune, delivering quality components,
              dies, and moulds for industrial and household applications.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-semibold text-white mb-5">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              {[
                { label: 'Home', path: '/' },
                { label: 'About Us', path: '/about' },
                { label: 'Services', path: '/services' },
                { label: 'Products', path: '/products' },
                { label: 'Gallery', path: '/gallery' },
                { label: 'Contact', path: '/contact' },
              ].map((link) => (
                <li key={link.path}>
                  <a
                    href={`#${link.path}`}
                    className="text-navy-300 hover:text-orange-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display font-semibold text-white mb-5">Our Services</h3>
            <ul className="space-y-3 text-sm">
              {[
                'Plastic Injection Moulding',
                'Vertical Moulding',
                'Plastic Components',
                'Dies and Moulds',
                'Product Development',
              ].map((s) => (
                <li key={s} className="text-navy-300">
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-semibold text-white mb-5">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                <span className="text-navy-300">{BUSINESS.address.full}</span>
              </li>
              <li>
                <a
                  href={`tel:${BUSINESS.phoneRaw}`}
                  className="flex items-center gap-3 text-navy-300 hover:text-orange-400 transition-colors"
                >
                  <Phone className="w-4 h-4 text-orange-400 shrink-0" />
                  <span>{BUSINESS.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="flex items-center gap-3 text-navy-300 hover:text-orange-400 transition-colors"
                >
                  <Mail className="w-4 h-4 text-orange-400 shrink-0" />
                  <span className="break-all">{BUSINESS.email}</span>
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-orange-400 shrink-0" />
                <span className="text-navy-300">Mon–Sat: 9:00 AM – 6:30 PM</span>
              </li>
              <li>
                <a
                  href={`https://wa.me/${BUSINESS.whatsapp}?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20your%20services.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-1 px-4 py-2 rounded-lg bg-green-600 text-white text-sm font-medium shadow-md shadow-green-950/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-green-700 hover:shadow-lg focus-visible:outline-white motion-reduce:transform-none motion-reduce:transition-none"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-navy-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-navy-400">
            &copy; {year} {BUSINESS.name}. All rights reserved.
          </p>
          <p className="text-sm text-navy-400">Pune, Maharashtra, India</p>
        </div>
      </div>
    </footer>
  );
}
