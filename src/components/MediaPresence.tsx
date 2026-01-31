'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';

const MEDIA_ITEMS = [
  {
    source: 'Hindustan Times Feature',
    type: 'FEATURED',
    image: 'https://i.postimg.cc/XvjxVnyf/3.jpg',
  },
  {
    source: 'Local News',
    type: 'REPORT',
    image: '/newspapers/newspaper2.png',
  },
  {
    source: 'The Daily Chronicle',
    type: 'HIGHLIGHT',
    image: '/newspapers/newspaper3.png',
  }
];

export default function MediaPresence() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -420 : 420;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="bg-white border-b border-grid overflow-hidden">

      {/* Header Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 border-b border-grid min-h-[450px]">
        {/* Left: Huge Typography */}
        <div className="border-r border-grid p-8 lg:p-12 flex flex-col justify-center relative bg-white overflow-hidden">
          <div className="flex flex-col leading-[0.8] select-none scale-y-110 origin-left">
            <h2 className="font-display font-black text-[12vw] lg:text-[150px] tracking-tighter text-primary uppercase">
              MEDIA
            </h2>
            <div className="flex items-center gap-6 ml-2 lg:ml-4">
              <div className="h-4 w-4 lg:h-8 lg:w-8 bg-black rounded-sm animate-pulse" />
              <h2 className="font-display font-black text-[12vw] lg:text-[150px] tracking-tighter text-black uppercase">
                Press
              </h2>
            </div>
          </div>

          {/* Decorative Grid Markers */}
          <div className="absolute top-6 left-6 w-3 h-3 border-t border-l border-black" />
          <div className="absolute bottom-6 right-6 w-3 h-3 border-b border-r border-black" />
        </div>

        {/* Right: Abstract Composition */}
        <div className="bg-surface relative overflow-hidden flex items-center justify-center p-12">
          <div className="w-full h-full border border-grid bg-white relative p-12 flex items-center justify-center">
            {/* Robot / Tech Abstract */}
            <div className="relative w-64 h-64">
              {/* Main Center Box */}
              <div className="absolute inset-0 bg-surface rounded-[40px] border-4 border-white shadow-2xl flex items-center justify-center z-10">
                <div className="w-40 h-32 bg-black rounded-2xl flex items-center justify-center gap-3">
                  <div className="w-2 h-2 bg-white rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-white rounded-full animate-bounce delay-100" />
                </div>
              </div>

              {/* Floating Nodes */}
              <div className="absolute -top-12 -right-8 w-24 h-24 border border-grid rounded-xl bg-white flex items-center justify-center z-0">
                <div className="w-3 h-3 bg-[#FF4500] rounded-full blur-[1px]" />
              </div>
              <div className="absolute -bottom-8 -left-12 w-32 h-32 border border-grid rounded-full bg-white flex items-center justify-center z-0">
                <div className="w-16 h-1 w-full bg-grid rotate-45" />
              </div>

              {/* Connecting Line */}
              <div className="absolute top-1/2 left-full w-24 h-[1px] bg-grid" />
            </div>

            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Content Section: Scroll structure */}
      <div className="flex bg-white h-[500px]">

        {/* Controls Box - Fixed Left Column */}
        <div className="flex-none w-[100px] border-r border-grid flex flex-col bg-white">
          <button
            onClick={() => scroll('left')}
            className="flex-1 border-b border-grid flex items-center justify-center hover:bg-black hover:text-white transition-colors text-2xl font-mono group"
          >
            <span className="transform group-hover:-translate-x-1 transition-transform">‹</span>
          </button>
          <button
            onClick={() => scroll('right')}
            className="flex-1 flex items-center justify-center hover:bg-black hover:text-white transition-colors text-2xl font-mono group"
          >
            <span className="transform group-hover:translate-x-1 transition-transform">›</span>
          </button>
        </div>

        {/* Scrollable Cards Container */}
        <div
          ref={scrollRef}
          className="flex-1 flex overflow-x-auto snap-x snap-mandatory scrollbar-hide divide-x divide-grid"
        >
          {MEDIA_ITEMS.map((item, index) => (
            <div key={index} className="flex-none w-[320px] lg:w-[420px] snap-center bg-white hover:bg-[#F8F9FA] transition-colors group flex flex-col h-full relative cursor-pointer">

              {/* Top Tab */}
              <div className="absolute top-0 left-0 border-b border-r border-grid px-4 py-2 bg-white z-10">
                <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-[#FF4500]">
                  {item.type}
                </span>
              </div>

              {/* Image Container */}
              <div className="flex-1 p-6 pt-16">
                <div className="w-full h-full bg-gray-100 border border-grid overflow-hidden group-hover:border-primary transition-colors">
                  <img
                    src={item.image}
                    alt={item.source}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                </div>
              </div>

              {/* Footer */}
              <div className="h-[80px] border-t border-grid p-6 flex items-center justify-between">
                <span className="font-display font-bold uppercase tracking-tight">{item.source}</span>
                <span className="text-xl transform -rotate-45 group-hover:rotate-0 transition-transform duration-300">→</span>
              </div>
            </div>
          ))}

          {/* Optional Spacer */}
          <div className="flex-none w-[100px] h-full bg-surface border-r border-grid flex items-center justify-center">
            <div className="w-1.5 h-1.5 bg-grid rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
