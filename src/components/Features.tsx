'use client';

import { motion } from 'framer-motion';
import Button from './ui/Button';

export default function Features() {
  return (
    <section className="relative bg-white border-b border-grid overflow-hidden text-black">
      {/* Header */}
      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] border-b border-grid min-h-[250px]">
        <div className="border-r border-grid p-10 flex flex-col justify-center relative">
          <h2 className="font-display font-black text-[6vw] lg:text-[80px] leading-[0.85] tracking-tighter uppercase text-primary">
            HACKATHON <br /> TRACKS
          </h2>
        </div>
        <div className="bg-surface flex items-center justify-center p-10 border-r border-grid">
          <div className="w-32 h-32 border border-grid rounded-full flex items-center justify-center animate-spin-slow">
            <div className="w-4 h-4 bg-black rounded-sm" />
          </div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 min-h-[600px]">
        {/* Column 1: Tracks List */}
        <div className="p-0 border-r border-grid flex flex-col justify-between hover:bg-surface transition-colors duration-300">
          <div className="p-10 border-b border-grid">
            <h3 className="font-mono text-xs font-bold uppercase tracking-widest mb-2 flex items-center gap-2">
              <span className="w-2 h-2 bg-primary"></span> Focus Areas
            </h3>
          </div>
          <div className="flex-1 flex flex-col">
            {['Problem relevance & clarity', 'Innovation & originality', 'Feasibility of solution', 'Potential real-world impact'].map((item, i) => (
              <div key={item} className="p-8 border-b border-grid flex items-center justify-between group cursor-pointer hover:bg-white transition-colors">
                <span className="font-display text-2xl font-bold uppercase">{item}</span>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
              </div>
            ))}
          </div>
          <div className="p-10">
            <Button variant="outline" className="w-full border-black text-black hover:bg-black hover:text-white rounded-none">VIEW DETAILS</Button>
          </div>
        </div>

        {/* Column 2: Visual Block */}
        <div className="relative border-r border-grid p-10 flex items-center justify-center bg-gray-50 overflow-hidden group">
          <div className="absolute inset-0 grid grid-cols-2 grid-rows-2">
            <div className="border-r border-b border-grid/50" />
            <div className="border-b border-grid/50" />
            <div className="border-r border-grid/50" />
            <div />
          </div>
          <div className="relative z-10 bg-white border border-black p-2 shadow-xl transform group-hover:scale-105 transition-transform duration-500">
            <div className="w-64 h-80 bg-gray-200 grayscale contrast-125">
              {/* Placeholder Image */}
              <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=600&auto=format&fit=crop')] bg-cover bg-center" />
            </div>
            <div className="mt-2 flex justify-between font-mono text-[10px]">
              <span>LAB_01</span>
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            </div>
          </div>
        </div>

        {/* Column 3: Stats / Benefits */}
        <div className="flex flex-col">
          <div className="flex-1 border-b border-grid p-10 flex flex-col justify-center bg-white hover:bg-surface transition-colors">
            <h3 className="font-display text-4xl font-bold mb-4 text-primary">UNLOCK <br /> POTENTIAL</h3>
            <p className="font-mono text-xs text-gray-500 max-w-xs leading-relaxed">
              Access mentorship, cloud credits, and funding opportunities to scale your solution.
            </p>
          </div>
          <div className="flex-1 grid grid-cols-2 border-b border-grid">
            <div className="border-r border-grid flex flex-col items-center justify-center p-6 hover:bg-surface transition-colors">
              <span className="text-3xl mb-2">🧠</span>
              <span className="font-mono text-[10px] uppercase">Mentorship</span>
            </div>
            <div className="flex flex-col items-center justify-center p-6 hover:bg-surface transition-colors">
              <span className="text-3xl mb-2">🏆</span>
              <span className="font-mono text-[10px] uppercase">Grants</span>
            </div>
          </div>
          <div className="p-8 flex items-center justify-between cursor-pointer bg-primary text-black hover:bg-black hover:text-white transition-colors group">
            <span className="font-display font-bold uppercase">Register Now</span>
            <span className="transform group-hover:translate-x-1 transition-transform">→</span>
          </div>
        </div>
      </div>
    </section>
  );
}

