'use client';

import { useRouter } from 'next/navigation';
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import MediaPresence from "@/components/MediaPresence";
import Testimonials from "@/components/Testimonials";
// import Team from "@/components/Team";
import FAQ from "@/components/FAQ";
import News from "@/components/News";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import SectionConnector from "@/components/SectionConnector";
import CurtainOpening from "@/components/ui/CurtainOpening";

export default function Home() {
  const router = useRouter();

  return (
    <div className="flex flex-col w-full">
      <CurtainOpening onComplete={() => router.push('/events')} />
      <Hero />
      <Features />
      <MediaPresence />
      <Testimonials />
      {/* <Team /> */}
      <SectionConnector />
      <News />
      <FAQ />
      <Newsletter />
      <Footer />
    </div>
  );
}

