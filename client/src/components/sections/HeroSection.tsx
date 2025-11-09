import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Button } from "../../components/ui/button";
import { ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";

// Exporter la fonction pour pouvoir l'utiliser dans Header.tsx
export function useHeroBackground() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [prevSlide, setPrevSlide] = useState(0);
  const slides = [
    '/images/salem-site-2.jpg',
    '/images/salem-site.jpg',
    '/images/site-4.png',
    '/images/site-7.jpg'
  ];
  
  useEffect(() => {
    // Automatisation du carrousel
    const interval = setInterval(() => {
      setPrevSlide(currentSlide);
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 7000); // Change d'image toutes les 7 secondes
    
    return () => clearInterval(interval);
  }, [currentSlide]);

  return { currentSlide, prevSlide, slides };
}

export default function HeroSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  
  const { currentSlide, prevSlide, slides } = useHeroBackground();

  return (
    <section 
      ref={ref}
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Carrousel d'images en arrière-plan */}
      <div className="absolute inset-0 w-full h-full">
        {slides.map((slide, index) => (
          <div 
            key={index}
            className={`absolute inset-0 w-full h-full bg-cover ${
              currentSlide === index 
                ? 'opacity-100 z-20' 
                : prevSlide === index 
                  ? 'opacity-0 z-10' 
                  : 'opacity-0 z-0'
            }`}
            style={{ 
              backgroundImage: `url(${slide})`,
              transition: 'opacity 3s cubic-bezier(0.4, 0, 0.2, 1), transform 7s ease-out',
              transform: currentSlide === index ? 'scale(1.05)' : 'scale(1)',
              transformOrigin: 'center center',
              backgroundPosition: index === 1 ? '50% 35%' : 'center top',
              objectFit: 'cover',
              objectPosition: index === 1 ? 'center 35%' : 'center top'
            }}
          />
        ))}
        {/* Superposition de dégradé rose (clair en haut, foncé en bas) */}
        <div className="absolute inset-0 z-[25] bg-gradient-to-b from-[#B783A9]/30 via-[#B783A9]/50 to-[#B783A9]/85"></div>
      </div>
      
      {/* Pattern overlay */}
      <div className="absolute inset-0 z-[26] bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQgPSIyMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CiAgPGNpcmNsZSBjeD0iMTAiIGN5PSIxMCIgcj0iMiIgZmlsbD0iI2ZmZmZmZiIgZmlsbC1vcGFjaXR5PSIwLjEiLz4KPC9zdmc+')] opacity-20"></div>
      <div className="absolute top-0 right-0 w-full h-full z-[27] bg-gradient-to-b from-black/40 via-transparent to-black/40"></div>
      
      <div className="container mx-auto px-4 md:px-6 z-[30] py-32 mt-20 md:mt-24">
        <div className="flex flex-col items-center justify-center max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-white text-center"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight">
              Salem permet aux entrepreneurs informels d'accéder au financement et de se faire accompagner au meilleur prix
            </h1>
            
            <p className="text-xl md:text-2xl text-white mb-12 leading-relaxed font-light">
              La plateforme digitale de microfinance pour les entrepreneurs d'Afrique de l'Ouest
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#benefits" className="inline-block">
                <Button
                  size="lg"
                  className="bg-white hover:bg-gray-100 text-[#B783A9] font-semibold rounded-full px-8 py-6 text-lg"
                >
                  Découvrir Salem
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}