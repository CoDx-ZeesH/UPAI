'use client';

import Link from 'next/link';
import Button from './ui/Button';

const LINKS = [
  { name: 'Tracks', href: '#' },
  { name: 'Schedule', href: '#' },
  { name: 'Sponsors', href: '#' },
  { name: 'Judges', href: '#' },
];

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-neon">
      <div className="grid grid-cols-[240px_1fr_240px] h-20 border-b border-neon lg:grid-cols-[240px_1fr_240px] md:grid-cols-[1fr_auto]">
        {/* Logo Section */}
        <div className="flex items-center px-8 border-r border-neon font-display text-xl font-bold bg-black">
          <span className="text-primary mr-1">UPAI</span> <span className="text-white">HACKS</span>
        </div>

        {/* Links Section */}
        <div className="hidden lg:flex items-center justify-center gap-8 bg-black/5">
          {LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="font-mono text-sm uppercase text-gray-400 hover:text-primary transition-colors tracking-wider"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Action Section */}
        <div className="flex items-center justify-center border-l border-neon bg-white/5">
          <Button variant="primary" className="glow-primary scale-90">Register Now</Button>
        </div>
      </div>
    </nav>
  );
}
