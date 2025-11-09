import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function MissionSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="mission" ref={ref} className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
              Notre mission
            </h2>
            <p className="text-xl md:text-2xl text-gray-700 leading-relaxed">
              Créer un système financier inclusif qui répond aux besoins réels des entrepreneurs sous-bancarisés, en construisant un pont durable entre ces acteurs économiques et les institutions financières.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}