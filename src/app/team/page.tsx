'use client';

import { motion } from 'framer-motion';
import Footer from '@/components/Footer';

// Team member type
interface TeamMember {
    name: string;
    handle?: string;
    role: string;
    image: string;
    bio?: string;
}

// Board of Directors / Core Team
const CORE_TEAM: TeamMember[] = [
    { name: 'Harsh Trivedi', handle: '@harsh98trivedi', role: 'Co-Founder', image: '1507003211169-0a1dd7228f2d' },
    { name: 'Samarth Mishra', handle: '@iamsamarthmishra', role: 'Board Member', image: '1500648767791-00dcc994a43e' },
    { name: 'Piyush Sahu', handle: '@piyush-sahu-jtp', role: 'Board Member', image: '1500648767791-00dcc994a43e' },
    { name: 'Mohd. Zeeshan', handle: 'mdzeeshandev', role: 'DevRel', image: '1500648767791-00dcc994a43e' },
    { name: 'Pushpendra Gupta', handle: '@pushpendraguptavubg', role: 'Social Media Manager', image: '1494790108377-be9c29b29330' },

];

/*
// Governing Board / Advisory
const ADVISORY_BOARD: TeamMember[] = [
    { name: 'Dr. Anita Verma', handle: '@anita_prof', role: 'Academic Advisor', image: '1438761681033-6461ffad8d80' },
    { name: 'Rahul Kapoor', handle: '@rahul_tech', role: 'Industry Mentor', image: '1472099645785-5658abf4ff4e' },
    { name: 'Sneha Patel', handle: '@sneha_ai', role: 'Community Advisor', image: '1534528741775-53994a69daeb' },
    { name: 'Amit Kumar', handle: '@amit_ml', role: 'Research Advisor', image: '1506794778202-cad84cf45f1d' },
];
*/

// Full-time Staff
const STAFF: TeamMember[] = [
    { name: 'Chirag Vishnoi', handle: '@ravi_ops', role: 'Developer', image: '1519085360753-af0119f7cbe7' },
    { name: 'Abhishek Singh', handle: '@neha_design', role: 'Volunteer', image: '1489424731084-a5d8b219a5bb' },
    { name: 'Janvi sahu', handle: '@karan_dev', role: 'Volunteer', image: '1507591064344-4c6ce005b128' },
    { name: 'Jatin Gupta', handle: '@anjali_content', role: 'Volunteer', image: '1487412720507-e7ab37603c6f' },
    { name: 'Vishesh Gupta', handle: '@deepak_data', role: 'Volunteer', image: '1463453091185-61582044d556' },
    { name: 'Yuvraj Singh', handle: '@pooja_events', role: 'Volunteer', image: '1544005313-94ddf0286df2' },
    { name: 'Aryan Nigam', handle: '@pooja_events', role: 'Volunteer', image: '1544005313-94ddf0286df2' },
    { name: 'Suyash Singh', handle: '@pooja_events', role: 'Volunteer', image: '1544005313-94ddf0286df2' },
    { name: 'Muskan Gautam', handle: '@pooja_events', role: 'Volunteer', image: '1544005313-94ddf0286df2' },
];

/*
// Founders with bios
const FOUNDERS: (TeamMember & { bio: string })[] = [
    {
        name: 'Arjun Sharma',
        handle: '@arjun_ai',
        role: 'Founder',
        image: '1507003211169-0a1dd7228f2d',
        bio: 'Arjun has been passionate about AI and education for over a decade. He founded UPAI to bridge the gap between AI education and opportunities in tier-2 cities of India.',
    },
    {
        name: 'Priya Gupta',
        handle: '@priya_ml',
        role: 'Co-Founder',
        image: '1494790108377-be9c29b29330',
        bio: 'Priya is an ML engineer turned educator. She leads the curriculum development at UPAI and has trained over 5,000 students in machine learning fundamentals.',
    },
];

// Fellows and Interns
const FELLOWS: TeamMember[] = [
    { name: 'Aditya Verma', handle: '@aditya_intern', role: 'Community Fellow', image: '1531123897727-8f129e1688ce' },
    { name: 'Simran Kaur', handle: '@simran_design', role: 'Design Intern', image: '1517841905240-472988babdf9' },
    { name: 'Rohit Joshi', handle: '@rohit_dev', role: 'Developer Intern', image: '1500648767791-00dcc994a43e' },
];

// Past Contributors
const PAST_CONTRIBUTORS: TeamMember[] = [
    { name: 'Manoj Kumar', handle: '@manoj_past', role: 'Former Tech Lead', image: '1472099645785-5658abf4ff4e' },
    { name: 'Divya Sharma', handle: '@divya_past', role: 'Former Community Manager', image: '1534528741775-53994a69daeb' },
];
*/

