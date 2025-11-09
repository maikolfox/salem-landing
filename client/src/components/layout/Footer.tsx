import { Link } from "wouter";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gray-800 text-white pt-12 pb-6">
      <div className="container">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <Link href="/" className="mb-4">
            <img src="/salem-logo-rose.png" alt="Salem Logo" className="h-24" />
          </Link>
        </div>
        
        {/* Navigation */}
        <div className="flex justify-center mb-8">
          <nav className="flex flex-wrap justify-center">
            <a href="#problem" className="px-4 py-2 text-gray-300 hover:text-white transition-colors">Problème</a>
            <a href="#solution" className="px-4 py-2 text-gray-300 hover:text-white transition-colors">Solution</a>
            <a href="#how-it-works" className="px-4 py-2 text-gray-300 hover:text-white transition-colors">Fonctionnement</a>
            <a href="#technology" className="px-4 py-2 text-gray-300 hover:text-white transition-colors">Technologie</a>
            <a href="#results" className="px-4 py-2 text-gray-300 hover:text-white transition-colors">Résultats</a>
            <a href="#impact" className="px-4 py-2 text-gray-300 hover:text-white transition-colors">Impact</a>
            <a href="#contact" className="px-4 py-2 text-gray-300 hover:text-white transition-colors">Contact</a>
          </nav>
        </div>
        
        {/* Copyright */}
        <div className="pt-6 border-t border-gray-700 text-center">
          <p className="text-gray-400 text-sm">
            &copy; {currentYear} SALEM+ | Business-Salem . Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
