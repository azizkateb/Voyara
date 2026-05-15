import { LoadingScreen } from "@/components/sections/LoadingScreen";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Destinations } from "@/components/sections/Destinations";
import { ParallaxBanner } from "@/components/sections/ParallaxBanner";
import { WorldAwaitsBanner } from "@/components/sections/WorldAwaitsBanner";
import { Packages } from "@/components/sections/Packages";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Testimonials } from "@/components/sections/Testimonials";
import { Gallery } from "@/components/sections/Gallery";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background overflow-hidden selection:bg-primary/30 selection:text-primary">
      <LoadingScreen />
      <Navbar />
      <Hero />
      <Destinations />
      <ParallaxBanner
        image="https://images.unsplash.com/photo-1527838832700-5059252407fa?w=1800&q=85&auto=format&fit=crop"
        title="Every Journey, Perfectly Crafted"
        subtitle="Bespoke itineraries for the discerning traveler"
        height="h-[45vh]"
      />
      <Packages />
      <WhyChooseUs />
      <WorldAwaitsBanner />
      <Testimonials />
      <Gallery />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}
