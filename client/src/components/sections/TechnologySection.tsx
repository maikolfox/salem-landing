import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Smartphone, Laptop } from "lucide-react";

export default function TechnologySection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="technology" ref={ref} className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-bold text-gray-900 mb-4"
          >
            Deux piliers sur lesquels repose notre synergie
          </motion.h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {/* Collect */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100"
          >
            <div className="flex items-center mb-6">
              <div className="w-14 h-14 rounded-full bg-[#B783A9]/10 flex items-center justify-center mr-4">
                <Smartphone className="h-7 w-7 text-[#B783A9]" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Collect</h3>
            </div>
            
            <p className="text-lg text-gray-700 leading-relaxed">
              Un terminal mobile utilisé sur le terrain pour collecter les demandes de financement, scorer automatiquement les profils et assurer le suivi du recouvrement. Simple, connecté, opérationnel.
            </p>
          </motion.div>
          
          {/* Connect */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100"
          >
            <div className="flex items-center mb-6">
              <div className="w-14 h-14 rounded-full bg-[#B783A9]/10 flex items-center justify-center mr-4">
                <Laptop className="h-7 w-7 text-[#B783A9]" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Connect</h3>
            </div>
            
            <p className="text-lg text-gray-700 leading-relaxed">
              Une plateforme SaaS dédiée aux institutions de microfinance pour recevoir, analyser et valider les demandes, tout en assurant un suivi fluide des remboursements. L'API intégrée permet de personnaliser certains indicateurs ou flux de données.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}