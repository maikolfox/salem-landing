import { useEffect } from "react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

// New sections without images
import NewHeroSection from "../components/sections/NewHeroSection";
import ProblemSection from "../components/sections/ProblemSection";
import SolutionSection from "../components/sections/SolutionSection";
import NewHowItWorksSection from "../components/sections/NewHowItWorksSection";
import NewTechnologySection from "../components/sections/NewTechnologySection";
import ResultsSection from "../components/sections/ResultsSection";
import StatsSection from "../components/sections/StatsSection";
import ImpactSection from "../components/sections/ImpactSection";
import CTASection from "../components/sections/CTASection";
import ContactSection from "../components/sections/ContactSection";

export default function Home() {
  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
    
    // Smooth scroll for anchor links
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');
      
      if (anchor && anchor.hash && anchor.hash.startsWith('#')) {
        e.preventDefault();
        const targetElement = document.querySelector(anchor.hash);
        
        if (targetElement) {
          window.scrollTo({
            top: targetElement.getBoundingClientRect().top + window.scrollY - 80,
            behavior: 'smooth'
          });
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);
    
    return () => {
      document.removeEventListener('click', handleAnchorClick);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white relative">
      <main>
        {/* Hero Section */}
        <NewHeroSection />
        
        {/* Problem Section */}
        <ProblemSection />
        
        {/* Solution Section */}
        <SolutionSection />
        
        {/* How It Works */}
        <NewHowItWorksSection />
        
        {/* Technology: AI & Blockchain */}
        <NewTechnologySection />
        
        {/* Results */}
        <ResultsSection />
        
        {/* Stats */}
        <StatsSection />
        
        {/* Impact */}
        <ImpactSection />
        
        {/* Call to Action */}
        <CTASection />
        
        {/* Contact */}
        <ContactSection />
      </main>
      <Header />
      <Footer />
    </div>
  );
}
