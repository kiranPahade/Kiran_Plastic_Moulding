import { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { SEO } from '@/components/SEO';
import { PageHeader } from '@/components/PageHeader';
import { Reveal } from '@/components/Reveal';
import { CTASection } from '@/components/SharedUI';
import { GALLERY_IMAGES, IMAGES } from '@/lib/data';

type GalleryProps = {
  onQuoteClick: () => void;
};

const CATEGORIES = ['All', 'Workshop', 'Products', 'Tooling'] as const;
type Category = typeof CATEGORIES[number];

export function Gallery({ onQuoteClick }: GalleryProps) {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = GALLERY_IMAGES
    .map((img, index) => ({ ...img, index }))
    .filter((img) => activeCategory === 'All' || img.category === activeCategory);

  const closeLightbox = useCallback(() => setLightbox(null), []);
  const nextImage = useCallback(() => {
    setLightbox((prev) => {
      if (prev === null) return prev;
      const currentFilteredIndex = filtered.findIndex((f) => f.index === prev);
      const nextIdx = (currentFilteredIndex + 1) % filtered.length;
      return filtered[nextIdx].index;
    });
  }, [filtered]);
  const prevImage = useCallback(() => {
    setLightbox((prev) => {
      if (prev === null) return prev;
      const currentFilteredIndex = filtered.findIndex((f) => f.index === prev);
      const prevIdx = (currentFilteredIndex - 1 + filtered.length) % filtered.length;
      return filtered[prevIdx].index;
    });
  }, [filtered]);

  useEffect(() => {
    if (lightbox === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [lightbox, closeLightbox, nextImage, prevImage]);

  const currentImage = lightbox !== null ? GALLERY_IMAGES[lightbox] : null;

  return (
    <>
      <SEO
        title="Gallery | Workshop, Machinery & Products at Kiran Plastic Moulding"
        description="View photos of our workshop, injection moulding machinery, CNC equipment, quality control processes, and manufactured plastic components at Kiran Plastic Moulding, Pune."
        path="/gallery"
      />
      <PageHeader
        title="Workshop Gallery"
        subtitle="A visual tour of our production facility, machinery, and the plastic components we manufacture."
        breadcrumb="Gallery"
        image={IMAGES.localWorkshop}
      />

      <section className="section-py bg-white">
        <div className="container-px mx-auto max-w-7xl">
          {/* Category Filter */}
          <Reveal>
            <div className="flex flex-wrap gap-2 mb-10 justify-center">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  aria-pressed={activeCategory === cat}
                  className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    activeCategory === cat
                      ? 'gradient-orange text-white shadow-md'
                      : 'bg-navy-50 text-navy-700 hover:bg-navy-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </Reveal>

          {/* Masonry-style Grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 [&>*]:mb-4">
            {filtered.map((img, i) => (
              <Reveal key={img.index} delay={i * 40}>
                <button
                  onClick={() => setLightbox(img.index)}
                  aria-label={`View ${img.alt}`}
                  className="group relative w-full overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-shadow block"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-4">
                    <p className="text-white text-sm font-medium text-left">{img.alt}</p>
                    <div className="w-9 h-9 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center shrink-0">
                      <ZoomIn className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Like what you see?"
        subtitle="Get in touch to discuss how we can manufacture components for your business."
        onQuoteClick={onQuoteClick}
      />

      {/* Lightbox */}
      {currentImage && (
        <div
          className="fixed inset-0 z-50 bg-navy-950/90 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-5 right-5 p-2.5 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors z-10"
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); prevImage(); }}
            className="absolute left-3 sm:left-6 p-2.5 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors z-10"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); nextImage(); }}
            className="absolute right-3 sm:right-6 p-2.5 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors z-10"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
          <div
            className="relative max-w-5xl max-h-[85vh] animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={currentImage.src}
              alt={currentImage.alt}
              className="max-w-full max-h-[85vh] rounded-xl object-contain"
            />
            <p className="text-center text-white text-sm mt-4">{currentImage.alt}</p>
          </div>
        </div>
      )}
    </>
  );
}
