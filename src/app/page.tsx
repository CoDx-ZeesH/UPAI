import Hero from "@/components/Hero";
import Features from "@/components/Features";
import MediaPresence from "@/components/MediaPresence";
import Testimonials from "@/components/Testimonials";
import Team from "@/components/Team";
import FAQ from "@/components/FAQ";
import News from "@/components/News";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <Features />
      <MediaPresence />
      <Testimonials />
      <Team />
      <FAQ />
      <News />
      <Newsletter />
      <Footer />
    </div>
  );
}
