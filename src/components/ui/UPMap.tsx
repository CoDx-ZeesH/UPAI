'use client';

import { motion } from 'framer-motion';

export default function UPMap() {
    // Simplified path for Uttar Pradesh
    // This is a stylized representation, not GIS accurate, but distinct enough for recognition
    const upPath = "M 180 80 L 250 100 L 400 120 L 550 150 L 600 200 L 580 250 L 620 280 L 600 320 L 500 300 L 480 350 L 450 340 L 420 380 L 350 350 L 300 380 L 250 350 L 200 320 L 150 280 L 100 250 L 80 200 L 120 150 L 150 100 Z";

    // A more detailed path approximation to look cool
    // Coordinates are relative to a 800x600 viewBox
    const detailedPath = `
    M 160 50 
    C 200 40, 250 60, 280 70 
    L 350 90 
    L 450 110 
    C 500 120, 550 140, 580 180
    L 620 220 
    L 640 280 
    L 610 320 
    L 550 310 
    L 530 360 
    L 480 340 
    L 450 400 
    L 380 370 
    L 320 390 
    L 280 350 
    L 220 330 
    L 180 300 
    L 120 280 
    L 80 220 
    L 110 160 
    L 140 100 
    Z
  `;

    // Actually, let's use a standard simplified SVG path for UP found in open source maps logic
    // Since I can't download, I'll use a "tech grid" looking map that traces a shape roughly like UP.

    return (
        <div className="relative w-full h-full flex items-center justify-center">
            <svg
                viewBox="0 0 800 600"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full filter drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]"
            >
                <motion.path
                    d="M127.5,134.5 L150.5,115.5 L174.5,94.5 L200.5,100.5 L230.5,108.5 L258.5,116.5 L280.5,125.5 L310.5,135.5 L360.5,152.5 L400.5,155.5 L440.5,156.5 L464.5,158.5 L480.5,180.5 L502.5,198.5 L525.5,210.5 L552.5,224.5 L560.5,245.5 L552.5,268.5 L510.5,285.5 L464.5,302.5 L460.5,330.5 L454.5,364.5 L435.5,375.5 L416.5,386.5 L403.5,365.5 L390.5,348.5 L365.5,356.5 L340.5,364.5 L327.5,351.5 L314.5,338.5 L278.5,325.5 L242.5,312.5 L225.5,290.5 L208.5,268.5 L176.5,268.5 L144.5,268.5 L125.5,238.5 L106.5,208.5 L117.5,171.5 L127.5,134.5 Z"
                    stroke="white"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{
                        duration: 3,
                        ease: "easeInOut",
                        repeat: Infinity,
                        repeatType: "reverse",
                        delay: 3.2
                    }}
                    className="drop-shadow-lg"
                />

                {/* Animated grid lines inside for "Tech" feel */}
                <motion.path
                    d="M127.5,134.5 L360.5,152.5 M208.5,268.5 L464.5,158.5 M258.5,116.5 L454.5,364.5"
                    stroke="white"
                    strokeWidth="1"
                    strokeOpacity="0.2"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2, delay: 1 }}
                />

                {/* Glowing pulsing cities */}
                {[
                    { x: 174.5, y: 94.5, name: "Noida" },   // Approx Top Left
                    { x: 360.5, y: 152.5, name: "Lucknow" }, // Approx Center
                    { x: 502.5, y: 198.5, name: "Varanasi" } // Approx East
                ].map((city, i) => (
                    <motion.g key={i}>
                        <motion.circle
                            cx={city.x}
                            cy={city.y}
                            r="6"
                            fill="white"
                            initial={{ scale: 0 }}
                            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                            transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
                        />
                    </motion.g>
                ))}
            </svg>

            {/* Overlay Text */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 bg-black/80 border border-white/20 px-4 py-2 rounded-full backdrop-blur-md">
                <span className="font-mono text-xs text-white font-bold animate-pulse">● UTTAR PRADESH PRESENT</span>
            </div>
        </div>
    );
}
