'use client';

import { motion } from 'framer-motion';
import Footer from '@/components/Footer';
import Link from 'next/link';

// Partner tiers
const PARTNER_TIERS = [
    {
        tier: 'Platinum',
        color: 'bg-gray-100',
        partners: [
            { name: 'Google Cloud', logo: '🔷', description: 'Cloud infrastructure partner' },
            { name: 'Microsoft', logo: '🟦', description: 'Azure credits & tools sponsor' },
        ],
    },
    {
        tier: 'Gold',
        color: 'bg-yellow-50',
        partners: [
            { name: 'AWS', logo: '🟧', description: 'Cloud computing sponsor' },
            { name: 'OpenAI', logo: '🤖', description: 'API credits partner' },
            { name: 'Vercel', logo: '▲', description: 'Deployment partner' },
        ],
    },
    {
        tier: 'Silver',
        color: 'bg-gray-50',
        partners: [
            { name: 'GitHub', logo: '🐙', description: 'Developer tools sponsor' },
            { name: 'Notion', logo: '📝', description: 'Productivity partner' },
            { name: 'Figma', logo: '🎨', description: 'Design tools sponsor' },
            { name: 'JetBrains', logo: '🧠', description: 'IDE licenses partner' },
        ],
    },
];

// Stats for sponsors
const STATS = [
    { value: '₹50L+', label: 'In sponsorships & grants raised', icon: '💰' },
    { value: '25+', label: 'Corporate partners & sponsors', icon: '🏢' },
    { value: '15+', label: 'Educational institution partners', icon: '🎓' },
];

// Sponsorship benefits
const SPONSOR_BENEFITS = [
    {
        icon: '👁️',
        title: 'Brand Visibility',
        description: 'Logo placement on website, events, swag, and all marketing materials reaching 10,000+ students.',
    },
    {
        icon: '🎯',
        title: 'Talent Pipeline',
        description: 'Direct access to top AI talent from UP. Recruit interns and full-time hires from our community.',
    },
    {
        icon: '🎤',
        title: 'Speaking Opportunities',
        description: 'Present at our hackathons, workshops, and conferences. Share your tech stack with future developers.',
    },
    {
        icon: '🤝',
        title: 'Community Impact',
        description: 'Support AI education in tier-2 cities. Make a meaningful difference in students\' careers.',
    },
];

// Academic partners
const ACADEMIC_PARTNERS = [
    { name: 'IIT Kanpur', type: 'Technical Partner' },
    { name: 'IIT BHU', type: 'Research Partner' },
    { name: 'IIIT Allahabad', type: 'Hackathon Partner' },
    { name: 'NIT Allahabad', type: 'Workshop Partner' },
    { name: 'Lucknow University', type: 'Event Partner' },
    { name: 'AKTU', type: 'Academic Partner' },
];

// Testimonials from sponsors
const TESTIMONIALS = [
    {
        name: 'Rajesh Kumar',
        role: 'Head of Developer Relations',
        company: 'TechCorp India',
        quote: 'Partnering with UPAI gave us access to incredible talent. We\'ve hired 5 interns from their hackathons.',
        image: '1507003211169-0a1dd7228f2d',
    },
    {
        name: 'Anita Sharma',
        role: 'CSR Director',
        company: 'GlobalTech Foundation',
        quote: 'UPAI\'s mission aligns perfectly with our goal of democratizing tech education in India.',
        image: '1494790108377-be9c29b29330',
    },
];

