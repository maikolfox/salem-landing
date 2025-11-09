import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { useState } from "react";

// Placeholder data - will be replaced with real video URLs
const testimonialVideos = [
  {
    id: 1,
    title: "Témoignage Producteur 1",
    thumbnailUrl: "/images/video-thumb-1.jpg", // User will provide
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_1", // User will provide
    name: "Nom du producteur",
    role: "Producteur maraîcher"
  },
  {
    id: 2,
    title: "Témoignage Producteur 2",
    thumbnailUrl: "/images/video-thumb-2.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_2",
    name: "Nom du producteur",
    role: "Coopérative agricole"
  },
  {
    id: 3,
    title: "Témoignage Institution",
    thumbnailUrl: "/images/video-thumb-3.jpg",
    videoUrl: "https://www.youtube.com/embed/VIDEO_ID_3",
    name: "Nom de l'institution",
    role: "Institution financière"
  }
];

export default function VideoTestimonialsSection() {
  const [activeVideo, setActiveVideo] = useState<number | null>(null);
  const [imageErrors, setImageErrors] = useState<Set<number>>(new Set());

  const handleImageError = (videoId: number) => {
    setImageErrors(prev => new Set(prev).add(videoId));
  };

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
            Ils témoignent
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez les histoires de ceux qui utilisent Salem au quotidien
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonialVideos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gray-50 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all group"
            >
              {activeVideo === video.id ? (
                <div className="aspect-video">
                  <iframe
                    width="100%"
                    height="100%"
                    src={video.videoUrl}
                    title={video.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  ></iframe>
                </div>
              ) : (
                <div
                  className="aspect-video relative cursor-pointer"
                  onClick={() => setActiveVideo(video.id)}
                >
                  {/* Show thumbnail if available, otherwise gradient fallback */}
                  {!imageErrors.has(video.id) ? (
                    <>
                      <img
                        src={video.thumbnailUrl}
                        alt={video.title}
                        className="w-full h-full object-cover"
                        onError={() => handleImageError(video.id)}
                      />
                      {/* Dark overlay for better play button visibility */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                    </>
                  ) : (
                    /* Gradient fallback when image fails to load */
                    <div className="absolute inset-0 bg-gradient-to-br from-[#B783A9] to-[#8e5c82]"></div>
                  )}
                  
                  {/* Play button overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white/20 backdrop-blur-sm w-16 h-16 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play className="w-8 h-8 text-white ml-1" />
                    </div>
                  </div>
                </div>
              )}
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {video.name}
                </h3>
                <p className="text-gray-600">
                  {video.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
