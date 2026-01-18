'use client';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-neon text-white">
      {/* Links Container */}
      <div className="grid grid-cols-2 lg:grid-cols-4 min-h-[300px]">

        {/* Column 1 */}
        <div className="border-r border-b lg:border-b-0 border-neon p-8 flex flex-col">
          <h3 className="font-mono text-xs uppercase text-gray-500 mb-8 tracking-widest">Ecosystem</h3>
          <div className="flex flex-col gap-4 font-mono font-bold text-gray-300">
            <a href="#" className="hover:text-primary transition-colors">UPAI AI</a>
            <a href="#" className="hover:text-primary transition-colors">UPAI Pad</a>
          </div>
        </div>

        {/* Column 2 */}
        <div className="border-r border-b lg:border-b-0 border-neon p-8 flex flex-col">
          <h3 className="font-mono text-xs uppercase text-gray-500 mb-8 tracking-widest">Quick Links</h3>
          <div className="flex flex-col gap-4 font-mono font-bold text-gray-300">
            <a href="#" className="hover:text-primary transition-colors">Home</a>
            <a href="#" className="hover:text-primary transition-colors">Apply Now</a>
            <a href="#" className="hover:text-primary transition-colors">Help Center</a>
          </div>
        </div>

        {/* Column 3 */}
        <div className="border-r border-b lg:border-b-0 border-neon p-8 flex flex-col">
          <h3 className="font-mono text-xs uppercase text-gray-500 mb-8 tracking-widest">Legal</h3>
          <div className="flex flex-col gap-4 font-mono font-bold text-gray-300">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Cookie Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>

        {/* Column 4 - Socials */}
        <div className="p-8 flex flex-col text-right border-b lg:border-b-0 border-neon bg-white/5">
          <h3 className="font-mono text-xs uppercase text-gray-500 mb-8 tracking-widest">Socials</h3>
          <div className="flex flex-col gap-4 font-mono font-bold text-white">
            <a href="#" className="hover:text-secondary transition-colors">TELEGRAM ↗</a>
            <a href="#" className="hover:text-secondary transition-colors">X/TWITTER ↗</a>
            <a href="#" className="hover:text-secondary transition-colors">LINKEDIN ↗</a>
            <a href="#" className="hover:text-secondary transition-colors">MEDIUM ↗</a>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-neon p-8 font-mono text-xs text-gray-500 uppercase tracking-widest flex flex-col md:flex-row justify-between gap-4">
        <span>© 2026</span>
        <span>All rights reserved by UPAI.org.</span>
      </div>

      {/* Large Type Logo */}
      <div className="border-t border-neon grid grid-cols-4 h-[20vw] md:h-[300px] overflow-hidden">
        {['U', 'P', 'A', 'I'].map((char, i) => (
          <div key={i} className={`border-r border-neon flex items-center justify-center font-black text-[15vw] leading-none text-white relative ${i === 3 ? 'border-r-0' : ''}`}>
            <span className="absolute -bottom-[15%]">{char}</span>
            {i === 0 && <div className="absolute top-4 left-4 w-3 h-3 bg-primary" />}
            {i === 3 && <div className="absolute bottom-4 right-4 w-3 h-3 bg-primary" />}
          </div>
        ))}
      </div>
    </footer>
  );
}
