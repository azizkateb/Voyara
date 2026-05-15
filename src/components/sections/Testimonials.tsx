import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  { id: 1, key: "testimonials.items.1" , rating: 5, initials: "SJ" },
  { id: 2, key: "testimonials.items.2" , rating: 5, initials: "TA" },
  { id: 3, key: "testimonials.items.3" , rating: 5, initials: "ER" },
  { id: 4, key: "testimonials.items.4" , rating: 5, initials: "JC" },
];

export function Testimonials() {
  const { t } = useLanguage();
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 bg-card relative z-20">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-6">
              {t("testimonials.title")}
            </h2>
            <div className="h-0.5 w-24 bg-primary mb-8"></div>
            <p className="text-foreground/70 text-lg leading-relaxed max-w-md">
              {t("testimonials.description")}
            </p>
            
            <div className="flex items-center gap-4 mt-12">
              <button onClick={prev} className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-foreground hover:border-primary hover:text-primary transition-all">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button onClick={next} className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-foreground hover:border-primary hover:text-primary transition-all">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="relative min-h-[300px]">
            <Quote className="absolute -top-10 -left-10 w-24 h-24 text-primary/10 -z-10" />
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="bg-background border border-white/5 p-8 md:p-12 rounded-2xl shadow-xl"
              >
                <div className="flex items-center gap-1 text-primary mb-8">
                  {[...Array(testimonials[current].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <p className="text-xl md:text-2xl font-serif text-foreground/90 leading-relaxed mb-8 italic">
                  "{t(`${testimonials[current].key}.quote`)}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center text-primary font-serif text-xl">
                    {testimonials[current].initials}
                  </div>
                  <div>
                    <h4 className="font-serif text-lg text-foreground">{t(`${testimonials[current].key}.name`)}</h4>
                    <p className="text-sm text-foreground/50">{t(`${testimonials[current].key}.location`)}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
