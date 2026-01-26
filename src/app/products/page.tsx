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
        name: 'UPAI Learn',
        tagline: 'Master AI with structured learning paths',
        description: 'UPAI Learn provides comprehensive AI/ML courses designed for students and professionals. From Python basics to advanced deep learning, our curriculum is crafted by industry experts and academics.',
        features: ['50+ courses', 'Video lectures', 'Hands-on projects', 'Certificates'],
        icon: '📚',
        image: '1516321318423-f06f85e504b3',
    },
    {
        name: 'UPAI Labs',
        tagline: 'Build, customize and scale fast with no-code tools',
        description: 'UPAI Labs makes it easy to innovate fast with AI. Build and customize your models, experiments, and projects with our low-code and no-code tools — all on our secure, collaborative platform.',
        features: ['GPU access', 'Pre-built templates', 'Collaboration tools', 'Version control'],
        icon: '🧪',
        image: '1551434678-e076c223a692',
    },
    {
        name: 'UPAI Careers',
        tagline: 'Connect with top AI companies',
        description: 'Our careers platform connects talented AI enthusiasts with leading companies. Find internships, full-time roles, and freelance opportunities matched to your skills.',
        features: ['Job matching', 'Resume builder', 'Interview prep', 'Company insights'],
        icon: '💼',
        image: '1521737711867-e3b97375f902',
    },
];

// FAQ data
const FAQS = [
    {
        question: 'What is UPAI?',
        answer: 'UPAI is a community-driven platform focused on democratizing AI education across Uttar Pradesh. We provide learning resources, hands-on labs, career opportunities, and community support for aspiring AI professionals.',
    },
    {
        question: 'What is UPAI Learn?',
        answer: 'UPAI Learn is our flagship learning platform offering 50+ courses in AI, machine learning, data science, and related fields. Courses include video lectures, hands-on projects, quizzes, and certificates upon completion.',
    },
    {
        question: 'How do I access UPAI Labs?',
        answer: 'UPAI Labs is available to all registered members. Simply create an account, complete your profile, and you\'ll get access to our cloud-based lab environment with GPU resources for your experiments.',
    },
    {
        question: 'Is UPAI free to use?',
        answer: 'UPAI offers both free and premium tiers. Basic access including community forums, select courses, and events is completely free. Premium features like advanced labs, 1-on-1 mentorship, and certification programs are available through our membership plans.',
    },
    {
        question: 'How can companies partner with UPAI?',
        answer: 'Companies can partner with UPAI through sponsorship, recruitment partnerships, or educational collaborations. Visit our Contributors page or contact us directly to learn more about partnership opportunities.',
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
                                        src={`https://images.unsplash.com/photo-${product.image}?auto=format&fit=crop&w=400&q=80`}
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
                                    View Capabilities <span>→</span>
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
