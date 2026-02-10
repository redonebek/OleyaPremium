import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Storytelling from './components/Storytelling';
import ProductFeatures from './components/ProductFeatures';
import Experience from './components/Experience';
import Footer from './components/Footer';

const App: React.FC = () => {
  // Simple intersection observer setup for fade-in animations on scroll
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in-up');
          entry.target.classList.remove('opacity-0');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1
    });

    document.querySelectorAll('.animate-on-scroll').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="font-sans selection:bg-oleya-gold selection:text-white">
      <Header />
      <main>
        <Hero />
        <Storytelling />
        <ProductFeatures />
        <Experience />
      </main>
      <Footer />
    </div>
  );
};

export default App;