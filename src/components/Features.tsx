'use client';

import { motion } from 'framer-motion';
import Button from './ui/Button';
import AnimatedSection1 from './ui/AnimatedSection1';

export default function Features() {
  return (
    <section className="relative bg-white border-b border-grid overflow-hidden">
      {/* Large Text Header */}
      <AnimatedSection1 className="px-8 py-20 border-b border-grid relative bg-surface">
        <h2 className="font-display text-[6vw] leading-none text-black uppercase tracking-tighter">
          Hackathon <span className="text-primary">Tracks</span>
        </h2>
        <div className="absolute top-8 right-8 w-16 h-16 border border-grid rounded-full flex items-center justify-center animate-spin-slow">
          <div className="w-2 h-2 bg-primary rounded-full" />
        </div>
      </AnimatedSection1>

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 min-h-[600px]">
        {/* Column 1: Tracks List */}
        <AnimatedSection1 delay={0.1} className="p-10 border-r border-grid flex flex-col justify-between group hover:bg-surface transition-colors duration-300">
          <div>
            <h3 className="font-mono text-xs font-bold text-primary mb-8 flex items-center gap-2 uppercase tracking-widest">
              <span className="w-3 h-3 bg-black"></span> Focus Areas
            </h3>
            <ul className="flex flex-col gap-0 border-t border-grid">
              {['Gamification', 'AI Tutors', 'Accessibility', 'Future of Work'].map((item, i) => (
                <motion.li
                  key={item}
                  whileHover={{ x: 10, backgroundColor: 'rgba(0,0,0,0.02)' }}
                  className="font-display text-2xl font-bold text-black py-4 border-b border-grid cursor-pointer flex items-center justify-between group/item"
                >
                  {item}
                  <span className="text-primary opacity-0 group-hover/item:opacity-100 transition-opacity text-sm">↗</span>
                </motion.li>
              ))}
            </ul>
          </div>
          <Button variant="outline" className="mt-12 w-full border-black text-black hover:bg-black hover:text-white rounded-none">VIEW ALL DETAILS</Button>
        </AnimatedSection1>

        {/* Column 2: Image Placeholder - "Tech Block" */}
        <AnimatedSection1 delay={0.2} className="relative border-r border-grid p-8 flex items-center justify-center bg-gray-50 overflow-hidden group">
          {/* Decorative Grid Lines within the block */}
          <div className="absolute inset-0 grid grid-cols-2 grid-rows-2">
            <div className="border-r border-b border-grid/50"></div>
            <div className="border-b border-grid/50"></div>
            <div className="border-r border-grid/50"></div>
            <div></div>
          </div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="relative z-10 w-3/4 aspect-[3/4] bg-white border border-grid shadow-2xl flex flex-col items-center justify-center p-2"
          >
            <div className="w-full h-full bg-gray-200 relative overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000&auto=format&fit=crop"
                alt="Lab Mode"
                className="w-full h-full object-cover filter grayscale contrast-125"
              />
              <div className="absolute inset-0 bg-primary mix-blend-multiply opacity-20" />
            </div>
            <div className="w-full p-4 border-t border-grid flex justify-between items-center bg-white">
              <span className="font-mono text-[10px]">LAB_MODE_01</span>
              <div className="w-2 h-2 bg-green-500 rounded-full" />
            </div>
          </motion.div>
        </AnimatedSection1>

        {/* Column 3: Benefits - Grid Style */}
        <AnimatedSection1 delay={0.3} className="flex flex-col">
          <div className="flex-1 border-b border-grid p-10 flex flex-col justify-center hover:bg-surface transition-colors">
            <h3 className="font-display text-4xl font-bold text-black mb-4">UNLOCK <br /> POTENTIAL</h3>
            <p className="font-mono text-xs text-gray-500 max-w-xs leading-relaxed">
              Access mentorship, cloud credits, and funding opportunities to scale your solution.
            </p>
          </div>

          <div className="flex-1 grid grid-cols-2">
            <div className="border-r border-grid p-6 flex flex-col items-center justify-center text-center hover:bg-surface transition-colors">
              <span className="text-3xl mb-2 grayscale">🧠</span>
              <span className="font-mono text-[10px] uppercase font-bold">Mentorship</span>
            </div>
            <div className="p-6 flex flex-col items-center justify-center text-center hover:bg-surface transition-colors">
              <span className="text-3xl mb-2 grayscale">🏆</span>
              <span className="font-mono text-[10px] uppercase font-bold">Grants</span>
            </div>
          </div>

          <div className="p-6 border-t border-grid bg-black text-white flex justify-between items-center cursor-pointer hover:bg-primary transition-colors">
            <span className="font-display font-bold">REGISTER NOW</span>
            <span>→</span>
          </div>
        </AnimatedSection1>
      </div>
    </section>
  );
}

