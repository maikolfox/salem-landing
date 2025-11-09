import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function VisionSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="vision" ref={ref} className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-bold text-gray-900 mb-12"
          >
            Tout commence par une nouvelle approche
          </motion.h2>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8 text-left"
          >
            <div>
              <h3 className="text-lg font-bold text-[#B783A9] mb-3">Le constat</h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                Chaque jour, des millions d'entrepreneurs évoluent en marge des circuits financiers formels — peu visibles, sous-desservis, éloignés des opportunités de croissance. Pourtant, ils constituent la majorité de notre économie réelle.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-bold text-[#B783A9] mb-3">Notre approche</h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                Salem agit comme un pont entre ces entrepreneurs et les institutions financières. En construisant des communautés solvables et en s'appuyant sur une infrastructure technologique embarquée, nous collectons les données sur le terrain, scorons automatiquement les profils, assurons le suivi des remboursements — et standardisons l'analyse du risque.
              </p>
            </div>
            
            <div className="bg-[#B783A9]/10 p-6 rounded-xl mt-8">
              <p className="text-xl font-medium text-[#B783A9] text-center">
                Un crédit plus rapide, plus fiable et plus inclusif.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}