import { Factory, Layers, Boxes, Wrench, Lightbulb, PencilRuler, ClipboardCheck, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SEO } from '@/components/SEO';
import { PageHeader } from '@/components/PageHeader';
import { Reveal } from '@/components/Reveal';
import { CTASection } from '@/components/SharedUI';
import { SERVICES, IMAGES } from '@/lib/data';

type ServicesProps = {
  onNavigate: (path: string) => void;
  onQuoteClick: (opts?: { service?: string }) => void;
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

export function Services({ onQuoteClick }: ServicesProps) {
  return (
    <>
      <SEO
        title="Services | Plastic Injection Moulding, Vertical Moulding, Dies & More"
        description="Services offered by Kiran Plastic Moulding: plastic injection moulding, vertical moulding, custom plastic components, dies and moulds, and product development in Pune."
        path="/services"
      />
      <PageHeader
        title="Our Services"
        subtitle="Comprehensive plastic moulding services — from individual components to full product development and tooling."
        breadcrumb="Services"
        image={IMAGES.localWorkshop}
      />

      {/* Service Detail Sections */}
      <section className="section-py bg-white">
        <div className="container-px mx-auto max-w-7xl space-y-20 lg:space-y-28">
          {SERVICES.map((service, i) => {
            const Icon = ICONS[service.icon] || Factory;
            const reversed = i % 2 === 1;
            return (
              <Reveal key={service.slug}>
                <div className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${reversed ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                  <div className="relative">
                    <div className="rounded-2xl overflow-hidden shadow-2xl shadow-navy-900/15">
                      <img
                        src={service.image}
                        alt={service.title}
                        loading="lazy"
                        className="w-full h-[400px] object-cover"
                      />
                    </div>
                    {service.slug === 'dies-and-moulds' && (
                      <div className="grid grid-cols-2 gap-3 mt-3">
                        {IMAGES.toolingDetails.map((image, imageIndex) => (
                          <img
                            key={image}
                            src={image}
                            alt={imageIndex === 0 ? 'Steel mould detail' : 'Mould cavity detail'}
                            loading="lazy"
                            className="w-full h-28 object-cover border border-navy-100"
                          />
                        ))}
                      </div>
                    )}
                    <div className="absolute -top-5 -left-5 w-20 h-20 rounded-2xl gradient-orange flex items-center justify-center shadow-xl">
                      <Icon className="w-10 h-10 text-white" />
                    </div>
                    <div className="absolute bottom-4 right-4 bg-white rounded-xl px-4 py-2 shadow-lg">
                      <span className="font-display font-bold text-2xl text-navy-900">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="text-navy-400 text-sm ml-1">/ {String(SERVICES.length).padStart(2, '0')}</span>
                    </div>
                  </div>
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-orange-50 text-orange-600 text-sm font-medium mb-4">
                      Service {String(i + 1).padStart(2, '0')}
                    </span>
                    <h2 className="font-display font-bold text-navy-900 text-2xl lg:text-3xl mb-4 leading-tight text-balance">
                      {service.title}
                    </h2>
                    <p className="text-navy-600 leading-relaxed mb-6">{service.description}</p>

                    {service.slug === 'injection-moulding' && (
                      <ul className="space-y-2.5 mb-6">
                        {['Suitable for medium to high-volume production runs', 'Consistent part quality with tight tolerances', 'Wide range of thermoplastic materials'].map((item) => (
                          <FeatureItem key={item} text={item} />
                        ))}
                      </ul>
                    )}
                    {service.slug === 'vertical-moulding' && (
                      <ul className="space-y-2.5 mb-6">
                        {['Ideal for parts with metal inserts', 'Enables overmoulding and multi-component designs', 'Gravity-assisted mould fill for specific geometries'].map((item) => (
                          <FeatureItem key={item} text={item} />
                        ))}
                      </ul>
                    )}
                    {service.slug === 'plastic-components' && (
                      <ul className="space-y-2.5 mb-6">
                        {['Custom-moulded to your design specifications', 'Range of materials, colours, and finishes', 'Components for household, automotive, and industrial use'].map((item) => (
                          <FeatureItem key={item} text={item} />
                        ))}
                      </ul>
                    )}
                    {service.slug === 'dies-and-moulds' && (
                      <ul className="space-y-2.5 mb-6">
                        {['Designed and fabricated in-house using CNC machining', 'Built for long tool life and consistent part quality', 'Maintenance and modification support available'].map((item) => (
                          <FeatureItem key={item} text={item} />
                        ))}
                      </ul>
                    )}
                    {service.slug === 'product-development' && (
                      <ul className="space-y-2.5 mb-6">
                        {['Design consultation and feasibility assessment', 'Material selection guidance', 'Prototyping and tooling support through to production'].map((item) => (
                          <FeatureItem key={item} text={item} />
                        ))}
                      </ul>
                    )}

                    <button
                      onClick={() => onQuoteClick({ service: service.slug })}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-lg gradient-orange text-white font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
                    >
                      Enquire About This Service
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Process Summary */}
      <section className="section-py bg-navy-50">
        <div className="container-px mx-auto max-w-7xl">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="font-display font-bold text-navy-900 text-3xl lg:text-4xl mb-4 text-balance">
                How We Work With You
              </h2>
              <p className="text-navy-600 leading-relaxed">
                A clear, collaborative process from first conversation to final delivery.
              </p>
            </div>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { num: '1', title: 'Discuss', desc: 'Share your requirements and design files with our team.' },
              { num: '2', title: 'Design & Tool', desc: 'We develop the mould design and fabricate the tooling.' },
              { num: '3', title: 'Produce', desc: 'Components are moulded with carefully controlled parameters.' },
              { num: '4', title: 'Inspect & Deliver', desc: 'Quality-checked parts are packed and dispatched.' },
            ].map((step, i) => (
              <Reveal key={step.num} delay={i * 80}>
                <div className="bg-white rounded-2xl p-6 border border-navy-100 hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-full gradient-orange flex items-center justify-center mb-4 font-display font-bold text-white">
                    {step.num}
                  </div>
                  <h3 className="font-display font-semibold text-navy-900 text-lg mb-1.5">{step.title}</h3>
                  <p className="text-navy-600 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection onQuoteClick={() => onQuoteClick()} />
    </>
  );
}

function FeatureItem({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-3">
      <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
      <span className="text-navy-700 text-sm">{text}</span>
    </li>
  );
}
