import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { useMobile } from "@/hooks/use-mobile";
import { motion } from "framer-motion";
import throttle from "lodash/throttle";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [isVisible, setIsVisible] = useState(true);
  const [isCompact, setIsCompact] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lastScrollY = useRef(0);
  const scrollingUp = useRef(false);
  const isMobile = useMobile();
  
  useEffect(() => {
    const handleSectionDetection = () => {
      // Déterminer quelle section est actuellement visible
      const sections = [
        "problem",
        "solution",
        "how-it-works",
        "technology",
        "results",
        "impact",
        "contact"
      ];
      
      const currentPosition = window.scrollY + 200; // Un petit offset pour une meilleure détection
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            currentPosition >= offsetTop && 
            currentPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
      
      // Si au sommet de la page, aucune section n'est active
      if (window.scrollY < 100) {
        setActiveSection("");
      }
    };

    const handleScroll = throttle(() => {
      const currentScrollY = window.scrollY;
      
      // Déterminer la direction du défilement
      scrollingUp.current = currentScrollY < lastScrollY.current;
      
      // Vérifier si la page est défilée
      if (currentScrollY > 50) {
        setIsScrolled(true);
        
        // Si on défile vers le haut après avoir défilé vers le bas
        if (scrollingUp.current && currentScrollY > 100) {
          setIsVisible(true);
          // Ajouter un très petit délai avant de passer en mode compact
          setTimeout(() => {
            setIsCompact(true);
          }, 20);
        } 
        // Si on défile vers le bas
        else if (!scrollingUp.current && currentScrollY > 100) {
          // D'abord désactiver le mode compact si actif
          if (isCompact) {
            setIsCompact(false);
            // Puis après une courte transition, masquer le header
            setTimeout(() => {
              setIsVisible(false);
            }, 20);
          } else {
            setIsVisible(false);
          }
        }
      } else {
        // Au sommet de la page
        setIsScrolled(false);
        setIsVisible(true);
        setIsCompact(false);
      }
      
      lastScrollY.current = currentScrollY;
      
      // Déterminer la section active
      handleSectionDetection();
    }, 150); // Throttle à 150ms pour optimiser les performances
    
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header 
      className={`
        fixed top-0 w-full z-[55] transition-all duration-300 ease-in-out
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full'}
        ${isCompact 
          ? 'bg-white shadow-md py-0' 
          : isScrolled 
            ? 'bg-gradient-to-b from-black/40 to-transparent backdrop-blur-0' 
            : 'bg-gradient-to-b from-black/50 to-transparent'
        }
        ${isCompact ? 'header-compact' : ''}
      `}
    >
      <div 
        className={`
          ${isCompact 
            ? 'max-w-[1000px] mx-auto flex items-center justify-center w-full relative h-[4.5rem]' 
            : 'container nav-container before:absolute before:inset-0 before:bg-transparent before:z-[-1]'
          }
        `}
      >
        <Link 
          href="/" 
          className={`
            flex items-center
            ${isCompact 
              ? 'h-full px-5 z-[60] flex items-center justify-center' 
              : 'pt-2 space-x-2'
            }
          `}
        >
          <div className={`
            flex items-center justify-center relative z-[60]
            ${isCompact ? 'h-full flex items-center justify-center flex-1' : 'overflow-visible'}
          `}>
            <img 
              src="/salem-logo-rose.png" 
              alt="Salem Logo" 
              className={`
                transition-all duration-300 ease-in-out object-contain
                ${isCompact ? 'h-[3.78rem] my-auto' : 'h-[7.5rem]'} 
              `}
            />
          </div>
        </Link>
        
        {/* Desktop Navigation */}
        <nav className={`
          hidden md:flex md:items-center 
          transition-all duration-300 ease-in-out h-full
          ${isCompact ? 'md:translate-y-0 md:space-x-5' : 'md:translate-y-1 md:space-x-6'}
        `}>
          <a 
            href="#problem" 
            className={`
              nav-link 
              ${activeSection === "problem" ? "active" : ""}
              ${isCompact ? "text-black hover:text-[#B783A9]" : ""}
            `}
          >
            Problème
          </a>
          <a 
            href="#solution" 
            className={`
              nav-link 
              ${activeSection === "solution" ? "active" : ""}
              ${isCompact ? "text-black hover:text-[#B783A9]" : ""}
            `}
          >
            Solution
          </a>
          <a 
            href="#how-it-works" 
            className={`
              nav-link 
              ${activeSection === "how-it-works" ? "active" : ""}
              ${isCompact ? "text-black hover:text-[#B783A9]" : ""}
            `}
          >
            Fonctionnement
          </a>
          <a 
            href="#technology" 
            className={`
              nav-link 
              ${activeSection === "technology" ? "active" : ""}
              ${isCompact ? "text-black hover:text-[#B783A9]" : ""}
            `}
          >
            Technologie
          </a>
          <a 
            href="#results" 
            className={`
              nav-link 
              ${activeSection === "results" ? "active" : ""}
              ${isCompact ? "text-black hover:text-[#B783A9]" : ""}
            `}
          >
            Résultats
          </a>
          <a 
            href="#impact" 
            className={`
              nav-link 
              ${activeSection === "impact" ? "active" : ""}
              ${isCompact ? "text-black hover:text-[#B783A9]" : ""}
            `}
          >
            Impact
          </a>
          <a 
            href="#contact" 
            className={`
              bg-[#B783A9] text-white rounded-full font-bold transition-all hover:bg-[#9e6c90]
              ${isCompact ? 'text-base py-2 px-5' : 'text-lg py-3 px-6'}
            `}
          >
            Contact
          </a>
        </nav>
        
        <div className={`
          flex items-center gap-4
          ${isCompact ? 'h-full pr-4 z-[60]' : ''}
        `}>
          {/* Mobile Menu */}
          {isMobile && (
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              {!mobileMenuOpen && (
                <SheetTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className={`md:hidden ${isCompact ? 'text-black' : 'text-white'}`}
                  >
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
              )}
              <SheetContent side="right" className="w-[80vw] sm:w-[385px]">
                <SheetTitle className="sr-only">Menu de navigation</SheetTitle>
                <SheetDescription className="sr-only">
                  Accédez aux différentes sections de la page
                </SheetDescription>
                <nav className="flex flex-col gap-6 mt-20">
                  <a 
                    href="#problem" 
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-xl font-medium transition-colors ${activeSection === "problem" ? "text-[#B783A9]" : "text-gray-700 hover:text-[#B783A9]"}`}
                  >
                    Problème
                    {activeSection === "problem" && (
                      <div className="h-[3px] w-10 bg-[#B783A9] rounded-full mt-1"></div>
                    )}
                  </a>
                  <a 
                    href="#solution" 
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-xl font-medium transition-colors ${activeSection === "solution" ? "text-[#B783A9]" : "text-gray-700 hover:text-[#B783A9]"}`}
                  >
                    Solution
                    {activeSection === "solution" && (
                      <div className="h-[3px] w-10 bg-[#B783A9] rounded-full mt-1"></div>
                    )}
                  </a>
                  <a 
                    href="#how-it-works" 
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-xl font-medium transition-colors ${activeSection === "how-it-works" ? "text-[#B783A9]" : "text-gray-700 hover:text-[#B783A9]"}`}
                  >
                    Fonctionnement
                    {activeSection === "how-it-works" && (
                      <div className="h-[3px] w-10 bg-[#B783A9] rounded-full mt-1"></div>
                    )}
                  </a>
                  <a 
                    href="#technology" 
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-xl font-medium transition-colors ${activeSection === "technology" ? "text-[#B783A9]" : "text-gray-700 hover:text-[#B783A9]"}`}
                  >
                    Technologie
                    {activeSection === "technology" && (
                      <div className="h-[3px] w-10 bg-[#B783A9] rounded-full mt-1"></div>
                    )}
                  </a>
                  <a 
                    href="#results" 
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-xl font-medium transition-colors ${activeSection === "results" ? "text-[#B783A9]" : "text-gray-700 hover:text-[#B783A9]"}`}
                  >
                    Résultats
                    {activeSection === "results" && (
                      <div className="h-[3px] w-10 bg-[#B783A9] rounded-full mt-1"></div>
                    )}
                  </a>
                  <a 
                    href="#impact" 
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-xl font-medium transition-colors ${activeSection === "impact" ? "text-[#B783A9]" : "text-gray-700 hover:text-[#B783A9]"}`}
                  >
                    Impact
                    {activeSection === "impact" && (
                      <div className="h-[3px] w-10 bg-[#B783A9] rounded-full mt-1"></div>
                    )}
                  </a>
                  <a 
                    href="#contact" 
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-xl font-bold px-6 py-2.5 bg-[#B783A9] text-white rounded-full transition-all hover:bg-[#9e6c90]"
                  >
                    Contact
                  </a>
                </nav>
              </SheetContent>
            </Sheet>
          )}
        </div>
      </div>
    </header>
  );
}
