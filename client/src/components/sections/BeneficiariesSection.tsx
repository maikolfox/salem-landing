import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Building2, Users2, User } from "lucide-react";

export default function BeneficiariesSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="beneficiaries" ref={ref} className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6 text-[#B783A9] max-w-3xl mx-auto"
          >
            Pour qui agit Salem ?
          </motion.h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Institutions financières */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 h-full"
          >
            <div className="mb-6 flex justify-center">
              <div className="w-16 h-16 rounded-full bg-[#B783A9]/10 flex items-center justify-center">
                <Building2 className="h-8 w-8 text-[#B783A9]" />
              </div>
            </div>
            
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">
              Pour les institutions financières
            </h3>
            
            <p className="text-gray-700">
              Elles accèdent à des dossiers fiables et standardisés, transmis via notre infrastructure. Elles réduisent leurs coûts d'acquisition, fiabilisent leurs décisions, et dé-risquent leur portefeuille.
            </p>
            
            <div className="mt-8 grid grid-cols-2 gap-2">
              <div className="bg-[#B783A9]/5 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-[#B783A9]">Coûts réduits</span>
              </div>
              <div className="bg-[#B783A9]/5 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-[#B783A9]">Décisions fiables</span>
              </div>
              <div className="bg-[#B783A9]/5 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-[#B783A9]">Risque minimisé</span>
              </div>
              <div className="bg-[#B783A9]/5 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-[#B783A9]">Données standardisées</span>
              </div>
            </div>
          </motion.div>
          
          {/* Relais communautaires */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 h-full"
          >
            <div className="mb-6 flex justify-center">
              <div className="w-16 h-16 rounded-full bg-[#B783A9]/10 flex items-center justify-center">
                <Users2 className="h-8 w-8 text-[#B783A9]" />
              </div>
            </div>
            
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">
              Pour les relais communautaires
            </h3>
            
            <p className="text-gray-700">
              Dans certains cas, Salem s'appuie sur des structures locales (coopératives, associations, chambres de commerce) pour organiser et structurer les communautés solvables, favorisant ainsi l'ancrage territorial et la sensibilisation.
            </p>
            
            <div className="mt-8 grid grid-cols-2 gap-2">
              <div className="bg-[#B783A9]/5 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-[#B783A9]">Ancrage local</span>
              </div>
              <div className="bg-[#B783A9]/5 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-[#B783A9]">Communautés structurées</span>
              </div>
              <div className="bg-[#B783A9]/5 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-[#B783A9]">Sensibilisation</span>
              </div>
              <div className="bg-[#B783A9]/5 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-[#B783A9]">Impact social</span>
              </div>
            </div>
          </motion.div>
          
          {/* Bénéficiaires */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 h-full"
          >
            <div className="mb-6 flex justify-center">
              <div className="w-16 h-16 rounded-full bg-[#B783A9]/10 flex items-center justify-center">
                <User className="h-8 w-8 text-[#B783A9]" />
              </div>
            </div>
            
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">
              Pour les bénéficiaires
            </h3>
            
            <p className="text-gray-700">
              Les entrepreneurs informels gagnent en visibilité, en accès au financement et en crédibilité. La structuration de leur activité leur permet de débloquer leur potentiel et de passer à une croissance durable.
            </p>
            
            <div className="mt-8 grid grid-cols-2 gap-2">
              <div className="bg-[#B783A9]/5 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-[#B783A9]">Visibilité accrue</span>
              </div>
              <div className="bg-[#B783A9]/5 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-[#B783A9]">Accès au financement</span>
              </div>
              <div className="bg-[#B783A9]/5 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-[#B783A9]">Crédibilité</span>
              </div>
              <div className="bg-[#B783A9]/5 p-3 rounded-lg text-center">
                <span className="text-sm font-medium text-[#B783A9]">Croissance durable</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}