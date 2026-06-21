import React from 'react';
import { Button } from '../ui/Button';
import { STORE_DATA } from '../data';
import { motion } from 'motion/react';
import { ShoppingBag } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-[90svh] flex flex-col justify-end pb-12 pt-0 w-full overflow-hidden bg-brand-beige">
      {/* Background Image Setup */}
      <div className="absolute inset-0 z-0">
         <img 
            src={STORE_DATA.heroImage} 
            alt="Hum Luxo Store" 
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
         />
         <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10 mix-blend-multiply" />
      </div>

      <div className="relative z-10 w-full px-6 max-w-xl mx-auto flex flex-col items-center text-center text-white mt-auto">
        
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, ease: "easeOut" }}
           className="w-full"
        >
          <span className="uppercase tracking-[0.2em] text-xs font-semibold mb-4 block text-brand-nude">
            Hum Luxo
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.2] mb-6 drop-shadow-sm text-brand-beige">
            Somos a Hum Luxo e selecionamos peças femininas para mulheres que valorizam estilo, elegância e qualidade.
          </h1>
          <p className="text-sm sm:text-base text-gray-200 mb-8 font-light max-w-sm mx-auto leading-relaxed">
            Moda feminina cuidadosamente escolhida para você se sentir confiante em qualquer ocasião.
          </p>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
           className="w-full flex flex-col items-center"
        >
          <Button 
            href={STORE_DATA.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            className="mb-4 text-sm sm:text-base flex gap-2 items-center justify-center uppercase tracking-wider"
          >
            <ShoppingBag className="w-5 h-5" />
            Comprar pelo WhatsApp
          </Button>

          <p className="text-xs text-brand-nude/80 font-light tracking-wide">
            Atendimento rápido • Peças selecionadas • Sem compromisso
          </p>
        </motion.div>

      </div>
    </section>
  );
}
