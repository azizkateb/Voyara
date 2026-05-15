import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";
import { Search, MapPin, Calendar, Users, Plane } from "lucide-react";

const HERO_IMAGE = "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=2000&q=90&auto=format&fit=crop";
const HERO_MID = "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=2000&q=80&auto=format&fit=crop";

export function Hero() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "45%"]);
  const yMid = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const yFore = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const yContent = useTransform(scrollYProgress, [0, 1], ["0%", "80%"]);
  const opacityContent = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scaleBg = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const brightnessBg = useTransform(scrollYProgress, [0, 1], [1, 0.6]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const [particles] = useState(() =>
    Array.from({ length: 40 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      delay: Math.random() * 5,
      duration: Math.random() * 10 + 8,
    }))
  );

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      mouseX.set(((e.clientX / innerWidth) - 0.5) * 30);
      mouseY.set(((e.clientY / innerHeight) - 0.5) * 20);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div ref={ref} className="relative h-screen w-full overflow-hidden bg-[#020813]">

      {/* Layer 1 – Far background image (slowest, zooms on scroll) */}
      <motion.div
        style={{ y: yBg, scale: scaleBg, filter: useTransform(brightnessBg, v => `brightness(${v})`) }}
        className="absolute inset-0 z-0"
      >
        <motion.div
          style={{ x: useTransform(springX, v => v * 0.4), y: useTransform(springY, v => v * 0.4) }}
          className="absolute inset-[-5%]"
        >
          <img
            src={HERO_IMAGE}
            alt="Luxury travel destination"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#020813]/60 via-transparent to-[#020813]/80" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#020813]/40 via-transparent to-[#020813]/20" />
        </motion.div>
      </motion.div>

      {/* Layer 2 – Mid layer with second image (medium speed) */}
      <motion.div
        style={{ y: yMid }}
        className="absolute inset-0 z-[1] pointer-events-none"
      >
        <motion.div
          style={{ x: useTransform(springX, v => v * 0.7), y: useTransform(springY, v => v * 0.7) }}
          className="absolute inset-[-3%]"
        >
          <img
            src={HERO_MID}
            alt=""
            className="w-full h-full object-cover opacity-10 mix-blend-luminosity"
          />
        </motion.div>
        {/* Light rays */}
        <div className="absolute inset-0 bg-[conic-gradient(from_220deg_at_50%_0%,transparent_60deg,rgba(212,175,55,0.06)_90deg,transparent_120deg)] opacity-60" />
      </motion.div>

      {/* Layer 3 – Foreground atmospheric haze (fastest parallax layer) */}
      <motion.div
        style={{ y: yFore }}
        className="absolute inset-0 z-[2] pointer-events-none"
      >
        <motion.div
          style={{ x: useTransform(springX, v => v * 1.1), y: useTransform(springY, v => v * 1.1) }}
          className="absolute inset-0"
        >
          <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-[#020813] via-[#020813]/60 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_120%,rgba(212,175,55,0.08),transparent)]" />
        </motion.div>
      </motion.div>

      {/* Gold particles */}
      <div className="absolute inset-0 z-[3] pointer-events-none overflow-hidden">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-primary"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Floating airplane */}
      <motion.div
        animate={{ y: [0, -18, 0], x: [0, 12, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-1/4 z-[4] opacity-15"
        style={{ x: useTransform(springX, v => v * -1.5) }}
      >
        <Plane className="w-28 h-28 text-primary rotate-45" />
      </motion.div>

      {/* Small trailing airplane */}
      <motion.div
        animate={{ y: [0, -10, 0], x: [0, -8, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        className="absolute top-1/3 left-1/3 z-[4] opacity-8"
      >
        <Plane className="w-10 h-10 text-primary/40 rotate-12" />
      </motion.div>

      {/* Main content */}
      <motion.div
        style={{ y: yContent, opacity: opacityContent }}
        className="relative z-10 h-full flex flex-col items-center justify-center px-4 pt-20"
      >
        <div className="text-center max-w-5xl mx-auto space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-xs uppercase tracking-[0.4em] text-primary mb-6 font-medium">
              Bespoke Luxury Travel
            </p>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-foreground leading-[1.05] drop-shadow-2xl">
              {t("hero.headline").split(' ').map((word: string, i: number) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.9 + i * 0.08 }}
                  className={`inline-block mr-[0.25em] ${i === 1 || i === 4 ? "text-primary italic" : ""}`}
                >
                  {word}
                </motion.span>
              ))}
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.4 }}
            className="text-lg md:text-xl text-foreground/60 max-w-2xl mx-auto font-light tracking-wide"
          >
            {t("hero.subheadline")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.7 }}
            className="flex flex-wrap gap-4 justify-center pt-2"
          >
            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              data-testid="button-explore"
              className="px-8 py-3.5 bg-primary text-background font-semibold text-sm uppercase tracking-widest rounded-sm hover:bg-primary/90 transition-colors shadow-[0_0_40px_rgba(212,175,55,0.3)]"
            >
              {t("hero.explore")}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              data-testid="button-book-hero"
              className="px-8 py-3.5 bg-transparent border border-white/30 text-foreground font-semibold text-sm uppercase tracking-widest rounded-sm hover:border-primary hover:text-primary transition-colors backdrop-blur-sm"
            >
              {t("hero.book")}
            </motion.button>
          </motion.div>
        </div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 w-full max-w-4xl bg-background/30 backdrop-blur-2xl border border-white/10 rounded-xl p-3 shadow-[0_8px_64px_rgba(0,0,0,0.6)] hover:border-primary/20 transition-colors duration-500"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
            {[
              { icon: MapPin, label: t("hero.search.destination"), placeholder: "Where to?" },
              { icon: Calendar, label: t("hero.search.date"), placeholder: "Select dates" },
              { icon: Users, label: t("hero.search.travelers"), placeholder: "2 Guests" },
            ].map(({ icon: Icon, label, placeholder }, i) => (
              <div key={i} className="flex items-center bg-white/5 rounded-lg px-4 py-3 border border-white/5 hover:border-primary/20 transition-colors">
                <Icon className="w-4 h-4 text-primary mr-3 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] text-foreground/40 uppercase tracking-widest mb-0.5">{label}</p>
                  <input
                    type="text"
                    placeholder={placeholder}
                    className="w-full bg-transparent border-none outline-none text-foreground text-sm placeholder:text-foreground/25"
                  />
                </div>
              </div>
            ))}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              data-testid="button-search"
              className="bg-primary text-background font-semibold rounded-lg flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors py-4 md:py-0 text-sm uppercase tracking-wider shadow-[0_0_20px_rgba(212,175,55,0.4)]"
            >
              <Search className="w-4 h-4" />
              {t("hero.search.button")}
            </motion.button>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-foreground/30">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-px h-8 bg-gradient-to-b from-primary/60 to-transparent"
        />
      </motion.div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent z-20" />
    </div>
  );
}
