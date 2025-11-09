import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ClipboardList, SendHorizonal, CheckCircle } from "lucide-react";

export default function HowItWorksSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="how-it-works" ref={ref} className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-16 text-[#B783A9] max-w-3xl mx-auto"
          >
            Un processus en trois étapes
          </motion.h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Étape 1 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 relative"
          >
            <div className="absolute -top-6 left-8 w-12 h-12 rounded-full bg-[#B783A9] flex items-center justify-center text-white font-bold text-lg">
              1
            </div>
            <div className="pt-6">
              <div className="mb-6 flex justify-center">
                <div className="w-16 h-16 rounded-full bg-[#B783A9]/10 flex items-center justify-center">
                  <ClipboardList className="h-8 w-8 text-[#B783A9]" />
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">
                Collecte sur le terrain
              </h3>
              
              <p className="text-gray-700">
                Nous recueillons les demandes de financement directement auprès des entrepreneurs via nos terminaux mobiles, tout en jouant un rôle de point focal pour le suivi de leur dossier.
              </p>
            </div>
          </motion.div>
          
          {/* Étape 2 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 relative"
          >
            <div className="absolute -top-6 left-8 w-12 h-12 rounded-full bg-[#B783A9] flex items-center justify-center text-white font-bold text-lg">
              2
            </div>
            <div className="pt-6">
              <div className="mb-6 flex justify-center">
                <div className="w-16 h-16 rounded-full bg-[#B783A9]/10 flex items-center justify-center">
                  <SendHorizonal className="h-8 w-8 text-[#B783A9]" />
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">
                Transmission & Scoring
              </h3>
              
              <p className="text-gray-700">
                Les données sont automatiquement scorées et transmises aux institutions financières dans un format structuré et standardisé.
              </p>
            </div>
          </motion.div>
          
          {/* Étape 3 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 relative"
          >
            <div className="absolute -top-6 left-8 w-12 h-12 rounded-full bg-[#B783A9] flex items-center justify-center text-white font-bold text-lg">
              3
            </div>
            <div className="pt-6">
              <div className="mb-6 flex justify-center">
                <div className="w-16 h-16 rounded-full bg-[#B783A9]/10 flex items-center justify-center">
                  <CheckCircle className="h-8 w-8 text-[#B783A9]" />
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">
                Traitement par les IMF
              </h3>
              
              <p className="text-gray-700">
                Les institutions partenaires consultent, analysent, valident les demandes et peuvent suivre en temps réel la collecte des remboursements dans un espace sécurisé et personnalisable.
              </p>
            </div>
          </motion.div>
        </div>
        
        {/* Ligne de connexion */}
        <div className="hidden md:block relative h-1 max-w-4xl mx-auto mt-16">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-300"></div>
          <div className="absolute top-1/2 left-1/6 right-5/6 h-0.5 bg-[#B783A9]"></div>
          <div className="absolute top-1/2 left-3/6 right-3/6 h-0.5 bg-[#B783A9]"></div>
          <div className="absolute top-1/2 left-5/6 right-1/6 h-0.5 bg-[#B783A9]"></div>
        </div>
      </div>
    </section>
  );
}