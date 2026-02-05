'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-grid text-black">
      {/* Row 1: Links Container */}
      <div className="grid grid-cols-2 lg:grid-cols-4 min-h-[250px] border-b border-grid">

        {/* Column 1 */}
        <div className="border-r lg:border-r border-b lg:border-b-0 border-grid p-8 lg:p-10 flex flex-col justify-start">
          <h3 className="font-mono text-[10px] uppercase text-gray-500 mb-6 tracking-widest font-bold">Ecosystem</h3>
          <div className="flex flex-col gap-3 font-mono text-sm font-bold text-black uppercase tracking-tight">
            {/* <Link href="/products" className="hover:text-primary transition-colors">Products</Link> */}
            {/* <Link href="/contributors" className="hover:text-primary transition-colors">Contributors</Link> */}
            <Link href="/contact" className="hover:text-primary transition-colors">Contact</Link>
            {/* <a href="#" className="hover:text-primary transition-colors">UPAI AI</a>
            <a href="#" className="hover:text-primary transition-colors">UPAI Pad</a> */}
          </div>
        </div>

        {/* Column 2 */}
        <div className="border-r lg:border-r border-b lg:border-b-0 border-grid p-8 lg:p-10 flex flex-col justify-start">
          <h3 className="font-mono text-[10px] uppercase text-gray-500 mb-6 tracking-widest font-bold">Quick Links</h3>
          <div className="flex flex-col gap-3 font-mono text-sm font-bold text-gray-600 uppercase tracking-tight">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <Link href="/about" className="hover:text-primary transition-colors">About</Link>
            {/* <Link href="/team" className="hover:text-primary transition-colors">Team</Link>
            <Link href="/chapter" className="hover:text-primary transition-colors">Chapters</Link> */}
            <Link href="/events" className="hover:text-primary transition-colors">Events</Link>
          </div>
        </div>

        {/* Column 3 */}
        <div className="border-r border-b lg:border-b-0 border-grid p-8 lg:p-10 flex flex-col justify-start">
          <h3 className="font-mono text-[10px] uppercase text-gray-500 mb-6 tracking-widest font-bold">Legal</h3>
          <div className="flex flex-col gap-3 font-mono text-sm font-bold text-gray-600 uppercase tracking-tight">
            <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/cookies" className="hover:text-primary transition-colors">Cookie Policy</Link>
            <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>

        {/* Column 4 - Socials */}
        <div className="p-8 lg:p-10 flex flex-col text-right justify-start lg:items-end">
          <h3 className="font-mono text-[10px] uppercase text-gray-500 mb-6 tracking-widest font-bold">Socials</h3>
          <div className="flex flex-col gap-3 font-mono text-sm font-bold text-black uppercase tracking-tight">
            <a href="https://wa.me/8081249309" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors flex items-center justify-end gap-1">Whatsapp <span className="text-[10px]">↗</span></a>
            <a href="https://www.instagram.com/upai.space/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors flex items-center justify-end gap-1">INSTAGRAM <span className="text-[10px]">↗</span></a>
            <a href="https://www.linkedin.com/company/upaispace/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors flex items-center justify-end gap-1">LINKEDIN <span className="text-[10px]">↗</span></a>
          </div>
        </div>
      </div>

      {/* Row 2: Copyright Bar - Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 border-b border-grid bg-white">
        {/* Copyright Text - Spans 2 cols on desktop */}
        <div className="lg:col-span-2 border-r border-grid p-8 lg:p-10 flex items-end">
          <p className="font-mono text-[10px] text-gray-400 uppercase tracking-widest">
            © 2026 &nbsp; ALL RIGHTS RESERVED BY UPAI.SPACE
          </p>
        </div>
        {/* Empty Cells to match grid */}
        <div className="hidden lg:block border-r border-grid bg-gray-50/50"></div>
        <div className="hidden lg:block bg-gray-50/50"></div>
      </div>

      {/* Row 3: Large Type Logo */}
      <div className="grid grid-cols-4 h-[25vw] lg:h-[350px] overflow-hidden bg-white">
        {['U', 'P', 'A', 'I'].map((char, i) => (
          <div key={i} className={`border-r border-grid flex items-center justify-center font-black text-[22vw] lg:text-[280px] leading-none text-black relative select-none cursor-default hover:bg-gray-50 transition-colors ${i === 3 ? 'border-r-0' : ''}`}>

            {/* Centered Character */}
            <span className="flex items-center justify-center h-full pb-[8%] font-display tracking-tighter transform scale-y-110">
              {char}
            </span>

            {/* Orange Corner Markers - Exactly as in reference */}
            {i === 0 && <div className="absolute top-6 left-6 w-3 h-3 bg-primary" />}
            {i === 3 && <div className="absolute bottom-6 right-6 w-3 h-3 bg-primary" />}
          </div>
        ))}
      </div>
    </footer>
  );
}
