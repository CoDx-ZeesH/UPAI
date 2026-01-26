'use client';

import { motion } from 'framer-motion';
import Footer from '@/components/Footer';

export default function CookiesPage() {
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
                            Cookie <span className="text-primary">Policy</span>
                        </h1>
                        <p className="font-mono text-sm text-gray-500">
                            Last updated: December 18, 2025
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
                                This Cookie Policy explains how upai.space (&quot;UPAI&quot;, &quot;we&quot;, &quot;our&quot;, &quot;us&quot;) uses cookies and similar technologies when you visit our website at{' '}
                                <a href="https://upai.space" className="text-primary hover:underline">https://upai.space</a>.
                            </p>
                        </div>

                        {/* What Are Cookies */}
                        <div className="mb-12">
                            <h2 className="font-display font-bold text-2xl mb-4">What Are Cookies?</h2>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed mb-4">
                                Cookies are small text files that are stored on your computer or mobile device when you visit a website. They are widely used to make websites work efficiently, improve user experience, and provide information to website owners.
                            </p>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed">
                                Cookies do not typically contain personally identifiable information but may be linked to personal data that we store about you.
                            </p>
                        </div>

                        {/* How We Use Cookies */}
                        <div className="mb-12">
                            <h2 className="font-display font-bold text-2xl mb-4">How We Use Cookies</h2>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed mb-6">
                                We use cookies for the following purposes:
                            </p>

                            <div className="space-y-6">
                                <div className="bg-surface border border-grid p-4">
                                    <h3 className="font-display font-bold text-lg mb-2">Essential Cookies</h3>
                                    <p className="font-mono text-sm text-gray-600 leading-relaxed">
                                        These cookies are necessary for the website to function properly. They enable core features such as page navigation, security, and access to certain areas of the website. The website cannot function correctly without these cookies.
                                    </p>
                                </div>

                                <div className="bg-surface border border-grid p-4">
                                    <h3 className="font-display font-bold text-lg mb-2">Preference Cookies</h3>
                                    <p className="font-mono text-sm text-gray-600 leading-relaxed">
                                        These cookies allow our website to remember information that changes the way the website behaves or looks, such as your language preferences or region.
                                    </p>
                                </div>

                                <div className="bg-surface border border-grid p-4">
                                    <h3 className="font-display font-bold text-lg mb-2">Analytics Cookies</h3>
                                    <p className="font-mono text-sm text-gray-600 leading-relaxed">
                                        Analytics cookies help us understand how visitors interact with our website by collecting and reporting information anonymously. This helps us improve website performance, content, and user experience.
                                    </p>
                                </div>

                                <div className="bg-surface border border-grid p-4">
                                    <h3 className="font-display font-bold text-lg mb-2">Marketing Cookies</h3>
                                    <p className="font-mono text-sm text-gray-600 leading-relaxed">
                                        Marketing cookies are used to track visitors across websites. The intention is to display ads that are relevant and engaging for individual users and thereby more valuable to publishers and third-party advertisers (if applicable).
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Types of Cookies */}
                        <div className="mb-12">
                            <h2 className="font-display font-bold text-2xl mb-4">Types of Cookies We Use</h2>

                            <h3 className="font-display font-bold text-lg mb-3 mt-6">First-Party Cookies</h3>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed mb-4">
                                First-party cookies are set directly by upai.space and are primarily used to enable core website functionality and improve user experience.
                            </p>

                            <h3 className="font-display font-bold text-lg mb-3 mt-6">Third-Party Cookies</h3>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed">
                                Third-party cookies are set by external services that appear on our website, such as analytics providers or embedded content platforms. These cookies are governed by the respective third party&apos;s privacy policies.
                            </p>
                        </div>

                        {/* Managing Cookies */}
                        <div className="mb-12">
                            <h2 className="font-display font-bold text-2xl mb-4">Managing Cookies</h2>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed mb-4">
                                You can control and manage cookies through your browser settings. Most web browsers allow you to:
                            </p>
                            <ul className="list-disc list-inside font-mono text-sm text-gray-600 space-y-1 mb-4">
                                <li>View which cookies are stored</li>
                                <li>Delete cookies</li>
                                <li>Block cookies from specific websites</li>
                                <li>Block all cookies entirely</li>
                            </ul>
                            <p className="font-mono text-sm text-primary font-bold mb-6">
                                Please note that disabling cookies may affect the functionality and performance of our website.
                            </p>

                            <p className="font-mono text-sm text-gray-600 leading-relaxed mb-4">
                                Below are links to manage cookie settings in popular browsers:
                            </p>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <a
                                    href="https://support.google.com/chrome/answer/95647"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="bg-surface border border-grid p-4 text-center hover:border-primary hover:shadow-md transition-all group"
                                >
                                    <span className="text-2xl block mb-2">🌐</span>
                                    <span className="font-mono text-sm text-gray-600 group-hover:text-primary">Google Chrome</span>
                                </a>
                                <a
                                    href="https://support.mozilla.org/en-US/kb/cookies-information-websites-store-on-your-computer"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="bg-surface border border-grid p-4 text-center hover:border-primary hover:shadow-md transition-all group"
                                >
                                    <span className="text-2xl block mb-2">🦊</span>
                                    <span className="font-mono text-sm text-gray-600 group-hover:text-primary">Mozilla Firefox</span>
                                </a>
                                <a
                                    href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="bg-surface border border-grid p-4 text-center hover:border-primary hover:shadow-md transition-all group"
                                >
                                    <span className="text-2xl block mb-2">🔷</span>
                                    <span className="font-mono text-sm text-gray-600 group-hover:text-primary">Microsoft Edge</span>
                                </a>
                                <a
                                    href="https://support.apple.com/en-us/HT201265"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="bg-surface border border-grid p-4 text-center hover:border-primary hover:shadow-md transition-all group"
                                >
                                    <span className="text-2xl block mb-2">🍎</span>
                                    <span className="font-mono text-sm text-gray-600 group-hover:text-primary">Apple Safari</span>
                                </a>
                            </div>
                        </div>

                        {/* Changes */}
                        <div className="mb-12">
                            <h2 className="font-display font-bold text-2xl mb-4">Changes to This Cookie Policy</h2>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed mb-4">
                                We may update this Cookie Policy from time to time to reflect changes in technology, legal requirements, or our practices. Any changes will be posted on this page, and the &quot;Last updated&quot; date will be revised accordingly.
                            </p>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed">
                                We encourage you to review this policy periodically.
                            </p>
                        </div>

                        {/* Contact */}
                        <div className="mb-12">
                            <h2 className="font-display font-bold text-2xl mb-4">Contact Us</h2>
                            <p className="font-mono text-sm text-gray-600 leading-relaxed mb-4">
                                If you have any questions or concerns about this Cookie Policy, you may contact us at:
                            </p>
                            <div className="bg-surface border border-grid p-6 mt-4">
                                <p className="font-mono text-sm mb-2">
                                    <span className="text-gray-500">Email:</span>{' '}
                                    <a href="mailto:connect@upai.space" className="text-primary hover:underline">connect@upai.space</a>
                                </p>
                                <p className="font-mono text-sm mb-2">
                                    <span className="text-gray-500">Address:</span>{' '}
                                    <span className="text-gray-600">Lucknow, Uttar Pradesh, India</span>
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
