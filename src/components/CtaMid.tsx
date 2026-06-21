import React from 'react';
import { STORE_DATA } from '../data';
import { Button } from '../ui/Button';
import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

export function CtaMid() {
  return (
    <section className="py-20 px-6 max-w-3xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="bg-brand-dark text-white p-10 md:p-16 rounded-sm flex flex-col items-center"
      >
        <MessageCircle className="w-10 h-10 text-brand-gold mb-6 stroke-1" />
        <h2 className="font-serif text-2xl md:text-3xl font-medium mb-4 leading-snug">
          Encontrou algo que combina com você?
        </h2>
        <p className="text-brand-beige/80 font-light text-sm md:text-base mb-10 max-w-md mx-auto">
          Fale conosco agora mesmo e receba atendimento personalizado para tirar dúvidas e fechar seu pedido.
        </p>
        
        <div className="w-full max-w-sm">
          <Button 
            href={STORE_DATA.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            className="uppercase tracking-widest text-xs py-4"
          >
            Falar no WhatsApp
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
