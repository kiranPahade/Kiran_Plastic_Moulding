import { ArrowRight, Phone, Factory, Layers, Boxes, Wrench, Lightbulb, PencilRuler, ClipboardCheck, ChevronRight } from 'lucide-react';
import { SEO } from '@/components/SEO';
import { Reveal } from '@/components/Reveal';
import { ServiceCard, CTASection } from '@/components/SharedUI';
import { BUSINESS, SERVICES, PRODUCTS, PROCESS_STEPS, MACHINE_GALLERY_IMAGES, IMAGES } from '@/lib/data';

type HomeProps = {
  onNavigate: (path: string) => void;
  onQuoteClick: (opts?: { service?: string; product?: string }) => void;
};

const ICONS: Record<string, typeof Factory> = {
  Factory,
  Layers,
  Boxes,
  Wrench,
  Lightbulb,
  PencilRuler,
  ClipboardCheck,
};

export function Home({ onNavigate, onQuoteClick }: HomeProps) {
  const [featuredMachine, ...supportingMachines] = MACHINE_GALLERY_IMAGES;

  return (
    <>
      <SEO
        title="Kiran Plastic Moulding | Precision Injection Moulding in Pune"
        description="Kiran Plastic Moulding in Pune offers plastic injection moulding, vertical moulding, custom plastic components, dies and moulds, and product development. Request a quote today."
        path="/"
      />

      {/* Hero */}
      <section className="relative min-h-[88vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={IMAGES.heroMachine}
            alt="Injection moulding factory floor"
            className="w-full h-full object-cover"
          />
          <div className="hero-overlay absolute inset-0" />
        </div>

        <div className="relative container-px mx-auto max-w-7xl py-20">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-orange-300 text-sm font-medium mb-6 animate-fade-in-up">
              <span className="w-2 h-2 rounded-full bg-orange-400" />
              Plastic moulding · Haveli, Pune
            </div>
            <h1 className="font-display font-bold text-white text-4xl sm:text-5xl lg:text-6xl leading-[1.1] mb-6 text-balance animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              Small plastic parts. <span className="text-orange-400">Made for your business.</span>
            </h1>
            <p className="text-navy-100 text-lg lg:text-xl leading-relaxed mb-8 max-w-xl animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              Injection and vertical moulding for caps, covers and custom components. Share a sample, drawing or idea to start a practical conversation.
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <button
                onClick={() => onQuoteClick()}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl gradient-orange text-white font-semibold text-lg shadow-xl shadow-orange-500/25 hover:shadow-2xl hover:shadow-orange-500/35 hover:-translate-y-0.5 transition-all duration-200"
              >
                Request a Quote
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => onNavigate('/services')}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border-2 border-white/25 text-white font-semibold text-lg hover:bg-white/10 transition-all"
              >
                Our Services
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 mt-10 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              {['Injection moulding', 'Vertical moulding', 'Dies & moulds', 'Custom components'].map((item) => (
                <div key={item} className="flex items-center gap-2 text-navy-200 text-sm">
                  <ChevronRight className="w-4 h-4 text-orange-400" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 text-navy-300">
          <span className="text-xs uppercase tracking-wider">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-navy-300 to-transparent" />
        </div>
      </section>

      {/* Intro / Company Snapshot */}
      <section className="section-py bg-white">
        <div className="container-px mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <Reveal>
              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-2xl shadow-navy-900/15">
                  <img
                    src={IMAGES.workshopWide}
                    alt="Industrial workshop interior with machinery"
                    loading="lazy"
                    className="w-full h-[480px] object-cover"
                  />
                </div>
                <div className="absolute -bottom-8 -right-4 lg:-right-8 w-48 h-48 rounded-2xl overflow-hidden shadow-xl border-4 border-white hidden sm:block">
                  <img
                    src={IMAGES.plasticCaps}
                    alt="Plastic components produced in-house"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -top-6 -left-4 lg:-left-6 bg-white text-navy-900 px-5 py-4 rounded-xl shadow-xl border border-navy-100">
                  <p className="font-display font-bold text-lg">Haveli, Pune</p>
                  <p className="text-sm text-navy-600">Local manufacturing partner</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <span className="inline-block px-3 py-1 rounded-full bg-orange-50 text-orange-600 text-sm font-medium mb-4">
                About Kiran Plastic Moulding
              </span>
              <h2 className="font-display font-bold text-navy-900 text-3xl lg:text-4xl mb-5 leading-tight text-balance">
                Your Reliable Partner for Quality Plastic Moulding
              </h2>
              <p className="text-navy-600 leading-relaxed mb-4">
                Based in Haveli, Pune, Kiran Plastic Moulding specialises in manufacturing
                precision plastic components through injection and vertical moulding. We work
                closely with our clients from design to delivery, ensuring every part meets
                exact specifications.
              </p>
              <p className="text-navy-600 leading-relaxed mb-6">
                Our facility is equipped for end-to-end production — from die and mould
                fabrication to finished, quality-checked components. Whether you need a small
                batch or a large production run, we are committed to consistent quality and
                timely delivery.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { icon: Factory, label: 'In-house Manufacturing' },
                  { icon: ClipboardCheck, label: 'Quality Inspection' },
                  { icon: Wrench, label: 'Custom Tooling' },
                  { icon: Lightbulb, label: 'Product Development' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-navy-50 flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-orange-500" />
                    </div>
                    <span className="text-sm font-medium text-navy-700">{item.label}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => onNavigate('/about')}
                className="inline-flex items-center gap-2 text-orange-500 font-semibold hover:gap-3 transition-all"
              >
                Learn More About Us
                <ArrowRight className="w-5 h-5" />
              </button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-py bg-navy-50">
        <div className="container-px mx-auto max-w-7xl">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="inline-block px-3 py-1 rounded-full bg-orange-50 text-orange-600 text-sm font-medium mb-4">
                What We Do
              </span>
              <h2 className="font-display font-bold text-navy-900 text-3xl lg:text-4xl mb-4 text-balance">
                Comprehensive Moulding Services
              </h2>
              <p className="text-navy-600 leading-relaxed">
                From single components to full product development, we cover every stage of
                the plastic moulding process.
              </p>
            </div>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, i) => (
              <Reveal key={service.slug} delay={i * 80}>
                <ServiceCard
                  icon={(() => {
                    const Icon = ICONS[service.icon] || Factory;
                    return <Icon className="w-6 h-6 text-white" />;
                  })()}
                  title={service.title}
                  description={service.short}
                  image={service.image}
                  onLearnMore={() => onNavigate('/services')}
                  onQuote={() => onQuoteClick({ service: service.slug })}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Products Showcase */}
      <section className="section-py bg-white">
        <div className="container-px mx-auto max-w-7xl">
          <Reveal>
            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10">
              <div className="max-w-xl">
                <span className="inline-block px-3 py-1 rounded-full bg-orange-50 text-orange-600 text-sm font-medium mb-4">
                  Our Products
                </span>
                <h2 className="font-display font-bold text-navy-900 text-3xl lg:text-4xl mb-3 text-balance">
                  Small Parts. Clear Specifications.
                </h2>
                <p className="text-navy-600 leading-relaxed">
                  Browse selected parts from our range. Share the size, fit and quantity you need when you enquire.
                </p>
              </div>
              <button
                onClick={() => onNavigate('/products')}
                className="inline-flex items-center gap-2 text-orange-500 font-semibold hover:gap-3 transition-all whitespace-nowrap"
              >
                View All Products
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4 lg:gap-6">
            {PRODUCTS.filter((product) => product.featured).map((product, i) => (
              <Reveal key={product.id} delay={i * 60}>
                <div className="group bg-white rounded-xl overflow-hidden border border-navy-100 hover:border-orange-300 hover:shadow-lg hover:shadow-navy-900/5 hover:-translate-y-1 transition-all duration-300">
                  <div className="product-image-stage relative h-44 lg:h-48 overflow-hidden p-4">
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 bg-white/90 text-navy-700 text-[10px] font-semibold uppercase tracking-wider">
                      {product.category}
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-display font-semibold text-navy-900 text-sm lg:text-base mb-1.5">{product.name}</h3>
                    <p className="text-navy-500 text-xs lg:text-sm leading-relaxed line-clamp-3 mb-3">{product.description}</p>
                    <button
                      onClick={() => onQuoteClick({ product: product.name })}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-500 hover:text-orange-600 transition-colors"
                    >
                      Enquire
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Manufacturing Process */}
      <section className="section-py gradient-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-orange-500 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-orange-500 blur-3xl" />
        </div>
        <div className="relative container-px mx-auto max-w-7xl">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-orange-300 text-sm font-medium mb-4">
                How We Work
              </span>
              <h2 className="font-display font-bold text-white text-3xl lg:text-4xl mb-4 text-balance">
                Our Manufacturing Process
              </h2>
              <p className="text-navy-200 leading-relaxed">
                A structured, quality-focused approach from your initial concept to the final product.
              </p>
            </div>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step, i) => {
              const Icon = ICONS[step.icon] || Factory;
              return (
                <Reveal key={step.number} delay={i * 100}>
                  <div className="relative">
                    {i < PROCESS_STEPS.length - 1 && (
                      <div className="hidden lg:block absolute top-12 left-[60%] w-full h-px bg-gradient-to-r from-orange-500/40 to-transparent" />
                    )}
                    <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 rounded-xl gradient-orange flex items-center justify-center shadow-lg shrink-0">
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <span className="font-display font-bold text-4xl text-white/10">{step.number}</span>
                      </div>
                      <h3 className="font-display font-semibold text-white text-lg mb-2">{step.title}</h3>
                      <p className="text-navy-300 text-sm leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="section-py bg-white">
        <div className="container-px mx-auto max-w-7xl">
          <Reveal>
            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-12">
              <div className="max-w-xl">
                <span className="inline-block px-3 py-1 rounded-full bg-orange-50 text-orange-600 text-sm font-medium mb-4">
                  Inside Our Facility
                </span>
                <h2 className="font-display font-bold text-navy-900 text-3xl lg:text-4xl mb-3 text-balance">
                  Workshop & Machinery Gallery
                </h2>
                <p className="text-navy-600 leading-relaxed">
                  A look at our production floor, equipment, and manufactured components.
                </p>
              </div>
              <button
                onClick={() => onNavigate('/gallery')}
                className="inline-flex items-center gap-2 text-orange-500 font-semibold hover:gap-3 transition-all whitespace-nowrap"
              >
                View Full Gallery
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {[featuredMachine, ...supportingMachines].map((img, i) => (
              <Reveal key={img.src} delay={i * 70}>
                <button
                  type="button"
                  onClick={() => onNavigate('/gallery')}
                  aria-label={`View ${img.alt} in the full gallery`}
                  className="group block w-full overflow-hidden rounded-xl border border-navy-100 bg-white text-left shadow-sm transition-[border-color,box-shadow] hover:border-orange-300 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    width={1186}
                    height={1599}
                    loading="lazy"
                    className="block h-auto w-full bg-[#e9e7e1]"
                  />
                  <span className="flex min-h-20 items-center justify-between gap-3 border-t border-navy-100 px-4 py-3">
                    <span className="min-w-0">
                      <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.16em] text-orange-600">
                        Workshop · {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="block text-sm font-semibold leading-snug text-navy-900">
                        {img.alt}
                      </span>
                    </span>
                    <ArrowRight className="h-5 w-5 shrink-0 text-orange-500 transition-transform group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Strip */}
      <section className="bg-navy-50 py-12 border-y border-navy-100">
        <div className="container-px mx-auto max-w-7xl">
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { icon: Phone, label: 'Call Us', value: BUSINESS.phone, href: `tel:${BUSINESS.phoneRaw}` },
              { icon: Lightbulb, label: 'Email Us', value: BUSINESS.email, href: `mailto:${BUSINESS.email}` },
              { icon: Factory, label: 'Visit Us', value: `${BUSINESS.address.line2}, Pune`, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS.mapsQuery)}` },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.label === 'Visit Us' ? '_blank' : undefined}
                rel={item.label === 'Visit Us' ? 'noopener noreferrer' : undefined}
                className="flex items-center gap-4 p-5 bg-white rounded-xl border border-navy-100 hover:border-orange-300 hover:shadow-md transition-all group"
              >
                <div className="w-12 h-12 rounded-xl gradient-orange flex items-center justify-center shrink-0">
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-navy-500 font-medium uppercase tracking-wide">{item.label}</p>
                  <p className="text-navy-900 font-semibold truncate group-hover:text-orange-500 transition-colors">{item.value}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <CTASection onQuoteClick={() => onQuoteClick()} />
    </>
  );
}
