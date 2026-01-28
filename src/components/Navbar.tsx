'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const DURATION = 0.25;
const STAGGER = 0.025;

const FlipLink = ({ children, href, className }: { children: string; href?: string; className?: string }) => {
  return (
    <motion.a
      initial="initial"
      whileHover="hovered"
      href={href}
      className={`relative block overflow-hidden whitespace-nowrap font-mono text-[11px] font-bold uppercase tracking-widest text-gray-500 ${className}`}
      style={{ lineHeight: 0.9 }}
    >
      <div className="relative overflow-hidden">
        {/* Top Text (Initial) */}
        <motion.div
          variants={{
            initial: { y: 0 },
            hovered: { y: "-100%" },
          }}
          transition={{ duration: DURATION, ease: "easeInOut" }}
        >
          {children.split("").map((l, i) => (
            <motion.span
              variants={{
                initial: { y: 0 },
                hovered: { y: "-100%" },
              }}
              transition={{
                duration: DURATION,
                ease: "easeInOut",
                delay: STAGGER * i,
              }}
              className="inline-block"
              key={i}
            >
              {l === " " ? "\u00A0" : l}
            </motion.span>
          ))}
        </motion.div>

        {/* Bottom Text (Orange, slides in) */}
        <div className="absolute inset-0">
          {children.split("").map((l, i) => (
            <motion.span
              variants={{
                initial: { y: "100%" },
                hovered: { y: 0 },
              }}
              transition={{
                duration: DURATION,
                ease: "easeInOut",
                delay: STAGGER * i,
              }}
              className="inline-block text-primary"
              key={i}
            >
              {l === " " ? "\u00A0" : l}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.a>
  );
};

const FlipButtonText = ({ children }: { children: string }) => {
  return (
    <motion.div
      initial="initial"
      whileHover="hovered"
      className="relative block overflow-hidden whitespace-nowrap"
    >
      <div className="relative overflow-hidden">
        {/* Original White Text Moves Down */}
        <motion.div>
          {children.split("").map((l, i) => (
            <motion.span
              variants={{
                initial: { y: 0 },
                hovered: { y: "100%" },
              }}
              transition={{
                duration: DURATION,
                ease: "easeInOut",
                delay: STAGGER * i,
              }}
              className="inline-block"
              key={i}
            >
              {l === " " ? "\u00A0" : l}
            </motion.span>
          ))}
        </motion.div>

        {/* New Text From Top (or matching direction) */}
        <div className="absolute inset-0">
          {children.split("").map((l, i) => (
            <motion.span
              variants={{
                initial: { y: "-100%" },
                hovered: { y: 0 },
              }}
              transition={{
                duration: DURATION,
                ease: "easeInOut",
                delay: STAGGER * i,
              }}
              className="inline-block text-black"
              key={i}
            >
              {l === " " ? "\u00A0" : l}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const MobileFlipLink = ({ children, href, onClick }: { children: string; href?: string; onClick?: () => void }) => {
  return (
    <motion.a
      initial="initial"
      whileHover="hovered"
      href={href}
      onClick={onClick}
      className="relative block overflow-hidden whitespace-nowrap font-display text-4xl font-bold uppercase text-black"
      style={{ lineHeight: 0.85 }}
    >
      <div className="relative overflow-hidden">
        <motion.div
          variants={{
            initial: { y: 0 },
            hovered: { y: "-100%" },
          }}
          transition={{ duration: DURATION, ease: "easeInOut" }}
        >
          {children.split("").map((l, i) => (
            <motion.span
              variants={{
                initial: { y: 0 },
                hovered: { y: "-100%" },
              }}
              transition={{
                duration: DURATION,
                ease: "easeInOut",
                delay: STAGGER * i,
              }}
              className="inline-block"
              key={i}
            >
              {l === " " ? "\u00A0" : l}
            </motion.span>
          ))}
        </motion.div>
        <div className="absolute inset-0">
          {children.split("").map((l, i) => (
            <motion.span
              variants={{
                initial: { y: "100%" },
                hovered: { y: 0 },
              }}
              transition={{
                duration: DURATION,
                ease: "easeInOut",
                delay: STAGGER * i,
              }}
              className="inline-block text-primary"
              key={i}
            >
              {l === " " ? "\u00A0" : l}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.a>
  );
};

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  if (pathname === '/coming-soon') return null;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-grid text-black h-20 lg:h-24">
      <div className="h-full mx-auto max-w-[1920px] bg-white flex lg:grid lg:grid-cols-[280px_1fr_240px]">

        {/* Cell 1: Logo */}
        <Link href="/" className="flex-1 lg:flex-none border-r border-grid px-6 lg:px-8 flex items-center justify-start h-full hover:bg-surface transition-colors cursor-pointer group relative z-50 bg-white lg:bg-transparent">
          <div className="flex items-center gap-4">
            <div className="flex flex-col justify-center h-12 select-none">
              <span className="font-display font-black text-2xl lg:text-4xl tracking-tighter leading-none text-black">UPAI.SPACE</span>
            </div>
          </div>
        </Link>

        {/* Mobile Hamburger Button */}
        <div className="lg:hidden px-6 flex items-center justify-center h-full border-l border-grid z-50 bg-white relative cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
          <div className="w-8 h-8 flex flex-col justify-center gap-1.5 pointer-events-none">
            <motion.span
              animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 8 : 0 }}
              className="w-full h-0.5 bg-black block origin-center transition-all bg-black"
            />
            <motion.span
              animate={{ opacity: isOpen ? 0 : 1 }}
              className="w-full h-0.5 bg-black block transition-all"
            />
            <motion.span
              animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? -8 : 0 }}
              className="w-full h-0.5 bg-black block origin-center transition-all"
            />
          </div>
        </div>

        {/* Cell 2: Navigation Links (Desktop) */}
        <div className="hidden lg:flex border-r border-grid items-center justify-center px-8 h-full bg-white">
          <div className="flex gap-12 text-center">
            {['About', 'Chapter', 'Events', 'Contributors', 'Contact'].map((link) => (
              <FlipLink key={link} href={`/${link.toLowerCase()}`}>{link}</FlipLink>
            ))}
          </div>
        </div>

        {/* Cell 3: Action Button (Desktop) */}
        <div className="hidden lg:flex px-6 items-center justify-center h-full bg-white">
          <motion.button
            className="w-full h-12 bg-[#FF4500] text-white font-mono text-xs font-bold uppercase tracking-[0.15em] rounded-md hover:bg-black transition-colors shadow-md transform active:scale-95"
            initial="initial"
            whileHover="hovered"
          >
            <div className="flex items-center justify-center w-full h-full relative overflow-hidden">
              <FlipButtonText>Join community</FlipButtonText>
            </div>
          </motion.button>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed inset-0 top-20 bg-white z-40 lg:hidden flex flex-col p-8 gap-8 border-t border-grid"
            >
              <div className="flex flex-col gap-6 items-center justify-center flex-1">
                {['About', 'Chapter', 'Events', 'Contributors', 'Contact'].map((link) => (
                  <MobileFlipLink key={link} href={`/${link.toLowerCase()}`} onClick={() => setIsOpen(false)}>
                    {link}
                  </MobileFlipLink>
                ))}
              </div>
              <button className="w-full py-6 bg-primary text-black font-display font-bold uppercase text-xl hover:bg-black hover:text-white transition-colors">
                Join Community
              </button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </nav>
  );
}
