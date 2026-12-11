import { useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { SEO } from '@/components/SEO';
import { PageHeader } from '@/components/PageHeader';
import { Reveal } from '@/components/Reveal';
import { CTASection } from '@/components/SharedUI';
import { PRODUCTS, IMAGES } from '@/lib/data';

type ProductsProps = {
  onQuoteClick: (opts?: { product?: string }) => void;
};

const CATEGORIES = ['All', 'Components', 'Household'];

export function Products({ onQuoteClick }: ProductsProps) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = PRODUCTS.filter((p) => {
    const matchCat = activeCategory === 'All' || p.category === activeCategory;
    const matchSearch =
      search === '' ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <>
      <SEO
        title="Products | Moulded Plastic Components, Household & Industrial Products"
        description="Explore moulded caps, covers, fittings and other plastic components from Kiran Plastic Moulding in Pune. Share a drawing or sample to discuss your application."
        path="/products"
      />
      <PageHeader
        title="Moulded Components & Small Parts"
        subtitle="A look at selected products from our range. Share a sample, drawing or dimensions to discuss a component for your application."
        breadcrumb="Products"
        image={IMAGES.localProducts}
      />

      {/* Filters + Grid */}
      <section className="section-py bg-white">
        <div className="container-px mx-auto max-w-7xl">
          {/* Filter Bar */}
          <Reveal>
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-10">
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    aria-pressed={activeCategory === cat}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      activeCategory === cat
                        ? 'gradient-orange text-white shadow-md'
                        : 'bg-navy-50 text-navy-700 hover:bg-navy-100'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <div className="relative lg:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-400" />
                <input
                  type="text"
                  aria-label="Search products"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search products..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-navy-200 text-sm focus:border-orange-400 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
                />
              </div>
            </div>
          </Reveal>

          {/* Product Grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-navy-500 text-lg">No products match your search. Try a different term or category.</p>
              <button
                onClick={() => {
                  setSearch('');
                  setActiveCategory('All');
                }}
                className="mt-4 text-orange-500 font-semibold hover:text-orange-600 transition-colors"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filtered.map((product, i) => (
                <Reveal key={product.id} delay={i * 60}>
                  <div className="group h-full bg-white overflow-hidden border border-navy-100 hover:border-orange-300 hover:shadow-xl hover:shadow-navy-900/5 transition-all duration-300">
                    <div className="product-image-stage relative h-60 sm:h-64 overflow-hidden p-6">
                      <img
                        src={product.image}
                        alt={product.imageAlt}
                        loading="lazy"
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-4 left-4 px-3 py-1 bg-white/90 text-navy-700 text-[10px] font-semibold uppercase tracking-[0.16em]">
                        {product.category}
                      </span>
                    </div>
                    <div className="p-6">
                      <h3 className="font-display font-semibold text-navy-900 text-xl mb-2">{product.name}</h3>
                      <p className="text-navy-600 text-sm leading-relaxed mb-6">{product.description}</p>
                      <button
                        onClick={() => onQuoteClick({ product: product.name })}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg gradient-orange text-white text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
                      >
                        Enquire About This Product
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          )}

          {/* Custom Product CTA */}
          <Reveal>
            <div className="mt-16 rounded-2xl gradient-navy p-8 lg:p-10 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-orange-500/10 blur-3xl" />
              <div className="relative">
                <h3 className="font-display font-bold text-white text-2xl lg:text-3xl mb-3 text-balance">
                  Need a Custom-Moulded Product?
                </h3>
                <p className="text-navy-200 leading-relaxed mb-6 max-w-2xl mx-auto">
                  Looking for a different component? Share a sample, sketch or drawing and tell us
                  about the fit, material and quantity you need.
                </p>
                <button
                  onClick={() => onQuoteClick()}
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl gradient-orange text-white font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
                >
                  Request a Custom Quote
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection
        title="Have a product idea in mind?"
        subtitle="Our team can help you move from concept to production-ready product. Get in touch to discuss your requirements."
        onQuoteClick={() => onQuoteClick()}
      />
    </>
  );
}
