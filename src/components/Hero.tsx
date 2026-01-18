'use client';

import { motion } from 'framer-motion';
import Button from './ui/Button';
import UPMap from './ui/UPMap';

const textVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.1 * i,
      duration: 0.5,
      ease: 'easeOut',
    },
  }),
};

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-neon w-full min-h-[85vh] flex flex-col">
      {/* Background Marquee */}
      <div className="absolute top-0 left-0 w-full h-[300px] opacity-10 pointer-events-none select-none z-0">
        <motion.div
          className="whitespace-nowrap font-display text-[15vw] leading-none text-white font-black"
          initial={{ x: "0%" }}
          animate={{ x: "-100%" }}
          transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
        >
          BUILDING UPAI - BUILDING UPAI - BUILDING UPAI -
        </motion.div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 w-full max-w-[1600px] mx-auto z-10 relative">
        {/* Left Sidebar */}
        <div className="lg:col-span-3 border-r border-neon p-8 flex flex-col justify-center backdrop-blur-sm">
          <motion.h1
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="font-mono text-sm leading-relaxed mb-8 text-gray-400"
          >
            {["Empowering", "the", "next", "generation", "of", "EdTech", "innovators", "to", "build", "the", "classroom", "of", "tomorrow."].map((word, i) => (
              <motion.span custom={i} variants={textVariant} key={i} className="inline-block mr-1">
                {word}
              </motion.span>
            ))}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 }}
          >
            <Button className="w-full glow-primary bg-primary/20 border border-primary text-primary hover:bg-primary hover:text-white transition-all">
              Register for Hackathon
            </Button>
          </motion.div>
        </div>

        {/* Center Stage - Robot */}
        <div className="lg:col-span-6 border-r border-neon relative flex items-center justify-center min-h-[500px] lg:min-h-auto bg-white/5 bg-[url('/grid.svg')]">
          {/* Corner Accents */}
          <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-primary" />
          <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-primary" />
          <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-primary" />
          <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-primary" />

          {/* Central Glow */}
          <div className="absolute inset-0 bg-primary/5 blur-3xl rounded-full transform scale-75" />

          <motion.div
            className="relative z-10 w-full h-full flex items-center justify-center p-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <UPMap />
          </motion.div>
        </div>

        {/* Right Panel */}
        <div className="lg:col-span-3 p-8 flex flex-col justify-center backdrop-blur-sm">
          <motion.h1
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="font-mono text-sm leading-relaxed mb-8 text-gray-400 text-right"
          >
            {["Join", "the", "revolution", "and", "shape", "the", "future", "of", "education", "in", "Uttar", "Pradesh."].map((word, i) => (
              <motion.span custom={i} variants={textVariant} key={i} className="inline-block ml-1">
                {word}
              </motion.span>
            ))}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 }}
          >
            <Button className="w-full glow-primary bg-primary/20 border border-primary text-primary hover:bg-primary hover:text-white transition-all">
              Register for Hackathon
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

