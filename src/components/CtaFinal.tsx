import React from 'react';
import { STORE_DATA } from '../data';
import { Button } from '../ui/Button';
import { ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';

export function CtaFinal() {
  return (
    <section className="py-32 px-6 relative bg-brand-nude/30 border-t border-brand-nude">
      <div className="max-w-2xl mx-auto text-center flex flex-col items-center">
        <span className="uppercase tracking-[0.2em] text-xs font-semibold mb-6 block text-brand-gold">
          Transforme seu visual
        </span>
        <h2 className="font-serif text-3xl md:text-5xl font-medium mb-8 leading-tight text-brand-dark">
          Renove seu guarda-roupa com peças que valorizam seu estilo.
        </h2>
        <p className="text-brand-dark/70 font-light text-base md:text-lg mb-12">
          Fale conosco agora mesmo e descubra nossas novidades exlusivas.
        </p>
        
        <div className="w-full max-w-sm">
          <Button 
            href={STORE_DATA.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="uppercase tracking-widest text-xs py-5 flex items-center justify-center gap-2"
          >
            <ShoppingBag className="w-4 h-4" />
            Comprar pelo WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
}
