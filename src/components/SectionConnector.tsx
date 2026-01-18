'use client';

import { motion } from 'framer-motion';

export default function SectionConnector() {
    return (
        <div className="w-full h-24 relative overflow-hidden bg-black border-x border-white/10 mx-auto max-w-[1600px]">
            <div className="absolute inset-0 flex items-center justify-center">
                <svg
                    width="100%"
                    height="100%"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    className="w-full h-full overflow-visible"
                >
                    {/* Animated Path mimicking a circuit connection */}
                    <motion.path
                        d="M50,0 C50,50 20,50 20,100"
                        fill="transparent"
                        stroke="rgb(203, 203, 203)"
                        strokeWidth="0.5"
                        strokeOpacity="0.5"
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true, margin: "-20%" }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                    />
                    <motion.path
                        d="M50,0 C50,50 80,50 80,100"
                        fill="transparent"
                        stroke="rgb(203, 203, 203)"
                        strokeWidth="0.5"
                        strokeOpacity="0.5"
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true, margin: "-20%" }}
                        transition={{ duration: 1.5, ease: "easeInOut", delay: 0.2 }}
                    />
                    {/* Connecting Node */}
                    <motion.circle
                        cx="50"
                        cy="0"
                        r="1"
                        fill="var(--color-primary)"
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        transition={{ delay: 0, duration: 0.2 }}
                    />
                </svg>
            </div>

            {/* Decorative Grid Background for this connector */}
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10 pointer-events-none" />
        </div>
    );
}
