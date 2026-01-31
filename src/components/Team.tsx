'use client';

import { motion } from 'framer-motion';

const TEAM_MEMBERS = [
  { name: 'Harsh Trivedi', role: 'Co founder', image: 'https://kanpurai.space/_next/image?url=https%3A%2F%2Fgithub.com%2Fharsh98trivedi.png&w=3840&q=75' },
  { name: 'Piyush Sahu', role: 'Board Member', image: 'https://kanpurai.space/_next/image?url=https%3A%2F%2Fpbs.twimg.com%2Fprofile_images%2F1971528541675417600%2F1q3u1IkZ_400x400.jpg&w=3840&q=75' },
  { name: 'Mohd. Zeeshan', role: 'Team Member', image: 'https://kanpurai.space/_next/image?url=https%3A%2F%2Fi.postimg.cc%2FyN6jBS4f%2Fzee.jpg&w=3840&q=75' },
  { name: 'Pushpendra Gupta', role: 'Social Media Manager', image: 'https://media.licdn.com/dms/image/v2/D5603AQFJ2NnKsUVzmg/profile-displayphoto-shrink_800_800/B56ZoGs7kUHUAg-/0/1761049035011?e=1771459200&v=beta&t=_Lq4lXwBQiDre18f4vkMDPE1O_dyjoGONi5DPXCOaLM' }
];

export default function Team() {
  return (
    <section className="bg-white border-b border-grid overflow-hidden text-black">
      {/* Header */}
      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr_1fr] border-b border-grid min-h-[250px]">
        <div className="border-r border-grid p-10 flex flex-col justify-center">
          <h2 className="font-display font-black text-[6vw] lg:text-[80px] leading-[0.85] tracking-tighter uppercase text-primary">
            OUR <br /> TEAM
          </h2>
        </div>
        <div className="border-r border-grid p-8 hidden lg:flex items-center justify-center bg-surface">
          <div className="text-center">
            <h3 className="font-display text-4xl font-bold mb-2">2+</h3>
            <p className="font-mono text-xs uppercase text-gray-500">Contributors now</p>
          </div>
        </div>
        <div className="flex flex-col">
          <div className="flex-1 border-b border-grid flex items-center justify-center bg-primary text-black hover:bg-black hover:text-white transition-colors cursor-pointer group">
            <span className="font-display font-bold uppercase">Join Us</span>
            <span className="ml-2 transform group-hover:rotate-45 transition-transform">↗</span>
          </div>
          <div className="h-24 flex border-b border-grid lg:border-none">
            <div className="flex-1 border-r border-grid flex items-center justify-center hover:bg-black hover:text-white transition-colors cursor-pointer">←</div>
            <div className="flex-1 flex items-center justify-center hover:bg-black hover:text-white transition-colors cursor-pointer">→</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {TEAM_MEMBERS.map((member, i) => (
          <div
            key={i}
            className="border-r border-grid p-8 flex flex-col items-center text-center group hover:bg-gray-50 transition-all duration-300"
          >
            <div className="w-full aspect-square bg-gray-100 mb-6 relative overflow-hidden transition-colors border border-grid p-2">
              <div className="w-full h-full bg-gray-200 relative overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </div>

            <h4 className="font-display text-xl mb-6 uppercase tracking-tight">{member.name}</h4>

            <div className="w-full border-t border-b border-grid py-3 mt-auto flex justify-center hover:bg-black hover:text-white cursor-pointer transition-colors">
              <span className="font-mono text-[10px] uppercase font-bold">View Profile</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
