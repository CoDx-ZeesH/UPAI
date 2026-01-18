'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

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
      {/* Header */}
      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] border-b border-grid min-h-[250px]">
        <div className="border-r border-grid p-10 flex flex-col justify-center">
          <h2 className="font-display font-black text-[6vw] lg:text-[80px] leading-[0.85] tracking-tighter uppercase text-primary">
            FREQUENTLY <br /> ASKED
          </h2>
        </div>
        <div className="border-r border-grid bg-surface hidden lg:flex items-center justify-center p-10">
          <div className="w-40 h-40 border border-grid flex items-center justify-center bg-white shadow-xl rotate-3">
            <span className="font-display text-8xl font-bold text-gray-200">?</span>
          </div>
        </div>
      </div>

      <div className="bg-white">
        {FAQ_ITEMS.map((item, i) => (
          <div key={i} className="border-b border-grid group">
            <button
              onClick={() => toggle(i)}
              className="w-full p-8 lg:p-10 flex items-center justify-between text-left font-display text-xl sm:text-2xl uppercase tracking-tight hover:bg-surface transition-colors focus:outline-none"
            >
              <span className="group-hover:text-primary transition-colors pr-8">{item.q}</span>
              <div className={`flex-none w-10 h-10 flex items-center justify-center border border-black/10 transition-all duration-300 ${openIndex === i ? 'bg-black text-white rotate-45' : 'bg-transparent text-black group-hover:bg-primary group-hover:text-white group-hover:border-primary'}`}>
                <span className="text-2xl leading-none mb-1">+</span>
              </div>
            </button>
            <AnimatePresence>
              {openIndex === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden bg-gray-50/50"
                >
                  <div className="p-8 lg:p-10 pt-0 text-gray-600 font-mono text-sm leading-relaxed max-w-4xl">
                    {item.a}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}

