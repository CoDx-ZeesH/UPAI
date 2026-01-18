'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedSection1 from './ui/AnimatedSection1';

const FAQ_ITEMS = [
  { q: "When and where is UPAI?", a: "The hackathon takes place on October 15-17, 2026, at the Grand Tech Arena in San Francisco. Virtual participation is also available." },
  { q: "How big can my team be?", a: "Teams can range from 2 to 5 members. You can find teammates at our team formation event on the first day." },
  { q: "Who can participate?", a: "Students, educators, and developers from all backgrounds are welcome. No prior experience in EdTech is required." },
  { q: "Do I keep the rights to my project?", a: "Yes! You own 100% of the IP you create during the hackathon. We just want to help you build it." },
  { q: "Is there a registration fee?", a: "No, UPAI is completely free for all admitted participants, thanks to our generous sponsors." },
  { q: "What should I bring?", a: "Bring your laptop, charger, and valid ID. Review the hacker guide for a full packing list." }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section className="bg-white border-b border-grid text-black">
      <AnimatedSection1 className="grid grid-cols-1 lg:grid-cols-[300px_300px_1fr] min-h-[250px] border-b border-grid">
        <div className="border-r border-b lg:border-b-0 border-grid flex items-center justify-center p-8 bg-white">
          <h2 className="font-display text-7xl uppercase tracking-tighter">FAQ</h2>
        </div>
        <div className="border-r border-b lg:border-b-0 border-grid flex items-center justify-center bg-gray-50">
          <div className="text-6xl animate-pulse grayscale opacity-50">🕸️</div>
        </div>
        <div className="p-12 flex flex-col justify-center bg-surface">
          <h3 className="font-mono text-xl mb-4 flex items-center gap-2 font-bold uppercase tracking-widest">
            <span className="w-3 h-3 bg-black"></span> Common Queries
          </h3>
          <p className="font-mono text-gray-500 text-sm max-w-md">Everything you need to know about logistics, participation, and submission guidelines.</p>
        </div>
      </AnimatedSection1>

      <div className="bg-white">
        {FAQ_ITEMS.map((item, i) => (
          <AnimatedSection1 key={i} delay={i * 0.05} className="border-b border-grid group">
            <button
              onClick={() => toggle(i)}
              className="w-full p-8 flex items-center justify-between text-left font-display text-xl uppercase tracking-tight hover:bg-surface transition-colors focus:outline-none"
            >
              <span className="group-hover:text-primary transition-colors">{item.q}</span>
              <div className={`w-8 h-8 flex items-center justify-center border border-black/10 rounded-full transition-all duration-300 ${openIndex === i ? 'bg-black text-white rotate-45' : 'bg-transparent text-black group-hover:bg-primary group-hover:text-white'}`}>
                <span className="text-xl leading-none mb-0.5">+</span>
              </div>
            </button>
            <AnimatePresence>
              {openIndex === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden bg-gray-50"
                >
                  <div className="p-8 pt-0 text-gray-600 font-mono text-xs leading-relaxed max-w-3xl mt-4 border-l-2 border-primary ml-8 pl-6">
                    {item.a}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </AnimatedSection1>
        ))}
      </div>
    </section>
  );
}

