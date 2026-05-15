import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";
import { Clock, Star, Check, ArrowRight } from "lucide-react";

const packages = [
  {
    id: 1, name: "Dubai Luxury Escape", duration: "7 Days / 6 Nights", price: "$4,500", rating: 5,
    includes: ["Burj Al Arab Suite", "Desert Safari", "Helicopter City Tour"],
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=85&auto=format&fit=crop",
    tag: "Best Seller",
  },
  {
    id: 2, name: "Parisian Romance", duration: "6 Days / 5 Nights", price: "$3,800", rating: 5,
    includes: ["Ritz Paris Deluxe", "Private Louvre Tour", "Seine River Dinner"],
    image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800&q=85&auto=format&fit=crop",
    tag: "Most Popular",
  },
  {
    id: 3, name: "Bali Serenity", duration: "8 Days / 7 Nights", price: "$2,900", rating: 5,
    includes: ["Ubud Jungle Villa", "Holistic Spa Retreat", "Private Yacht Day"],
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=85&auto=format&fit=crop",
    tag: "Exclusive",
  },
  {
    id: 4, name: "Turkish Delights", duration: "9 Days / 8 Nights", price: "$3,200", rating: 5,
    includes: ["Cappadocia Cave Hotel", "Hot Air Balloon Dawn", "Bosphorus Cruise"],
    image: "https://images.unsplash.com/photo-1527838832700-5059252407fa?w=800&q=85&auto=format&fit=crop",
    tag: "Adventure",
  },
];

export function Packages() {
  const { t } = useLanguage();

  return (
    <section id="packages" className="py-28 bg-card relative z-20">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-primary mb-4">Curated Experiences</p>
            <h2 className="text-4xl md:text-6xl font-serif text-foreground mb-6">
              {t("packages.title")}
            </h2>
            <div className="flex items-center gap-4">
              <div className="h-px w-12 bg-primary/40" />
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              <div className="h-px w-12 bg-primary/40" />
            </div>
          </div>
          <button className="text-sm font-semibold uppercase tracking-widest text-primary hover:text-white transition-colors flex items-center gap-2 group">
            View All
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              data-testid={`card-package-${pkg.id}`}
              className="group flex flex-col sm:flex-row bg-background/60 rounded-2xl overflow-hidden border border-white/5 hover:border-primary/30 transition-all duration-500 shadow-[0_4px_24px_rgba(0,0,0,0.3)] hover:shadow-[0_12px_48px_rgba(212,175,55,0.12)]"
            >
              {/* Image */}
              <div className="sm:w-2/5 relative min-h-[260px] overflow-hidden">
                <img
                  src={pkg.image}
                  alt={pkg.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1200ms] ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-background/40" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500" />
                {/* Tag */}
                <div className="absolute top-4 left-4 bg-primary/90 backdrop-blur-sm px-3 py-1 rounded-sm text-[10px] font-semibold uppercase tracking-widest text-background">
                  {pkg.tag}
                </div>
                {/* Stars */}
                <div className="absolute bottom-4 left-4 flex gap-0.5">
                  {Array.from({ length: pkg.rating }).map((_, i) => (
                    <Star key={i} className="w-3 h-3 text-primary fill-current" />
                  ))}
                </div>
              </div>

              {/* Content */}
              <div className="sm:w-3/5 p-6 md:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-foreground/40 text-[11px] font-medium uppercase tracking-wider mb-3">
                    <Clock className="w-3.5 h-3.5 text-primary" />
                    {pkg.duration}
                  </div>
                  <h3 className="text-2xl font-serif text-foreground mb-5">{pkg.name}</h3>
                  <ul className="space-y-2.5 mb-6">
                    {pkg.includes.map((item, i) => (
                      <li key={i} className="flex items-center gap-2.5 text-sm text-foreground/60">
                        <Check className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                  <div>
                    <p className="text-[10px] text-foreground/40 uppercase tracking-wider">Starting from</p>
                    <p className="text-2xl font-serif text-primary">{pkg.price}</p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    data-testid={`button-book-${pkg.id}`}
                    className="px-5 py-2.5 bg-transparent border border-primary text-primary hover:bg-primary hover:text-background transition-all duration-300 text-xs font-semibold uppercase tracking-wider rounded-sm"
                  >
                    {t("packages.book")}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
