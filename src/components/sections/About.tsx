import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";

const ABOUT_IMAGE = "https://cdn-imgix.headout.com/media/images/5424eccef1ac92bd42b9c49064b39530-25386--full-day-guided-tour-of-phang-nga---james-bond-island-canoeing-by-speedboat-02.jpg";

export function About() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const { scrollYProgress: imgScroll } = useScroll({ target: imgRef, offset: ["start end", "end start"] });

  const imgY = useTransform(imgScroll, [0, 1], ["-10%", "10%"]);
  const textX = useTransform(scrollYProgress, [0, 0.5], [30, 0]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  const stats = [
    { value: "15+", label: t("about.stats.years") },
    { value: "10,000+", label: t("about.stats.travelers") },
    { value: "50+", label: t("about.stats.countries") },
    { value: "500+", label: t("about.stats.itineraries") },
  ];

  return (
    <section id="about" ref={ref} className="py-28 bg-card relative z-20 overflow-hidden">
      {/* Subtle background texture */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.04),transparent_60%)]" />

      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Image column with layered parallax */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            {/* Main image */}
            <div
              ref={imgRef}
              className="aspect-[4/5] rounded-2xl overflow-hidden relative z-10 border border-white/10 shadow-[0_32px_96px_rgba(0,0,0,0.5)]"
            >
              <motion.img
                src={ABOUT_IMAGE}
                alt="Luxury travel experience"
                style={{ y: imgY }}
                className="absolute inset-[-10%] w-[120%] h-[120%] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
            </div>

            {/* Floating stat card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="absolute -bottom-8 -right-8 w-48 bg-background border border-primary/20 rounded-2xl p-6 hidden md:flex flex-col items-center justify-center shadow-[0_8px_32px_rgba(0,0,0,0.4)] z-20"
            >
              <span className="text-5xl font-serif text-primary mb-1">15</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-foreground/50 text-center">Years of Excellence</span>
            </motion.div>

            {/* Gold decorative rectangle behind image */}
            <div className="absolute -bottom-4 -left-4 w-2/3 aspect-[4/5] rounded-2xl border border-primary/10 z-0" />
          </motion.div>

          {/* Text column */}
          <motion.div style={{ x: textX, opacity: textOpacity }}>
            <p className="text-xs uppercase tracking-[0.4em] text-primary mb-6">Our Story</p>
            <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-6 leading-tight">
              {t("about.title")}
            </h2>
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px w-12 bg-primary/40" />
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              <div className="h-px w-12 bg-primary/40" />
            </div>

            <p className="text-lg text-foreground/60 leading-relaxed mb-10">
              {t("about.story")}
            </p>

            <div className="w-full h-px bg-white/5 mb-10" />

            <div className="grid grid-cols-2 gap-8">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.3, duration: 0.6 }}
                >
                  <h4 className="text-3xl md:text-4xl font-serif text-foreground mb-2">{stat.value}</h4>
                  <div className="w-8 h-px bg-primary mb-2" />
                  <p className="text-[11px] uppercase tracking-[0.2em] text-primary/80">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
