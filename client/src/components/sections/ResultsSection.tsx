import { motion } from "framer-motion";
import { Users, Building2, Landmark } from "lucide-react";

const beneficiaries = [
  {
    icon: Users,
    title: "Producteurs",
    description: "Les données améliorent l'efficacité opérationnelle et ouvrent plus facilement l'accès aux prêts agricoles.",
    color: "text-green-600",
    bgColor: "bg-green-100"
  },
  {
    icon: Building2,
    title: "Institutions financières",
    description: "Les données vérifiées permettent d'atteindre des segments jusqu'ici inexploités, d'accorder des crédits sur la base de preuves et d'assurer un suivi rigoureux.",
    color: "text-blue-600",
    bgColor: "bg-blue-100"
  },
  {
    icon: Landmark,
    title: "Organismes publics",
    description: "Les données permettent de résoudre plus tôt les problèmes et soutenir une croissance durable.",
    color: "text-[#B783A9]",
    bgColor: "bg-[#B783A9]/10"
  }
];

export default function ResultsSection() {
  return (
    <section id="results" className="py-20 md:py-28 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Résultats
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {beneficiaries.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-all"
            >
              <div className={`${item.bgColor} w-16 h-16 rounded-full flex items-center justify-center mb-6`}>
                <item.icon className={`w-8 h-8 ${item.color}`} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {item.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
