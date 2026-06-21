import React from 'react';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Gallery } from './components/Gallery';
import { Features } from './components/Features';
import { CtaMid } from './components/CtaMid';
import { HowItWorks } from './components/HowItWorks';
import { CarouselSection } from './components/CarouselSection';
import { CtaFinal } from './components/CtaFinal';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <main className="w-full min-h-screen overflow-x-hidden flex flex-col font-sans text-brand-dark bg-brand-beige selection:bg-brand-gold selection:text-white">
      <Hero />
      <About />
      <Gallery />
      <Features />
      <CtaMid />
      <HowItWorks />
      <CarouselSection />
      <CtaFinal />
      <Footer />
    </main>
  );
}
