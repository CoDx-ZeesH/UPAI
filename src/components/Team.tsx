'use client';

import { motion } from 'framer-motion';

const TEAM_MEMBERS = [
  { name: 'Dr. Emily Carter', role: 'Head Judge', image: '1507003211169-0a1dd7228f2d' },
  { name: 'James Kim', role: 'Lead Organizer', image: '1500648767791-00dcc994a43e' },
  { name: 'Sofia Davis', role: 'Sponsorships', image: '1494790108377-be9c29b29330' },
  { name: 'Alex Patron', role: 'Tech Ops', image: '1519085360753-af0119f7cbe7' }
];

export default function Team() {
  return (
    <section className="bg-white border-b border-grid overflow-hidden text-black">
      {/* Header */}
      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr_1fr] border-b border-grid min-h-[250px]">
        <div className="border-r border-grid p-10 flex flex-col justify-center">
          <h2 className="font-display font-black text-[6vw] lg:text-[80px] leading-[0.85] tracking-tighter uppercase text-primary">
            OUR <br /> TEAM
          </h2>
        </div>
        <div className="border-r border-grid p-8 hidden lg:flex items-center justify-center bg-surface">
          <div className="text-center">
            <h3 className="font-display text-4xl font-bold mb-2">40+</h3>
            <p className="font-mono text-xs uppercase text-gray-500">Contributors</p>
          </div>
        </div>
        <div className="flex flex-col">
          <div className="flex-1 border-b border-grid flex items-center justify-center bg-primary text-black hover:bg-black hover:text-white transition-colors cursor-pointer group">
            <span className="font-display font-bold uppercase">Join Us</span>
            <span className="ml-2 transform group-hover:rotate-45 transition-transform">↗</span>
          </div>
          <div className="h-24 flex border-b border-grid lg:border-none">
            <div className="flex-1 border-r border-grid flex items-center justify-center hover:bg-black hover:text-white transition-colors cursor-pointer">←</div>
            <div className="flex-1 flex items-center justify-center hover:bg-black hover:text-white transition-colors cursor-pointer">→</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {TEAM_MEMBERS.map((member, i) => (
          <div
            key={i}
            className="border-r border-grid p-8 flex flex-col items-center text-center group hover:bg-gray-50 transition-all duration-300"
          >
            <div className="w-full aspect-square bg-gray-100 mb-6 relative overflow-hidden transition-colors border border-grid p-2">
              <div className="w-full h-full bg-gray-200 relative overflow-hidden">
                <img
                  src={`https://images.unsplash.com/photo-${member.image}?auto=format&fit=crop&w=400&q=80`}
                  alt={member.name}
                  className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </div>

            <h4 className="font-display text-xl mb-1 uppercase tracking-tight">{member.name}</h4>
            <span className="font-mono text-xs text-primary uppercase tracking-widest mb-6">{member.role}</span>

            <div className="w-full border-t border-b border-grid py-3 mt-auto flex justify-center hover:bg-black hover:text-white cursor-pointer transition-colors">
              <span className="font-mono text-[10px] uppercase font-bold">View Profile</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