// Team Card Component
function TeamCard({ member, variant = 'default' }: { member: TeamMember; variant?: 'default' | 'large' }) {
    if (variant === 'large') {
        return (
            <motion.div
                className="bg-white border border-grid p-8 text-center flex flex-col items-center group hover:shadow-lg transition-all"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                viewport={{ once: true }}
            >
                <div className="w-32 h-32 rounded-full overflow-hidden mb-6 border-4 border-surface group-hover:border-primary transition-colors">
                    <img
                        src={`https://images.unsplash.com/photo-${member.image}?auto=format&fit=crop&w=200&q=80`}
                        alt={member.name}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                </div>
                <h3 className="font-display text-xl font-bold mb-1">
                    {member.name} <span className="text-primary">↗</span>
                </h3>
                {member.handle && (
                    <p className="font-mono text-sm text-primary mb-4">{member.handle}</p>
                )}
                {member.bio && (
                    <p className="font-mono text-sm text-gray-500 leading-relaxed max-w-sm">{member.bio}</p>
                )}
            </motion.div>
        );
    }

    return (
        <motion.div
            className="bg-white border border-grid p-6 flex items-center gap-4 group hover:shadow-md hover:border-primary/50 transition-all cursor-pointer"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            viewport={{ once: true }}
        >
            <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 border-2 border-surface group-hover:border-primary transition-colors">
                <img
                    src={`https://images.unsplash.com/photo-${member.image}?auto=format&fit=crop&w=100&q=80`}
                    alt={member.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                />
            </div>
            <div>
                <h3 className="font-display text-lg font-bold uppercase tracking-tight">{member.name}</h3>
                {member.handle && (
                    <p className="font-mono text-sm text-primary">{member.handle}</p>
                )}
                <p className="font-mono text-xs text-gray-500 mt-1">{member.role}</p>
            </div>
        </motion.div>
    );
}

// Section Header Component
function SectionHeader({ title, action }: { title: string; action?: { label: string; href: string } }) {
    return (
        <div className="flex items-center justify-between mb-8">
            <h2 className="font-display font-black text-2xl lg:text-3xl tracking-tighter">{title}</h2>
            {action && (
                <a href={action.href} className="font-mono text-sm text-primary hover:underline">
                    {action.label} →
                </a>
            )}
        </div>
    );
}

export default function TeamPage() {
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
                            <h1 className="font-display font-black text-[7vw] lg:text-[50px] leading-[1.1] tracking-tight mb-8 text-black">
                                Our team is committed to building a future where{' '}
                                <span className="text-primary">AI is accessible, open, and inclusive</span>, empowering individuals and communities across UP.
                            </h1>
                        </motion.div>
                    </div>

                    {/* Right Visual - Pixel Art Style */}
                    <div className="bg-surface p-8 lg:p-12 flex items-center justify-center relative overflow-hidden">
                        <motion.div
                            className="relative"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            {/* Pixelated Robot/Tech Representation */}
                            <div className="grid grid-cols-5 gap-1">
                                {[...Array(25)].map((_, i) => {
                                    const isActive = [7, 8, 11, 12, 13, 16, 17, 18, 21, 22, 23].includes(i);
                                    const isPrimary = [12, 17].includes(i);
                                    return (
                                        <motion.div
                                            key={i}
                                            className={`w-8 h-8 lg:w-12 lg:h-12 ${isPrimary ? 'bg-primary' : isActive ? 'bg-black' : 'bg-gray-200'
                                                }`}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ delay: i * 0.03 }}
                                        />
                                    );
                                })}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* The Story So Far */}
            <section className="bg-white border-b border-grid">
                <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[400px]">
                    <div className="p-10 lg:p-16 border-r border-grid">
                        <h2 className="font-display font-black text-3xl lg:text-4xl tracking-tighter mb-6">
                            The story so far.
                        </h2>
                        <div className="space-y-4 font-mono text-sm text-gray-600 leading-relaxed max-w-lg">
                            <p>
                                UPAI, founded in 2023, is a community-driven organization dedicated to fostering AI education and opportunities across Uttar Pradesh. It started with a simple idea: make AI accessible to everyone, regardless of their background.
                            </p>
                            <p>
                                Initially led by a small group of passionate individuals, the initiative has expanded over the past year to a diverse team of educators, developers, and community builders. This growth is supported by an extensive network of volunteers across UP, each contributing to our mission of democratizing AI education.
                            </p>
                        </div>
                    </div>
                    <div className="bg-surface p-8 lg:p-12 flex items-center justify-center">
                        <div className="w-full max-w-md h-64 bg-gray-200 flex items-center justify-center relative overflow-hidden">
                            <img
                                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80"
                                alt="Team collaboration"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/10" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Meet the Workforce */}
            <section className="bg-surface border-b border-grid py-16">
                <div className="max-w-7xl mx-auto px-8 lg:px-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="font-display font-black text-4xl lg:text-6xl tracking-tighter mb-4">
                            Meet the <span className="text-primary">Workforce</span>
                        </h2>
                    </motion.div>
                </div>
            </section>

            {/* Core Team / Board of Directors */}
            <section className="bg-white border-b border-grid py-12 lg:py-16">
                <div className="max-w-7xl mx-auto px-8 lg:px-16">
                    <SectionHeader title="Core Team" />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {CORE_TEAM.map((member, i) => (
                            <TeamCard key={i} member={member} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Advisory Board
            <section className="bg-white border-b border-grid py-12 lg:py-16">
                <div className="max-w-7xl mx-auto px-8 lg:px-16">
                    <SectionHeader title="Advisory Board" />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {ADVISORY_BOARD.map((member, i) => (
                            <TeamCard key={i} member={member} />
                        ))}
                    </div>
                </div>
            </section>
            */}

            {/* Full-time Staff */}
            <section className="bg-white border-b border-grid py-12 lg:py-16">
                <div className="max-w-7xl mx-auto px-8 lg:px-16">
                    <SectionHeader title="Full-time and Part-time Staff" />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {STAFF.map((member, i) => (
                            <TeamCard key={i} member={member} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Founders Section - Special Layout
            <section className="bg-surface border-b border-grid py-16 lg:py-20">
                <div className="max-w-5xl mx-auto px-8 lg:px-16">
                    <h2 className="font-display font-black text-3xl lg:text-4xl tracking-tighter mb-12 text-center">
                        Founders
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {FOUNDERS.map((member, i) => (
                            <TeamCard key={i} member={member} variant="large" />
                        ))}
                    </div>
                </div>
            </section>
            */}

            {/* Fellows and Interns
            <section className="bg-white border-b border-grid py-12 lg:py-16">
                <div className="max-w-7xl mx-auto px-8 lg:px-16">
                    <SectionHeader title="Fellows and Interns" />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {FELLOWS.map((member, i) => (
                            <TeamCard key={i} member={member} />
                        ))}
                    </div>
                </div>
            </section>
            */}

            {/* Past Contributors
            <section className="bg-white border-b border-grid py-12 lg:py-16">
                <div className="max-w-7xl mx-auto px-8 lg:px-16">
                    <SectionHeader title="Past Employees and Volunteers" />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {PAST_CONTRIBUTORS.map((member, i) => (
                            <TeamCard key={i} member={member} />
                        ))}
                    </div>
                </div>
            </section>
            */}

            {/* Join the Team CTA */}
            <section className="bg-black text-white">
                <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[350px]">
                    <div className="p-10 lg:p-16 flex flex-col justify-center border-r border-gray-800">
                        <h2 className="font-display font-black text-4xl lg:text-5xl tracking-tighter mb-4 text-white">
                            Want to join us?
                        </h2>
                        <p className="font-mono text-sm text-gray-400 max-w-md leading-relaxed mb-8">
                            We&apos;re always looking for passionate individuals to join our mission. Whether you&apos;re a developer, designer, educator, or community builder, there&apos;s a place for you at UPAI.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <button className="bg-primary text-white px-6 py-4 font-display font-bold uppercase tracking-wide hover:bg-white hover:text-black transition-colors">
                                View Open Positions
                            </button>
                            <button className="border border-gray-600 text-white px-6 py-4 font-display font-bold uppercase tracking-wide hover:bg-white hover:text-black transition-colors">
                                Volunteer With Us
                            </button>
                        </div>
                    </div>

                    <div className="p-10 lg:p-16 flex items-center justify-center relative">
                        <div className="text-center">
                            <span className="text-7xl mb-4 block">🚀</span>
                            <p className="font-mono text-sm text-gray-500">Join 15+ contributors</p>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
