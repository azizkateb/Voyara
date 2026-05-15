import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";
import { Shield, Plane, Clock, Award, CreditCard } from "lucide-react";
import { useEffect, useState } from "react";

const pillars = [
  { icon: Shield, title: "features.pillars.vipSupport.title", desc: "features.pillars.vipSupport.desc" },
  { icon: Award, title: "features.pillars.starHotels.title", desc: "features.pillars.starHotels.desc" },
  { icon: Plane, title: "features.pillars.personalizedItineraries.title", desc: "features.pillars.personalizedItineraries.desc" },
  { icon: Clock, title: "features.pillars.instantBooking.title", desc: "features.pillars.instantBooking.desc" },
  { icon: CreditCard, title: "features.pillars.securePayments.title", desc: "features.pillars.securePayments.desc" },
];

function Counter({ end, label, suffix = "" }: { end: number, label: string, suffix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    const duration = 2000;
    
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      // easeOutQuart
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeProgress * end));
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [end]);

  return (
    <div className="text-center">
      <div className="text-4xl md:text-5xl font-serif text-primary mb-2">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-sm text-foreground/60 uppercase tracking-widest font-medium">
        {label}
      </div>
    </div>
  );
}

export function WhyChooseUs() {
  const { t } = useLanguage();

  return (
    <section className="py-24 bg-background relative z-20 overflow-hidden">
      {/* Decorative background circle */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-primary/5 opacity-50 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-primary/10 opacity-50 pointer-events-none" />
      
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-4">
            {t("features.title")}
          </h2>
          <div className="h-0.5 w-24 bg-primary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-24">
          {pillars.map((pillar, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 rounded-2xl bg-card border border-white/5 flex items-center justify-center mb-6 group-hover:border-primary/50 group-hover:bg-primary/5 transition-all duration-300">
                <pillar.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-serif text-foreground mb-3">{t(pillar.title)}</h3>
              <p className="text-sm text-foreground/60 leading-relaxed">{t(pillar.desc)}</p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-t border-b border-white/5"
        >
          <Counter end={10000} label={t("features.stats.travelers")} suffix="+" />
          <Counter end={50} label={t("features.stats.destinations")} suffix="+" />
          <Counter end={15} label={t("features.stats.years")} suffix="+" />
          <Counter end={98} label={t("features.stats.satisfaction")} suffix="%" />
        </motion.div>
      </div>
    </section>
  );
}
