import React, { useState } from 'react';
import { PRODUCT_IMAGES } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Take a subset for the main grid to keep it elegant, or show all with lazy load. 
  // Let's show first 12 initially, and perhaps a "ver mais" if needed, but user said mobile first. 
  // A clean 2-column grid is great.
  const displayImages = PRODUCT_IMAGES.slice(0, 16);

  return (
    <section className="py-20 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-12">
         <span className="uppercase tracking-[0.2em] text-xs font-semibold mb-3 block text-brand-gold">
            Catálogo
          </span>
        <h2 className="font-serif text-3xl md:text-4xl font-medium text-brand-dark mb-4">
          Nossas Peças
        </h2>
        <p className="font-light text-brand-dark/60 text-sm max-w-md mx-auto">
          Explore nossa seleção especial, pensada no seu conforto e elegância.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {displayImages.map((src, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            viewport={{ once: true, margin: "-50px" }}
            className="aspect-[3/4] relative group cursor-pointer overflow-hidden rounded-sm bg-stone-100"
            onClick={() => setSelectedImage(src)}
          >
            <img 
              src={src} 
              alt={`Peça ${index + 1}`}
              loading="lazy"
              className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
          >
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 p-2 text-white/70 hover:text-white transition-colors"
            >
              <X className="w-8 h-8" strokeWidth={1.5} />
            </button>
            <motion.img
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              src={selectedImage}
              alt="Zoomed product"
              className="max-w-full max-h-[90vh] object-contain rounded-sm"
              onClick={(e) => e.stopPropagation()}
              referrerPolicy="no-referrer"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
