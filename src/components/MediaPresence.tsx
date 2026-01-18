'use client';

import { motion } from 'framer-motion';
import AnimatedSection1 from './ui/AnimatedSection1';

const MEDIA_ITEMS = [
  {
    source: 'TechCrunch',
    text: "UPAI sets a new record for student participation, bridging the gap between classroom theory and real-world tech."
  },
  {
    source: 'EdSurge',
    text: "How a weekend hackathon is redefining technical education: Inside UPAI's massive global event."
  },
  {
    source: 'Google for Education',
    text: "Partnering with UPAI to provide cloud resources and mentorship to the next wave of innovators."
  },
  {
    source: 'MIT Technology Review',
    text: "The projects emerging from UPAI are not just prototypes; they are the early stages of the next EdTech unicorns."
  }
];

export default function MediaPresence() {
  return (
    <section className="bg-black border-b border-neon overflow-hidden">
      <AnimatedSection1 className="px-8 py-16 border-b border-neon relative">
        <h2 className="font-display text-[8vw] leading-none text-white uppercase opacity-90">
          Sponsors <span className="text-secondary">& Partners</span>
        </h2>
        <div className="absolute top-8 right-8 w-10 h-10 border-l border-b border-neon bg-[url('/grid.svg')] opacity-50" />
      </AnimatedSection1>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4">
        {MEDIA_ITEMS.map((item, index) => (
          <AnimatedSection1
            key={index}
            delay={index * 0.1}
            className="border-r border-b border-neon p-8 min-h-[400px] flex flex-col justify-between bg-black hover:bg-white/5 transition-all group relative"
          >
            <div className="flex items-center gap-4 font-display font-bold text-xl text-white mb-8">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-purple-600 shadow-lg" />
              {item.source}
              <span className="ml-auto text-xl opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300">↗</span>
            </div>

            <p className="font-mono text-sm leading-relaxed text-gray-400 group-hover:text-gray-200 transition-colors">
              {item.text}
            </p>

            {/* Corner Markers */}
            <div className="absolute top-8 left-4 w-2 h-2 border-t border-l border-gray-600 opacity-50" />
            <div className="absolute bottom-8 right-4 w-2 h-2 border-b border-r border-gray-600 opacity-50" />
          </AnimatedSection1>
        ))}
      </div>
    </section>
  );
}

