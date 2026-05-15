import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";
import { X, ZoomIn, MapPin } from "lucide-react";

const images = [
  { id: 1, name: "Santorini Sunset", location: "Greece", aspect: "aspect-square", url: "https://cdn.sanity.io/images/nxpteyfv/goguides/89d86840b464e00016083f372035ba3e20258bd1-1600x1066.jpg" },
  { id: 2, name: "Dubai Skyline", location: "UAE", aspect: "aspect-[4/5]", url: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=900&q=90&auto=format&fit=crop" },
  { id: 3, name: "Bali Rice Terraces", location: "Indonesia", aspect: "aspect-[4/5]", url: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=900&q=90&auto=format&fit=crop" },
  { id: 4, name: "Paris at Night", location: "France", aspect: "aspect-square", url: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=900&q=90&auto=format&fit=crop" },
  { id: 5, name: "Swiss Alps", location: "Switzerland", aspect: "aspect-[4/5]", url: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=900&q=90&auto=format&fit=crop" },
  { id: 6, name: "Morocco Medina", location: "Morocco", aspect: "aspect-square", url: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=900&q=90&auto=format&fit=crop" },
  { id: 7, name: "Maldives Paradise", location: "Maldives", aspect: "aspect-[4/5]", url: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=900&q=90&auto=format&fit=crop" },
  { id: 8, name: "Kyoto Temple", location: "Japan", aspect: "aspect-square", url: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=900&q=90&auto=format&fit=crop" },
];

export function Gallery() {
  const { t } = useLanguage();
  const [selectedImage, setSelectedImage] = useState<typeof images[0] | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const openImage = (img: typeof images[0], idx: number) => {
    setSelectedImage(img);
    setSelectedIndex(idx);
  };

  const navigate = (dir: 1 | -1) => {
    const next = (selectedIndex + dir + images.length) % images.length;
    setSelectedImage(images[next]);
    setSelectedIndex(next);
  };

  return (
    <section id="gallery" className="py-28 bg-background relative z-20">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-xs uppercase tracking-[0.4em] text-primary mb-4">Visual Journey</p>
          <h2 className="text-4xl md:text-6xl font-serif text-foreground mb-6">
            {t("gallery.title")}
          </h2>
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-12 bg-primary/40" />
            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
            <div className="h-px w-12 bg-primary/40" />
          </div>
        </motion.div>

        <div className="columns-1 sm:columns-2 lg:columns-4 gap-4 space-y-4">
          {images.map((img, index) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: index * 0.07, duration: 0.6 }}
              onClick={() => openImage(img, index)}
              data-testid={`img-gallery-${img.id}`}
              className={`relative overflow-hidden rounded-xl cursor-pointer group break-inside-avoid ${img.aspect} mb-0`}
            >
              <img
                src={img.url}
                alt={img.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                <ZoomIn className="w-7 h-7 text-primary mb-3" />
                <h3 className="text-lg font-serif text-white mb-1">{img.name}</h3>
                <div className="flex items-center gap-1 text-white/60 text-xs">
                  <MapPin className="w-3 h-3" />
                  {img.location}
                </div>
              </div>
              {/* Gold corner accent on hover */}
              <div className="absolute top-0 left-0 w-0 h-0 border-t-[3px] border-l-[3px] border-primary/0 group-hover:border-primary/60 transition-all duration-300 group-hover:w-6 group-hover:h-6" />
              <div className="absolute bottom-0 right-0 w-0 h-0 border-b-[3px] border-r-[3px] border-primary/0 group-hover:border-primary/60 transition-all duration-300 group-hover:w-6 group-hover:h-6" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 md:p-16"
          >
            <button
              className="absolute top-6 right-6 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-foreground hover:text-primary hover:border-primary transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-5 h-5" />
            </button>

            {/* Prev/Next */}
            {["←", "→"].map((arrow, i) => (
              <button
                key={i}
                onClick={(e) => { e.stopPropagation(); navigate(i === 0 ? -1 : 1); }}
                className={`absolute ${i === 0 ? "left-4 md:left-8" : "right-4 md:right-8"} top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-foreground hover:text-primary hover:border-primary transition-colors text-xl z-10`}
              >
                {arrow}
              </button>
            ))}

            <motion.div
              key={selectedImage.id}
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="relative w-full max-w-5xl max-h-[80vh] rounded-xl overflow-hidden shadow-[0_32px_128px_rgba(0,0,0,0.8)]"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.url.replace("w=900", "w=1600")}
                alt={selectedImage.name}
                className="w-full h-full object-cover max-h-[80vh]"
              />
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
                <div className="flex items-center gap-2 text-primary text-xs uppercase tracking-widest mb-2">
                  <MapPin className="w-3 h-3" />
                  {selectedImage.location}
                </div>
                <h3 className="text-3xl font-serif text-white">{selectedImage.name}</h3>
              </div>
              {/* Gold frame corners */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-primary/60" />
              <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-primary/60" />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-primary/60" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-primary/60" />
            </motion.div>

            {/* Thumbnail strip */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
              {images.map((img, i) => (
                <button
                  key={img.id}
                  onClick={(e) => { e.stopPropagation(); openImage(img, i); }}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${i === selectedIndex ? "bg-primary scale-125" : "bg-white/30 hover:bg-white/60"}`}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