export default function ContributorsPage() {
    return (
        <main className="min-h-screen pt-20 bg-white">
            {/* Hero Section */}
            <section className="bg-white border-b border-grid overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[550px]">
                    {/* Left Content */}
                    <div className="border-r border-grid p-10 lg:p-16 flex flex-col justify-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <h1 className="font-display font-black text-[10vw] lg:text-[70px] leading-[1] tracking-tighter mb-6">
                                <span className="text-primary">Partner</span> with purpose.
                            </h1>
                            <p className="font-mono text-sm lg:text-base text-gray-500 max-w-md leading-relaxed mb-8">
                                Join the UPAI Partner Program to support AI education, connect with top talent, and make a lasting impact across Uttar Pradesh.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <Link
                                    href="#become-sponsor"
                                    className="bg-primary text-white px-6 py-4 font-display font-bold uppercase tracking-wide hover:bg-black transition-colors"
                                >
                                    Become a Sponsor
                                </Link>
                                <button className="border border-black text-black px-6 py-4 font-display font-bold uppercase tracking-wide hover:bg-black hover:text-white transition-colors">
                                    Partner With Us
                                </button>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Visual */}
                    <div className="bg-surface p-8 lg:p-12 flex items-center justify-center relative overflow-hidden">
                        <div className="relative">
                            {/* Central handshake */}
                            <motion.div
                                className="w-40 h-40 bg-primary rounded-full flex items-center justify-center z-10 relative"
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                            >
                                <span className="text-6xl">🤝</span>
                            </motion.div>

                            {/* Orbiting company symbols */}
                            {[0, 1, 2, 3].map((i) => (
                                <motion.div
                                    key={i}
                                    className="absolute w-14 h-14 bg-white border-2 border-black rounded-lg flex items-center justify-center shadow-lg"
                                    style={{
                                        top: `${50 + 100 * Math.sin((i * Math.PI * 2) / 4)}%`,
                                        left: `${50 + 100 * Math.cos((i * Math.PI * 2) / 4)}%`,
                                        transform: 'translate(-50%, -50%)',
                                    }}
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.4 + i * 0.1 }}
                                >
                                    <span className="text-2xl">{['🏢', '💼', '🎓', '🚀'][i]}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="bg-surface border-b border-grid">
                <div className="max-w-6xl mx-auto px-8 lg:px-16 py-16">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {STATS.map((stat, index) => (
                            <motion.div
                                key={index}
                                className="bg-white border border-grid p-8 text-center hover:shadow-lg hover:border-primary/50 transition-all"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <span className="text-3xl mb-4 block">{stat.icon}</span>
                                <h3 className="font-display font-black text-5xl lg:text-6xl text-primary mb-2">{stat.value}</h3>
                                <p className="font-mono text-sm text-gray-500">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Our Sponsors & Partners */}
            <section className="bg-white border-b border-grid py-16 lg:py-20">
                <div className="max-w-6xl mx-auto px-8 lg:px-16">
                    <div className="text-center mb-12">
                        <h2 className="font-display font-black text-3xl lg:text-5xl tracking-tighter mb-4">
                            Our <span className="text-primary">Sponsors & Partners</span>
                        </h2>
                        <p className="font-mono text-sm text-gray-500 max-w-xl mx-auto">
                            We&apos;re grateful to our sponsors and partners who make UPAI&apos;s mission possible.
                        </p>
                    </div>

                    {PARTNER_TIERS.map((tier, tierIndex) => (
                        <motion.div
                            key={tier.tier}
                            className="mb-12"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: tierIndex * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <h3 className="font-display font-bold text-xl uppercase">{tier.tier} Partners</h3>
                                <div className="flex-1 h-px bg-grid" />
                            </div>

                            <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-${tier.partners.length > 2 ? '4' : '2'} gap-4`}>
                                {tier.partners.map((partner, index) => (
                                    <div
                                        key={partner.name}
                                        className={`${tier.color} border border-grid p-6 flex items-center gap-4 hover:border-primary/50 hover:shadow-md transition-all group cursor-pointer`}
                                    >
                                        <div className="w-16 h-16 bg-white border border-grid flex items-center justify-center text-3xl group-hover:border-primary transition-colors">
                                            {partner.logo}
                                        </div>
                                        <div>
                                            <h4 className="font-display font-bold text-lg">{partner.name}</h4>
                                            <p className="font-mono text-xs text-gray-500">{partner.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Academic Partners */}
            <section className="bg-surface border-b border-grid py-16 lg:py-20">
                <div className="max-w-6xl mx-auto px-8 lg:px-16">
                    <div className="mb-12">
                        <h2 className="font-display font-black text-3xl lg:text-4xl tracking-tighter mb-4">
                            Academic <span className="text-primary">Partners</span>
                        </h2>
                        <p className="font-mono text-sm text-gray-500 max-w-xl">
                            We collaborate with top institutions across UP to bring AI education to students.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {ACADEMIC_PARTNERS.map((partner, index) => (
                            <motion.div
                                key={partner.name}
                                className="bg-white border border-grid p-4 text-center hover:border-primary hover:shadow-md transition-all cursor-pointer group"
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.3, delay: index * 0.05 }}
                                viewport={{ once: true }}
                            >
                                <div className="w-12 h-12 bg-surface mx-auto mb-3 flex items-center justify-center text-2xl group-hover:bg-primary/10 transition-colors">
                                    🎓
                                </div>
                                <h4 className="font-display font-bold text-sm mb-1">{partner.name}</h4>
                                <p className="font-mono text-[10px] text-primary uppercase">{partner.type}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Sponsorship Benefits */}
            <section className="bg-white border-b border-grid py-16 lg:py-20">
                <div className="max-w-6xl mx-auto px-8 lg:px-16">
                    <div className="text-center mb-12">
                        <h2 className="font-display font-black text-3xl lg:text-5xl tracking-tighter mb-4">
                            Why <span className="text-primary">sponsor</span> UPAI?
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {SPONSOR_BENEFITS.map((benefit, index) => (
                            <motion.div
                                key={index}
                                className="border border-grid p-6 hover:border-primary/50 hover:shadow-lg transition-all group"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                                    <span className="text-3xl">{benefit.icon}</span>
                                </div>
                                <h3 className="font-display font-bold text-xl uppercase mb-2">{benefit.title}</h3>
                                <p className="font-mono text-sm text-gray-500 leading-relaxed">{benefit.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials from Sponsors */}
            <section className="bg-surface border-b border-grid py-16 lg:py-20">
                <div className="max-w-4xl mx-auto px-8 lg:px-16">
                    <div className="text-center mb-12">
                        <p className="font-mono text-xs uppercase tracking-widest text-gray-400 mb-2">Partner Experiences</p>
                        <h2 className="font-display font-black text-3xl lg:text-4xl tracking-tighter">
                            What our <span className="text-primary">partners</span> say
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {TESTIMONIALS.map((testimonial, index) => (
                            <motion.div
                                key={index}
                                className="bg-white border border-grid p-6 hover:shadow-lg transition-all"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-surface">
                                        <img
                                            src={`https://images.unsplash.com/photo-${testimonial.image}?auto=format&fit=crop&w=100&q=80`}
                                            alt={testimonial.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div>
                                        <h3 className="font-display font-bold">{testimonial.name}</h3>
                                        <p className="font-mono text-xs text-gray-500">{testimonial.role}</p>
                                        <p className="font-mono text-xs text-primary">{testimonial.company}</p>
                                    </div>
                                </div>
                                <p className="font-mono text-sm text-gray-600 leading-relaxed">&ldquo;{testimonial.quote}&rdquo;</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Become a Sponsor CTA */}
            <section id="become-sponsor" className="bg-black text-white">
                <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[400px]">
                    <div className="p-10 lg:p-16 flex flex-col justify-center border-r border-gray-800">
                        <h2 className="font-display font-black text-4xl lg:text-5xl tracking-tighter mb-4 text-white">
                            Interested in partnering?
                        </h2>
                        <p className="font-mono text-sm text-gray-400 max-w-md leading-relaxed mb-8">
                            Whether you&apos;re a company looking to sponsor, an institution seeking collaboration, or an organization wanting to support AI education — we&apos;d love to hear from you.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <button className="bg-primary text-white px-6 py-4 font-display font-bold uppercase tracking-wide hover:bg-white hover:text-black transition-colors">
                                Download Sponsorship Deck
                            </button>
                            <button className="border border-gray-600 text-white px-6 py-4 font-display font-bold uppercase tracking-wide hover:bg-white hover:text-black transition-colors">
                                Contact Us
                            </button>
                        </div>
                    </div>

                    <div className="p-10 lg:p-16 flex items-center justify-center relative">
                        <div className="text-center">
                            <div className="flex flex-wrap justify-center gap-4 mb-6">
                                {['🏆', '💼', '🎯', '🚀', '💡', '🤝'].map((emoji, i) => (
                                    <motion.div
                                        key={i}
                                        className="w-16 h-16 bg-gray-800 flex items-center justify-center text-2xl"
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: i * 0.1 }}
                                        viewport={{ once: true }}
                                    >
                                        {emoji}
                                    </motion.div>
                                ))}
                            </div>
                            <p className="font-mono text-sm text-gray-500">Join 25+ partners supporting UPAI</p>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
