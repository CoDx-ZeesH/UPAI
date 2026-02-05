'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function CurtainOpening({ onComplete }: { onComplete?: () => void }) {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        // Start removing the curtain after 2.5 seconds (allowing text to be read)
        const timer = setTimeout(() => {
            setIsVisible(false);
            if (onComplete) onComplete();
        }, 2500);
        return () => clearTimeout(timer);
    }, [onComplete]);

    return (
        <AnimatePresence>
            {isVisible && (
                <div className="fixed inset-0 z-[100] pointer-events-none flex">
                    {/* Left Curtain Panel */}
                    <motion.div
                        className="relative h-full w-1/2 bg-white border-r border-grid flex items-center justify-end overflow-hidden"
                        initial={{ x: "0%" }}
                        exit={{ x: "-100%", transition: { duration: 1.5, ease: [0.22, 1, 0.36, 1] } }}
                    >
                        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" />
                    </motion.div>

                    {/* Right Curtain Panel */}
                    <motion.div
                        className="relative h-full w-1/2 bg-white border-l border-grid flex items-center justify-start overflow-hidden"
                        initial={{ x: "0%" }}
                        exit={{ x: "100%", transition: { duration: 1.5, ease: [0.22, 1, 0.36, 1] } }}
                    >
                        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" />
                    </motion.div>

                    {/* Center Content (Fixed Overlay) */}
                    <motion.div
                        className="absolute inset-0 z-[101] flex flex-col items-center justify-center"
                        exit={{ opacity: 0, transition: { duration: 0.5 } }}
                    >
                        <div className="flex flex-col items-center gap-4 text-center p-8 bg-white/50 backdrop-blur-sm rounded-none border border-grid shadow-2xl">
                            <div className="flex flex-col items-center gap-2">
                                <motion.span
                                    className="font-mono text-black text-sm md:text-lg tracking-widest uppercase"
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.3 }}
                                >
                                    UTTAR PRADESH
                                </motion.span>
                                <motion.span
                                    className="font-mono text-primary text-xs md:text-sm tracking-[0.2em] uppercase font-bold"
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.5 }}
                                >
                                    PRESENTS
                                </motion.span>
                            </div>

                            <motion.h1
                                className="font-display text-5xl md:text-8xl font-black text-black tracking-tighter"
                                initial={{ y: 50, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.8, type: "spring", stiffness: 100 }}
                            >
                                UPAI.SPACE
                            </motion.h1>

                            <div className="w-64 h-1 bg-gray-200 mt-8 overflow-hidden">
                                <motion.div
                                    className="h-full bg-primary"
                                    initial={{ x: "-100%" }}
                                    animate={{ x: "0%" }}
                                    transition={{ duration: 2, ease: "easeInOut" }}
                                />
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
