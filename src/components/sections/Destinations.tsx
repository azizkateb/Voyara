import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";
import { Star, ArrowRight } from "lucide-react";

const destinations = [
  {
    id: 1, name: "Santorini", country: "Greece", price: "$1,200", rating: 4.9,
    desc: "Breathtaking sunsets and pristine white architecture perched over cobalt seas.",
    image: "https://www.royalcaribbean.com/media-assets/pmc/content/dam/shore-x/santorini-jtr/soc2-pyrgos-village-and-fira-town-with-wine-tasting/stock-photo-fira-town-volcano-sea-santorini_149799614.jpg?w=1920",
  },
  {
    id: 2, name: "Kyoto", country: "Japan", price: "$950", rating: 4.8,
    desc: "Ancient temples hidden among vibrant bamboo groves and cherry blossom mist.",
    image: "https://substackcdn.com/image/fetch/$s_!WDBx!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F4408754a-fcbe-4b97-89ca-1df5b339f5f0_2048x1543.jpeg",
  },
  {
    id: 3, name: "Maldives", country: "Maldives", price: "$2,500", rating: 5.0,
    desc: "Private overwater bungalows suspended above crystal-clear lagoons.",
    image: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800&q=85&auto=format&fit=crop",
  },
  {
    id: 4, name: "Sidi Boussaid", country: "Tunisia", price: "$800", rating: 4.7,
    desc: "Vibrant medinas rich with centuries of culture, spice and artisan craft.",
    image: "https://m.ahstatic.com/is/image/accorhotels/Les_Berges_du_Lac__i125069:8by10?wid=412&hei=515&dpr=on,2.625&qlt=75&resMode=sharp2&op_usm=0.5,0.3,2,0&iccEmbed=true&icc=sRGB",
  },
  {
    id: 5, name: "Swiss Alps", country: "Switzerland", price: "$1,800", rating: 4.9,
    desc: "Majestic alpine peaks and intimate luxury chalets above the clouds.",
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&q=85&auto=format&fit=crop",
  },
  {
    id: 6, name: "New York", country: "USA", price: "$1,500", rating: 4.8,
    desc: "The ultimate cosmopolitan luxury experience in the city that never sleeps.",
    image: "https://images.unsplash.com/photo-1490644658840-3f2e3f8c5625?w=800&q=85&auto=format&fit=crop",
  },
];

function DestCard({ dest, index }: { dest: typeof destinations[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6 }}
      data-testid={`card-destination-${dest.id}`}
      className="group relative rounded-2xl overflow-hidden aspect-[4/5] border border-white/5 hover:border-primary/40 transition-all duration-500 cursor-pointer shadow-[0_8px_32px_rgba(0,0,0,0.4)] hover:shadow-[0_16px_64px_rgba(212,175,55,0.15)]"
    >
      {/* Parallax image inside card */}
      <motion.div
        style={{ y: imgY }}
        className="absolute inset-[-10%] z-0"
      >
        <img
          src={dest.image}
          alt={dest.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1200ms] ease-out"
          loading="lazy"
        />
      </motion.div>

      {/* Overlays */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-black/90 via-black/20 to-transparent group-hover:via-black/10 transition-all duration-700" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-br from-primary/0 to-primary/0 group-hover:from-primary/5 transition-all duration-700" />

      {/* Gold border reveal on hover */}
      <div className="absolute inset-0 z-[2] rounded-2xl ring-0 group-hover:ring-1 ring-primary/30 transition-all duration-500" />

      {/* Content */}
      <div className="absolute inset-0 z-[3] p-6 flex flex-col justify-end">
        <motion.div
          className="transform transition-transform duration-500 group-hover:translate-y-0 translate-y-2"
        >
          <div className="flex justify-between items-end mb-2">
            <div>
              <p className="text-primary text-[10px] font-medium tracking-[0.3em] uppercase mb-1.5">{dest.country}</p>
              <h3 className="text-3xl font-serif text-white">{dest.name}</h3>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1 text-primary mb-1 justify-end">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span className="text-sm font-medium">{dest.rating}</span>
              </div>
              <p className="text-white/70 text-xs">from <span className="text-white font-semibold text-sm">{dest.price}</span></p>
            </div>
          </div>

          <div className="overflow-hidden max-h-0 group-hover:max-h-32 transition-all duration-500 ease-out">
            <div className="w-full h-px bg-white/15 my-3" />
            <p className="text-white/60 text-sm leading-relaxed">{dest.desc}</p>
            <button className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary hover:text-white transition-colors flex items-center gap-2 group/btn">
              Discover More
              <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export function Destinations() {
  const { t } = useLanguage();

  return (
    <section id="destinations" className="py-28 bg-background relative z-20">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-xs uppercase tracking-[0.4em] text-primary mb-4">Hand-Picked For You</p>
          <h2 className="text-4xl md:text-6xl font-serif text-foreground mb-6">
            {t("destinations.title")}
          </h2>
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-12 bg-primary/40" />
            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
            <div className="h-px w-12 bg-primary/40" />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((dest, index) => (
            <DestCard key={dest.id} dest={dest} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
