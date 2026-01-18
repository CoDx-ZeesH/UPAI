'use client';

import { motion } from 'framer-motion';
import Button from './ui/Button';
import AnimatedSection1 from './ui/AnimatedSection1';

export default function Features() {
  return (
    <section className="relative bg-black border-b border-neon overflow-hidden">
      {/* Large Text Header */}
      <AnimatedSection1 className="px-8 py-16 border-b border-neon relative">
        <h2 className="font-display text-[8vw] leading-none text-white uppercase opacity-90">
          Hackathon <span className="text-secondary">Tracks</span>
        </h2>
        <div className="absolute top-8 right-8 text-white/20 text-2xl animate-pulse">◎</div>
      </AnimatedSection1>

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 min-h-[600px]">
        {/* Column 1: Tracks List */}
        <AnimatedSection1 delay={0.1} className="p-8 border-r border-neon flex flex-col justify-between group hover:bg-white/5 transition-colors duration-500">
          <div>
            <h3 className="font-mono text-xl font-bold text-primary mb-6 flex items-center gap-2">
              <span className="text-xs">■</span> Building the Future of Learning
            </h3>
            <ul className="flex flex-col gap-3">
              {['Gamification', 'AI Tutors', 'Accessibility', 'Future of Work'].map((item, i) => (
                <motion.li
                  key={item}
                  whileHover={{ x: 10, color: '#fff' }}
                  className="font-mono text-lg font-semibold text-gray-400 cursor-pointer flex items-center gap-3 p-2 rounded hover:bg-white/10 transition-all border border-transparent hover:border-neon"
                >
                  <span className="text-secondary opacity-0 group-hover:opacity-100 transition-opacity">✔</span>
                  {item}
                </motion.li>
              ))}
            </ul>
          </div>
          <Button variant="outline" className="mt-12 w-full glow-primary">View Tracks</Button>
        </AnimatedSection1>

        {/* Column 2: Image Placeholder */}
        <AnimatedSection1 delay={0.2} className="relative border-r border-neon p-8 flex items-center justify-center bg-white/5 overflow-hidden group">
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

          <motion.div
            whileHover={{ scale: 1.05, rotate: 2 }}
            className="relative z-10 w-full h-64 bg-gray-900 rounded-2xl border border-neon flex items-center justify-center shadow-2xl overflow-hidden"
          >
            <img
              src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000&auto=format&fit=crop"
              alt="Lab Mode"
              className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500"
            />
            <div className="absolute -bottom-4 right-4 text-xs font-mono text-gray-500 px-2 py-1 border border-neon z-20">
              LAB_MODE
            </div>
          </motion.div>
        </AnimatedSection1>

        {/* Column 3: Benefits */}
        <AnimatedSection1 delay={0.3} className="p-8 flex flex-col justify-between hover:bg-white/5 transition-colors duration-500">
          <div>
            <h3 className="font-mono text-xl font-bold text-white mb-2">Unlock Potential</h3>
            <p className="font-sans text-gray-400 mb-8 max-w-xs">Everything you need to build the next unicorn.</p>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: "🧠", label: "Mentorship & Workshops" },
                { icon: "🏆", label: "Prizes & Grants" }
              ].map((card, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -5 }}
                  className="bg-white/5 border border-neon p-6 rounded-2xl flex flex-col items-center text-center hover:border-primary/50 hover:shadow-[0_0_30px_rgba(0,112,243,0.3)] transition-all duration-300"
                >
                  <div className="text-4xl mb-3">{card.icon}</div>
                  <span className="font-mono text-xs text-gray-300 leading-tight">{card.label}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-neon flex justify-between items-end">
            <span className="font-display text-4xl text-white/20">01</span>
            <span className="font-mono text-xs text-secondary animate-pulse">REGISTER_NOW</span>
          </div>
        </AnimatedSection1>
      </div>
    </section>
  );
}

