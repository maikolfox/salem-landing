import { motion } from "framer-motion";
import { Users, UserCheck, Package, Building2 } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "300",
    label: "producteurs maraîchers embarqués",
    color: "from-blue-500 to-blue-600"
  },
  {
    icon: UserCheck,
    value: "60%",
    label: "de femmes",
    color: "from-pink-500 to-pink-600"
  },
  {
    icon: Package,
    value: "2",
    label: "fournisseurs d'intrants premium partenaires",
    color: "from-green-500 to-green-600"
  },
  {
    icon: Building2,
    value: "2",
    label: "institutions financières déjà onboardées",
    color: "from-purple-500 to-purple-600"
  }
];

export default function StatsSection() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Aujourd'hui
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 text-center border border-gray-100 hover:border-gray-200 transition-all hover:shadow-lg"
            >
              <div className={`bg-gradient-to-r ${stat.color} w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4`}>
                <stat.icon className="w-7 h-7 text-white" />
              </div>
              <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
                {stat.value}
              </div>
              <p className="text-gray-600 text-sm leading-snug">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
