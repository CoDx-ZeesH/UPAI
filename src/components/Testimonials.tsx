'use client';

import { motion } from 'framer-motion';

const TESTIMONIALS = [
  {
    name: 'Sarah Jenkins',
    role: 'Winner 2024',
    text: "UPAI was a transformative experience. In just 48 hours, I went from a rough idea about AI tutoring to a working prototype that investors were interested in.",
    image: '1438761681033-6461ffad8d80'
  },
  {
    name: 'David Chen',
    role: 'Finalist',
    text: "The energy at this hackathon is unmatched. Collaborating with students from around the world to solve real educational problems gave me a new perspective.",
    image: '1500648767791-00dcc994a43e'
  },
  {
    name: 'Elena Rodriguez',
    role: 'Developer',
    text: "I joined as a solo hacker and found an amazing team. We built an accessibility tool for dyslexic students that is now being piloted in three local schools.",
    image: '1494790108377-be9c29b29330'
  }
];

export default function Testimonials() {
  return (
    <section className="bg-white border-b border-grid overflow-hidden text-black">
      {/* Header */}
      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] border-b border-grid min-h-[250px]">
        <div className="border-r border-grid p-10 flex flex-col justify-center">
          <h2 className="font-display font-black text-[6vw] lg:text-[80px] leading-[0.85] tracking-tighter uppercase text-primary">
            PARTICIPANT <br /> STORIES
          </h2>
        </div>
        <div className="bg-surface border-r border-grid p-10 hidden lg:flex items-center justify-center">
          <div className="relative w-32 h-32 border border-grid flex items-center justify-center rounded-full">
            <div className="w-full h-[1px] bg-black rotate-45 absolute" />
            <div className="w-full h-[1px] bg-black -rotate-45 absolute" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4">
        {TESTIMONIALS.map((t, i) => (
          <div
            key={i}
            className="border-r border-grid p-8 min-h-[400px] flex flex-col justify-between relative group hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 bg-gray-200 overflow-hidden grayscale group-hover:grayscale-0 transition-all">
                <img
                  src={`https://images.unsplash.com/photo-${t.image}?auto=format&fit=crop&w=100&q=80`}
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
              0{i + 1}
            </div>

            {/* Corner decoration */}
            <div className="absolute bottom-4 left-4 w-2 h-2 border-l border-b border-black opacity-20 group-hover:opacity-100 transition-opacity"></div>
          </div>
        ))}

        <div className="hidden xl:flex border-r border-grid bg-white items-center justify-center p-8 group cursor-pointer hover:bg-black hover:text-white transition-colors">
          <span className="font-display text-xl font-bold uppercase">View All Stories</span>
        </div>
      </div>
    </section>
  );
}
