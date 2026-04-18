import { useState } from 'react';
import { galleryImages } from '../../data/clinicData';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
  const { ref: gridRef, isVisible: gridVisible } = useScrollReveal(0.05);

  const categories = ['All', ...new Set(galleryImages.map(img => img.category))];
  const filtered = activeCategory === 'All'
    ? galleryImages
    : galleryImages.filter(img => img.category === activeCategory);

  return (
    <section id="gallery" className="py-24 bg-gray-50" aria-label="Clinic gallery">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          ref={headerRef}
          className={`text-center mb-12 reveal ${headerVisible ? 'visible' : ''}`}
        >
          <span className="inline-block bg-teal-100 text-teal-700 px-4 py-1 rounded-full text-sm font-medium mb-4">
            Our Gallery
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            See Our Work
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our clinic facilities and see the amazing transformations we've achieved for our patients.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-teal-600 text-white shadow-md'
                  : 'bg-white text-gray-600 hover:bg-teal-50 hover:text-teal-600 border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div
          ref={gridRef}
          className={`grid grid-cols-2 md:grid-cols-3 gap-4 reveal-stagger ${gridVisible ? 'visible' : ''}`}
        >
          {filtered.map((image, index) => (
            <div
              key={image.id}
              className={`relative group overflow-hidden rounded-2xl cursor-pointer ${
                index === 0 && activeCategory === 'All' ? 'md:col-span-2 md:row-span-2' : ''
              }`}
            >
              <img
                src={image.image.small}
                srcSet={`${image.image.small} 640w, ${image.image.large} 1280w`}
                sizes="(max-width: 768px) 100vw, 50vw"
                alt={image.alt}
                loading={index < 2 ? 'eager' : 'lazy'}
                className={`w-full object-cover transition-transform duration-500 group-hover:scale-110 ${
                  index === 0 && activeCategory === 'All' ? 'h-full min-h-80' : 'h-48'
                }`}
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <span className="text-teal-400 text-xs font-medium">{image.category}</span>
                <h3 className="text-white font-semibold">{image.title}</h3>
                <p className="text-gray-300 text-sm">{image.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
