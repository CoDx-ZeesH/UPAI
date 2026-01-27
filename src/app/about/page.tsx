'use client';

import { motion } from 'framer-motion';
import Footer from '@/components/Footer';

// Milestone data for the journey timeline
const MILESTONES = [
    {
        year: '2024',
        events: [
            'Started building a student-first tech community',
            'Explored multiple communities to help students learn and find their path',
            'Mission: learn, explore, and finally build something meaningful',
        ],
    },
    {
        year: '2025',
        events: [
            'Launched MetaEdSchool in collaboration with multiple communities',
            'Goal: share the stage and provide expert mentorship to students',
            'Faced challenges and shut down MetaEdSchool on May 5th',
        ],
    },
    {
        year: '2026',
        events: [
            'Rebuilt with stronger vision and community-driven mindset',
            'Working towards making Uttar Pradesh AI-ready',
            'Mission to build an Atmanirbhar AI ecosystem for students and innovators',
        ],
    },

];

// Testimonials data
const TESTIMONIALS = [
    {
        name: 'Priya Sharma',
        role: 'AI Research Intern @TechCorp',
        quote: 'UPAI workshops helped me land my dream internship. The hands-on projects gave me real experience with ML.',
        image: '1494790108377-be9c29b29330',
    },
    {
        name: 'Rahul Verma',
        role: 'Founder, EdTech Startup',
        quote: 'The hackathon at UPAI was where I found my co-founder. We built our MVP there and now have funding!',
        image: '1507003211169-0a1dd7228f2d',
    },
    {
        name: 'Ananya Singh',
        role: 'Data Scientist @StartupAI',
        quote: 'From zero coding knowledge to a full-time data science role - UPAI community mentorship made it possible.',
        image: '1438761681033-6461ffad8d80',
    },
];

// Awards/Accomplishments data
const AWARDS = [
    { title: 'Best Community Initiative', org: 'Startup India', year: '2024' },
    { title: 'Innovation Award', org: 'UP IT Summit', year: '2024' },
    { title: 'Youth Impact Award', org: 'EdTech Forum', year: '2024' },
];

// Media mentions
const MEDIA_MENTIONS = [
    {
        source: 'Economic Times',
        headline: 'UPAI emerges as a leading AI community in North India',
        date: 'Dec 2024',
    },
    {
        source: 'YourStory',
        headline: 'How UPAI is democratizing AI education in tier-2 cities',
        date: 'Nov 2024',
    },
    {
        source: 'Inc42',
        headline: 'Student-led UPAI raises awareness for responsible AI',
        date: 'Oct 2024',
    },
];

