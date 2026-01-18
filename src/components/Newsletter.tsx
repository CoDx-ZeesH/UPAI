'use client';

import Button from './ui/Button';
import AnimatedSection1 from './ui/AnimatedSection1';

export default function Newsletter() {
  return (
    <section className="bg-white border-b border-grid text-black overflow-hidden">
      <AnimatedSection1 className="grid grid-cols-1 lg:grid-cols-[1fr_300px] min-h-[250px]">
        {/* Form Section */}
        <div className="p-16 flex flex-col justify-center border-r border-grid relative bg-surface">
          <div className="absolute inset-0 bg-white opacity-0 hover:opacity-100 transition-opacity duration-500" />

          <h3 className="font-display text-4xl mb-8 relative z-10 uppercase tracking-tighter">
            Stay <span className="text-primary">Connected</span>
          </h3>

          <div className="relative z-10 group">
            <input
              type="email"
              placeholder="ENTER YOUR E-MAIL"
              className="w-full bg-transparent border-b border-grid py-4 font-mono text-lg text-black outline-none focus:border-primary transition-colors placeholder:text-gray-400 uppercase"
            />
            <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-primary transition-all duration-300 group-focus-within:w-full" />
          </div>
        </div>

        {/* Sidebar */}
        <div className="bg-white p-8 flex flex-col items-center justify-center text-center gap-6 border-t lg:border-t-0 border-grid relative group">
          <span className="font-mono text-[10px] text-gray-400 uppercase tracking-widest font-bold">
            *No Spam, Only Updates
          </span>
          <Button variant="primary" className="w-full rounded-none">SUBSCRIBE</Button>

          <div className="absolute top-4 right-4 w-2 h-2 bg-black opacity-20" />
          <div className="absolute bottom-4 left-4 w-2 h-2 bg-black opacity-20" />
        </div>
      </AnimatedSection1>
    </section>
  );
}

