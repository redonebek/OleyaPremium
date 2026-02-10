import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag } from 'lucide-react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-500 ease-in-out ${
        isScrolled ? 'bg-oleya-cream/95 shadow-md py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="z-50 group">
          <h1 className={`font-serif text-3xl font-bold tracking-widest transition-colors duration-300 ${
            isScrolled ? 'text-oleya-olive' : 'text-white'
          }`}>
            OLEYA
            <span className="block text-[10px] font-sans tracking-[0.3em] font-normal uppercase mt-1 opacity-80 group-hover:text-oleya-gold transition-colors">
              L'Authentique
            </span>
          </h1>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-12">
          {['Histoire', 'Savoir-Faire', 'Collection', 'Recettes'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className={`text-sm uppercase tracking-widest font-bold hover:text-oleya-gold transition-colors duration-300 ${
                isScrolled ? 'text-oleya-dark' : 'text-white/90'
              }`}
            >
              {item}
            </a>
          ))}
          <button 
            className={`px-6 py-2 border transition-all duration-300 uppercase text-xs tracking-widest font-bold flex items-center gap-2 ${
              isScrolled 
                ? 'border-oleya-olive text-oleya-olive hover:bg-oleya-olive hover:text-white' 
                : 'border-white text-white hover:bg-white hover:text-oleya-olive'
            }`}
          >
            <ShoppingBag size={16} />
            Boutique
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden z-50 flex items-center gap-4">
           <button 
             className={`${isScrolled ? 'text-oleya-olive' : 'text-white'}`}
             onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
           >
            {isMobileMenuOpen ? <X size={28} className="text-oleya-olive" /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-oleya-cream z-40 transform transition-transform duration-500 ease-in-out ${
        isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
      } flex flex-col justify-center items-center`}>
        <nav className="flex flex-col items-center space-y-8">
          {['Histoire', 'Savoir-Faire', 'Collection', 'Recettes'].map((item) => (
            <a 
              key={item} 
              href="#" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-2xl font-serif text-oleya-olive hover:text-oleya-gold transition-colors"
            >
              {item}
            </a>
          ))}
          <button className="mt-8 px-8 py-3 bg-oleya-olive text-white font-bold tracking-widest uppercase text-sm hover:bg-oleya-gold transition-colors">
            Commander
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;