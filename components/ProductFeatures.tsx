import React from 'react';
import { Droplets, Sprout, Sun, Award } from 'lucide-react';

const ProductFeatures: React.FC = () => {
  const features = [
    {
      icon: <Droplets size={32} />,
      title: "Première Pression",
      description: "Extraction à froid (<27°C) uniquement par procédés mécaniques pour préserver les polyphénols."
    },
    {
      icon: <Sprout size={32} />,
      title: "Récolte Manuelle",
      description: "Olives cueillies à la main pour éviter toute oxydation et garantir une intégrité parfaite du fruit."
    },
    {
      icon: <Sun size={32} />,
      title: "100% Naturelle",
      description: "Sans filtration excessive, sans additifs. Juste le pur jus de l'olive, riche et trouble."
    },
    {
      icon: <Award size={32} />,
      title: "Acidité < 0.2%",
      description: "Une qualité Extra Vierge supérieure, gage de fraîcheur et de stabilité aromatique."
    }
  ];

  return (
    <section id="savoir-faire" className="py-24 bg-oleya-olive text-oleya-cream relative overflow-hidden">
      {/* CSS Generated Pattern for reliability */}
      <div className="absolute inset-0 opacity-10" style={{ 
        backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.3) 1px, transparent 0)', 
        backgroundSize: '24px 24px' 
      }}></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20 animate-on-scroll opacity-0">
          <span className="text-oleya-gold uppercase tracking-[0.2em] text-sm font-bold block mb-4">L'Excellence OLEYA</span>
          <h2 className="font-serif text-4xl md:text-5xl text-white">L'Or Vert dans sa forme la plus pure</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center text-center p-6 border border-white/10 hover:border-oleya-gold/50 hover:bg-white/5 transition-all duration-300 animate-on-scroll opacity-0"
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="mb-6 p-4 rounded-full bg-oleya-cream/10 text-oleya-gold">
                {feature.icon}
              </div>
              <h4 className="font-serif text-xl text-white mb-4">{feature.title}</h4>
              <p className="font-sans text-white/70 font-light leading-relaxed text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductFeatures;