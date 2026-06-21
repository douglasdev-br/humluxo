import React from 'react';
import { STORE_DATA } from '../data';
import { MapPin, Instagram, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-brand-dark text-brand-beige py-16 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8">
        
        <div>
          <h3 className="font-serif text-2xl font-medium mb-6 text-brand-gold tracking-wide">
            Hum Luxo
          </h3>
          <p className="text-brand-beige/70 font-light text-sm max-w-xs leading-relaxed">
            Moda feminina para mulheres elegantes, selecionada com qualidade e bom gosto.
          </p>
        </div>

        <div className="flex flex-col gap-4 text-sm font-light text-brand-beige/80">
          <h4 className="uppercase tracking-wider text-xs font-medium text-white mb-2">Contato</h4>
          <a href={STORE_DATA.whatsappLink} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-brand-gold transition-colors w-fit">
            <Phone className="w-4 h-4" />
            Comprar pelo WhatsApp
          </a>
          <a href={STORE_DATA.instagramLink} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-brand-gold transition-colors w-fit">
            <Instagram className="w-4 h-4" />
            @humluxopls
          </a>
        </div>

        <div className="flex flex-col gap-4 text-sm font-light text-brand-beige/80">
          <h4 className="uppercase tracking-wider text-xs font-medium text-white mb-2">Endereço</h4>
          <div className="flex gap-3 max-w-xs">
            <MapPin className="w-5 h-5 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              {STORE_DATA.address}
            </p>
          </div>
        </div>

      </div>

      <div className="max-w-6xl mx-auto mt-16 pt-8 border-t border-white/10 text-center flex flex-col items-center">
        <p className="text-xs text-brand-beige/50 font-light">
          &copy; {new Date().getFullYear()} {STORE_DATA.name}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
