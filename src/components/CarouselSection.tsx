import React, { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { PRODUCT_IMAGES } from '../data';

export function CarouselSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'center' }, [Autoplay({ delay: 3000, stopOnInteraction: false })]);
  
  // We'll use a mix of specific images to represent "vitrine" or "coleção"
  const carouselItems = [
    { src: PRODUCT_IMAGES[2], label: "Novidades da coleção" },
    { src: PRODUCT_IMAGES[5], label: "Peças selecionadas" },
    { src: PRODUCT_IMAGES[9], label: "Moda feminina" },
    { src: PRODUCT_IMAGES[12], label: "Atendimento personalizado" },
    { src: PRODUCT_IMAGES[15], label: "Beleza em detalhes" },
    { src: PRODUCT_IMAGES[20], label: "Estilo & Conforto" },
  ];

  return (
    <section className="py-24 overflow-hidden bg-[#faf9f8]">
      <div className="text-center mb-12 px-6">
        <h2 className="font-serif text-3xl md:text-4xl font-medium text-brand-dark mb-4">
          Mais Estilo para Você
        </h2>
        <p className="font-light text-brand-dark/60 text-sm max-w-md mx-auto">
          Inspirações para o seu dia a dia.
        </p>
      </div>

      <div className="w-full relative" ref={emblaRef}>
        <div className="flex touch-pan-y" style={{ backfaceVisibility: 'hidden' }}>
          {carouselItems.map((item, index) => (
            <div 
              key={index} 
              className="flex-[0_0_80%] sm:flex-[0_0_40%] md:flex-[0_0_30%] lg:flex-[0_0_25%] min-w-0 pl-4 relative"
            >
              <div className="aspect-[3/4] relative overflow-hidden rounded-sm group">
                <img 
                  src={item.src} 
                  alt={item.label} 
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent bottom-0 h-1/2 mt-auto flex items-end p-6">
                  <p className="text-white font-medium tracking-wide text-sm drop-shadow-sm">
                    {item.label}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
