import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const stats = [
  { value: "50+", label: "Destinations" },
  { value: "10K+", label: "Travelers" },
  { value: "15", label: "Years" },
  { value: "500+", label: "Itineraries" },
];

export function WorldAwaitsBanner() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  // Layer 1 — Background image (slowest, zooms gently)
  const bgY = useTransform(scrollYProgress, [0, 1], ["-22%", "22%"]);
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.12, 1.06, 1.12]);

  // Layer 2 — Gold light bloom (moves upward as you scroll down — opposite direction)
  const bloomY = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);
  const bloomOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 0.9, 0.9, 0]);
  const bloomScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.1, 0.8]);

  // Layer 3 — Floating horizontal gold lines (medium-fast, opposite direction)
  const linesY = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);
  const linesOpacity = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0, 1, 1, 0]);

  // Layer 4 — Main headline (standard content speed)
  const titleY = useTransform(scrollYProgress, [0, 1], ["-14%", "14%"]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  // Layer 5 — Stats strip (fastest content layer, trails behind title)
  const statsY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const statsOpacity = useTransform(scrollYProgress, [0, 0.3, 0.75, 1], [0, 1, 1, 0]);

  return (
    <div ref={ref} className="relative h-[65vh] overflow-hidden z-10">

      {/* ── Layer 1: Background Image ── */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-[-25%] z-0"
      >
        <img
          src="https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=2000&q=90&auto=format&fit=crop"
          alt="Maldives paradise"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        {/* Subtle cool-to-warm color grade */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#020813]/70 via-transparent to-[#1a0e00]/50 mix-blend-multiply" />
      </motion.div>

      {/* Base dark overlay */}
      <div className="absolute inset-0 bg-black/50 z-[1]" />

      {/* ── Layer 2: Gold Light Bloom (moves opposite to scroll) ── */}
      <motion.div
        style={{ y: bloomY, opacity: bloomOpacity, scale: bloomScale }}
        className="absolute inset-0 z-[2] pointer-events-none flex items-center justify-center"
      >
        <div className="w-[600px] h-[300px] rounded-full bg-primary/10 blur-[80px]" />
        <div className="absolute w-[300px] h-[200px] rounded-full bg-primary/15 blur-[50px]" />
        {/* Light rays emanating from center */}
        <div className="absolute inset-0 bg-[conic-gradient(from_270deg_at_50%_50%,transparent_60deg,rgba(212,175,55,0.05)_80deg,transparent_100deg,transparent_240deg,rgba(212,175,55,0.04)_260deg,transparent_280deg)]" />
      </motion.div>

      {/* ── Layer 3: Floating Horizontal Gold Lines ── */}
      <motion.div
        style={{ y: linesY, opacity: linesOpacity }}
        className="absolute inset-0 z-[3] pointer-events-none flex flex-col items-center justify-center gap-0"
      >
        {/* Top decorative rule */}
        <div className="flex items-center gap-4 w-full max-w-2xl px-8">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ originX: 0 }}
            className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
          />
          <div className="w-1 h-1 rounded-full bg-primary/60" />
          <div className="w-2 h-2 rounded-full border border-primary/40" />
          <div className="w-1 h-1 rounded-full bg-primary/60" />
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ originX: 1 }}
            className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
          />
        </div>

        {/* Spacer for the title (rendered in a different layer) */}
        <div className="h-48 md:h-52" />

        {/* Bottom decorative rule */}
        <div className="flex items-center gap-4 w-full max-w-2xl px-8">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ originX: 0 }}
            className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"
          />
          <div className="w-1 h-1 rounded-full bg-primary/40" />
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ originX: 1 }}
            className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"
          />
        </div>
      </motion.div>

      {/* ── Layer 4: Main Headline ── */}
      <motion.div
        style={{ y: titleY, opacity: titleOpacity }}
        className="absolute inset-0 z-[4] flex flex-col items-center justify-center text-center px-6 pointer-events-none"
      >
        <p className="text-[10px] uppercase tracking-[0.5em] text-primary/70 mb-5 font-medium">
          Voyara · Bespoke Travel
        </p>
        <h3 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white drop-shadow-2xl leading-[1.05]">
          {"Your World Awaits".split(" ").map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className={`inline-block mr-[0.25em] ${i === 1 ? "text-primary italic" : ""}`}
            >
              {word}
            </motion.span>
          ))}
        </h3>
      </motion.div>

      {/* ── Layer 5: Stats Strip (fastest layer — trails title) ── */}
      <motion.div
        style={{ y: statsY, opacity: statsOpacity }}
        className="absolute inset-0 z-[5] flex flex-col items-center justify-end pb-16 md:pb-20 px-6 pointer-events-none"
      >
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.4 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center"
            >
              <span className="text-3xl md:text-4xl font-serif text-white mb-1">{stat.value}</span>
              <div className="w-6 h-px bg-primary/60 mb-1.5" />
              <span className="text-[9px] uppercase tracking-[0.3em] text-primary/70">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Edge fades */}
      <div className="absolute top-0 inset-x-0 h-28 bg-gradient-to-b from-background to-transparent z-[6]" />
      <div className="absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-background to-transparent z-[6]" />
    </div>
  );
}
