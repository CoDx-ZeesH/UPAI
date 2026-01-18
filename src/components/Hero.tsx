'use client';

import { motion } from 'framer-motion';
import Button from './ui/Button';
import UPMap from './ui/UPMap';
import { Zen_Loop } from 'next/font/google';

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-20 bg-white border-b border-grid overflow-hidden flex flex-col">
      {/* Top Marquee */}
      <div className="border-b border-grid bg-white py-2 overflow-hidden whitespace-nowrap flex items-center bg-gray-50/50 relative">
        {/* Subtle grid pattern behind marquee */}
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10 pointer-events-none" />

        <motion.div
          className="font-display text-[12vw] leading-none text-black opacity-10 uppercase whitespace-nowrap select-none"
          animate={{ x: ["10%", "-100%"] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          style={{ transform: 'scaleX(1.2) translateY(-1px)' }}
        >
          MAKE THE INDIA AATMANIRBHAR • BUILD THE ECOSYSTEM •
        </motion.div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[350px_1fr_350px] relative">
        {/* Left Panel */}
        <div className="border-r border-grid p-8 flex flex-col justify-between relative bg-surface">
          {/* Decorative Corner */}
          <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-primary/20"></div>

          <div>
            <div className="flex items-center gap-2 mb-6">
              <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
              <span className="font-mono text-[10px] font-bold tracking-widest text-primary uppercase">Hackathon 2026</span>
            </div>
            {/* Reduced text size slightly to prevent awkward sticking wrapper */}
            <h1 className="font-display text-5xl font-black text-black leading-[0.9] mb-6 uppercase tracking-tighter break-words">
              Backing <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">Tomorrow</span>
            </h1>
            <p className="font-mono text-xs text-black leading-relaxed mb-8 max-w-xs font-bold">
              Join the largest AI hackathon in Uttar Pradesh. Build, deploy, and scale your solutions with mentorship from industry leaders.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <Button className="w-full bg-black text-white hover:bg-primary border-none rounded-none py-4 font-bold uppercase tracking-widest shadow-lg">
              Register Now
            </Button>
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1 rounded-none border-black text-black hover:bg-black hover:text-white text-[10px]">Discord</Button>
              <Button variant="outline" className="flex-1 rounded-none border-black text-black hover:bg-black hover:text-white text-[10px]">Learn More</Button>
            </div>
          </div>
        </div>

        {/* Center Stage - Map */}
        <div className="relative flex items-center justify-center bg-white overflow-hidden group">
          {/* Grid Helper Lines - made more visible */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-black/10"></div>
            <div className="absolute left-1/2 top-0 w-[1px] h-full bg-black/10"></div>
          </div>

          <div className="relative z-10 w-full h-full p-8 lg:p-12">
            <UPMap />
          </div>

          {/* Coordinates */}
          {/* <div className="absolute bottom-4 left-4 font-mono text-[10px] text-gray-500 font-bold bg-white px-2 border border-grid">
            LAT: 26.8467° N <br /> LON: 80.9462° E
          </div> */}
        </div>

        {/* Right Panel - Stats */}
        <div className="border-l border-grid bg-surface p-8 flex flex-col justify-between relative">
          <div>
            <h3 className="font-mono text-[10px] font-bold uppercase tracking-widest text-black mb-8 border-b border-grid pb-2">Prize Pool</h3>
            <div className="font-display text-6xl text-black font-bold mb-2 tracking-tighter">
              $2000
            </div>
            <p className="font-mono text-[10px] text-gray-600 mb-12 font-bold uppercase">Total cash prizes + incubation opportunities.</p>

            <h3 className="font-mono text-[10px] font-bold uppercase tracking-widest text-black mb-6 border-b border-grid pb-2">Participants</h3>
            <div className="flex items-end gap-2 mb-2">
              <span className="font-display text-4xl font-bold">1,240</span>
              <span className="font-mono text-[10px] text-primary mb-1 font-bold">/ 2000</span>
            </div>
            <div className="w-full h-1 bg-gray-200">
              <div className="h-full w-[62%] bg-primary"></div>
            </div>
          </div>

          <div className="bg-white border border-grid p-6 relative overflow-hidden group cursor-pointer hover:border-black transition-colors shadow-sm hover:shadow-md">
            <div className="absolute top-2 right-2 w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <h4 className="font-display text-xl uppercase font-bold text-black mb-1">Registrations Open</h4>
            <p className="font-mono text-[10px] text-gray-400 font-bold">CLOSING IN 14 DAYS</p>
            <div className="absolute bottom-0 left-0 w-full h-[2px] bg-black scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
