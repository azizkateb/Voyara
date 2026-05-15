import { Compass, Instagram, Twitter, Facebook, Linkedin } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#050B14] pt-20 pb-10 border-t border-white/5 relative z-20">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Compass className="w-8 h-8 text-primary" />
              <span className="text-2xl font-serif tracking-[0.2em] uppercase text-foreground">Voyara</span>
            </div>
            <p className="text-foreground/60 text-sm leading-relaxed">
              {t("footer.tagline")}
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-foreground hover:bg-primary hover:text-background hover:border-primary transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-foreground hover:bg-primary hover:text-background hover:border-primary transition-all">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-foreground hover:bg-primary hover:text-background hover:border-primary transition-all">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-foreground hover:bg-primary hover:text-background hover:border-primary transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-serif text-foreground mb-6">{t("footer.quickLinks")}</h4>
            <ul className="space-y-3">
              <li><a href="#destinations" className="text-sm text-foreground/60 hover:text-primary transition-colors">{t("nav.destinations")}</a></li>
              <li><a href="#packages" className="text-sm text-foreground/60 hover:text-primary transition-colors">{t("nav.packages")}</a></li>
              <li><a href="#about" className="text-sm text-foreground/60 hover:text-primary transition-colors">{t("nav.about")}</a></li>
              <li><a href="#contact" className="text-sm text-foreground/60 hover:text-primary transition-colors">{t("nav.contact")}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-serif text-foreground mb-6">{t("footer.services")}</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-foreground/60 hover:text-primary transition-colors">Private Jet Charters</a></li>
              <li><a href="#" className="text-sm text-foreground/60 hover:text-primary transition-colors">Yacht Rentals</a></li>
              <li><a href="#" className="text-sm text-foreground/60 hover:text-primary transition-colors">Luxury Villas</a></li>
              <li><a href="#" className="text-sm text-foreground/60 hover:text-primary transition-colors">VIP Experiences</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-serif text-foreground mb-6">Newsletter</h4>
            <p className="text-sm text-foreground/60 mb-4">Subscribe for exclusive offers and travel inspiration.</p>
            <form className="flex" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-white/5 border border-white/10 rounded-l px-4 py-2 w-full text-sm outline-none focus:border-primary/50 text-foreground"
              />
              <button className="bg-primary text-background px-4 py-2 rounded-r text-sm font-semibold uppercase tracking-wider hover:bg-primary/90 transition-colors">
                Join
              </button>
            </form>
          </div>

        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-foreground/50">
            {t("footer.copyright")}
          </p>
          <div className="flex gap-6 text-sm text-foreground/50">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
