import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { NAV_LINKS, BUSINESS } from '@/lib/data';
import { BrandMark } from './BrandMark';

type NavbarProps = {
  currentPath: string;
  onNavigate: (path: string) => void;
  onQuoteClick: () => void;
};

export function Navbar({ currentPath, onNavigate, onQuoteClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  const handleNav = (path: string) => {
    onNavigate(path);
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white shadow-lg shadow-navy-900/5'
          : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      <nav className="container-px mx-auto max-w-7xl">
        <div className="flex items-center justify-between h-18 py-3.5">
          {/* Logo */}
          <button
            onClick={() => handleNav('/')}
            className="flex items-center gap-2.5 shrink-0"
            aria-label="Go to homepage"
          >
            <BrandMark />
            <div className="text-left">
              <p className="font-display font-bold text-navy-900 text-base leading-tight">Kiran Plastic</p>
              <p className="font-display font-bold text-navy-900 text-base leading-tight">Moulding</p>
            </div>
          </button>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active = currentPath === link.path;
              return (
                <button
                  key={link.path}
                  onClick={() => handleNav(link.path)}
                  className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                    active
                      ? 'text-orange-500'
                      : 'text-navy-700 hover:text-orange-500 hover:bg-navy-50'
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-orange-500 rounded-full" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${BUSINESS.phoneRaw}`}
              className="flex items-center gap-2 text-navy-700 hover:text-orange-500 transition-colors text-sm font-medium"
            >
              <Phone className="w-4 h-4" />
              <span>{BUSINESS.phone}</span>
            </a>
            <button
              onClick={onQuoteClick}
              className="px-5 py-2.5 rounded-lg gradient-orange text-white text-sm font-semibold shadow-md shadow-orange-500/20 hover:shadow-lg hover:shadow-orange-500/30 hover:-translate-y-0.5 transition-all duration-200"
            >
              Request a Quote
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg text-navy-700 hover:bg-navy-50 transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-navy-100 bg-white animate-fade-in">
          <div className="container-px mx-auto max-w-7xl py-4">
            <div className="grid grid-cols-2 gap-1">
            {NAV_LINKS.map((link) => {
              const active = currentPath === link.path;
              return (
                <button
                  key={link.path}
                  onClick={() => handleNav(link.path)}
                  aria-current={active ? 'page' : undefined}
                  className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? 'bg-orange-50 text-orange-500'
                      : 'text-navy-700 hover:bg-navy-50'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
            </div>
            <div className="pt-3 grid grid-cols-2 gap-2">
              <a
                href={`tel:${BUSINESS.phoneRaw}`}
                className="flex items-center justify-center gap-2 px-3 py-3 rounded-lg border border-navy-200 text-navy-700 font-medium text-sm"
              >
                <Phone className="w-4 h-4" />
                Call
              </a>
              <button
                onClick={() => {
                  onQuoteClick();
                  setMobileOpen(false);
                }}
                className="block w-full px-3 py-3 rounded-lg gradient-orange text-white font-semibold text-center text-sm"
              >
                Request a Quote
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
