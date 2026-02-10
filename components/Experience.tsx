import React from 'react';

const Experience: React.FC = () => {
  return (
    <section id="recettes" className="py-24 bg-oleya-beige">
      <div className="container mx-auto px-6">
        
        <div className="text-center mb-16 animate-on-scroll opacity-0">
          <h2 className="font-serif text-4xl md:text-6xl text-oleya-olive mb-6">L'Art de Vivre Méditerranéen</h2>
          <p className="font-sans text-oleya-dark/70 text-lg max-w-2xl mx-auto font-light">
            OLEYA n'est pas un ingrédient, c'est la touche finale. Le "Signature Serve" qui sublime un plat simple en un festin royal.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Card 1 */}
          <div className="group cursor-pointer animate-on-scroll opacity-0 transition-all duration-500">
            <div className="relative overflow-hidden h-96 mb-6">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?q=80&w=1000&auto=format&fit=crop" 
                alt="Pain de campagne et bol d'huile d'olive" 
                className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-6 left-6 z-20">
                <span className="bg-oleya-gold text-white text-xs font-bold px-3 py-1 uppercase tracking-widest">Rituel</span>
              </div>
            </div>
            <h3 className="font-serif text-2xl text-oleya-olive mb-2 group-hover:text-oleya-gold transition-colors">Le Pain Rompu</h3>
            <p className="text-oleya-dark/60 font-sans font-light">Juste du pain au levain, grillé, frotté d'ail, et noyé d'OLEYA.</p>
          </div>

           {/* Card 2 */}
           <div className="group cursor-pointer animate-on-scroll opacity-0 transition-all duration-500 delay-150">
            <div className="relative overflow-hidden h-96 mb-6">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1000&auto=format&fit=crop" 
                alt="Salade" 
                className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-6 left-6 z-20">
                <span className="bg-oleya-gold text-white text-xs font-bold px-3 py-1 uppercase tracking-widest">Frais</span>
              </div>
            </div>
            <h3 className="font-serif text-2xl text-oleya-olive mb-2 group-hover:text-oleya-gold transition-colors">Salade de Saison</h3>
            <p className="text-oleya-dark/60 font-sans font-light">Roquette sauvage, figues, chèvre frais. Un filet d'or pour lier le tout.</p>
          </div>

           {/* Card 3 */}
           <div className="group cursor-pointer animate-on-scroll opacity-0 transition-all duration-500 delay-300">
            <div className="relative overflow-hidden h-96 mb-6">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1519708227418-580239970c94?q=80&w=1000&auto=format&fit=crop" 
                alt="Poisson grillé servi avec citron" 
                className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-6 left-6 z-20">
                <span className="bg-oleya-gold text-white text-xs font-bold px-3 py-1 uppercase tracking-widest">Chaud</span>
              </div>
            </div>
            <h3 className="font-serif text-2xl text-oleya-olive mb-2 group-hover:text-oleya-gold transition-colors">Poisson Grillé</h3>
            <p className="text-oleya-dark/60 font-sans font-light">En finition sur un loup de mer sortant du feu. La simplicité absolue.</p>
          </div>

        </div>

        <div className="mt-16 text-center">
            <button className="px-10 py-4 bg-oleya-olive text-white font-bold tracking-[0.2em] uppercase text-sm hover:bg-oleya-dark transition-colors shadow-xl">
                Voir toutes les recettes
            </button>
        </div>
      </div>
    </section>
  );
};

export default Experience;