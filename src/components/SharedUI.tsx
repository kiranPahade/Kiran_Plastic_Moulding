import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';

type CTASectionProps = {
  title?: string;
  subtitle?: string;
  onQuoteClick: () => void;
};

export function CTASection({
  title = 'Ready to discuss your project?',
  subtitle = 'Get in touch for a consultation or quote. Our team is ready to help you bring your product to life.',
  onQuoteClick,
}: CTASectionProps) {
  return (
    <section className="relative overflow-hidden gradient-navy section-py">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-orange-500 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-orange-500 blur-3xl" />
      </div>
      <div className="relative container-px mx-auto max-w-4xl text-center">
        <h2 className="font-display font-bold text-white text-3xl sm:text-4xl mb-4 text-balance">
          {title}
        </h2>
        <p className="text-navy-200 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onQuoteClick}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl gradient-orange text-white font-semibold shadow-lg shadow-orange-500/20 hover:shadow-xl hover:shadow-orange-500/30 hover:-translate-y-0.5 transition-all duration-200"
          >
            Request a Quote
            <ArrowRight className="w-5 h-5" />
          </button>
          <a
            href="tel:+918830016018"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl border-2 border-white/20 text-white font-semibold hover:bg-white/10 transition-all"
          >
            Call +91 8830016018
          </a>
        </div>
      </div>
    </section>
  );
}

type ServiceCardProps = {
  icon: ReactNode;
  title: string;
  description: string;
  image: string;
  onLearnMore?: () => void;
  onQuote?: () => void;
};

export function ServiceCard({ icon, title, description, image, onLearnMore, onQuote }: ServiceCardProps) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-md shadow-navy-900/5 border border-navy-100 hover:shadow-xl hover:shadow-navy-900/10 hover:-translate-y-1 transition-all duration-300">
      <div className="relative h-52 overflow-hidden">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 to-transparent" />
        <div className="absolute top-4 left-4 w-12 h-12 rounded-xl gradient-orange flex items-center justify-center shadow-lg">
          {icon}
        </div>
      </div>
      <div className="p-6">
        <h3 className="font-display font-bold text-navy-900 text-lg mb-2">{title}</h3>
        <p className="text-navy-600 text-sm leading-relaxed mb-4">{description}</p>
        <div className="flex items-center gap-3">
          {onLearnMore && (
            <button
              onClick={onLearnMore}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-500 hover:text-orange-600 transition-colors"
            >
              Learn More
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          )}
          {onQuote && (
            <button
              onClick={onQuote}
              className="ml-auto inline-flex items-center gap-1.5 text-sm font-medium text-navy-600 hover:text-navy-900 transition-colors"
            >
              Enquire
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
