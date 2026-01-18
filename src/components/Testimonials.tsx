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
    <section className="bg-white border-b border-grid overflow-hidden text-black">
      <AnimatedSection1 className="flex flex-col md:flex-row items-center justify-between p-10 border-b border-grid bg-surface">
        <h2 className="font-display text-[5vw] leading-none uppercase text-black tracking-tighter">
          Participant <span className="text-primary">Stories</span>
        </h2>
        <p className="font-mono text-sm font-bold mt-4 md:mt-0 max-w-xs flex items-center gap-2 text-gray-500 uppercase">
          <span className="w-2 h-2 bg-primary"></span> Hear from past winners
        </p>
      </AnimatedSection1>

      <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4">
        {TESTIMONIALS.map((t, i) => (
          <AnimatedSection1
            key={i}
            delay={i * 0.1}
            className="border-r border-b lg:border-b-0 border-grid p-8 min-h-[400px] flex flex-col justify-between relative group hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 rounded-none bg-gray-200 border border-black overflow-hidden relative grayscale group-hover:grayscale-0 transition-all">
                <img
                  src={`https://images.unsplash.com/photo-${['1438761681033-6461ffad8d80', '1500648767791-00dcc994a43e', '1494790108377-be9c29b29330'][i]}?auto=format&fit=crop&w=100&q=80`}
                  alt={t.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col">
                <strong className="font-display text-lg uppercase">{t.name}</strong>
                <span className="font-mono text-xs text-primary">{t.role}</span>
              </div>
            </div>

            <p className="font-mono text-xs leading-relaxed text-gray-600 flex-1">
              "{t.text}"
            </p>

            <div className="absolute top-4 right-4 text-gray-300 font-mono text-[10px] rotate-90 origin-top-right">
              TESTIMONIAL 0{i + 1}
            </div>

            {/* Corner decoration - Tech markers */}
            <div className="absolute bottom-4 left-4 w-2 h-2 bg-black/10 group-hover:bg-primary transition-colors"></div>

            <div className="w-full h-[1px] bg-black/5 mt-8 opacity-100 group-hover:bg-primary transition-colors" />
          </AnimatedSection1>
        ))}

        <div className="hidden xl:flex border-r border-grid bg-white items-center justify-center p-8 group cursor-pointer hover:bg-gray-50 transition-colors">
          <div className="relative w-full h-full border border-dashed border-grid flex items-center justify-center">
            <span className="font-display text-lg font-bold text-gray-400 group-hover:text-primary transition-colors uppercase">View More</span>
          </div>
        </div>
      </div>
    </section>
  );
}
