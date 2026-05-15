import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface ParallaxBannerProps {
  image: string;
  title: string;
  subtitle?: string;
  height?: string;
}

export function ParallaxBanner({ image, title, subtitle, height = "h-[50vh]" }: ParallaxBannerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1.05, 1.1]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const titleY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  return (
    <div ref={ref} className={`relative ${height} overflow-hidden z-10`}>
      {/* Parallax image */}
      <motion.div style={{ y, scale }} className="absolute inset-[-20%]">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </motion.div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Gold gradient vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.08)_0%,transparent_70%)]" />

      {/* Edge fades for seamless blending */}
      <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-background to-transparent z-[2]" />
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent z-[2]" />

      {/* Text */}
      <motion.div
        style={{ y: titleY, opacity }}
        className="relative z-[3] h-full flex flex-col items-center justify-center text-center px-6"
      >
        <div className="flex items-center gap-6 mb-4">
          <div className="h-px w-16 bg-primary/60" />
          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
          <div className="h-px w-16 bg-primary/60" />
        </div>
        <h3 className="text-4xl md:text-6xl font-serif text-white mb-3 drop-shadow-2xl">{title}</h3>
        {subtitle && (
          <p className="text-sm md:text-base uppercase tracking-[0.3em] text-primary/80 font-light">{subtitle}</p>
        )}
      </motion.div>
    </div>
  );
}
