'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function ComingSoonPage() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [email, setEmail] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            setIsSubmitted(true);
            setTimeout(() => setIsSubmitted(false), 3000);
            setEmail('');
        }
    };

    return (
        <main className="relative min-h-screen bg-black overflow-hidden flex flex-col items-center justify-center text-white selection:bg-primary selection:text-black">
            {/* Ambient Background Effect */}
            <div
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                    background: `radial-gradient(1200px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(255,100,0,0.15), transparent 40%)`
                }}
            />

            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay pointer-events-none"></div>

            {/* Floating Orbs */}
            <motion.div
                className="absolute top-1/4 -left-20 w-96 h-96 bg-primary rounded-full blur-[128px] opacity-20"
                animate={{
                    x: [0, 50, 0],
                    y: [0, 30, 0],
                    scale: [1, 1.1, 1],
                }}
                transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
                className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-600 rounded-full blur-[128px] opacity-20"
                animate={{
                    x: [0, -50, 0],
                    y: [0, -30, 0],
                    scale: [1, 1.2, 1],
                }}
                transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Content Container */}
            <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">

                {/* Logo / Badge */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="mb-8 inline-block"
                >
                    <span className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm font-mono tracking-widest uppercase text-gray-400 backdrop-blur-md">
                        UPAI Ecosystem 2.0
                    </span>
                </motion.div>

                {/* Main Headline */}
                <motion.h1
                    className="font-display font-black text-6xl md:text-8xl lg:text-9xl tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                >
                    SOMETHING <br className="hidden md:block" />
                    <span
                        className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400 opacity-90"
                        style={{ WebkitTextStroke: '1px rgba(255,255,255,0.1)' }}
                    >
                        EXTRAORDINARY
                    </span>
                </motion.h1>

                {/* Subtext */}
                <motion.p
                    className="font-mono text-gray-400 text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                >
                    We are crafting the next generation of AI and we are working on it. So please stay tuned.
                </motion.p>

                {/* Interactive CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 items-center justify-center max-w-md mx-auto">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-white/20 border border-white/60 rounded-lg px-5 py-4 text-white placeholder:text-gray-300 focus:outline-none focus:border-primary/80 transition-colors font-mono text-sm"
                            required
                        />
                        <button
                            type="submit"
                            className="group relative w-full md:w-auto overflow-hidden bg-gradient-to-br from-[#FF4500] to-[#FF6B00] text-white font-mono text-xs font-bold uppercase tracking-[0.2em] px-8 py-3.5 rounded-md shadow-[0_0_20px_rgba(255,69,0,0.3)] hover:shadow-[0_0_35px_rgba(255,69,0,0.6)] border border-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-1 active:translate-y-0 disabled:opacity-50 disabled:hover:translate-y-0"
                            disabled={isSubmitted}
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                {isSubmitted ? 'Notified!' : 'Notify Me'}
                                {!isSubmitted && <span className="transform group-hover:translate-x-1 transition-transform">→</span>}
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                        </button>
                    </form>
                </motion.div>

                {/* Footer Link */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="mt-20"
                >
                    <Link href="/" className="text-gray-600 hover:text-white transition-colors font-mono text-xs uppercase tracking-widest border-b border-transparent hover:border-primary pb-0.5">
                        Back to Home
                    </Link>
                </motion.div>

            </div>

            {/* Bottom Gradient Line */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50 blur-sm"></div>
        </main>
    );
}
