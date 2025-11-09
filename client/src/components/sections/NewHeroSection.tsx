import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function NewHeroSection() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      
      // Masquer le texte après 100px de scroll, le montrer si on revient en haut
      if (scrollPosition > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="min-h-screen flex items-end text-white relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <picture>
          <img
            src="/images/hero-bg.jpg"
            alt=""
            className="w-full h-full object-cover"
          />
        </picture>
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      <div className="container mx-auto px-4 py-16 md:py-20 relative z-10 mb-8 md:mb-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: isVisible ? 1 : 0, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-5xl text-left"
        >
          <motion.h1 
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight tracking-tight text-white drop-shadow-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Rendre visibles ceux qui nourrissent le monde
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-white max-w-3xl leading-relaxed font-normal"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Des données fiables pour accélérer le secteur agricole et promouvoir l'équité parmi les producteurs
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
