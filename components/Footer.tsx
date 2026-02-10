import React from 'react';
import { Instagram, Facebook, Twitter, ArrowRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-oleya-dark text-oleya-cream py-20 border-t border-oleya-gold/20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          
          {/* Brand */}
          <div className="md:col-span-4">
            <h2 className="font-serif text-4xl font-bold mb-6 tracking-wider">OLEYA</h2>
            <p className="text-white/60 font-sans font-light mb-8 max-w-sm leading-relaxed">
              L'essence de la Méditerranée dans une bouteille. 
              Une huile d'olive vierge extra pour ceux qui chérissent l'authenticité et le temps long.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-white/60 hover:text-oleya-gold transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-white/60 hover:text-oleya-gold transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-white/60 hover:text-oleya-gold transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          {/* Links */}
          <div className="md:col-span-2 md:col-start-6">
            <h4 className="text-oleya-gold uppercase tracking-widest text-xs font-bold mb-6">Navigation</h4>
            <ul className="space-y-4 font-sans text-sm text-white/70">
              <li><a href="#" className="hover:text-white transition-colors">Boutique</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Notre Histoire</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Le Domaine</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Presse</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-oleya-gold uppercase tracking-widest text-xs font-bold mb-6">Légal</h4>
            <ul className="space-y-4 font-sans text-sm text-white/70">
              <li><a href="#" className="hover:text-white transition-colors">CGV</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Confidentialité</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Mentions Légales</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-4">
            <h4 className="text-oleya-gold uppercase tracking-widest text-xs font-bold mb-6">Newsletter</h4>
            <p className="text-white/60 font-sans font-light text-sm mb-6">
              Recevez nos recettes exclusives et l'actualité des récoltes.
            </p>
            <form className="flex border-b border-white/20 pb-2">
              <input 
                type="email" 
                placeholder="Votre email" 
                className="bg-transparent w-full outline-none text-white placeholder-white/30 font-sans font-light"
              />
              <button type="submit" className="text-oleya-gold hover:text-white transition-colors">
                <ArrowRight size={20} />
              </button>
            </form>
          </div>

        </div>

        <div className="mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-white/30 font-sans">
          <p>&copy; {new Date().getFullYear()} OLEYA. Tous droits réservés.</p>
          <p className="mt-4 md:mt-0">Designé avec passion.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;