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
    <section className="bg-white border-b border-grid overflow-hidden text-black">
      <AnimatedSection1 className="grid grid-cols-1 lg:grid-cols-[2fr_1fr_1fr] border-b border-grid bg-surface">
        <div className="p-16 border-r border-grid flex items-center">
          <h2 className="font-display text-[6vw] leading-none uppercase text-black tracking-tighter">
            Our <span className="text-primary">Team</span>
          </h2>
        </div>
        <div className="p-16 border-r border-grid flex flex-col justify-center">
          <h3 className="font-mono text-xl font-bold mb-2">By Students</h3>
          <p className="font-mono text-gray-500 text-xs uppercase tracking-wide">For Students</p>
        </div>
        <div className="bg-white flex items-center justify-center gap-4 text-2xl border-l border-grid">
          {/* Replaced arrows with tech circles */}
          <div className="w-12 h-12 rounded-full border border-grid flex items-center justify-center hover:bg-black hover:text-white transition-colors cursor-pointer">←</div>
          <div className="w-12 h-12 rounded-full border border-grid flex items-center justify-center hover:bg-black hover:text-white transition-colors cursor-pointer">→</div>
        </div>
      </AnimatedSection1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {TEAM_MEMBERS.map((member, i) => (
          <AnimatedSection1
            key={i}
            delay={i * 0.1}
            className="border-r border-b lg:border-b-0 border-grid p-8 flex flex-col items-center text-center group hover:bg-gray-50 transition-all duration-300"
          >
            <div className="w-full aspect-square bg-gray-100 mb-6 relative overflow-hidden rounded-none border border-grid p-2 group-hover:border-black transition-colors">
              <div className="w-full h-full bg-gray-200 relative overflow-hidden">
                <img
                  src={`https://images.unsplash.com/photo-${['1507003211169-0a1dd7228f2d', '1500648767791-00dcc994a43e', '1494790108377-be9c29b29330', '1519085360753-af0119f7cbe7'][i]}?auto=format&fit=crop&w=400&q=80`}
                  alt={member.name}
                  className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 transition-all duration-500"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity mix-blend-multiply" />
              </div>
            </div>

            <h4 className="font-display text-xl mb-1 uppercase tracking-tight">{member.name}</h4>
            <span className="font-mono text-xs text-primary uppercase tracking-widest mb-6">{member.role}</span>

            <button className="font-mono text-[10px] font-bold uppercase text-black border border-black/10 px-4 py-2 hover:bg-black hover:text-white transition-colors rounded-full">
              View Profile
            </button>
          </AnimatedSection1>
        ))}
      </div>
    </section>
  );
}
