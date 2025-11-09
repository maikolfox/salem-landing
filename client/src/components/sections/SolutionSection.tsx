import { motion } from "framer-motion";
import { Lightbulb } from "lucide-react";
import { useState } from "react";

export default function SolutionSection() {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <section id="solution" className="py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center max-w-7xl mx-auto">
          {/* Image - Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative order-2 md:order-1"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-gradient-to-br from-[#B783A9]/20 to-[#8e5c82]/20">
              <img
                src="/images/solution-farmers.jpg"
                alt="Producteurs utilisant la plateforme Salem pour accéder au crédit"
                className={`w-full h-full object-cover ${imageLoaded && !imageError ? 'block' : 'hidden'}`}
                onLoad={() => setImageLoaded(true)}
                onError={() => {
                  setImageError(true);
                  setImageLoaded(false);
                }}
              />
              
              {/* Fallback placeholder - only shown when image fails or not loaded */}
              {(!imageLoaded || imageError) && (
                <div className="absolute inset-0 flex items-center justify-center text-[#B783A9]">
                  <div className="text-center">
                    <Lightbulb className="w-16 h-16 mx-auto mb-2 opacity-50" />
                    <p className="text-sm font-medium">Image à venir</p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Text Content - Right */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="order-1 md:order-2"
          >
            <div className="mb-6 flex items-center gap-4">
              <div className="inline-flex p-3 bg-[#B783A9]/10 rounded-full">
                <Lightbulb className="w-8 h-8 text-[#B783A9]" />
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900">
                Ce qui change avec Salem
              </h2>
            </div>
            
            <div className="space-y-6">
              <p className="text-xl md:text-2xl text-gray-700 leading-relaxed">
                Salem rend visibles les producteurs invisibles en transformant leurs activités agricoles quotidiennes en données vérifiables et exploitables.
              </p>
              <p className="text-xl md:text-2xl text-gray-700 leading-relaxed">
                Grâce à notre plateforme, nous facilitons l'accès au crédit, aux intrants de qualité, et aux marchés, tout en garantissant la traçabilité et la transparence pour tous les acteurs de la chaîne de valeur.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
