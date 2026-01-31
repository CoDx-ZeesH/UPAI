'use client';

'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';

// Chapter/City data
const CHAPTERS = [
    { name: 'Lucknow', emoji: '🏛️', members: 150, status: 'coming-soon' },
    { name: 'Kanpur', emoji: '🏭', members: 385, status: 'active' },
    { name: 'Varanasi', emoji: '🕉️', members: 120, status: 'coming-soon' },
    { name: 'Noida', emoji: '🏢', members: 200, status: 'coming-soon' },
    { name: 'Prayagraj', emoji: '🌊', members: 65, status: 'coming-soon' },
    { name: 'Agra', emoji: '🕌', members: 45, status: 'coming-soon' },
    { name: 'Ghaziabad', emoji: '🌆', members: 90, status: 'coming-soon' },
    { name: 'Meerut', emoji: '🎓', members: 55, status: 'coming-soon' },
    { name: 'Bareilly', emoji: '🌳', members: 30, status: 'coming-soon' },
];

// Features of chapters
const FEATURES = [
    {
        icon: '📅',
        title: 'Regular Events',
        description: 'From monthly meetups to annual AI conferences, and from hands-on workshops to hackathons, there\'s always an event to look forward to.',
    },
    {
        icon: '🤝',
        title: 'Volunteer Engagement',
        description: 'Our chapters thrive through the dedication of volunteers who manage events, lead initiatives, and support operations at the local level.',
    },
    {
        icon: '🌐',
        title: 'Networking Opportunities',
        description: 'Each community gathering is an opportunity to meet like-minded individuals, grow your connections, and share experiences in a collaborative environment.',
    },
    {
        icon: '🚀',
        title: 'Project Collaboration',
        description: 'Work alongside peers to build and contribute to AI projects. Our chapters provide a platform to initiate projects and collaborate on technology.',
    },
];

