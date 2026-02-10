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
      
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
         <img 
          src="https://images.unsplash.com/photo-1596131461971-125c16027a44?q=80&w=2000&auto=format&fit=crop" 
          alt="Feuillage d'olivier texture" 
          className="w-full h-full object-cover opacity-20"
          referrerPolicy="no-referrer"
        />
        {/* Gradient Overlay for readability and brand color tint */}
        <div className="absolute inset-0 bg-gradient-to-b from-oleya-olive/95 via-oleya-olive/80 to-oleya-dark/90 mix-blend-multiply"></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20 animate-on-scroll opacity-0">
          <span className="text-oleya-gold uppercase tracking-[0.2em] text-sm font-bold block mb-4">L'Excellence OLEYA</span>
          <h2 className="font-serif text-4xl md:text-5xl text-white">L'Or Vert dans sa forme la plus pure</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center text-center p-6 border border-white/10 hover:border-oleya-gold/50 hover:bg-white/5 transition-all duration-300 animate-on-scroll opacity-0 backdrop-blur-sm rounded-sm"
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