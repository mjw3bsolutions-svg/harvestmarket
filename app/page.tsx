import { CallToAction } from "@/components/CallToAction";
import { ContactSection } from "@/components/ContactSection";
import { Departments } from "@/components/Departments";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HeroesGrill } from "@/components/HeroesGrill";
import { MobileActionBar } from "@/components/MobileActionBar";
import { MotionObserver } from "@/components/MotionObserver";
import { ProofStrip } from "@/components/ProofStrip";
import { Reviews } from "@/components/Reviews";
import { WhyHarvest } from "@/components/WhyHarvest";

export default function Home() {
  return (
    <>
      <Header />
      <MotionObserver />
      <main id="main" className="min-w-0 flex-1 pb-20 md:pb-0">
        <Hero />
        <ProofStrip />
        <Departments />
        <WhyHarvest />
        <Reviews />
        <Gallery />
        <HeroesGrill />
        <ContactSection />
        <CallToAction />
      </main>
      <Footer />
      <MobileActionBar />
    </>
  );
}
