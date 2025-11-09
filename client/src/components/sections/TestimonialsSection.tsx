import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function TestimonialsSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      quote: "Salem a simplifié notre accès au financement. Gain de temps, accompagnement personnalisé et procédures rapides. Fini les longues recherches de prêteurs",
      author: "Adjoua",
      role: "Commerçante, Abidjan",
    },
    {
      quote: "J'ai été très satisfaite du service d'accompagnement de Salem. Réactivité, efficacité et professionnalisme. Je recommande vivement !",
      author: "Aminata",
      role: "Agricultrice, Korhogo",
    },
    {
      quote: "Salem a révolutionné notre façon de travailler. La plateforme est simple et intuitive, et le service client est excellent. Je recommande vivement Salem à tous les entrepreneurs.",
      author: "Kouamé",
      role: "Artisan, Bouaké",
    },
    {
      quote: "Salem est un véritable atout pour notre développement. Gain de temps, d'argent et d'efficacité. Salem nous permet de nous concentrer sur l'essentiel.",
      author: "Fatou",
      role: "Restauratrice, San-Pédro",
    },
    {
      quote: "J'ai été très impressionnée par le service de Salem. J'ai eu une question sur mon dossier et l'équipe de Salem a été très réactive et efficace pour y répondre. Je suis très satisfaite de la qualité du service.",
      author: "Mamadou",
      role: "Éleveur, Man",
    },
    {
      quote: "Salem est un véritable partenaire pour notre coopérative. La plateforme nous permet d'accéder à des financements adaptés à nos besoins. Le service d'accompagnement est toujours à l'écoute et répond rapidement à nos questions. Un grand merci à l'équipe Salem !",
      author: "Yao",
      role: "Président de coopérative, Yamoussoukro",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section id="testimonials" ref={ref} className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Que disent nos utilisateurs ?
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 min-h-[280px] flex flex-col justify-center">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-xl md:text-2xl text-gray-700 mb-8 leading-relaxed italic">
                "{testimonials[currentIndex].quote}"
              </p>
              <div className="text-left">
                <p className="font-bold text-[#B783A9] text-lg">
                  {testimonials[currentIndex].author}
                </p>
                <p className="text-gray-600">
                  {testimonials[currentIndex].role}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Navigation buttons */}
          <div className="flex justify-center items-center mt-8 gap-4">
            <button
              onClick={goToPrevious}
              className="w-10 h-10 rounded-full bg-[#B783A9]/10 hover:bg-[#B783A9]/20 flex items-center justify-center transition-colors"
              aria-label="Témoignage précédent"
            >
              <ChevronLeft className="w-6 h-6 text-[#B783A9]" />
            </button>

            {/* Indicators */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex
                      ? "bg-[#B783A9] w-8"
                      : "bg-gray-300"
                  }`}
                  aria-label={`Aller au témoignage ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={goToNext}
              className="w-10 h-10 rounded-full bg-[#B783A9]/10 hover:bg-[#B783A9]/20 flex items-center justify-center transition-colors"
              aria-label="Témoignage suivant"
            >
              <ChevronRight className="w-6 h-6 text-[#B783A9]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
