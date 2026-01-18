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
    <section className="bg-black border-b border-neon text-white overflow-hidden">
      <AnimatedSection1 className="grid grid-cols-1 lg:grid-cols-[1fr_400px]">

        {/* Left Side: News List */}
        <div className="border-r border-neon">
          <div className="p-8 border-b border-neon">
            <h2 className="font-display text-4xl uppercase">Latest Updates</h2>
          </div>

          <div className="flex flex-col">
            {NEWS_ITEMS.map((item, i) => (
              <div key={i} className="group border-b border-neon p-8 hover:bg-white/5 transition-colors cursor-pointer flex flex-col gap-2">
                <div className="w-full h-48 bg-gray-900 rounded border border-neon mb-4 overflow-hidden relative">
                  <img
                    src={`https://images.unsplash.com/photo-${['1504384308090-c54be98527f6', '1552664730-d307ca884978', '1488190213531-1613535 cc56c'][i]}?auto=format&fit=crop&w=400&q=80`}
                    alt={item.title}
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-90 group-hover:scale-105 transition-all duration-500"
                  />
                </div>
                <div className="flex items-center justify-between text-xs font-mono text-gray-500 uppercase tracking-widest">
                  <span>{item.date}</span>
                  <span className="text-secondary border border-secondary/20 px-2 py-1 rounded bg-secondary/10">{item.category}</span>
                </div>
                <h3 className="text-xl font-bold font-display group-hover:text-primary transition-colors pr-8">
                  {item.title}
                </h3>
                <div className="w-8 h-8 rounded-full border border-neon flex items-center justify-center mt-4 opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0">
                  <span>→</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Image/CTA */}
        <div className="bg-white/5 p-8 flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />

          <div className="relative z-10">
            <span className="font-mono text-xs text-primary bg-black/50 border border-primary/50 px-2 py-1 rounded mb-4 inline-block">FEATURED</span>
            <h3 className="font-display text-3xl font-bold mb-4">The Hacker's Guide to AI Agents</h3>
            <p className="font-mono text-sm text-gray-400 mb-8">
              Learn how to build autonomous agents that can reason, code, and deploy applications.
            </p>
          </div>

          <div className="relative z-10 mt-auto">
            <Button className="w-full">Read Article</Button>
          </div>

          {/* Hover Effect */}
          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-primary/20 blur-[100px] rounded-full group-hover:opacity-100 transition-opacity opacity-50 pointer-events-none" />
        </div>

      </AnimatedSection1>
    </section>
  );
}
