import React from 'react';
import { Sparkles, HeartHandshake, Scissors, Ribbon, MessageCircle, UserCheck } from 'lucide-react';
import { motion } from 'motion/react';

export function Features() {
  const features = [
    {
      icon: <Scissors className="w-5 h-5" strokeWidth={1.5} />,
      title: "Peças selecionadas",
      description: "Curadoria minuciosa focada em caimento perfeito e tendências elegantes."
    },
    {
      icon: <HeartHandshake className="w-5 h-5" strokeWidth={1.5} />,
      title: "Atendimento humanizado",
      description: "Auxiliamos na escolha de tamanhos e opções com dedicação e carinho."
    },
    {
      icon: <Sparkles className="w-5 h-5" strokeWidth={1.5} />,
      title: "Moda feminina atual",
      description: "Looks versáteis que transitam entre o casual chique e o trabalho."
    },
    {
      icon: <Ribbon className="w-5 h-5" strokeWidth={1.5} />,
      title: "Qualidade em detalhes",
      description: "Acabamentos impecáveis e tecidos duráveis e confortáveis."
    },
    {
      icon: <MessageCircle className="w-5 h-5" strokeWidth={1.5} />,
      title: "Compra rápida",
      description: "Facilidade de realizar sua compra diretamente pelo WhatsApp."
    },
    {
      icon: <UserCheck className="w-5 h-5" strokeWidth={1.5} />,
      title: "Contato direto",
      description: "Fale com as donas da marca, garantindo clareza e transparência."
    }
  ];

  return (
    <section className="py-24 px-6 bg-brand-nude/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="uppercase tracking-[0.2em] text-xs font-semibold mb-3 block text-brand-gold">
            Nossos Valores
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-medium text-brand-dark mb-4">
            Por que escolher a Hum Luxo?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true, margin: "-50px" }}
              className="flex flex-col items-center text-center p-6"
            >
              <div className="w-14 h-14 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold mb-6 relative">
                 <div className="absolute inset-0 rounded-full border border-brand-gold/20 scale-110"></div>
                 {feature.icon}
              </div>
              <h3 className="text-lg font-medium text-brand-dark mb-3 tracking-wide">{feature.title}</h3>
              <p className="text-brand-dark/70 font-light text-sm leading-relaxed max-w-xs">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
