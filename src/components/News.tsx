'use client';

import { motion } from 'framer-motion';
import Button from './ui/Button';
import AnimatedSection1 from './ui/AnimatedSection1';

const NEWS_ITEMS = [
  {
    date: 'OCT 12, 2026',
    title: 'Announcing UPAI 2.0: The Future of Agentic AI',
    category: 'Product'
  },
  {
    date: 'SEP 28, 2026',
    title: 'Join us at the World EdTech Summit in London',
    category: 'Events'
  },
  {
    date: 'SEP 15, 2026',
    title: 'How AI Tutors are reshaping personalized learning',
    category: 'Blog'
  }
];

export default function News() {
  return (
    <section className="bg-white border-b border-grid text-black overflow-hidden">
      <AnimatedSection1 className="grid grid-cols-1 lg:grid-cols-[1fr_400px]">

        {/* Left Side: News List */}
        <div className="border-r border-grid">
          <div className="p-10 border-b border-grid bg-surface">
            <h2 className="font-display text-4xl uppercase tracking-tighter">Latest Updates</h2>
          </div>

          <div className="flex flex-col">
            {NEWS_ITEMS.map((item, i) => (
              <div key={i} className="group border-b border-grid p-10 hover:bg-gray-50 transition-colors cursor-pointer flex flex-col gap-4">
                <div className="w-full h-48 bg-gray-100 rounded-none border border-grid mb-4 overflow-hidden relative">
                  <img
                    src={`https://images.unsplash.com/photo-${['1504384308090-c54be98527f6', '1552664730-d307ca884978', '1488190213531-1613535 cc56c'][i]}?auto=format&fit=crop&w=400&q=80`}
                    alt={item.title}
                    className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-primary/20 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="flex items-center justify-between text-[10px] font-mono text-gray-400 uppercase tracking-widest">
                  <span>{item.date}</span>
                  <span className="text-primary border border-primary/20 px-2 py-1 rounded-sm bg-primary/5">{item.category}</span>
                </div>
                <h3 className="text-2xl font-display font-bold group-hover:text-primary transition-colors pr-8 leading-tight">
                  {item.title}
                </h3>
                <div className="w-8 h-8 rounded-full border border-black/10 flex items-center justify-center mt-2 opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0">
                  <span className="text-primary">→</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Image/CTA */}
        <div className="bg-gray-50 p-10 flex flex-col justify-between relative overflow-hidden group border-l border-grid">
          <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 opacity-30 pointer-events-none">
            <div className="border-r border-b border-grid"></div>
            <div className="border-b border-grid"></div>
            <div className="border-r border-grid"></div>
            <div></div>
          </div>

          <div className="relative z-10">
            <span className="font-mono text-[10px] uppercase font-bold text-white bg-black px-2 py-1 mb-6 inline-block tracking-widest">FEATURED READ</span>
            <h3 className="font-display text-4xl font-bold mb-4 leading-none">The <br /> Hacker's <br /> Guide to <br /> <span className="text-primary">AI Agents</span></h3>
            <p className="font-mono text-xs text-gray-500 mb-8 leading-relaxed max-w-xs">
              Learn how to build autonomous agents that can reason, code, and deploy applications.
            </p>
          </div>

          <div className="relative z-10 mt-auto">
            <Button className="w-full bg-black text-white hover:bg-primary border-none">Read Article</Button>
          </div>
        </div>

      </AnimatedSection1>
    </section>
  );
}
