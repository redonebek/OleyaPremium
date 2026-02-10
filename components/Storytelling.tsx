import React from 'react';

const Storytelling: React.FC = () => {
  return (
    <section id="histoire" className="py-24 md:py-32 bg-oleya-cream">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Image Grid / Composition */}
          <div className="w-full lg:w-1/2 relative animate-on-scroll opacity-0 transition-opacity duration-1000">
            <div className="relative z-10">
               <img 
                src="https://images.unsplash.com/photo-1507692813583-05b6301297d3?q=80&w=1000&auto=format&fit=crop" 
                alt="Tronc d'olivier millénaire" 
                className="w-full h-[500px] object-cover shadow-2xl" 
                style={{ borderRadius: '2px' }}
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative Offset Image */}
            <div className="absolute -bottom-10 -right-10 w-2/3 h-2/3 z-20 hidden md:block">
              <img 
                src="https://images.unsplash.com/photo-1620917670397-a333b79d88c4?q=80&w=1000&auto=format&fit=crop" 
                alt="Bouteille d'huile d'olive et lumière dorée" 
                className="w-full h-full object-cover shadow-2xl border-8 border-oleya-cream"
                referrerPolicy="no-referrer"
              />
            </div>
             {/* Decorative Element */}
             <div className="absolute -top-10 -left-10 w-32 h-32 border border-oleya-olive/20 z-0"></div>
          </div>

          {/* Text Content */}
          <div className="w-full lg:w-1/2 animate-on-scroll opacity-0 transition-opacity duration-1000 delay-300">
            <div className="mb-6 flex items-center gap-4">
               <div className="h-[1px] w-12 bg-oleya-gold"></div>
               <span className="text-oleya-gold uppercase tracking-[0.2em] text-sm font-bold">L'Héritage</span>
            </div>
            <h3 className="font-serif text-4xl md:text-5xl text-oleya-olive mb-8 leading-tight">
              Un fragment de paysage, <br/>
              <span className="italic font-light">un geste éternel</span>.
            </h3>
            <p className="font-sans text-oleya-dark/80 text-lg leading-relaxed mb-6 font-light">
              OLEYA n'est pas seulement une huile, c'est la mémoire d'une terre brûlée par le soleil et caressée par le vent marin. Nos oliviers centenaires, aux troncs noueux et sages, sont les gardiens d'une tradition immuable.
            </p>
            <p className="font-sans text-oleya-dark/80 text-lg leading-relaxed mb-10 font-light">
              Du champ à la table, nous cultivons le concept du "Slow Life". Chaque olive est cueillie à la main à l'aube, pressée à froid dans les heures qui suivent, pour capturer l'essence verte et ardente du fruit parfait.
            </p>
            
            <button className="text-oleya-olive uppercase tracking-widest text-xs font-bold border-b border-oleya-olive pb-2 hover:text-oleya-gold hover:border-oleya-gold transition-colors">
              Lire notre manifeste
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Storytelling;