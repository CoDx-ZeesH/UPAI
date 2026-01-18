'use client';

import Button from './ui/Button';

export default function Newsletter() {
  return (
    <section className="bg-white border-b border-grid text-black overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] min-h-[350px]">
        {/* Form Section */}
        <div className="p-10 lg:p-20 flex flex-col justify-center border-r border-grid relative bg-surface">
          <h3 className="font-display font-black text-[5vw] lg:text-[60px] leading-[0.9] mb-8 uppercase tracking-tighter">
            Stay <br /> <span className="text-primary">Connected</span>
          </h3>

          <div className="relative z-10 w-full max-w-xl group">
            <input
              type="email"
              placeholder="ENTER YOUR E-MAIL"
              className="w-full bg-transparent border-b-2 border-grid py-4 font-mono text-xl text-black outline-none focus:border-black transition-colors placeholder:text-gray-400 uppercase rounded-none"
            />
          </div>
        </div>

        {/* Sidebar */}
        <div className="bg-orange-500 text-white p-8 flex flex-col items-center justify-center text-center gap-6 border-t lg:border-t-0 border-grid relative group hover:bg-black transition-colors cursor-pointer">
          <span className="font-mono text-[10px] text-white/80 uppercase tracking-widest font-bold">
            *No Spam, Only Updates
          </span>
          <Button variant="outline" className="w-full rounded-none border-white text-white hover:bg-white hover:text-black">SUBSCRIBE</Button>

          <div className="absolute top-4 right-4 w-2 h-2 bg-white opacity-20" />
          <div className="absolute bottom-4 left-4 w-2 h-2 bg-white opacity-20" />
        </div>
      </div>
    </section>
  );
}
