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
    <section className="bg-white border-b border-grid overflow-hidden">
      <AnimatedSection1 className="px-8 py-20 border-b border-grid relative bg-gray-50">
        <h2 className="font-display text-[6vw] leading-none text-black uppercase tracking-tighter">
          Media <span className="text-primary">& Press</span>
        </h2>
        <div className="absolute top-8 right-8 w-10 h-10 border-l border-b border-grid bg-[url('/grid.svg')] opacity-10" />
      </AnimatedSection1>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4">
        {MEDIA_ITEMS.map((item, index) => (
          <AnimatedSection1
            key={index}
            delay={index * 0.1}
            className="border-r border-b border-grid p-8 min-h-[350px] flex flex-col justify-between bg-white hover:bg-surface transition-all group relative"
          >
            <div className="flex items-center gap-4 font-display font-bold text-xl text-black mb-8">
              <div className="w-8 h-8 rounded-none bg-primary shadow-sm" />
              {item.source}
              <span className="ml-auto text-xl opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300 text-primary">↗</span>
            </div>

            <p className="font-mono text-xs leading-relaxed text-gray-500 group-hover:text-black transition-colors">
              {item.text}
            </p>

            {/* Corner Markers */}
            <div className="absolute top-8 left-4 w-2 h-2 border-t border-l border-black/20 opacity-50" />
            <div className="absolute bottom-8 right-4 w-2 h-2 border-b border-r border-black/20 opacity-50" />
          </AnimatedSection1>
        ))}
      </div>
    </section>
  );
}

