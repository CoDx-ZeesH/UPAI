'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import AnimatedSection1 from './ui/AnimatedSection1';

const TEAM_MEMBERS = [
  { name: 'Dr. Emily Carter', role: 'Head Judge - MIT' },
  { name: 'James Kim', role: 'Lead Organizer' },
  { name: 'Sofia Davis', role: 'Sponsorship Lead' },
  { name: 'Alex Patron', role: 'Tech Operations' }
];

export default function Team() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="bg-black border-b border-neon overflow-hidden text-white">
      <AnimatedSection1 className="grid grid-cols-1 lg:grid-cols-[2fr_1fr_1fr] border-b border-neon">
        <div className="p-16 border-r border-neon flex items-center">
          <h2 className="font-display text-[6vw] leading-none uppercase text-white">
            Organizers
          </h2>
        </div>
        <div className="p-16 border-r border-neon flex flex-col justify-center">
          <h3 className="font-mono text-2xl font-bold mb-2">By Students</h3>
          <p className="font-mono text-gray-500">For Students</p>
        </div>
        <div className="bg-white/5 flex items-center justify-center gap-8 text-2xl">
          <button className="w-16 h-16 border border-neon hover:bg-white/10 transition-colors flex items-center justify-center rounded-lg">‹</button>
          <button className="w-16 h-16 border border-neon hover:bg-white/10 transition-colors flex items-center justify-center rounded-lg">›</button>
        </div>
      </AnimatedSection1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {TEAM_MEMBERS.map((member, i) => (
          <AnimatedSection1
            key={i}
            delay={i * 0.1}
            className="border-r border-b lg:border-b-0 border-neon p-8 flex flex-col items-center text-center group hover:bg-white/5 transition-all duration-300"
          >
            <h4 className="font-mono font-bold text-xl mb-2 group-hover:text-primary transition-colors">{member.name}</h4>
            <span className="font-mono text-xs text-gray-500 uppercase tracking-widest mb-8">{member.role}</span>

            <div className="w-full aspect-square bg-white/5 mb-6 relative overflow-hidden rounded-lg group-hover:shadow-[0_0_30px_rgba(0,112,243,0.2)] transition-shadow">
              <img
                src={`https://images.unsplash.com/photo-${['1507003211169-0a1dd7228f2d', '1500648767791-00dcc994a43e', '1494790108377-be9c29b29330', '1519085360753-af0119f7cbe7'][i]}?auto=format&fit=crop&w=400&q=80`}
                alt={member.name}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              />

              {/* Corner accents */}
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            <button className="font-mono text-sm font-bold uppercase text-white group-hover:text-secondary cursor-pointer transition-colors">
              Bio <span className="text-primary">+</span>
            </button>
          </AnimatedSection1>
        ))}
      </div>
    </section>
  );
}
