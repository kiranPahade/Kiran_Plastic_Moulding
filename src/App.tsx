import { useState, useCallback } from 'react';
import { TopBar } from '@/components/TopBar';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { QuoteModal } from '@/components/QuoteModal';
import { useRouter } from '@/lib/router';
import { Home } from '@/pages/Home';
import { About } from '@/pages/About';
import { Services } from '@/pages/Services';
import { Products } from '@/pages/Products';
import { Gallery } from '@/pages/Gallery';
import { Contact } from '@/pages/Contact';

type QuotePreset = { service?: string; product?: string };

export default function App() {
  const { route, navigate } = useRouter();
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quotePreset, setQuotePreset] = useState<QuotePreset>({});

  const openQuote = useCallback((opts?: QuotePreset) => {
    setQuotePreset(opts || {});
    setQuoteOpen(true);
  }, []);

  const closeQuote = useCallback(() => {
    setQuoteOpen(false);
    setQuotePreset({});
  }, []);

  const renderPage = () => {
    switch (route.path) {
      case '/':
        return <Home onNavigate={navigate} onQuoteClick={openQuote} />;
      case '/about':
        return <About onQuoteClick={() => openQuote()} />;
      case '/services':
        return <Services onNavigate={navigate} onQuoteClick={openQuote} />;
      case '/products':
        return <Products onQuoteClick={openQuote} />;
      case '/gallery':
        return <Gallery onQuoteClick={() => openQuote()} />;
      case '/contact':
        return <Contact />;
      default:
        return <NotFound onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <TopBar />
      <Navbar
        currentPath={route.path}
        onNavigate={navigate}
        onQuoteClick={() => openQuote()}
      />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
      <WhatsAppButton />
      <QuoteModal
        open={quoteOpen}
        onClose={closeQuote}
        presetService={quotePreset.service}
        presetProduct={quotePreset.product}
      />
    </div>
  );
}

function NotFound({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <section className="min-h-[60vh] flex items-center justify-center container-px">
      <div className="text-center">
        <p className="font-display font-bold text-8xl text-navy-100">404</p>
        <h1 className="font-display font-bold text-navy-900 text-2xl mt-4 mb-2">Page Not Found</h1>
        <p className="text-navy-600 mb-6">The page you're looking for doesn't exist.</p>
        <button
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg gradient-orange text-white font-semibold shadow-md hover:shadow-lg transition-all"
        >
          Back to Home
        </button>
      </div>
    </section>
  );
}
