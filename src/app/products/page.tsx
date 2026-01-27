'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Footer from '@/components/Footer';
import Link from 'next/link';

// Products data
const PRODUCTS = [
    { name: 'UPAI Learn', icon: '📚', description: 'AI/ML learning platform', color: 'bg-blue-100' },
    { name: 'UPAI Labs', icon: '🧪', description: 'Hands-on project workspace', color: 'bg-purple-100' },
    { name: 'UPAI Careers', icon: '💼', description: 'Jobs & internship portal', color: 'bg-green-100' },
    { name: 'UPAI Community', icon: '👥', description: 'Discussion forums', color: 'bg-yellow-100' },
    { name: 'UPAI Certify', icon: '🏆', description: 'Certification programs', color: 'bg-orange-100' },
    { name: 'UPAI Mentor', icon: '🎯', description: '1-on-1 mentorship', color: 'bg-pink-100' },
    { name: 'UPAI Events', icon: '📅', description: 'Hackathons & workshops', color: 'bg-indigo-100' },
    { name: 'UPAI Research', icon: '🔬', description: 'Research publications', color: 'bg-teal-100' },
    { name: 'UPAI API', icon: '⚡', description: 'Developer APIs', color: 'bg-red-100' },
    { name: 'UPAI Resources', icon: '📦', description: 'Free learning materials', color: 'bg-cyan-100' },
];

// Featured products with more details
const FEATURED_PRODUCTS = [
    {
        name: 'Ticket Management System',
        tagline: 'Seamless event ticketing & attendee management',
        description: 'A comprehensive ticketing platform designed for tech events, hackathons, and community meetups. Handle registrations, check-ins, and attendee analytics all in one place.',
        features: ['QR check-ins', 'Real-time analytics', 'Custom branding', 'Payment integration'],
        icon: '🎫',
        image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=300&fit=crop',
        comingSoon: true,
    },
    {
        name: 'Credify',
        tagline: 'Verify credentials & achievements instantly',
        description: 'Blockchain-powered credential verification system for certificates, badges, and achievements. Issue tamper-proof credentials that employers and institutions can verify instantly.',
        features: ['Blockchain verified', 'One-click sharing', 'Employer portal', 'Badge system'],
        icon: '✅',
        image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=300&fit=crop',
        comingSoon: true,
    },
    {
        name: 'DevCircle',
        tagline: 'Connect, collaborate & grow with developers',
        description: 'A vibrant community platform for developers to share projects, find collaborators, and get feedback. Join circles based on your interests and skill level.',
        features: ['Project showcase', 'Code reviews', 'Mentorship matching', 'Discussion forums'],
        icon: '👨‍💻',
        image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop',
        comingSoon: true,
    },
    {
        name: 'JudgeBoard',
        tagline: 'Streamlined hackathon judging platform',
        description: 'Purpose-built judging system for hackathons and competitions. Assign judges, manage scoring criteria, and generate winner reports with ease.',
        features: ['Custom rubrics', 'Live scoring', 'Judge assignment', 'Winner analytics'],
        icon: '⚖️',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop',
        comingSoon: true,
    },
];

// FAQ data
const FAQS = [
    {
        question: 'What is UPAI?',
        answer: 'UPAI is an outcome-driven AI and technology ecosystem focused on practical learning, hackathons, and self-built digital products for students and early-career builders.',
    },
    {
        question: 'Is UPAI an edtech or a community?',
        answer: 'UPAI is a hybrid ecosystem combining edtech, hackathons, community programs, and product-based innovation.',
    },
    {
        question: 'Who can join UPAI programs?',
        answer: 'Students, developers, and tech enthusiasts from engineering, AI, and related fields—especially from Tier-2 and Tier-3 cities.',
    },
    {
        question: 'What makes UPAI hackathons different?',
        answer: 'We focus on original ideas, real-world execution, and deployable solutions—not copy-paste projects.',
    },
    {
        question: 'Does UPAI provide certificates?',
        answer: 'Yes, we issue secure, credential-based digital certificates through our self-built system.',
    },
    {
        question: 'Does UPAI build its own products?',
        answer: 'Yes. All UPAI platforms (ticketing, certificates, check-in) are Made in India and self-developed.',
    },
    {
        question: 'Is user data safe with UPAI?',
        answer: 'Absolutely. We follow a strict data ownership and zero third-party sharing policy.',
    },
    {
        question: 'How can organizations collaborate with UPAI?',
        answer: 'Colleges, companies, and communities can collaborate on events, hackathons, and product usage.',
    },
];

