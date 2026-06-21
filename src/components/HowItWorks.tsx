import React from 'react';
import { motion } from 'motion/react';

export function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "Entre em contato",
      desc: "Clique no botão e inicie uma conversa com nossa equipe pelo WhatsApp."
    },
    {
      num: "02",
      title: "Receba informações",
      desc: "Enviamos fotos detalhadas, tamanhos disponíveis e esclarecemos dúvidas."
    },
    {
      num: "03",
      title: "Finalize o pedido",
      desc: "Escolha suas peças favoritas, defina a forma de pagamento e entrega."
    }
  ];

  return (
    <section className="py-24 px-6 bg-brand-beige">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="uppercase tracking-[0.2em] text-xs font-semibold mb-3 block text-brand-gold">
            Praticidade
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-medium text-brand-dark mb-4">
            Como Funciona
          </h2>
        </div>

        <div className="flex flex-col md:flex-row gap-8 lg:gap-12 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-[1.35rem] left-[10%] right-[10%] h-[1px] bg-brand-gold/20 z-0"></div>

          {steps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true, margin: "-50px" }}
              className="flex-1 flex flex-col items-center text-center relative z-10"
            >
              <div className="w-12 h-12 bg-brand-beige border border-brand-gold text-brand-gold rounded-full flex items-center justify-center font-serif text-lg mb-6 shrink-0 relative">
                 {step.num}
                 {/* Circle ripple effect */}
                 <div className="absolute inset-[-4px] rounded-full border border-brand-gold/30"></div>
              </div>
              <h3 className="text-lg font-medium text-brand-dark mb-3">{step.title}</h3>
              <p className="font-light text-brand-dark/70 text-sm leading-relaxed max-w-xs">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
