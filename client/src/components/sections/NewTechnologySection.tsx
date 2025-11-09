import { motion } from "framer-motion";
import { Brain, Shield } from "lucide-react";

const technologies = [
  {
    icon: Brain,
    title: "IA prédictive",
    description: "Notre moteur d'IA estime le rendement attendu dès les premières semaines de campagne et réajuste la prévision à chaque nouveau signal terrain (photos, actes, intrants, météo).",
    extra: "Ces projections pilotent un décaissement progressif par paliers, aligné sur l'avancement réel pour éviter le surendettement.",
    gradient: "from-purple-500 to-pink-500"
  },
  {
    icon: Shield,
    title: "Blockchain",
    description: "Chaque événement clé (enrôlement, actes agronomiques, livraison d'intrants, décaissement, collecte) est ancré sur blockchain, créant une piste d'audit immuable.",
    extra: "Cette traçabilité renforce la confiance entre producteurs, financeurs et acheteurs et simplifie les contrôles (preuve d'existence, d'horodatage et d'intégrité).",
    gradient: "from-blue-500 to-cyan-500"
  }
];

export default function NewTechnologySection() {
  return (
    <section id="technology" className="py-20 md:py-28 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            IA prédictive & Blockchain
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Financer au rythme du réel
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {technologies.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-white/20 transition-all"
            >
              <div className={`bg-gradient-to-r ${tech.gradient} w-16 h-16 rounded-full flex items-center justify-center mb-6`}>
                <tech.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">
                {tech.title}
              </h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                {tech.description}
              </p>
              <p className="text-gray-400 leading-relaxed text-sm">
                {tech.extra}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
