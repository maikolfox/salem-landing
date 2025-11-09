import { motion } from "framer-motion";
import { TrendingUp, Users, Heart, ShoppingBasket } from "lucide-react";

const impacts = [
  {
    icon: TrendingUp,
    title: "Stabilisation des revenus",
    gradient: "from-green-400 to-emerald-500",
  },
  {
    icon: Users,
    title: "Autonomisation des femmes",
    gradient: "from-pink-400 to-rose-500",
  },
  {
    icon: Heart,
    title: "Renforcement des communautés locales",
    gradient: "from-blue-400 to-indigo-500",
  },
  {
    icon: ShoppingBasket,
    title: "Sécurité alimentaire",
    gradient: "from-orange-400 to-amber-500",
  },
];

export default function ImpactSection() {
  return (
    <>
      {/* Title Section */}
      <div id="impact" className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Impact
            </h2>
          </motion.div>
        </div>
      </div>

      {/* Image Section with Cards */}
      <section className="pt-40 pb-56 relative overflow-hidden text-white">
        {/* Background Image */}
        <div className="absolute inset-0">
          <picture>
            <img
              src="/images/impact-bg-new.jpg"
              alt=""
              className="w-full h-full object-cover object-center"
            />
          </picture>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {impacts.map((impact, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-[2px] rounded-2xl p-8 text-center border border-white/20 hover:bg-white/20 transition-all"
              >
                <div
                  className={`bg-gradient-to-r ${impact.gradient} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}
                >
                  <impact.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold">{impact.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
