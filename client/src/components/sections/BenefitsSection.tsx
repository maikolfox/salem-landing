import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function BenefitsSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const benefits = [
    {
      title: "Accès facilité au financement",
      description: "En réduisant les barrières entre les entrepreneurs informels et les institutions financières, Salem propose des solutions de financement adaptées et accessibles. Avec Salem, plus besoin de démarches complexes pour obtenir un financement.",
      image: "/images/salem-site-2.jpg",
      imagePosition: "left" as const,
    },
    {
      title: "Accompagnement personnalisé en 24h",
      description: "Nous collectons les demandes sur le terrain, les analysons et vous accompagnons tout au long du processus. Avec Salem, bénéficiez d'un suivi rapide et d'un accompagnement adapté à vos besoins.",
      image: "/images/salem-site.jpg",
      imagePosition: "right" as const,
    },
    {
      title: "Traçable et de Qualité",
      description: "En travaillant de près avec les entrepreneurs et les institutions financières pour vous assurer un service de qualité, Salem garantit la traçabilité complète de chaque demande de financement du début à la fin !",
      image: "/images/site-4.png",
      imagePosition: "left" as const,
    },
  ];

  return (
    <section id="benefits" ref={ref} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Économisez du temps et de l'argent avec Salem
          </h2>
        </motion.div>

        <div className="space-y-20">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`flex flex-col ${
                benefit.imagePosition === "left"
                  ? "md:flex-row"
                  : "md:flex-row-reverse"
              } gap-8 md:gap-12 items-center`}
            >
              {/* Image */}
              <div className="w-full md:w-1/2">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg">
                  <img
                    src={benefit.image}
                    alt={benefit.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="w-full md:w-1/2">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  {benefit.title}
                </h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
