import { motion } from "framer-motion";
import { Smartphone, ImageIcon } from "lucide-react";
import { useState } from "react";

// Placeholder data - will be replaced with real screenshot URLs
const screenshots = [
  {
    id: 1,
    title: "Enrôlement producteur",
    description: "Interface d'enrôlement qui permet de générer la carte Salem",
    imageUrl: "/images/app-screenshot-1.png",
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    id: 2,
    title: "Gestion des comptes",
    description: "Liste des comptes de campagne avec statuts",
    imageUrl: "/images/app-screenshot-2.png?v=1",
    gradient: "from-green-500 to-emerald-500"
  }
];

export default function AppScreenshotsSection() {
  const [imageErrors, setImageErrors] = useState<Set<number>>(new Set());

  const handleImageError = (screenshotId: number) => {
    console.log('Image error for screenshot:', screenshotId);
    setImageErrors(prev => new Set(prev).add(screenshotId));
  };

  return (
    <section className="py-20 md:py-28 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-[#B783A9]/10 text-[#B783A9] px-4 py-2 rounded-full mb-4">
            <Smartphone className="w-5 h-5" />
            <span className="font-semibold">Notre application</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Une interface pensée pour le terrain
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Les formulaires de Salem sont personnalisables via une application back-office, et les modifications sont appliquées instantanément sur l'app mobile sans besoin de mise à jour.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {screenshots.map((screenshot, index) => (
            <motion.div
              key={screenshot.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group flex flex-col"
            >
              <div className="bg-white p-6 shadow-sm hover:shadow-xl transition-all flex-1 flex flex-col">
                {/* Screenshot container */}
                <div className="relative w-full h-[750px] overflow-hidden mb-4 bg-gray-100">
                  {/* White background */}
                  <div className="absolute inset-0 bg-white"></div>
                  
                  {/* Image or fallback placeholder */}
                  {!imageErrors.has(screenshot.id) ? (
                    <img
                      src={screenshot.imageUrl}
                      alt={screenshot.title}
                      className="absolute inset-0 w-full h-full object-contain z-10"
                      onError={() => handleImageError(screenshot.id)}
                    />
                  ) : (
                    /* Accessible fallback when image is not available */
                    <div className="absolute inset-0 flex flex-col items-center justify-center z-10 text-gray-400">
                      <ImageIcon className="w-12 h-12 mb-2" />
                      <span className="text-sm font-medium">Visuel à venir</span>
                    </div>
                  )}
                  
                  {/* Device frame overlay */}
                  <div className="absolute inset-0 border-4 border-gray-800/10 pointer-events-none z-20"></div>
                </div>
                
                <div className="px-2">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {screenshot.title}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {screenshot.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
