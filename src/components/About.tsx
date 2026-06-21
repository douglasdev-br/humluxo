import React from 'react';
import { STORE_DATA } from '../data';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';

export function About() {
  const differentials = [
    "Atendimento personalizado",
    "Novidades frequentes",
    "Peças de qualidade",
    "Moda atual e elegante",
    "Compra fácil pelo WhatsApp"
  ];

  return (
    <section className="py-24 px-6 md:px-12 max-w-4xl mx-auto bg-brand-beige">
      <div className="flex flex-col md:flex-row gap-12 lg:gap-20 items-center">
        
        {/* Image side */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="w-full md:w-1/2"
        >
          <div className="relative aspect-[3/4] w-full overflow-hidden">
            <img 
              src={STORE_DATA.heroImage} 
              alt="Sobre a Hum Luxo" 
              className="w-full h-full object-cover rounded-sm grayscale-[0.2]"
              referrerPolicy="no-referrer"
            />
            {/* Subtle border overlay pattern */}
            <div className="absolute inset-0 border-[1px] border-white/20 m-4 rounded-sm"></div>
          </div>
        </motion.div>

        {/* Text side */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true, margin: "-100px" }}
          className="w-full md:w-1/2 flex flex-col justify-center"
        >
          <span className="uppercase tracking-[0.2em] text-xs font-semibold mb-4 block text-brand-gold">
            Nossa Essência
          </span>
          <h2 className="font-serif text-3xl lg:text-4xl font-medium mb-6 leading-tight text-brand-dark">
            Quem Somos
          </h2>
          <p className="text-brand-dark/70 font-light mb-8 text-base md:text-lg leading-relaxed">
            "Na Hum Luxo acreditamos que a roupa certa transforma autoestima em confiança. Trabalhamos com peças escolhidas para valorizar o estilo de cada cliente."
          </p>

          <div className="flex flex-col gap-3">
            {differentials.map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-brand-gold/10 flex items-center justify-center shrink-0">
                   <Check className="w-3 h-3 text-brand-gold" />
                </div>
                <span className="text-sm md:text-base font-light text-brand-dark/80">{item}</span>
              </div>
            ))}
          </div>

        </motion.div>
      </div>
    </section>
  );
}
