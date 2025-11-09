import { motion } from "framer-motion";
import { CreditCard, FileText, BarChart3 } from "lucide-react";

const steps = [
  {
    icon: CreditCard,
    title: "Enrôlement & carte Salem",
    description: "Nous équipons chaque producteur d'une carte Salem avec QR code unique lors de son enrôlement, reliée à son identité, ses parcelles et son calendrier cultural.",
    color: "bg-blue-500"
  },
  {
    icon: FileText,
    title: "Journal de campagne vérifiable",
    description: "Nos agents-agronomes collectent des données tout au long de la campagne : actes agronomiques, photos horodatées et géolocalisées, reçus d'intrants, observations. Tout alimente un journal traçable.",
    color: "bg-green-500"
  },
  {
    icon: BarChart3,
    title: "Scoring & analyse",
    description: "En fin de campagne, un Score Salem est généré et chaque producteur est catégorisé sur la base d'indicateurs clés vérifiés.",
    color: "bg-[#B783A9]"
  }
];

export default function NewHowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Comment ça marche
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-shadow"
            >
              <div className={`${step.color} w-16 h-16 rounded-full flex items-center justify-center mb-6`}>
                <step.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {step.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
