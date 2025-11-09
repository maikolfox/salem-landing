import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function ImageGridSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const images = [
    { src: '/images/salem-site-2.jpg', alt: 'Entrepreneurs au travail' },
    { src: '/images/salem-site.jpg', alt: 'Communauté Salem' },
    { src: '/images/site-4.png', alt: 'Impact terrain' },
    { src: '/images/site-7.jpg', alt: 'Accompagnement' },
    { src: '/images/site8.jpg', alt: 'Agriculture' },
    { src: '/images/new-image-optimized.jpg', alt: 'Salem en action' },
  ];

  return (
    <section id="showcase" ref={ref} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            À la découverte de l'univers Salem
          </h2>
          <p className="text-xl text-gray-600">
            La plateforme digitale de microfinance pour les entrepreneurs d'Afrique de l'Ouest
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative aspect-[4/3] overflow-hidden rounded-lg"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
