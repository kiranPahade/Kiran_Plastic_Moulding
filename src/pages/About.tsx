import { Factory, Wrench, ClipboardCheck, Lightbulb, Users, Target, Eye, Phone, Mail, MapPin } from 'lucide-react';
import { SEO } from '@/components/SEO';
import { PageHeader } from '@/components/PageHeader';
import { Reveal } from '@/components/Reveal';
import { CTASection } from '@/components/SharedUI';
import { BUSINESS, IMAGES } from '@/lib/data';

type AboutProps = {
  onQuoteClick: () => void;
};

export function About({ onQuoteClick }: AboutProps) {
  return (
    <>
      <SEO
        title="About Us | Kiran Plastic Moulding, Pune"
        description="Learn about Kiran Plastic Moulding — a Pune-based manufacturer specialising in precision plastic injection moulding, vertical moulding, dies, moulds, and product development."
        path="/about"
      />
      <PageHeader
        title="About Kiran Plastic Moulding"
        subtitle="A Pune-based manufacturer dedicated to precision plastic moulding and customer-focused service."
        breadcrumb="About Us"
        image={IMAGES.workshopWide}
      />

      {/* Story */}
      <section className="section-py bg-white">
        <div className="container-px mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <Reveal>
              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-2xl shadow-navy-900/15">
                  <img
                    src={IMAGES.workshopAlt}
                    alt="Inside the Kiran Plastic Moulding workshop"
                    loading="lazy"
                    className="w-full h-[500px] object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-56 rounded-2xl overflow-hidden shadow-xl border-4 border-white hidden sm:block">
                  <img
                    src={IMAGES.localProducts}
                    alt="Moulded product samples from Kiran Plastic Moulding"
                    loading="lazy"
                    className="w-full h-36 object-cover"
                  />
                </div>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <span className="inline-block px-3 py-1 rounded-full bg-orange-50 text-orange-600 text-sm font-medium mb-4">
                Our Story
              </span>
              <h2 className="font-display font-bold text-navy-900 text-3xl lg:text-4xl mb-6 leading-tight text-balance">
                Building Quality into Every Component
              </h2>
              <div className="space-y-4 text-navy-600 leading-relaxed">
                <p>
                  Kiran Plastic Moulding is a manufacturing company based in Haveli, Pune,
                  specialising in plastic injection moulding and vertical moulding. We work
                  with a range of industries to produce plastic components that meet precise
                  dimensional and quality requirements.
                </p>
                <p>
                  Our facility handles the full production cycle in-house — from die and mould
                  fabrication using CNC machining, through to moulding, assembly, and quality
                  inspection. This integrated approach allows us to maintain consistent quality
                  and respond quickly to customer needs.
                </p>
                <p>
                  We believe in close collaboration with our clients. Whether you come to us
                  with a finished design or just a concept, our team provides the technical
                  support needed to bring your product to production.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-py bg-navy-50">
        <div className="container-px mx-auto max-w-7xl">
          <div className="grid md:grid-cols-2 gap-8">
            <Reveal>
              <div className="bg-white rounded-2xl p-8 lg:p-10 shadow-md border border-navy-100 h-full">
                <div className="w-14 h-14 rounded-xl gradient-orange flex items-center justify-center mb-5 shadow-lg">
                  <Target className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-display font-bold text-navy-900 text-2xl mb-3">Our Mission</h3>
                <p className="text-navy-600 leading-relaxed">
                  To deliver high-quality, precision-moulded plastic components that meet our
                  customers' exact specifications — on time, every time. We strive to be a
                  reliable manufacturing partner that businesses across industries can trust
                  for consistent results.
                </p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="bg-white rounded-2xl p-8 lg:p-10 shadow-md border border-navy-100 h-full">
                <div className="w-14 h-14 rounded-xl gradient-orange flex items-center justify-center mb-5 shadow-lg">
                  <Eye className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-display font-bold text-navy-900 text-2xl mb-3">Our Vision</h3>
                <p className="text-navy-600 leading-relaxed">
                  To be a leading plastic moulding manufacturer in the region, recognised for
                  quality craftsmanship, technical capability, and a customer-first approach.
                  We aim to grow with our clients by continuously improving our processes and
                  expanding our capabilities.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-py bg-white">
        <div className="container-px mx-auto max-w-7xl">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="inline-block px-3 py-1 rounded-full bg-orange-50 text-orange-600 text-sm font-medium mb-4">
                What Drives Us
              </span>
              <h2 className="font-display font-bold text-navy-900 text-3xl lg:text-4xl mb-4 text-balance">
                Core Values
              </h2>
              <p className="text-navy-600 leading-relaxed">
                The principles that guide every project we take on.
              </p>
            </div>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: ClipboardCheck, title: 'Quality First', desc: 'Every component is inspected for dimensional accuracy and finish before it leaves our facility.' },
              { icon: Wrench, title: 'Technical Expertise', desc: 'Our team brings practical knowledge of moulding, tooling, and material selection to every project.' },
              { icon: Users, title: 'Customer Focus', desc: 'We work closely with each client to understand their requirements and deliver accordingly.' },
              { icon: Lightbulb, title: 'Continuous Improvement', desc: 'We regularly review and refine our processes to deliver better results with each production run.' },
            ].map((value, i) => (
              <Reveal key={value.title} delay={i * 80}>
                <div className="bg-navy-50 rounded-2xl p-6 hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-navy-100">
                  <div className="w-12 h-12 rounded-xl bg-navy-900 flex items-center justify-center mb-4">
                    <value.icon className="w-6 h-6 text-orange-400" />
                  </div>
                  <h3 className="font-display font-semibold text-navy-900 text-lg mb-2">{value.title}</h3>
                  <p className="text-navy-600 text-sm leading-relaxed">{value.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Facility */}
      <section className="section-py bg-navy-50">
        <div className="container-px mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <Reveal>
              <span className="inline-block px-3 py-1 rounded-full bg-orange-50 text-orange-600 text-sm font-medium mb-4">
                Our Facility
              </span>
              <h2 className="font-display font-bold text-navy-900 text-3xl lg:text-4xl mb-6 leading-tight text-balance">
                Equipped for End-to-End Production
              </h2>
              <div className="space-y-4 text-navy-600 leading-relaxed mb-6">
                <p>
                  Our Pune facility is set up for complete in-house production. From mould
                  design and fabrication to moulding and quality inspection, every step is
                  handled under one roof — giving us control over quality and lead times.
                </p>
                <p>
                  We operate injection moulding and vertical moulding capabilities, along with
                  CNC machining for die and mould fabrication. This allows us to serve a range
                  of requirements, from small custom orders to larger production runs.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: Factory, label: 'Injection Moulding' },
                  { icon: Wrench, label: 'CNC Tool Room' },
                  { icon: ClipboardCheck, label: 'Quality Inspection' },
                  { icon: Lightbulb, label: 'Design Support' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3 p-3 bg-white rounded-lg border border-navy-100">
                    <item.icon className="w-5 h-5 text-orange-500 shrink-0" />
                    <span className="text-sm font-medium text-navy-700">{item.label}</span>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl overflow-hidden shadow-lg col-span-2">
                  <img src={IMAGES.localWorkshop} alt="Moulding machine in our workshop" loading="lazy" className="w-full h-64 object-cover" />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <img src={IMAGES.workshopAlt} alt="Kiran Plastic Moulding workshop entrance" loading="lazy" className="w-full h-40 object-cover" />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <img src={IMAGES.localProducts} alt="Moulded product samples" loading="lazy" className="w-full h-40 object-cover" />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Contact Quick Reference */}
      <section className="section-py bg-white">
        <div className="container-px mx-auto max-w-7xl">
          <Reveal>
            <div className="rounded-3xl gradient-navy p-8 lg:p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-orange-500/10 blur-3xl" />
              <div className="relative grid md:grid-cols-3 gap-8">
                {[
                  { icon: Phone, label: 'Phone', value: BUSINESS.phone, href: `tel:${BUSINESS.phoneRaw}` },
                  { icon: Mail, label: 'Email', value: BUSINESS.email, href: `mailto:${BUSINESS.email}` },
                  { icon: MapPin, label: 'Address', value: `${BUSINESS.address.line2}, Pune – ${BUSINESS.address.pincode}`, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS.mapsQuery)}` },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.label === 'Address' ? '_blank' : undefined}
                    rel={item.label === 'Address' ? 'noopener noreferrer' : undefined}
                    className="group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-3 group-hover:bg-orange-500 transition-colors">
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <p className="text-navy-300 text-sm mb-1">{item.label}</p>
                    <p className="text-white font-semibold group-hover:text-orange-400 transition-colors">{item.value}</p>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection
        title="Want to learn more about our capabilities?"
        subtitle="Talk to our team about your project requirements — we're happy to help."
        onQuoteClick={onQuoteClick}
      />
    </>
  );
}
