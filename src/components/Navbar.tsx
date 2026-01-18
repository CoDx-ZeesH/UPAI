'use client';

import { motion } from 'framer-motion';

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
              className="inline-block text-[#FF4500]"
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
              className="inline-block text-black" // Button text turns black on orange bg? Or user said "orange colour". 
              // If button is orange, text should probably stay white or turn black. 
              // User said "with orange colour all letters move and button text as well" 
              // Maybe they want the button text to turn orange? If button bg is orange, text is white. 
              // Let's assume for button: White text slides out, New White (or Black) text slides in. 
              // Let's make it slide in as Black for contrast on the orange button.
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

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-grid text-black h-24">
      <div className="grid grid-cols-[280px_1fr_240px] h-full mx-auto max-w-[1920px] bg-white">

        {/* Cell 1: Logo */}
        <div className="border-r border-grid px-8 flex items-center justify-start h-full hover:bg-surface transition-colors cursor-pointer group">
          <div className="flex items-center gap-4">
            {/* Logo Icon */}
            <div className="w-12 h-12 bg-[#FF4500] rounded-xl flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <div className="w-3 h-3 bg-white rounded-full" />
            </div>
            {/* Logo Text */}
            <div className="flex flex-col justify-center h-12">
              <span className="font-display font-black text-2xl tracking-tighter leading-none text-black">UPAI</span>
              <span className="font-mono text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase leading-none mt-1">SPACE</span>
            </div>
          </div>
        </div>

        {/* Cell 2: Navigation Links */}
        <div className="border-r border-grid flex items-center justify-center px-8 h-full bg-white">
          <div className="flex gap-12 text-center">
            {['About', 'Chapter', 'Events', 'Contributors', 'Contact'].map((link) => (
              <FlipLink key={link} href="#">{link}</FlipLink>
            ))}
          </div>
        </div>

        {/* Cell 3: Action Button */}
        <div className="px-6 flex items-center justify-center h-full bg-white">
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

      </div>
    </nav>
  );
}
