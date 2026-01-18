'use client';

import { motion } from 'framer-motion';

const NEWS_ITEMS = [
  {
    source: 'CoinMarketCap',
    title: "UPAI's Hackathon Successfully Sends AI-Powered Solutions Into Orbit.",
    icon: '🚀'
  },
  {
    source: 'Bitcoin.com News',
    title: "UPAI Leads Web3-AI at Expo 2026: Collaborating With Industry Giants.",
    icon: '🌐'
  },
  {
    source: 'CryptoSlate',
    title: "Offering strategic guidance, marketing support, and financial backing for AI projects.",
    icon: '📊'
  },
  {
    source: 'Watcher.Guru',
    title: "TapAI, a new tap-to-earn game, is the latest creation aiming to redefine web3 gaming.",
    icon: '🎮'
  }
];

export default function News() {
  return (
    <section className="bg-white border-b border-grid overflow-hidden">

      {/* Header Row */}
      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr_1fr] border-b border-grid min-h-[220px]">
        {/* Main Title Cell */}
        <div className="border-r border-grid p-8 lg:p-10 flex flex-col justify-center relative">
          <h2 className="font-display font-black text-[7vw] lg:text-[72px] leading-[0.85] tracking-tighter uppercase text-primary">
            LATEST <br /> UPDATES
          </h2>
          <div className="absolute top-0 right-0 p-3 border-l border-b border-grid bg-white">
            <div className="w-6 h-6 flex items-center justify-center">
              <div className="w-full h-[1px] bg-black rotate-45 transform origin-center" />
              <div className="w-full h-[1px] bg-black -rotate-45 transform origin-center absolute" />
            </div>
          </div>
        </div>

        {/* Middle Graphic Cell */}
        <div className="border-r border-grid p-8 flex items-center justify-center relative bg-gray-50/50">
          <div className="w-28 h-28 bg-white rounded-full shadow-lg flex items-center justify-center border border-grid">
            <div className="w-16 h-16 bg-gray-100 rounded-full animate-pulse" />
          </div>
          {/* Corner Markers */}
          <div className="absolute top-4 left-4 w-2 h-2 border-t border-l border-black/30" />
          <div className="absolute bottom-4 right-4 w-2 h-2 border-b border-r border-black/30" />
        </div>

        {/* Right Nav Cell */}
        <div className="flex flex-col">
          <div className="flex-1 border-b border-grid flex items-center justify-center">
            {/* Empty or decorative */}
          </div>
          <div className="h-20 flex">
            <button className="flex-1 border-r border-grid flex items-center justify-center hover:bg-black hover:text-white transition-colors">
              <span className="text-xl">‹</span>
            </button>
            <button className="flex-1 flex items-center justify-center hover:bg-black hover:text-white transition-colors">
              <span className="text-xl">›</span>
            </button>
          </div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 min-h-[450px]">
        {NEWS_ITEMS.map((item, index) => (
          <div key={index} className="border-r border-grid p-8 lg:p-10 flex flex-col justify-between hover:bg-surface transition-colors group relative cursor-pointer">

            {/* Top Row */}
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-3">
                <span className="text-2xl grayscale group-hover:grayscale-0 transition-all">{item.icon}</span>
                <span className="font-display font-bold text-lg group-hover:text-primary transition-colors">{item.source}</span>
              </div>
              <span className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300 text-black group-hover:text-primary">↗</span>
            </div>

            {/* Bottom Content */}
            <div className="mt-12">
              <p className="font-mono text-xs leading-relaxed text-gray-500 font-medium group-hover:text-black transition-colors">
                {item.title}
              </p>
            </div>

            {/* Corner Markers (Frame Effect) */}
            <div className="absolute top-8 left-8 w-3 h-3 border-t border-l border-black/20 group-hover:border-primary transition-colors" />
            <div className="absolute bottom-8 right-8 w-3 h-3 border-b border-r border-black/20 group-hover:border-primary transition-colors" />
          </div>
        ))}
      </div>
    </section>
  );
}
