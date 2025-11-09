import { motion } from "framer-motion";
import { AlertCircle } from "lucide-react";
import { useState } from "react";

export default function ProblemSection() {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <section id="problem" className="py-16 md:py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center max-w-7xl mx-auto">
          {/* Text Content - Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-6 flex items-center gap-4">
              <div className="inline-flex p-3 bg-red-100 rounded-full">
                <AlertCircle className="w-8 h-8 text-red-600" />
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900">
                Le coût de l'invisible
              </h2>
            </div>
            
            <div className="space-y-6">
              <p className="text-xl md:text-2xl text-gray-700 leading-relaxed">
                Sans données fiables, les petits exploitants restent invisibles aux yeux du système financier.
              </p>
              <p className="text-xl md:text-2xl text-gray-700 leading-relaxed">
                Cela entraîne un accès limité au crédit, des intrants agricoles livrés tardivement, des revenus instables, et une sécurité alimentaire fragilisée pour les communautés rurales.
              </p>
            </div>
          </motion.div>

          {/* Image - Right */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-gradient-to-br from-gray-200 to-gray-300">
              <img
                src="/images/problem-farmers.jpg"
                alt="Petit producteur agricole face aux défis financiers"
                className={`w-full h-full object-cover ${imageLoaded && !imageError ? 'block' : 'hidden'}`}
                onLoad={() => setImageLoaded(true)}
                onError={() => {
                  setImageError(true);
                  setImageLoaded(false);
                }}
              />
              
              {/* Fallback placeholder - only shown when image fails or not loaded */}
              {(!imageLoaded || imageError) && (
                <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                  <div className="text-center">
                    <AlertCircle className="w-16 h-16 mx-auto mb-2 opacity-50" />
                    <p className="text-sm font-medium">Image à venir</p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
