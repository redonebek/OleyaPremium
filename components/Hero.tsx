import React from 'react';
import { ArrowDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1541447271487-09612b3f49f7?q=80&w=2070&auto=format&fit=crop" 
          alt="Paysage méditerranéen avec oliviers" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-fade-in-up opacity-0" style={{ animationDelay: '0.2s' }}>
        <p className="text-oleya-gold font-sans text-sm md:text-base tracking-[0.4em] uppercase mb-6 font-bold shadow-sm">
          Luxe Discret &middot; Artisanal &middot; Méditerranéen
        </p>
        <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white mb-8 leading-tight drop-shadow-lg">
          L’authenticité dans<br />
          <span className="italic text-oleya-gold font-light">chaque goutte</span>
        </h2>
        <p className="text-white/95 font-sans font-light text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed drop-shadow-md">
          Une huile d'olive vierge extra d'exception, née d'un terroir préservé et d'un geste ancestral.
          La quintessence du régime méditerranéen.
        </p>
        <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
          <button className="px-8 py-4 bg-oleya-gold text-white font-bold tracking-widest uppercase text-xs md:text-sm hover:bg-white hover:text-oleya-olive transition-all duration-300 w-48 shadow-lg">
            Découvrir
          </button>
          <button className="px-8 py-4 border border-white text-white font-bold tracking-widest uppercase text-xs md:text-sm hover:bg-white hover:text-oleya-olive transition-all duration-300 w-48 backdrop-blur-sm">
            Notre Histoire
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white animate-bounce opacity-80">
        <ArrowDown size={32} strokeWidth={1} />
      </div>
    </section>
  );
};

export default Hero;