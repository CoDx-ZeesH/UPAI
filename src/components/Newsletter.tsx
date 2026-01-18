'use client';

import Button from './ui/Button';
import AnimatedSection1 from './ui/AnimatedSection1';

export default function Newsletter() {
  return (
    <section className="border-b border-neon text-white overflow-hidden">
      <AnimatedSection1 className="grid grid-cols-1 lg:grid-cols-[1fr_300px] min-h-[250px]">
        {/* Form Section */}
        <div className="p-16 flex flex-col justify-center border-r border-neon relative">
          <div className="absolute inset-0 bg-white/5 opacity-0 hover:opacity-100 transition-opacity duration-500" />

          <h3 className="font-mono text-xl font-bold mb-8 relative z-10">
            Subscribe to be in touch<span className="text-primary">*</span>
          </h3>

          <div className="relative z-10 group">
            <input
              type="email"
              placeholder="Your e-mail"
              className="w-full bg-transparent border-b border-neon py-4 font-mono text-xl text-white outline-none focus:border-primary transition-colors placeholder:text-gray-600"
            />
            <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-primary transition-all duration-300 group-focus-within:w-full" />
          </div>
        </div>

        {/* Sidebar */}
        <div className="bg-white/5 p-8 flex flex-col items-center justify-center text-center gap-6 border-t lg:border-t-0 border-neon relative group">
          <span className="font-mono text-xs text-gray-500 uppercase tracking-widest">
            *Only valuable resources
          </span>
          <Button variant="primary" className="w-full glow-blue">SUBSCRIBE</Button>

          <div className="absolute inset-0 border border-white/0 group-hover:border-neon transition-colors pointer-events-none" />
        </div>
      </AnimatedSection1>
    </section>
  );
}

