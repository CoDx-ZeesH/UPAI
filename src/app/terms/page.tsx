'use client';

import { motion } from 'framer-motion';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function TermsPage() {
    return (
        <main className="min-h-screen pt-20 bg-white">
            {/* Hero Section */}
            <section className="bg-white border-b border-grid">
                <div className="max-w-4xl mx-auto px-8 lg:px-16 py-12 lg:py-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="font-display font-black text-4xl lg:text-6xl tracking-tighter mb-4">
                            Terms of <span className="text-primary">Service</span>
                        </h1>
                        <p className="font-mono text-sm text-gray-500">
                            Effective Date: December 18, 2025
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Content Section */}
            <section className="bg-white border-b border-grid">
                <div className="max-w-4xl mx-auto px-8 lg:px-16 py-12 lg:py-16">
                    <div className="prose prose-lg max-w-none">

                        {/* Introduction */}
                        <div className="mb-12 bg-surface border border-grid p-6">
                            <p className="font-mono text-sm text-gray-600 leading-relaxed">
                                Welcome to upai.space (&quot;UPAI&quot;, &quot;we&quot;, &quot;our&quot;, &quot;us&quot;).
                                By accessing or using our website, community platforms, events, or services, you agree to comply with and be bound by these Terms of Service. If you do not agree, please do not use our services.
                            </p>
                        </div>

                        {/* Section 1 */}
                        <div className="mb-12">
                            <h2 className="font-display font-bold text-2xl mb-4">1. About UPAI</h2>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed mb-4">
                                upai.space is a community-driven initiative focused on Artificial Intelligence, Machine Learning, Generative AI, innovation, and student-led learning. We organize events, workshops, meetups, learning resources, and collaborative projects.
                            </p>
                            <p className="font-mono text-sm text-primary font-bold">
                                UPAI is not a formal educational institution and does not guarantee jobs, certifications, or placements unless explicitly stated.
                            </p>
                        </div>

                        {/* Section 2 */}
                        <div className="mb-12">
                            <h2 className="font-display font-bold text-2xl mb-4">2. Eligibility</h2>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed mb-4">
                                To use UPAI services, you must:
                            </p>
                            <ul className="list-disc list-inside font-mono text-sm text-gray-600 space-y-1 mb-4">
                                <li>Be at least 13 years old</li>
                                <li>Provide accurate and truthful information when required</li>
                                <li>Agree to follow all applicable laws and community guidelines</li>
                            </ul>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed">
                                If you are under 18, participation should be done with parental or guardian consent where applicable.
                            </p>
                        </div>

                        {/* Section 3 */}
                        <div className="mb-12">
                            <h2 className="font-display font-bold text-2xl mb-4">3. Community Conduct & Acceptable Use</h2>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed mb-4">
                                By joining UPAI, you agree not to:
                            </p>
                            <ul className="list-disc list-inside font-mono text-sm text-gray-600 space-y-1 mb-4">
                                <li>Engage in harassment, abuse, discrimination, or hate speech</li>
                                <li>Share misleading, harmful, illegal, or plagiarized content</li>
                                <li>Promote scams, spam, or unauthorized commercial activity</li>
                                <li>Violate intellectual property rights</li>
                                <li>Disrupt events, discussions, or community activities</li>
                            </ul>
                            <p className="font-mono text-sm text-primary font-bold">
                                UPAI reserves the right to remove content, restrict access, or ban users who violate these rules without prior notice.
                            </p>
                        </div>

                        {/* Section 4 */}
                        <div className="mb-12">
                            <h2 className="font-display font-bold text-2xl mb-4">4. Events, Workshops & Programs</h2>
                            <ul className="list-disc list-inside font-mono text-sm text-gray-600 space-y-1 mb-4">
                                <li>Event schedules, speakers, and formats may change without notice</li>
                                <li>Participation in events may require prior registration</li>
                                <li>Some events may be paid, while others are free</li>
                                <li>Refunds (if applicable) will follow the event-specific policy shared at registration</li>
                            </ul>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed">
                                UPAI is not responsible for personal loss, injury, or damage during physical or virtual events.
                            </p>
                        </div>

                        {/* Section 5 */}
                        <div className="mb-12">
                            <h2 className="font-display font-bold text-2xl mb-4">5. Intellectual Property</h2>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed mb-4">
                                All content on upai.space, including:
                            </p>
                            <ul className="list-disc list-inside font-mono text-sm text-gray-600 space-y-1 mb-4">
                                <li>Logos</li>
                                <li>Branding</li>
                                <li>Website content</li>
                                <li>Event materials (unless stated otherwise)</li>
                            </ul>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed mb-4">
                                is the intellectual property of UPAI or its contributors.
                            </p>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed">
                                You may not copy, reproduce, or distribute content without prior written permission, except for personal and non-commercial use with proper credit.
                            </p>
                        </div>

                        {/* Section 6 */}
                        <div className="mb-12">
                            <h2 className="font-display font-bold text-2xl mb-4">6. User-Generated Content</h2>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed mb-4">
                                If you submit content (posts, projects, feedback, media):
                            </p>
                            <ul className="list-disc list-inside font-mono text-sm text-gray-600 space-y-1">
                                <li>You retain ownership of your content</li>
                                <li>You grant UPAI a non-exclusive, royalty-free right to use, display, and promote it for community and educational purposes</li>
                                <li>You confirm that your content does not violate third-party rights</li>
                            </ul>
                        </div>

                        {/* Section 7 */}
                        <div className="mb-12">
                            <h2 className="font-display font-bold text-2xl mb-4">7. Third-Party Links & Services</h2>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed mb-4">
                                UPAI may include links to third-party websites, tools, or platforms. We are not responsible for the content, policies, or practices of these external services.
                            </p>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed">
                                Use them at your own discretion.
                            </p>
                        </div>

                        {/* Section 8 */}
                        <div className="mb-12">
                            <h2 className="font-display font-bold text-2xl mb-4">8. Privacy & Data Usage</h2>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed mb-4">
                                Your use of UPAI is also governed by our <Link href="/privacy" className="text-primary hover:underline">Privacy Policy</Link>. We respect your privacy and aim to collect only minimal, relevant data necessary for community operations and communication.
                            </p>
                            <p className="font-mono text-sm text-primary font-bold">
                                We do not sell your personal information.
                            </p>
                        </div>

                        {/* Section 9 */}
                        <div className="mb-12">
                            <h2 className="font-display font-bold text-2xl mb-4">9. Disclaimer of Warranties</h2>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed mb-4">
                                UPAI services are provided on an &quot;as is&quot; and &quot;as available&quot; basis.
                            </p>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed mb-2">
                                We do not guarantee:
                            </p>
                            <ul className="list-disc list-inside font-mono text-sm text-gray-600 space-y-1 mb-4">
                                <li>Continuous availability</li>
                                <li>Error-free content</li>
                                <li>Specific outcomes (learning, career growth, or business success)</li>
                            </ul>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed">
                                Participation is voluntary and at your own risk.
                            </p>
                        </div>

                        {/* Section 10 */}
                        <div className="mb-12">
                            <h2 className="font-display font-bold text-2xl mb-4">10. Limitation of Liability</h2>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed mb-2">
                                To the maximum extent permitted by law, UPAI shall not be liable for:
                            </p>
                            <ul className="list-disc list-inside font-mono text-sm text-gray-600 space-y-1">
                                <li>Indirect or consequential damages</li>
                                <li>Loss of data, reputation, or opportunities</li>
                                <li>Issues arising from third-party services or user actions</li>
                            </ul>
                        </div>

                        {/* Section 11 */}
                        <div className="mb-12">
                            <h2 className="font-display font-bold text-2xl mb-4">11. Termination</h2>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed mb-2">
                                UPAI reserves the right to:
                            </p>
                            <ul className="list-disc list-inside font-mono text-sm text-gray-600 space-y-1 mb-4">
                                <li>Suspend or terminate access without notice</li>
                                <li>Remove users or content violating these Terms</li>
                            </ul>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed">
                                Users may stop using UPAI services at any time.
                            </p>
                        </div>

                        {/* Section 12 */}
                        <div className="mb-12">
                            <h2 className="font-display font-bold text-2xl mb-4">12. Modifications to Terms</h2>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed mb-4">
                                We may update these Terms of Service periodically. Any changes will be posted on this page with an updated effective date.
                            </p>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed">
                                Continued use of UPAI after changes implies acceptance of the revised terms.
                            </p>
                        </div>

                        {/* Section 13 */}
                        <div className="mb-12">
                            <h2 className="font-display font-bold text-2xl mb-4">13. Governing Law</h2>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed">
                                These Terms shall be governed and interpreted in accordance with the laws of India, without regard to conflict of law principles.
                            </p>
                        </div>

                        {/* Section 14 */}
                        <div className="mb-12">
                            <h2 className="font-display font-bold text-2xl mb-4">14. Contact Information</h2>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed mb-4">
                                For questions or concerns regarding these Terms, contact us at:
                            </p>
                            <div className="bg-surface border border-grid p-6 mt-4">
                                <p className="font-mono text-sm mb-2">
                                    <span className="text-gray-500">Email:</span>{' '}
                                    <a href="mailto:connect@upai.space" className="text-primary hover:underline">connect@upai.space</a>
                                </p>
                                <p className="font-mono text-sm">
                                    <span className="text-gray-500">Website:</span>{' '}
                                    <a href="https://upai.space" className="text-primary hover:underline">https://upai.space</a>
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
