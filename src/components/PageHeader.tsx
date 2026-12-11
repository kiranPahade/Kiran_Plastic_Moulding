import { ChevronRight } from 'lucide-react';
import { useReveal } from '@/lib/useReveal';

type PageHeaderProps = {
  title: string;
  subtitle: string;
  breadcrumb: string;
  image: string;
};

export function PageHeader({ title, subtitle, breadcrumb, image }: PageHeaderProps) {
  const { ref, visible } = useReveal();
  return (
    <section className="relative overflow-hidden gradient-navy">
      <div className="absolute inset-0 opacity-20">
        <img
          src={image}
          alt=""
          className="w-full h-full object-cover"
          loading="eager"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-900/80 to-navy-900/40" />
      <div className="relative container-px mx-auto max-w-7xl py-20 lg:py-28">
        <div
          ref={ref}
          className={`reveal ${visible ? 'is-visible' : ''} max-w-2xl`}
        >
          <nav className="flex items-center gap-2 text-sm text-navy-300 mb-4">
            <a href="#/" className="hover:text-orange-400 transition-colors">Home</a>
            <ChevronRight className="w-4 h-4" />
            <span className="text-orange-400">{breadcrumb}</span>
          </nav>
          <h1 className="font-display font-bold text-white text-3xl sm:text-4xl lg:text-5xl leading-tight mb-4 text-balance">
            {title}
          </h1>
          <p className="text-navy-200 text-lg leading-relaxed max-w-xl">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
