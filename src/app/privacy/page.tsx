'use client';

import { motion } from 'framer-motion';
import Footer from '@/components/Footer';

export default function PrivacyPage() {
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
                            Privacy <span className="text-primary">Policy</span>
                        </h1>
                        <p className="font-mono text-sm text-gray-500">
                            Last updated: January 27, 2026
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Content Section */}
            <section className="bg-white border-b border-grid">
                <div className="max-w-4xl mx-auto px-8 lg:px-16 py-12 lg:py-16">
                    <div className="prose prose-lg max-w-none">

                        {/* Section 1 */}
                        <div className="mb-12">
                            <h2 className="font-display font-bold text-2xl mb-4">1. Introduction</h2>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed mb-4">
                                At upai.space (&quot;UPAI&quot;, &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;), we respect your privacy and are committed to protecting it. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you access our website, participate in our community, attend events, or use our related services.
                            </p>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed">
                                By using upai.space, you agree to the practices described in this Privacy Policy.
                            </p>
                        </div>

                        {/* Section 2 */}
                        <div className="mb-12">
                            <h2 className="font-display font-bold text-2xl mb-4">2. Information We Collect</h2>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed mb-4">
                                We may collect the following types of information:
                            </p>

                            <h3 className="font-display font-bold text-lg mb-3 mt-6">Personal Information</h3>
                            <ul className="list-disc list-inside font-mono text-sm text-gray-600 space-y-1 mb-4">
                                <li>Name</li>
                                <li>Email address</li>
                                <li>Phone number (if voluntarily provided)</li>
                                <li>College, organization, or affiliation (optional)</li>
                            </ul>

                            <h3 className="font-display font-bold text-lg mb-3 mt-6">Usage & Technical Information</h3>
                            <ul className="list-disc list-inside font-mono text-sm text-gray-600 space-y-1 mb-4">
                                <li>Pages visited and interactions on the website</li>
                                <li>IP address</li>
                                <li>Browser type and device information</li>
                                <li>Date and time of visits</li>
                            </ul>

                            <h3 className="font-display font-bold text-lg mb-3 mt-6">Community & Event Information</h3>
                            <ul className="list-disc list-inside font-mono text-sm text-gray-600 space-y-1 mb-4">
                                <li>Event registrations and participation details</li>
                                <li>Feedback, forms, or communications submitted by you</li>
                            </ul>

                            <p className="font-mono text-sm text-gray-600 leading-relaxed">
                                UPAI does not intentionally collect sensitive personal data unless explicitly required and consented to.
                            </p>
                        </div>

                        {/* Section 3 */}
                        <div className="mb-12">
                            <h2 className="font-display font-bold text-2xl mb-4">3. How We Use Your Information</h2>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed mb-4">
                                We use the information we collect to:
                            </p>
                            <ul className="list-disc list-inside font-mono text-sm text-gray-600 space-y-1 mb-4">
                                <li>Provide and maintain UPAI services and community platforms</li>
                                <li>Organize events, workshops, meetups, and programs</li>
                                <li>Communicate important updates, announcements, and support messages</li>
                                <li>Improve website performance and user experience</li>
                                <li>Monitor usage trends and community engagement</li>
                                <li>Ensure security and prevent misuse or abuse</li>
                            </ul>
                            <p className="font-mono text-sm text-primary font-bold">
                                We do not sell your personal information.
                            </p>
                        </div>

                        {/* Section 4 */}
                        <div className="mb-12">
                            <h2 className="font-display font-bold text-2xl mb-4">4. Information Sharing</h2>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed mb-4">
                                We do not sell, rent, or trade your personal information. We may share information only in the following situations:
                            </p>
                            <ul className="list-disc list-inside font-mono text-sm text-gray-600 space-y-1 mb-4">
                                <li>With your explicit consent</li>
                                <li>To comply with legal obligations or lawful requests</li>
                                <li>To protect the rights, safety, and integrity of UPAI and its community</li>
                                <li>With trusted service providers (analytics, email tools) strictly for operational purposes</li>
                            </ul>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed">
                                All third parties are required to handle your data responsibly.
                            </p>
                        </div>

                        {/* Section 5 */}
                        <div className="mb-12">
                            <h2 className="font-display font-bold text-2xl mb-4">5. Data Security</h2>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed mb-4">
                                We use reasonable technical and organizational safeguards to protect your personal information from unauthorized access, misuse, alteration, or disclosure.
                            </p>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed">
                                However, no method of internet transmission or electronic storage is completely secure, and we cannot guarantee absolute security.
                            </p>
                        </div>

                        {/* Section 6 */}
                        <div className="mb-12">
                            <h2 className="font-display font-bold text-2xl mb-4">6. Your Rights</h2>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed mb-4">
                                Depending on applicable laws, you have the right to:
                            </p>
                            <ul className="list-disc list-inside font-mono text-sm text-gray-600 space-y-1 mb-4">
                                <li>Access your personal information</li>
                                <li>Request correction of inaccurate data</li>
                                <li>Request deletion of your data</li>
                                <li>Object to certain data processing activities</li>
                                <li>Request data portability</li>
                            </ul>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed">
                                To exercise these rights, please contact us using the details below.
                            </p>
                        </div>

                        {/* Section 7 */}
                        <div className="mb-12">
                            <h2 className="font-display font-bold text-2xl mb-4">7. Cookies and Tracking Technologies</h2>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed mb-4">
                                upai.space uses cookies and similar technologies to:
                            </p>
                            <ul className="list-disc list-inside font-mono text-sm text-gray-600 space-y-1 mb-4">
                                <li>Enable essential website functionality</li>
                                <li>Analyze traffic and user interactions</li>
                                <li>Improve performance and user experience</li>
                            </ul>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed mb-4">
                                You can configure your browser to refuse cookies or notify you when cookies are sent. Disabling cookies may affect certain website features.
                            </p>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed">
                                For more details, please refer to our <a href="/cookies" className="text-primary hover:underline">Cookie Policy</a>.
                            </p>
                        </div>

                        {/* Section 8 */}
                        <div className="mb-12">
                            <h2 className="font-display font-bold text-2xl mb-4">8. Children&apos;s Privacy</h2>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed mb-4">
                                UPAI services are not intended for children under the age of 13. We do not knowingly collect personal information from children under 13.
                            </p>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed">
                                If you believe a child has provided personal data, please contact us so we can remove it promptly.
                            </p>
                        </div>

                        {/* Section 9 */}
                        <div className="mb-12">
                            <h2 className="font-display font-bold text-2xl mb-4">9. Changes to This Policy</h2>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed mb-4">
                                We may update this Privacy Policy periodically. Any changes will be posted on this page with an updated &quot;Last updated&quot; date.
                            </p>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed">
                                Continued use of upai.space after updates constitutes acceptance of the revised policy.
                            </p>
                        </div>

                        {/* Section 10 */}
                        <div className="mb-12">
                            <h2 className="font-display font-bold text-2xl mb-4">10. Data Ownership, Sharing & Atmanirbhar Approach</h2>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed mb-4">
                                upai.space follows a strict data ownership and minimal-sharing policy.
                            </p>
                            <ul className="list-disc list-inside font-mono text-sm text-gray-600 space-y-2 mb-4">
                                <li>We do not share, sell, rent, or transfer any user data to third parties under any circumstances for marketing, commercial, or profiling purposes.</li>
                                <li>All registration forms, event forms, and data collection mechanisms used by upai.space are self-developed and hosted on our own infrastructure or controlled services.</li>
                                <li>We do not rely on third-party form builders or external data collection platforms for core registrations, in alignment with our belief in <strong>Atmanirbhar Bharat</strong> (self-reliant digital systems).</li>
                            </ul>

                            <h3 className="font-display font-bold text-lg mb-3 mt-6">Exceptional Access Requests</h3>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed mb-4">
                                In rare cases where data access or verification is legally or operationally required:
                            </p>
                            <ul className="list-disc list-inside font-mono text-sm text-gray-600 space-y-1 mb-4">
                                <li>Requests must be sent from an official email address</li>
                                <li>A genuine, documented reason must be provided</li>
                                <li>Requests will be reviewed internally, and data will only be shared if legally mandated</li>
                            </ul>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed">
                                Users may also contact us from their registered email address for any clarification or concern regarding their data.
                            </p>
                        </div>

                        {/* Section 11 */}
                        <div className="mb-12">
                            <h2 className="font-display font-bold text-2xl mb-4">11. Contact Us</h2>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed mb-4">
                                If you have any questions or concerns regarding this Privacy Policy, please contact us at:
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
