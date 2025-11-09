import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Users, Link2, Shield } from "lucide-react";

export default function ImpactModelSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="impact-model" ref={ref} className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6 text-[#B783A9] max-w-3xl mx-auto"
          >
            Les trois C de notre approche
          </motion.h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {/* Collectif */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="bg-gradient-to-br from-[#B783A9]/5 to-[#B783A9]/10 rounded-2xl p-8 border border-[#B783A9]/20 shadow-md h-full"
          >
            <div className="mb-6 flex justify-center">
              <div className="w-16 h-16 rounded-full bg-[#B783A9]/20 flex items-center justify-center">
                <Users className="h-8 w-8 text-[#B783A9]" />
              </div>
            </div>
            
            <h3 className="text-2xl font-bold text-[#B783A9] mb-4 text-center">
              1. Collectif
            </h3>
            <h4 className="text-lg font-medium text-[#B783A9]/80 mb-6 text-center">
              Construire des communautés solvables
            </h4>
            
            <p className="text-gray-700">
              Nous ne ciblons pas des individus isolés, mais des groupes organisés, accompagnés et encadrés selon des règles favorisant la responsabilité collective et la progression vers la bancabilité.
            </p>
          </motion.div>
          
          {/* Connecté */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="bg-gradient-to-br from-[#B783A9]/5 to-[#B783A9]/10 rounded-2xl p-8 border border-[#B783A9]/20 shadow-md h-full"
          >
            <div className="mb-6 flex justify-center">
              <div className="w-16 h-16 rounded-full bg-[#B783A9]/20 flex items-center justify-center">
                <Link2 className="h-8 w-8 text-[#B783A9]" />
              </div>
            </div>
            
            <h3 className="text-2xl font-bold text-[#B783A9] mb-4 text-center">
              2. Connecté
            </h3>
            <h4 className="text-lg font-medium text-[#B783A9]/80 mb-6 text-center">
              Relier ces communautés aux bonnes institutions financières
            </h4>
            
            <p className="text-gray-700">
              Nous identifions les partenaires financiers adaptés et facilitons l'orientation des demandes grâce à un scoring hybride, une standardisation des dossiers et une transparence partagée.
            </p>
          </motion.div>
          
          {/* Crédible */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="bg-gradient-to-br from-[#B783A9]/5 to-[#B783A9]/10 rounded-2xl p-8 border border-[#B783A9]/20 shadow-md h-full"
          >
            <div className="mb-6 flex justify-center">
              <div className="w-16 h-16 rounded-full bg-[#B783A9]/20 flex items-center justify-center">
                <Shield className="h-8 w-8 text-[#B783A9]" />
              </div>
            </div>
            
            <h3 className="text-2xl font-bold text-[#B783A9] mb-4 text-center">
              3. Crédible
            </h3>
            <h4 className="text-lg font-medium text-[#B783A9]/80 mb-6 text-center">
              Fiabiliser tout le cycle du crédit grâce à la technologie
            </h4>
            
            <p className="text-gray-700">
              Notre infrastructure technologique assure la transmission sécurisée, le scoring automatique et le suivi des remboursements, créant un flux de dossiers solides, traçables et finançables.
            </p>
          </motion.div>
        </div>
        
        {/* Élément visuel qui relie les trois approches */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="max-w-3xl mx-auto mt-6 relative"
        >
          <div className="bg-gradient-to-br from-white to-gray-50 rounded-xl shadow-lg p-8 md:p-10 border border-gray-100 text-center relative overflow-hidden">
            {/* Élément décoratif */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#B783A9]/5 rounded-full"></div>
            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-[#B783A9]/5 rounded-full"></div>
            
            <div className="relative z-10">
              <div className="inline-flex items-center justify-center mb-6">
                <span className="h-px w-16 bg-[#B783A9]/30 mr-4"></span>
                <span className="bg-[#B783A9]/10 text-[#B783A9] text-sm font-medium px-4 py-1.5 rounded-full">Notre conviction</span>
                <span className="h-px w-16 bg-[#B783A9]/30 ml-4"></span>
              </div>
              
              <h3 className="text-2xl md:text-3xl font-bold mb-5 text-gray-900">
                Un impact holistique et durable
              </h3>
              
              <p className="text-lg text-gray-700 max-w-2xl mx-auto leading-relaxed">
                Notre approche des <span className="font-medium text-[#B783A9]">"3C"</span> permet de créer un écosystème financier solide et inclusif qui profite à <span className="italic">tous les acteurs</span> impliqués.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}