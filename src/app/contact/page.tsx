'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Footer from '@/components/Footer';
import Link from 'next/link';

import { supabase } from '@/lib/supabase';

// Interest options for the dropdown
const INTEREST_OPTIONS = [
    'General Inquiry',
    'Partnership Opportunity',
    'Sponsorship',
    'Speaking Engagement',
    'Technical Support',
    'Media Inquiry',
    'Career Opportunity',
    'Other',
];

export default function ContactPage() {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        organization: '',
        role: '',
        interest: '',
        message: '',
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Robust validation to prevent null/empty entries for required fields
        const requiredFields = ['firstName', 'lastName', 'email', 'interest'];
        const missingFields = requiredFields.filter(field => !formData[field as keyof typeof formData]?.trim());

        if (missingFields.length > 0) {
            alert(`Please fill in all required fields: ${missingFields.join(', ')}`);
            return;
        }

        setIsSubmitting(true);
        setSubmitStatus('idle');

        try {
            const { error } = await supabase
                .from('contact_submissions')
                .insert([
                    {
                        first_name: formData.firstName.trim(),
                        last_name: formData.lastName.trim(),
                        email: formData.email.trim(),
                        phone: formData.phone.trim() || null,
                        organization: formData.organization.trim() || null,
                        role: formData.role.trim() || null,
                        interest: formData.interest,
                        message: formData.message.trim() || null,
                    },
                ]);

            if (error) throw error;

            setSubmitStatus('success');
            setFormData({
                firstName: '',
                lastName: '',
                email: '',
                phone: '',
                organization: '',
                role: '',
                interest: '',
                message: '',
            });
            alert('Thank you for reaching out! We\'ll get back to you soon.');
        } catch (error) {
            console.error('Error submitting form:', error);
            setSubmitStatus('error');
            alert('Something went wrong. Please try again later.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <main className="min-h-screen pt-20 bg-white">
            {/* Hero Section */}
            <section className="bg-white border-b border-grid">
                <div className="max-w-6xl mx-auto px-8 lg:px-16 py-12 lg:py-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center"
                    >
                        <h1 className="font-display font-black text-4xl lg:text-5xl tracking-tighter mb-4">
                            How would you like to contact <span className="text-primary">UPAI</span>?
                        </h1>
                        <p className="font-mono text-sm text-gray-500 max-w-xl mx-auto">
                            We&apos;d love to hear from you. Reach out for partnerships, questions, or just to say hello.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Main Content - Form & Contact Info */}
            <section className="bg-surface border-b border-grid">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                        {/* Left Side - Contact Form */}
                        <div className="bg-white border-r border-grid p-8 lg:p-12">
                            <h2 className="font-display font-bold text-2xl mb-2">Request a callback</h2>
                            <p className="font-mono text-sm text-gray-500 mb-8">
                                Give us some info so the right person can get back to you.
                            </p>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Name Row */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <input
                                            type="text"
                                            name="firstName"
                                            placeholder="First name"
                                            value={formData.firstName}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 border border-grid bg-white font-mono text-sm focus:outline-none focus:border-primary transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <input
                                            type="text"
                                            name="lastName"
                                            placeholder="Last name"
                                            value={formData.lastName}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 border border-grid bg-white font-mono text-sm focus:outline-none focus:border-primary transition-colors"
                                        />
                                    </div>
                                </div>

                                {/* Role & Email Row */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <input
                                            type="text"
                                            name="role"
                                            placeholder="Your Role / Title"
                                            value={formData.role}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 border border-grid bg-white font-mono text-sm focus:outline-none focus:border-primary transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <input
                                            type="email"
                                            name="email"
                                            placeholder="Email address"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 border border-grid bg-white font-mono text-sm focus:outline-none focus:border-primary transition-colors"
                                        />
                                    </div>
                                </div>

                                {/* Organization & Phone Row */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <input
                                            type="text"
                                            name="organization"
                                            placeholder="Organization / College"
                                            value={formData.organization}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 border border-grid bg-white font-mono text-sm focus:outline-none focus:border-primary transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <input
                                            type="tel"
                                            name="phone"
                                            placeholder="Phone number"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 border border-grid bg-white font-mono text-sm focus:outline-none focus:border-primary transition-colors"
                                        />
                                    </div>
                                </div>

                                {/* Interest Row */}
                                <div className="grid grid-cols-1 gap-4">
                                    <div>
                                        <select
                                            name="interest"
                                            value={formData.interest}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 border border-grid bg-white font-mono text-sm focus:outline-none focus:border-primary transition-colors text-gray-500"
                                        >
                                            <option value="">I&apos;m interested in...</option>
                                            {INTEREST_OPTIONS.map((interest) => (
                                                <option key={interest} value={interest}>{interest}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                {/* Message */}
                                <div>
                                    <textarea
                                        name="message"
                                        placeholder="Questions / Comments"
                                        value={formData.message}
                                        onChange={handleChange}
                                        rows={4}
                                        className="w-full px-4 py-3 border border-grid bg-white font-mono text-sm focus:outline-none focus:border-primary transition-colors resize-none"
                                    />
                                </div>

                                {/* Privacy Note */}
                                <p className="font-mono text-xs text-gray-400">
                                    We value your privacy. To learn more, visit our{' '}
                                    <a href="#" className="text-primary hover:underline">Privacy Statement</a>.
                                </p>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full bg-primary text-white py-4 font-display font-bold uppercase tracking-wide hover:bg-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isSubmitting ? 'Submitting...' : 'Contact Me'}
                                </button>
                            </form>
                        </div>

                        {/* Right Side - Contact Info */}
                        <div className="p-8 lg:p-12 space-y-10">
                            {/* WhatsApp Section */}
                            <div>
                                <h3 className="font-display font-bold text-xl mb-4">WhatsApp us!</h3>
                                <a
                                    href="https://wa.me/8081249309"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 bg-green-500 text-white px-6 py-3 font-display font-bold uppercase tracking-wide hover:bg-green-600 transition-colors"
                                >
                                    <span>💬</span> Chat on WhatsApp
                                </a>
                                <p className="font-mono text-xs text-gray-500 mt-3">
                                    By clicking the above button, you consent to receive messages from UPAI. You can unsubscribe at any time via WhatsApp.
                                </p>
                            </div>

                            {/* Call Section */}
                            <div>
                                <h3 className="font-display font-bold text-xl mb-4">Give us a call.</h3>
                                <p className="font-display font-black text-3xl text-black mb-4">+91 8081249309</p>
                                <div className="space-y-2">
                                    <a href="#" className="block font-mono text-sm text-primary hover:underline">
                                        Get community support →
                                    </a>
                                    <Link href="/chapter" className="block font-mono text-sm text-primary hover:underline">
                                        Find your local chapter →
                                    </Link>
                                    <Link href="/contributors" className="block font-mono text-sm text-primary hover:underline">
                                        Become a partner →
                                    </Link>
                                </div>
                            </div>

                            {/* Email Section */}
                            <div>
                                <h3 className="font-display font-bold text-xl mb-4">Email us at:</h3>
                                <div className="space-y-3">
                                    <div>
                                        <span className="font-mono text-sm text-gray-500">For all queries:</span>{' '}
                                        <a href="mailto:connect@upai.space" className="font-mono text-sm text-primary hover:underline">
                                            connect@upai.space
                                        </a>
                                    </div>
                                </div>
                            </div>

                            {/* Social Links */}
                            <div>
                                <h3 className="font-display font-bold text-xl mb-4">Follow us</h3>
                                <div className="flex gap-4">
                                    {[
                                        { icon: '💬', label: 'Discord', href: 'https://discord.gg/tGANfGfq' },
                                        { icon: '📷', label: 'Instagram', href: 'https://www.instagram.com/upai.space/' },
                                        { icon: '💼', label: 'LinkedIn', href: 'https://www.linkedin.com/company/upaispace/' },
                                    ].map((social) => (
                                        <a
                                            key={social.label}
                                            href={social.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-12 h-12 bg-white border border-grid flex items-center justify-center text-xl hover:border-primary hover:bg-surface transition-colors"
                                            title={social.label}
                                        >
                                            {social.icon}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Office Location */}
            <section className="bg-white border-b border-grid py-16">
                <div className="max-w-6xl mx-auto px-8 lg:px-16">
                    <h2 className="font-display font-black text-3xl lg:text-4xl tracking-tighter mb-8 text-center">
                        Our <span className="text-primary">Office</span>
                    </h2>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="bg-surface border border-grid p-8">
                            <h3 className="font-display font-bold text-xl mb-4">UPAI Headquarters</h3>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed mb-4">
                                somewhere in Lucknow<br />
                                Uttar Pradesh<br />
                                India
                            </p>
                            <div className="space-y-2">
                                <p className="font-mono text-sm">
                                    <span className="text-gray-500">Hours:</span> Mon - Fri, 10:00 AM - 6:00 PM IST
                                </p>
                                <p className="font-mono text-sm">
                                    <span className="text-gray-500">Phone:</span> +91 98765 43210
                                </p>
                            </div>
                        </div>

                        {/* Map placeholder */}
                        <div className="bg-gray-200 border border-grid min-h-[250px] flex items-center justify-center">
                            <div className="text-center">
                                <span className="text-5xl block mb-2">📍</span>
                                <p className="font-mono text-sm text-gray-500">Map Location</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