// FAQ Item Component
function FAQItem({ faq, isOpen, onClick }: { faq: typeof FAQS[0]; isOpen: boolean; onClick: () => void }) {
    return (
        <div className="border-b border-grid">
            <button
                onClick={onClick}
                className="w-full py-6 flex items-center justify-between text-left group"
            >
                <h3 className="font-display font-bold text-lg lg:text-xl group-hover:text-primary transition-colors">
                    {faq.question}
                </h3>
                <span className={`text-2xl text-primary transition-transform ${isOpen ? 'rotate-45' : ''}`}>
                    +
                </span>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                    >
                        <p className="font-mono text-sm text-gray-600 leading-relaxed pb-6">
                            {faq.answer}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default function ProductsPage() {
    const [openFAQ, setOpenFAQ] = useState<number | null>(0);

    return (
        <main className="min-h-screen pt-20 bg-white">
            {/* Hero Section */}
            <section className="bg-white border-b border-grid">
                <div className="max-w-6xl mx-auto px-8 lg:px-16 py-16 lg:py-24 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="font-display font-black text-4xl lg:text-6xl tracking-tighter mb-6">
                            All UPAI products. <span className="text-primary">One integrated platform.</span>
                        </h1>
                        <p className="font-mono text-sm lg:text-base text-gray-500 max-w-2xl mx-auto leading-relaxed">
                            Every solution in your AI learning journey works together on one platform, so it&apos;s easier for students, educators, and professionals to work together, too. Click the icons below to learn more.
                        </p>
                        {/* <p className="font-mono text-sm lg:text-base text-gray-400 max-w-2xl mx-auto leading-relaxed mt-4">
                            <span className="text-primary font-semibold">Ticket management system, Credify, DevCircle, JudgeBoard</span> and more products coming soon!
                        </p> */}
                    </motion.div>
                </div>
            </section>

            {/* Products Grid */}
            <section className="bg-surface border-b border-grid py-16">
                <div className="max-w-5xl mx-auto px-8 lg:px-16">
                    <div className="flex flex-wrap justify-center gap-6 lg:gap-8">
                        {PRODUCTS.map((product, index) => (
                            <motion.div
                                key={product.name}
                                className="flex flex-col items-center group cursor-pointer"
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.3, delay: index * 0.05 }}
                                viewport={{ once: true }}
                                whileHover={{ y: -5 }}
                            >
                                <div className={`w-16 h-16 lg:w-20 lg:h-20 ${product.color} rounded-full flex items-center justify-center text-3xl lg:text-4xl shadow-md group-hover:shadow-lg group-hover:ring-2 group-hover:ring-primary transition-all`}>
                                    {product.icon}
                                </div>
                                <h3 className="font-display font-bold text-sm mt-3 text-center group-hover:text-primary transition-colors">
                                    {product.name.replace('UPAI ', '')}
                                </h3>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            {FEATURED_PRODUCTS.map((product, index) => (
                <section key={product.name} className={`border-b border-grid ${index % 2 === 1 ? 'bg-surface' : 'bg-white'}`}>
                    <div className={`grid grid-cols-1 lg:grid-cols-2 min-h-[500px] ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                        {/* Image Side */}
                        <div className={`bg-gray-100 p-8 lg:p-12 flex items-center justify-center relative overflow-hidden ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                            <motion.div
                                className="relative w-full max-w-md"
                                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5 }}
                                viewport={{ once: true }}
                            >
                                {/* Product Mockup */}
                                <div className="bg-white rounded-lg shadow-2xl p-4 border border-grid">
                                    <div className="flex items-center gap-2 mb-4 pb-3 border-b border-grid">
                                        <div className="w-3 h-3 bg-red-400 rounded-full" />
                                        <div className="w-3 h-3 bg-yellow-400 rounded-full" />
                                        <div className="w-3 h-3 bg-green-400 rounded-full" />
                                        <span className="ml-2 font-mono text-xs text-gray-400">{product.name}</span>
                                    </div>
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-48 object-cover rounded"
                                    />
                                </div>

                                {/* Floating badge */}
                                <div className="absolute -top-4 -right-4 w-16 h-16 bg-primary rounded-full flex items-center justify-center text-3xl shadow-lg">
                                    {product.icon}
                                </div>
                            </motion.div>
                        </div>

                        {/* Content Side */}
                        <div className={`p-10 lg:p-16 flex flex-col justify-center ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                                viewport={{ once: true }}
                            >
                                {'comingSoon' in product && product.comingSoon && (
                                    <span className="inline-block bg-primary/10 text-primary px-3 py-1 font-mono text-xs uppercase tracking-wider mb-3 rounded-full border border-primary/20">
                                        🚀 Coming Soon
                                    </span>
                                )}
                                <h2 className="font-display font-black text-3xl lg:text-4xl tracking-tighter mb-4">
                                    {product.tagline}
                                </h2>
                                <p className="font-mono text-sm text-gray-600 leading-relaxed mb-6">
                                    {product.description}
                                </p>

                                {/* Features list */}
                                <div className="flex flex-wrap gap-3 mb-8">
                                    {product.features.map((feature, i) => (
                                        <span key={i} className="bg-surface border border-grid px-3 py-1 font-mono text-xs uppercase">
                                            {feature}
                                        </span>
                                    ))}
                                </div>

                                <button className="bg-primary text-white px-6 py-3 font-display font-bold uppercase tracking-wide hover:bg-black transition-colors inline-flex items-center gap-2">
                                    Book Demo <span>→</span>
                                </button>
                            </motion.div>
                        </div>
                    </div>
                </section>
            ))}

            {/* FAQ Section */}
            <section className="bg-white border-b border-grid py-16 lg:py-20">
                <div className="max-w-4xl mx-auto px-8 lg:px-16">
                    <div className="text-center mb-12">
                        <h2 className="font-display font-black text-3xl lg:text-5xl tracking-tighter">
                            Frequently asked <span className="text-primary">questions</span>
                        </h2>
                    </div>

                    <div>
                        {FAQS.map((faq, index) => (
                            <FAQItem
                                key={index}
                                faq={faq}
                                isOpen={openFAQ === index}
                                onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                            />
                        ))}
                    </div>

                    <div className="mt-8 text-center">
                        <Link href="/about" className="font-mono text-sm text-primary hover:underline">
                            See more FAQs →
                        </Link>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-black text-white">
                <div className="max-w-6xl mx-auto px-8 lg:px-16 py-16 lg:py-20 text-center">
                    <h2 className="font-display font-black text-3xl lg:text-5xl tracking-tighter mb-4 text-white">
                        Learn how UPAI delivers <span className="text-primary">success</span> for any student, in any field.
                    </h2>
                    <p className="font-mono text-sm text-gray-400 max-w-xl mx-auto mb-8">
                        Join thousands of students and professionals who are building their AI careers with UPAI.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <button className="bg-primary text-white px-6 py-4 font-display font-bold uppercase tracking-wide hover:bg-white hover:text-black transition-colors">
                            Get Started Free
                        </button>
                        <Link
                            href="/contributors"
                            className="border border-gray-600 text-white px-6 py-4 font-display font-bold uppercase tracking-wide hover:bg-white hover:text-black transition-colors"
                        >
                            Partner With Us
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
