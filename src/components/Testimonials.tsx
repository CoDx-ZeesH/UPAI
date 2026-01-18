'use client';

import { motion } from 'framer-motion';
import AnimatedSection1 from './ui/AnimatedSection1';

const TESTIMONIALS = [
  {
    name: 'Sarah Jenkins',
    role: 'Winner 2024 - AI Track',
    text: "UPAI was a transformative experience. In just 48 hours, I went from a rough idea about AI tutoring to a working prototype that investors were interested in. The mentorship was unparalleled."
  },
  {
    name: 'David Chen',
    role: 'Finalist - Gamification',
    text: "The energy at this hackathon is unmatched. Collaborating with students from around the world to solve real educational problems gave me a new perspective on what's possible with technology."
  },
  {
    name: 'Elena Rodriguez',
    role: 'Frontend Developer',
    text: "I joined as a solo hacker and found an amazing team. We built an accessibility tool for dyslexic students that is now being piloted in three local schools. Ideally the best start for any edtech career."
  }
];

export default function Testimonials() {
  return (
    <section className="bg-black border-b border-neon overflow-hidden text-white">
      <AnimatedSection1 className="flex flex-col md:flex-row items-center justify-between p-8 border-b border-neon">
        <h2 className="font-display text-[6vw] leading-none uppercase text-white opacity-90">
          Participant <span className="text-primary">Stories</span>
        </h2>
        <p className="font-mono text-lg font-bold mt-4 md:mt-0 max-w-xs flex items-center gap-2 text-gray-400">
          <span className="text-secondary">■</span> Hear from past winners
        </p>
      </AnimatedSection1>

      <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4">
        {TESTIMONIALS.map((t, i) => (
          <AnimatedSection1
            key={i}
            delay={i * 0.1}
            className="border-r border-b lg:border-b-0 border-neon p-8 min-h-[500px] flex flex-col justify-between relative group hover:bg-white/5 transition-colors"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-gray-800 to-black border border-neon overflow-hidden relative">
                <img
                  src={`https://images.unsplash.com/photo-${['1438761681033-6461ffad8d80', '1500648767791-00dcc994a43e', '1494790108377-be9c29b29330'][i]}?auto=format&fit=crop&w=100&q=80`}
                  alt={t.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col">
                <strong className="font-mono text-lg">{t.name}</strong>
                <span className="font-sans text-sm text-gray-500">{t.role}</span>
              </div>
            </div>

            <p className="font-mono text-sm leading-relaxed text-gray-300 flex-1">
              "{t.text}"
            </p>

            <div className="absolute top-4 right-4 text-white/10 font-mono text-xs rotate-90 origin-top-right">
              TESTIMONIAL 0{i + 1}
            </div>

            {/* Corner decoration */}
            <div className="absolute bottom-4 left-4 text-2xl text-white/20">⌞</div>
            <div className="absolute top-4 right-4 text-2xl text-white/20">⌝</div>

            <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent mt-8 opacity-0 group-hover:opacity-100 transition-opacity" />
          </AnimatedSection1>
        ))}

        <div className="hidden xl:flex border-r border-neon bg-white/5 items-center justify-center p-8 group cursor-pointer hover:bg-white/10 transition-colors">
          <div className="relative w-full h-full border border-dashed border-neon rounded-2xl flex items-center justify-center">
            <span className="font-mono text-gray-400 group-hover:text-primary transition-colors">NEXT ➟</span>
          </div>
        </div>
      </div>
    </section>
  );
}

