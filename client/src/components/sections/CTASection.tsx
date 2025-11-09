import { motion } from "framer-motion";
import { Users, Building2, ShoppingCart, Landmark, ArrowRight } from "lucide-react";

const audiences = [
  {
    icon: Users,
    title: "Producteurs & Coopératives / Groupements agricoles",
    description: "Rejoignez-nous pour obtenir votre carte Salem et accéder au suivi de campagne.",
    cta: "Je m'inscris",
    gradient: "from-green-500 to-emerald-600"
  },
  {
    icon: Building2,
    title: "Institutions financières",
    description: "Accédez à des dossiers scorés et vérifiés, prêts à financer.",
    cta: "Contactez-nous",
    gradient: "from-blue-500 to-cyan-600"
  },
  {
    icon: ShoppingCart,
    title: "Acheteurs / Off-takers",
    description: "Sécurisez vos volumes avec de la visibilité sur calendriers et parcelles suivies.",
    cta: "Devenir partenaire acheteur",
    gradient: "from-orange-500 to-amber-600"
  },
  {
    icon: Landmark,
    title: "Organismes publics / Programmes",
    description: "Pilotez l'appui sectoriel avec des indicateurs agrégés et traçables.",
    cta: "Entrer en contact",
    gradient: "from-purple-500 to-pink-600"
  }
];

export default function CTASection() {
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
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Rejoignez Salem
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choisissez votre profil et découvrez comment Salem peut transformer votre activité
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {audiences.map((audience, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all group"
            >
              <div className={`bg-gradient-to-r ${audience.gradient} w-14 h-14 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <audience.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {audience.title}
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                {audience.description}
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-[#B783A9] font-semibold hover:gap-3 transition-all"
              >
                {audience.cta}
                <ArrowRight className="w-5 h-5" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
