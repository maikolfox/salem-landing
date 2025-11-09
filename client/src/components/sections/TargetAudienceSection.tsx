import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Leaf } from "lucide-react";

export default function TargetAudienceSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section 
      id="target-audience" 
      ref={ref} 
      className="py-24 relative"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(183, 131, 169, 0.8), rgba(183, 131, 169, 0.4)), url('/images/site8.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-10 text-white max-w-3xl mx-auto"
          >
            Notre cible prioritaire
          </motion.h2>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-12 border border-white/20"
          >
            <div className="mb-8 flex justify-center">
              <div className="w-20 h-20 rounded-full bg-[#B783A9]/10 flex items-center justify-center">
                <Leaf className="h-10 w-10 text-[#B783A9]" />
              </div>
            </div>
            
            <p className="text-xl md:text-2xl text-gray-800 leading-relaxed mb-6">
              <span className="font-bold text-[#B783A9]">Salem s'adresse aux entrepreneurs informels</span>, avec une attention particulière portée à l'autonomisation des femmes, notamment dans le secteur agricole, pilier de nombreuses économies locales.
            </p>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-10 grid grid-cols-3 gap-6"
            >
              <div className="p-4 rounded-xl bg-[#B783A9]/5 flex flex-col items-center">
                <div className="text-3xl font-bold text-[#B783A9] mb-2">70%</div>
                <div className="text-sm text-gray-700 text-center">Femmes entrepreneures</div>
              </div>
              
              <div className="p-4 rounded-xl bg-[#B783A9]/5 flex flex-col items-center">
                <div className="text-3xl font-bold text-[#B783A9] mb-2">65%</div>
                <div className="text-sm text-gray-700 text-center">Secteur agricole</div>
              </div>
              
              <div className="p-4 rounded-xl bg-[#B783A9]/5 flex flex-col items-center">
                <div className="text-3xl font-bold text-[#B783A9] mb-2">85%</div>
                <div className="text-sm text-gray-700 text-center">Économie informelle</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}