export default function AboutPage() {
    return (
        <main className="min-h-screen pt-20">
            {/* Hero Section */}
            <section className="bg-white border-b border-grid">
                <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[400px]">
                    <div className="border-r border-grid p-10 lg:p-16 flex flex-col justify-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <h1 className="font-display font-black text-[8vw] lg:text-[100px] leading-[0.85] tracking-tighter uppercase text-primary mb-6">
                                ABOUT <br /> UPAI
                            </h1>
                            <p className="font-mono text-sm lg:text-base text-gray-500 max-w-md leading-relaxed">
                                Building the largest AI community in Uttar Pradesh. We democratize AI education and foster innovation through hackathons, workshops, and open-source contributions.
                            </p>
                        </motion.div>
                    </div>
                    <div className="bg-surface p-10 lg:p-16 flex items-center justify-center">
                        <div className="relative w-48 h-48">
                            <div className="absolute inset-0 border-2 border-primary rounded-full animate-pulse" />
                            <div className="absolute inset-4 border border-black rounded-full" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-4 h-4 bg-primary rounded-sm animate-bounce" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* What Drives Us Section */}
            <section className="bg-white border-b border-grid">
                <div className="p-10 lg:p-16 border-b border-grid">
                    <h2 className="font-display font-black text-4xl lg:text-6xl tracking-tighter">
                        What <span className="text-primary">drives</span> us?
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3">
                    {/* Vision Card */}
                    <motion.div
                        className="border-r border-grid p-8 lg:p-12 flex flex-col group hover:bg-surface transition-colors"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                    >
                        <div className="w-full h-48 mb-8 flex items-center justify-center">
                            <div className="relative">
                                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center">
                                    <span className="text-5xl">🔭</span>
                                </div>
                            </div>
                        </div>
                        <h3 className="font-display text-xl font-bold uppercase mb-3">Our Vision</h3>
                        <p className="font-mono text-sm text-gray-500 leading-relaxed">
                            Making AI education accessible to every student in Uttar Pradesh, regardless of their background or location.
                        </p>
                    </motion.div>

                    {/* Mission Card */}
                    <motion.div
                        className="border-r border-grid p-8 lg:p-12 flex flex-col group hover:bg-surface transition-colors"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        viewport={{ once: true }}
                    >
                        <div className="w-full h-48 mb-8 flex items-center justify-center">
                            <div className="relative">
                                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center">
                                    <span className="text-5xl">🎯</span>
                                </div>
                            </div>
                        </div>
                        <h3 className="font-display text-xl font-bold uppercase mb-3">Our Mission</h3>
                        <p className="font-mono text-sm text-gray-500 leading-relaxed">
                            Empowering students with hands-on AI skills through workshops, hackathons, and real-world projects.
                        </p>
                    </motion.div>

                    {/* Values Card */}
                    <motion.div
                        className="p-8 lg:p-12 flex flex-col group hover:bg-surface transition-colors"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        <div className="w-full h-48 mb-8 flex items-center justify-center">
                            <div className="relative">
                                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center">
                                    <span className="text-5xl">💎</span>
                                </div>
                            </div>
                        </div>
                        <h3 className="font-display text-xl font-bold uppercase mb-3">Our Core Values</h3>
                        <p className="font-mono text-sm text-gray-500 leading-relaxed">
                            Open collaboration, inclusive learning, and building technology for positive social impact.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Journey Timeline Section */}
            <section className="bg-white border-b border-grid overflow-hidden">
                <div className="p-10 lg:p-16 border-b border-grid">
                    <h2 className="font-display font-black text-4xl lg:text-6xl tracking-tighter text-center">
                        A quick look at our <span className="text-primary">journey</span>
                    </h2>
                </div>

                <div className="relative py-16 px-8 lg:px-20">
                    {/* Timeline Line */}
                    <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gray-200 hidden lg:block" style={{ transform: 'translateX(-50%)' }} />

                    <div className="space-y-16 lg:space-y-0">
                        {MILESTONES.map((milestone, index) => (
                            <motion.div
                                key={milestone.year}
                                className={`relative lg:flex ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-start lg:items-center gap-8 lg:gap-16 mb-16`}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6 }}
                                viewport={{ once: true }}
                            >
                                {/* Content Box */}
                                <div className="flex-1">
                                    <div className="border border-grid bg-white p-6 lg:p-8 hover:shadow-lg transition-shadow">
                                        <h3 className="font-display text-3xl font-bold mb-4">{milestone.year}</h3>
                                        <ul className="space-y-3">
                                            {milestone.events.map((event, i) => (
                                                <li key={i} className="flex items-start gap-2 font-mono text-sm text-gray-600">
                                                    <span className="text-primary inline-block">○</span>
                                                    <span>{event}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                {/* Timeline Node - Desktop */}
                                <div className="hidden lg:flex items-center justify-center relative z-10">
                                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold text-sm border-4 border-white shadow-lg">
                                        {index + 1}
                                    </div>
                                </div>

                                {/* Spacer for alternating layout */}
                                <div className="flex-1 hidden lg:block" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="bg-white border-b border-grid">
                <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] border-b border-grid min-h-[200px]">
                    <div className="border-r border-grid p-10 flex flex-col justify-center">
                        <p className="font-mono text-xs uppercase tracking-widest text-gray-400 mb-2">Community Stories</p>
                        <h2 className="font-display font-black text-4xl lg:text-6xl tracking-tighter">
                            Hear from <span className="text-primary">our community</span> first-hand
                        </h2>
                    </div>
                    <div className="bg-surface p-8 hidden lg:flex items-center justify-center">
                        <div className="w-20 h-20 border border-grid rounded-full flex items-center justify-center">
                            <span className="text-3xl">💬</span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                    {TESTIMONIALS.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            className="border-r border-grid p-8 flex flex-col group hover:bg-gray-50 transition-colors"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            {/* Image */}
                            <div className="relative w-full aspect-[4/3] mb-6 overflow-hidden bg-gray-100">
                                <img
                                    src={`https://images.unsplash.com/photo-${testimonial.image}?auto=format&fit=crop&w=400&q=80`}
                                    alt={testimonial.name}
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                                />
                                <div className="absolute bottom-4 left-4">
                                    <button className="flex items-center gap-2 bg-primary text-white px-4 py-2 text-sm font-mono">
                                        <span className="w-2 h-2 bg-white rounded-full" />
                                        Watch my story
                                    </button>
                                </div>
                            </div>

                            {/* Quote */}
                            <p className="font-mono text-sm text-gray-600 leading-relaxed mb-6 flex-1">
                                &ldquo;{testimonial.quote}&rdquo;
                            </p>

                            {/* Author */}
                            <div className="border-t border-grid pt-4">
                                <h4 className="font-display font-bold text-lg">{testimonial.name}</h4>
                                <p className="font-mono text-xs text-primary">{testimonial.role}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* CTA */}
                <div className="border-t border-grid p-8 flex justify-center">
                    <button className="flex items-center gap-2 bg-white border border-primary text-primary px-6 py-3 font-mono text-sm hover:bg-primary hover:text-white transition-colors">
                        <span className="w-2 h-2 border border-current rounded-full" />
                        Talk to our community
                    </button>
                </div>
            </section>

            {/* Awards & Accomplishments */}
            <section className="bg-white border-b border-grid">
                <div className="p-10 lg:p-16 border-b border-grid">
                    <h2 className="font-display font-black text-4xl lg:text-6xl tracking-tighter text-center">
                        Awards & <span className="text-primary">Accomplishments</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3">
                    {AWARDS.map((award, index) => (
                        <motion.div
                            key={index}
                            className="border-r border-grid p-8 lg:p-12 flex flex-col items-center text-center group hover:bg-surface transition-colors"
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                                <span className="text-3xl">🏆</span>
                            </div>
                            <h3 className="font-display text-xl font-bold uppercase mb-2">{award.title}</h3>
                            <p className="font-mono text-sm text-gray-500 mb-1">{award.org}</p>
                            <p className="font-mono text-xs text-primary">{award.year}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Media Presence */}
            <section className="bg-white border-b border-grid">
                <div className="p-10 lg:p-16 border-b border-grid">
                    <h2 className="font-display font-black text-4xl lg:text-6xl tracking-tighter">
                        Our presence in the <span className="text-primary">media</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3">
                    {MEDIA_MENTIONS.map((mention, index) => (
                        <motion.div
                            key={index}
                            className="border-r border-grid p-8 flex flex-col group hover:bg-surface transition-colors cursor-pointer"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <div className="border-b border-grid pb-4 mb-4">
                                <h3 className="font-display text-2xl font-bold uppercase tracking-tight">{mention.source}</h3>
                            </div>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed flex-1 mb-4">
                                {mention.headline}
                            </p>
                            <p className="font-mono text-xs text-gray-400">{mention.date}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Get in Touch CTA */}
            <section className="bg-black text-white">
                <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] min-h-[300px]">
                    <div className="p-10 lg:p-16 flex flex-col justify-center">
                        <div className="mb-6">
                            <div className="w-32 h-32 bg-primary/20 rounded-full flex items-center justify-center mb-6">
                                <span className="text-5xl">👋</span>
                            </div>
                        </div>
                        <h2 className="font-display font-black text-4xl lg:text-5xl tracking-tighter mb-4 text-white">
                            Get in touch.
                        </h2>
                        <p className="font-mono text-sm text-gray-400 max-w-md leading-relaxed mb-8">
                            Our community is always open to new members. Connect with us today to explore how UPAI can help you learn, grow, and build with AI.
                        </p>
                        <div>
                            <button className="bg-primary text-white px-8 py-4 font-display font-bold uppercase tracking-wide hover:bg-white hover:text-black transition-colors">
                                Join the Community
                            </button>
                        </div>
                    </div>

                    <div className="bg-black relative overflow-hidden flex items-center justify-center p-8">
                        <div className="relative">
                            <div className="w-40 h-40 border-4 border-primary/50 flex items-center justify-center">
                                <div className="w-24 h-24 bg-primary" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