export default function ChapterPage() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        city: '',
        email: '',
        vision: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Robust validation to prevent null/empty entries
        if (!formData.name.trim() || !formData.city.trim() || !formData.email.trim() || !formData.vision.trim()) {
            alert('Please fill in all required fields.');
            return;
        }

        setIsSubmitting(true);

        try {
            const { error } = await supabase
                .from('chapter_applications')
                .insert([
                    {
                        full_name: formData.name.trim(),
                        city: formData.city.trim(),
                        email: formData.email.trim(),
                        vision: formData.vision.trim(),
                    },
                ]);

            if (error) throw error;

            alert('Application submitted successfully!');
            setFormData({ name: '', city: '', email: '', vision: '' });
            setIsModalOpen(false);
        } catch (error) {
            console.error('Error submitting application:', error);
            alert('Something went wrong. Please try again later.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <main className="min-h-screen pt-20">
            {/* Hero Section */}
            <section className="bg-white border-b border-grid overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[500px]">
                    {/* Left Content */}
                    <div className="border-r border-grid p-10 lg:p-16 flex flex-col justify-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <h1 className="font-display font-black text-[10vw] lg:text-[90px] leading-[0.85] tracking-tighter uppercase mb-4">
                                <span className="text-black">UPAI</span> <br />
                                <span className="text-primary">Chapters</span>
                            </h1>
                            <p className="font-mono text-sm lg:text-base text-gray-500 max-w-md leading-relaxed mb-8">
                                Join a vibrant community of AI enthusiasts right in your city. Become a part of UPAI&apos;s city chapters across Uttar Pradesh.
                            </p>
                            <Link
                                href="#chapters"
                                className="inline-flex items-center gap-2 bg-primary text-white px-6 py-4 font-display font-bold uppercase tracking-wide hover:bg-black transition-colors"
                            >
                                Explore Chapters
                                <span>→</span>
                            </Link>
                        </motion.div>
                    </div>

                    {/* Right Visual - City Skyline Representation */}
                    <div className="bg-surface p-8 lg:p-12 flex items-center justify-center relative overflow-hidden">
                        <div className="relative w-full h-full min-h-[300px] flex items-end justify-center">
                            {/* Decorative Arc */}
                            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] border-t-4 border-primary/30 rounded-t-full" />
                            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[350px] h-[175px] border-t-4 border-primary/20 rounded-t-full" />

                            {/* City Buildings Representation */}
                            <div className="relative z-10 flex items-end justify-center gap-2 pb-4">
                                <motion.div
                                    className="w-8 h-24 bg-primary/80"
                                    initial={{ height: 0 }}
                                    animate={{ height: 96 }}
                                    transition={{ duration: 0.5, delay: 0.1 }}
                                />
                                <motion.div
                                    className="w-10 h-32 bg-primary"
                                    initial={{ height: 0 }}
                                    animate={{ height: 128 }}
                                    transition={{ duration: 0.5, delay: 0.2 }}
                                />
                                <motion.div
                                    className="w-6 h-20 bg-primary/60"
                                    initial={{ height: 0 }}
                                    animate={{ height: 80 }}
                                    transition={{ duration: 0.5, delay: 0.3 }}
                                />
                                <motion.div
                                    className="w-12 h-40 bg-primary"
                                    initial={{ height: 0 }}
                                    animate={{ height: 160 }}
                                    transition={{ duration: 0.5, delay: 0.4 }}
                                />
                                <motion.div
                                    className="w-8 h-28 bg-primary/70"
                                    initial={{ height: 0 }}
                                    animate={{ height: 112 }}
                                    transition={{ duration: 0.5, delay: 0.5 }}
                                />
                                <motion.div
                                    className="w-10 h-36 bg-primary/90"
                                    initial={{ height: 0 }}
                                    animate={{ height: 144 }}
                                    transition={{ duration: 0.5, delay: 0.6 }}
                                />
                                <motion.div
                                    className="w-6 h-16 bg-primary/50"
                                    initial={{ height: 0 }}
                                    animate={{ height: 64 }}
                                    transition={{ duration: 0.5, delay: 0.7 }}
                                />
                            </div>

                            {/* Location Markers */}
                            <motion.div
                                className="absolute top-1/4 left-1/4 w-4 h-4 bg-primary rounded-full"
                                initial={{ scale: 0 }}
                                animate={{ scale: [0, 1.2, 1] }}
                                transition={{ duration: 0.5, delay: 0.8 }}
                            />
                            <motion.div
                                className="absolute top-1/3 right-1/4 w-4 h-4 bg-primary rounded-full"
                                initial={{ scale: 0 }}
                                animate={{ scale: [0, 1.2, 1] }}
                                transition={{ duration: 0.5, delay: 1 }}
                            />
                            <motion.div
                                className="absolute top-1/2 left-1/3 w-4 h-4 bg-primary rounded-full"
                                initial={{ scale: 0 }}
                                animate={{ scale: [0, 1.2, 1] }}
                                transition={{ duration: 0.5, delay: 1.2 }}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* What Happens in Chapters Section */}
            <section className="bg-white border-b border-grid">
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] border-b border-grid">
                    <div className="p-10 lg:p-12 border-r border-grid">
                        <h2 className="font-display font-black text-3xl lg:text-5xl tracking-tighter">
                            What happens in <span className="text-primary">UPAI Chapters</span>
                        </h2>
                    </div>
                    <div className="p-6 lg:p-12 flex items-center justify-center bg-surface">
                        <div className="border border-grid bg-white px-4 py-2">
                            <span className="font-mono text-xs uppercase tracking-widest font-bold">🏛️ CHAPTERS</span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                    {FEATURES.map((feature, index) => (
                        <motion.div
                            key={index}
                            className="border-r border-b border-grid p-8 flex flex-col group hover:bg-surface transition-colors"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                                <span className="text-2xl">{feature.icon}</span>
                            </div>
                            <h3 className="font-display text-lg font-bold uppercase mb-3">{feature.title}</h3>
                            <p className="font-mono text-sm text-gray-500 leading-relaxed">{feature.description}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Chapters Grid Section */}
            <section id="chapters" className="bg-white border-b border-grid">
                <div className="p-10 lg:p-16 border-b border-grid">
                    <h2 className="font-display font-black text-3xl lg:text-5xl tracking-tighter">
                        UPAI Chapters <span className="text-primary">near you</span>
                    </h2>
                    <p className="font-mono text-sm text-gray-500 mt-4 max-w-xl">
                        Find your local UPAI chapter and connect with AI enthusiasts in your city. Each chapter hosts regular meetups, workshops, and collaborative projects.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {CHAPTERS.map((chapter, index) => (
                        <Link
                            key={chapter.name}
                            href={chapter.name === 'Kanpur' ? 'https://kanpurai.space' : '/coming-soon'}
                            className="block"
                        >
                            <motion.div
                                className={`border-r border-b border-grid p-8 flex flex-col items-center text-center group cursor-pointer transition-all duration-300 ${chapter.status === 'coming-soon'
                                    ? 'bg-gray-50 opacity-70'
                                    : 'hover:bg-surface hover:shadow-lg'
                                    }`}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.4, delay: index * 0.05 }}
                                viewport={{ once: true }}
                                whileHover={chapter.status === 'active' ? { y: -5 } : {}}
                            >
                                {/* City Icon */}
                                <div className={`w-24 h-24 border-2 ${chapter.status === 'active' ? 'border-primary/30' : 'border-gray-200'} bg-white flex items-center justify-center mb-6 transition-all duration-300 ${chapter.status === 'active' ? 'group-hover:border-primary' : ''}`}>
                                    <span className="text-5xl">{chapter.emoji}</span>
                                </div>

                                {/* City Name */}
                                <h3 className="font-display text-xl font-bold uppercase mb-2">{chapter.name}</h3>

                                {/* Status Badge */}
                                {chapter.status === 'coming-soon' ? (
                                    <span className="font-mono text-xs text-gray-400 uppercase tracking-wider">Coming Soon</span>
                                ) : (
                                    <span className="font-mono text-xs text-primary uppercase tracking-wider">{chapter.members}+ members</span>
                                )}

                                {/* Hover Indicator */}
                                {chapter.status === 'active' && (
                                    <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <span className="font-mono text-xs text-gray-400 uppercase">View Chapter →</span>
                                    </div>
                                )}
                            </motion.div>
                        </Link>
                    ))}

                    {/* Start a Chapter Card */}
                    <motion.div
                        className="border-r border-b border-grid p-8 flex flex-col items-center justify-center text-center bg-primary/5 hover:bg-primary/10 cursor-pointer transition-colors group"
                        onClick={() => setIsModalOpen(true)}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4, delay: CHAPTERS.length * 0.05 }}
                        viewport={{ once: true }}
                    >
                        <div className="w-24 h-24 border-2 border-dashed border-primary/50 bg-white flex items-center justify-center mb-6 group-hover:border-primary transition-colors">
                            <span className="text-4xl text-primary">+</span>
                        </div>
                        <h3 className="font-display text-lg font-bold uppercase mb-2 text-primary">Start a Chapter</h3>
                        <p className="font-mono text-xs text-gray-500">Bring UPAI to your city</p>
                    </motion.div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-black text-white">
                <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[350px]">
                    <div className="p-10 lg:p-16 flex flex-col justify-center border-r border-gray-800">
                        <h2 className="font-display font-black text-4xl lg:text-5xl tracking-tighter mb-4 text-white">
                            Can&apos;t find your city?
                        </h2>
                        <p className="font-mono text-sm text-gray-400 max-w-md leading-relaxed mb-8">
                            We&apos;re always looking to expand. If you&apos;re passionate about AI and want to start a chapter in your city, we&apos;d love to hear from you.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <button onClick={() => setIsModalOpen(true)} className="bg-primary text-white px-6 py-4 font-display font-bold uppercase tracking-wide hover:bg-white hover:text-black transition-colors">
                                Start a Chapter
                            </button>
                            <Link href="/contact" className="border border-gray-600 text-white px-6 py-4 font-display font-bold uppercase tracking-wide hover:bg-white hover:text-black transition-colors">
                                Contact Us
                            </Link>
                        </div>
                    </div>

                    <div className="p-10 lg:p-16 flex items-center justify-center relative">
                        {/* Abstract Visual */}
                        <div className="grid grid-cols-3 gap-4">
                            {[...Array(9)].map((_, i) => (
                                <motion.div
                                    key={i}
                                    className="w-12 h-12 border border-gray-700"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: i % 2 === 0 ? 0.5 : 0.2 }}
                                    transition={{ delay: i * 0.1 }}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <Footer />

            {/* Start Chapter Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="bg-white w-full max-w-lg border border-grid shadow-2xl relative overflow-hidden"
                        >
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="absolute top-4 left-4 text-black hover:text-gray-600 transition-colors text-2xl font-mono z-10"
                            >
                                ✕
                            </button>

                            <div className="p-8">
                                <p className="font-mono text-sm text-gray-500 mb-6">
                                    Fill out this form to apply for starting a UPAI chapter in your city.
                                </p>
                                <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="flex flex-col gap-1">
                                            <label className="font-mono text-[10px] uppercase font-bold text-gray-500">Name</label>
                                            <input
                                                required
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                placeholder="John Doe"
                                                className="border border-grid p-3 font-mono text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all"
                                            />
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            <label className="font-mono text-[10px] uppercase font-bold text-gray-500">City</label>
                                            <input
                                                required
                                                name="city"
                                                value={formData.city}
                                                onChange={handleChange}
                                                placeholder="Your City"
                                                className="border border-grid p-3 font-mono text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all"
                                            />
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-1">
                                        <label className="font-mono text-[10px] uppercase font-bold text-gray-500">Email</label>
                                        <input
                                            required
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="john@example.com"
                                            className="border border-grid p-3 font-mono text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all"
                                        />
                                    </div>

                                    <div className="flex flex-col gap-1">
                                        <label className="font-mono text-[10px] uppercase font-bold text-gray-500">Vision</label>
                                        <textarea
                                            required
                                            name="vision"
                                            value={formData.vision}
                                            onChange={handleChange}
                                            rows={4}
                                            placeholder="Why do you want to start a chapter?"
                                            className="border border-grid p-3 font-mono text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all resize-none"
                                        ></textarea>
                                    </div>

                                    <div className="flex gap-3 mt-2">
                                        <button
                                            type="button"
                                            onClick={() => setIsModalOpen(false)}
                                            className="flex-1 border border-black bg-transparent text-black py-4 font-display font-bold uppercase hover:bg-gray-100 transition-colors"
                                        >
                                            Close
                                        </button>
                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="flex-[2] bg-black text-white py-4 font-display font-bold uppercase hover:bg-primary transition-colors flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            {isSubmitting ? 'Submitting...' : 'Submit Application'}
                                            {!isSubmitting && <span className="group-hover:translate-x-1 transition-transform">→</span>}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </main>
    );
}
