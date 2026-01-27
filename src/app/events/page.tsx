'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Footer from '@/components/Footer';
import Link from 'next/link';

// Event type
interface Event {
    id: string;
    title: string;
    date: string;
    endDate?: string;
    location: string;
    city: string;
    type: 'upcoming' | 'completed';
    category: 'city' | 'online';
    image: string;
    month: string;
    year: number;
    link?: string;
}

// Sample events data
const EVENTS: Event[] = [
    // January 2026 - Upcoming
    {
        id: 'jan-meetup-2026',
        title: 'January Meetup',
        date: '10 Jan 2026',
        location: 'CSJM University',
        city: 'Kanpur',
        type: 'completed',
        category: 'city',
        image: '1540575467063-178a50c2df87',
        month: 'January 2026',
        year: 2026,
        link: 'https://kanpurai.space/event-hosted/january-meetup',
    },
    {
        id: '2',
        title: 'February Meetup',
        date: '14 Feb 2026',
        location: 'TBD',
        city: 'Kanpur',
        type: 'upcoming',
        category: 'city',
        image: '1515187029135-18ee286d815b',
        month: 'February 2026',
        year: 2026,
    },
    // {
    //     id: '3',
    //     title: 'Virtual: Getting Started with AI',
    //     date: '25 Jan 2026',
    //     location: 'Online',
    //     city: 'Online',
    //     type: 'upcoming',
    //     category: 'online',
    //     image: '1516321318423-f06f85e504b3',
    //     month: 'January 2026',
    //     year: 2026,
    // },
    // // December 2025 - Completed
    // {
    //     id: '4',
    //     title: 'UPAI Hackathon 2025',
    //     date: '15 Dec 2025',
    //     endDate: '17 Dec 2025',
    //     location: 'IIIT Allahabad',
    //     city: 'Prayagraj',
    //     type: 'completed',
    //     category: 'city',
    //     image: '1504384308090-c894fdcc538d',
    //     month: 'December 2025',
    //     year: 2025,
    // },
    // {
    //     id: '5',
    //     title: 'AI in Healthcare Workshop',
    //     date: '10 Dec 2025',
    //     location: 'Medical College',
    //     city: 'Varanasi',
    //     type: 'completed',
    //     category: 'city',
    //     image: '1576091160550-2173dba999ef',
    //     month: 'December 2025',
    //     year: 2025,
    // },
    // {
    //     id: '6',
    //     title: 'Virtual Meetup #12',
    //     date: '5 Dec 2025',
    //     location: 'Online',
    //     city: 'Online',
    //     type: 'completed',
    //     category: 'online',
    //     image: '1551434678-e076c223a692',
    //     month: 'December 2025',
    //     year: 2025,
    // },
    // // November 2025 - Completed
    // {
    //     id: '7',
    //     title: 'ML Bootcamp - Noida',
    //     date: '20 Nov 2025',
    //     endDate: '22 Nov 2025',
    //     location: 'Startup Incubator',
    //     city: 'Noida',
    //     type: 'completed',
    //     category: 'city',
    //     image: '1531482615713-2afd69097998',
    //     month: 'November 2025',
    //     year: 2025,
    // },
    // {
    //     id: '8',
    //     title: 'UPAI Monthly Meetup - Agra',
    //     date: '15 Nov 2025',
    //     location: 'Tech Park Agra',
    //     city: 'Agra',
    //     type: 'completed',
    //     category: 'city',
    //     image: '1523580494863-6f3031224c94',
    //     month: 'November 2025',
    //     year: 2025,
    // },
    // // October 2025 - Completed
    // {
    //     id: '9',
    //     title: 'Deep Learning Workshop',
    //     date: '25 Oct 2025',
    //     location: 'IIT BHU',
    //     city: 'Varanasi',
    //     type: 'completed',
    //     category: 'city',
    //     image: '1517245386807-bb43f82c33c4',
    //     month: 'October 2025',
    //     year: 2025,
    // },
    // {
    //     id: '10',
    //     title: 'UPAI Conference 2025',
    //     date: '10 Oct 2025',
    //     endDate: '12 Oct 2025',
    //     location: 'Convention Center',
    //     city: 'Lucknow',
    //     type: 'completed',
    //     category: 'city',
    //     image: '1540575467063-178a50e2df87',
    //     month: 'October 2025',
    //     year: 2025,
    // },
];

const YEARS = [2026, 2025, 2024, 2023];

export default function EventsPage() {
    const [eventType, setEventType] = useState<'upcoming' | 'completed'>('upcoming');
    const [categoryFilter, setCategoryFilter] = useState<'all' | 'city' | 'online'>('all');
    const [yearFilter, setYearFilter] = useState<number | 'all'>('all');
    const [searchQuery, setSearchQuery] = useState('');

    // Filter events
    const filteredEvents = EVENTS.filter((event) => {
        const matchesType = event.type === eventType;
        const matchesCategory = categoryFilter === 'all' || event.category === categoryFilter;
        const matchesYear = yearFilter === 'all' || event.year === yearFilter;
        const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            event.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
            event.location.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesType && matchesCategory && matchesYear && matchesSearch;
    });

    // Group events by month
    const groupedEvents = filteredEvents.reduce((acc, event) => {
        if (!acc[event.month]) {
            acc[event.month] = [];
        }
        acc[event.month].push(event);
        return acc;
    }, {} as Record<string, Event[]>);

    const upcomingCount = EVENTS.filter(e => e.type === 'upcoming').length;
    const completedCount = EVENTS.filter(e => e.type === 'completed').length;

    return (
        <main className="min-h-screen pt-20 bg-white">
            {/* Header Section */}
            <section className="border-b border-grid">
                <div className="max-w-7xl mx-auto px-8 lg:px-16 py-12">
                    <div className="flex items-start gap-6">
                        {/* Icon */}
                        <div className="w-16 h-16 bg-surface border border-grid rounded-lg flex items-center justify-center flex-shrink-0">
                            <span className="text-3xl">📅</span>
                        </div>

                        {/* Title */}
                        <div>
                            <h1 className="font-display font-black text-4xl lg:text-5xl tracking-tighter mb-2">
                                {eventType === 'upcoming' ? 'Upcoming' : 'Completed'} <span className="text-primary">Events</span>
                            </h1>
                            <p className="font-mono text-sm text-primary">
                                {eventType === 'upcoming' ? upcomingCount : completedCount} {eventType === 'upcoming' ? 'Upcoming' : 'Completed'}
                            </p>
                        </div>
                    </div>

                    {/* Search Bar */}
                    <div className="mt-8">
                        <div className="relative max-w-xl">
                            <input
                                type="text"
                                placeholder="Search... event, location, city"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full px-4 py-3 border border-grid bg-white font-mono text-sm focus:outline-none focus:border-primary transition-colors"
                            />
                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Filter Tabs */}
            <section className="border-b border-grid sticky top-16 bg-white z-20">
                <div className="max-w-7xl mx-auto px-8 lg:px-16">
                    {/* Category Tabs */}
                    <div className="flex items-center border-b border-grid">
                        <button
                            onClick={() => setCategoryFilter('all')}
                            className={`flex-1 py-4 font-mono text-sm uppercase tracking-wider font-bold transition-colors ${categoryFilter === 'all' ? 'text-primary border-b-2 border-primary' : 'text-gray-500 hover:text-black'
                                }`}
                        >
                            All Events
                        </button>
                        <button
                            onClick={() => setCategoryFilter('city')}
                            className={`flex-1 py-4 font-mono text-sm uppercase tracking-wider font-bold transition-colors ${categoryFilter === 'city' ? 'text-primary border-b-2 border-primary' : 'text-gray-500 hover:text-black'
                                }`}
                        >
                            City Events
                        </button>
                        <button
                            onClick={() => setCategoryFilter('online')}
                            className={`flex-1 py-4 font-mono text-sm uppercase tracking-wider font-bold transition-colors ${categoryFilter === 'online' ? 'text-primary border-b-2 border-primary' : 'text-gray-500 hover:text-black'
                                }`}
                        >
                            Online Events
                        </button>
                    </div>

                    {/* Event Type Toggle + Year Filter */}
                    <div className="py-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                        {/* Upcoming / Completed Toggle */}
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setEventType('upcoming')}
                                className={`px-4 py-2 font-mono text-sm uppercase tracking-wider font-bold transition-all ${eventType === 'upcoming'
                                    ? 'bg-black text-white'
                                    : 'bg-white text-gray-500 border border-grid hover:border-black'
                                    }`}
                            >
                                Upcoming Events
                            </button>
                            <button
                                onClick={() => setEventType('completed')}
                                className={`px-4 py-2 font-mono text-sm uppercase tracking-wider font-bold transition-all ${eventType === 'completed'
                                    ? 'bg-black text-white'
                                    : 'bg-white text-gray-500 border border-grid hover:border-black'
                                    }`}
                            >
                                Completed Events
                            </button>
                        </div>

                        {/* Year Pills */}
                        <div className="flex items-center gap-2 flex-wrap">
                            <button
                                onClick={() => setYearFilter('all')}
                                className={`px-3 py-1 font-mono text-xs uppercase tracking-wider font-bold rounded-full transition-all ${yearFilter === 'all'
                                    ? 'bg-primary text-white'
                                    : 'bg-surface text-gray-600 hover:bg-gray-200'
                                    }`}
                            >
                                All Years
                            </button>
                            {YEARS.map((year) => (
                                <button
                                    key={year}
                                    onClick={() => setYearFilter(year)}
                                    className={`px-3 py-1 font-mono text-xs uppercase tracking-wider font-bold rounded-full transition-all ${yearFilter === year
                                        ? 'bg-primary text-white'
                                        : 'bg-surface text-gray-600 hover:bg-gray-200'
                                        }`}
                                >
                                    {year}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Events Grid */}
            <section className="min-h-[60vh]">
                <div className="max-w-7xl mx-auto px-8 lg:px-16 py-12">
                    <AnimatePresence mode="wait">
                        {Object.keys(groupedEvents).length > 0 ? (
                            <motion.div
                                key={`${eventType}-${categoryFilter}-${yearFilter}`}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                {Object.entries(groupedEvents).map(([month, events]) => (
                                    <div key={month} className="mb-12">
                                        {/* Month Header */}
                                        <div className="flex items-center gap-3 mb-6">
                                            <div className="w-2 h-2 bg-primary rounded-full" />
                                            <h2 className="font-display font-bold text-xl">{month}</h2>
                                            <span className="text-gray-400">▾</span>
                                        </div>

                                        {/* Events Grid */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                            {events.map((event, index) => {
                                                const CardContent = (
                                                    <div className="h-full border border-grid bg-white overflow-hidden hover:shadow-lg hover:border-primary/50 transition-all">
                                                        {/* Image */}
                                                        <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                                                            <img
                                                                src={`https://images.unsplash.com/photo-${event.image}?auto=format&fit=crop&w=400&q=80`}
                                                                alt={event.title}
                                                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                                                            />
                                                            {/* City Badge */}
                                                            <div className="absolute bottom-3 right-3">
                                                                <span className={`px-3 py-1 text-xs font-mono font-bold uppercase tracking-wider ${event.category === 'online'
                                                                    ? 'bg-primary text-white'
                                                                    : 'bg-black text-white'
                                                                    }`}>
                                                                    {event.city}
                                                                </span>
                                                            </div>
                                                        </div>

                                                        {/* Content */}
                                                        <div className="p-4">
                                                            <h3 className="font-display font-bold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-2">
                                                                {event.title}
                                                            </h3>
                                                            <div className="flex items-center gap-2 font-mono text-xs text-gray-500">
                                                                <span>{event.endDate ? `${event.date} - ${event.endDate}` : event.date}</span>
                                                                <span>|</span>
                                                                <span className="truncate">{event.location}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                );

                                                return (
                                                    <motion.div
                                                        key={event.id}
                                                        initial={{ opacity: 0, y: 20 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        transition={{ duration: 0.3, delay: index * 0.1 }}
                                                        className="group cursor-pointer h-full"
                                                    >
                                                        {event.link ? (
                                                            <Link href={event.link} target="_blank" className="block h-full">
                                                                {CardContent}
                                                            </Link>
                                                        ) : (
                                                            CardContent
                                                        )}
                                                    </motion.div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                ))}
                            </motion.div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="text-center py-20"
                            >
                                <span className="text-6xl mb-4 block">📭</span>
                                <h3 className="font-display font-bold text-2xl mb-2">No events found</h3>
                                <p className="font-mono text-sm text-gray-500">
                                    Try adjusting your filters or search query
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </section>

            {/* Host an Event CTA */}
            <section className="bg-black text-white">
                <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[300px]">
                    <div className="p-10 lg:p-16 flex flex-col justify-center border-r border-gray-800">
                        <h2 className="font-display font-black text-4xl lg:text-5xl tracking-tighter mb-4 text-white">
                            Want to host an event?
                        </h2>
                        <p className="font-mono text-sm text-gray-400 max-w-md leading-relaxed mb-8">
                            Organize workshops, meetups, or hackathons with UPAI. We provide support, resources, and a community of passionate AI enthusiasts.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link
                                href="/chapter"
                                className="bg-primary text-white px-6 py-4 font-display font-bold uppercase tracking-wide hover:bg-white hover:text-black transition-colors"
                            >
                                Find Your Chapter
                            </Link>
                            <button className="border border-gray-600 text-white px-6 py-4 font-display font-bold uppercase tracking-wide hover:bg-white hover:text-black transition-colors">
                                Submit Event Proposal
                            </button>
                        </div>
                    </div>

                    <div className="p-10 lg:p-16 flex items-center justify-center relative">
                        <div className="grid grid-cols-3 gap-3">
                            {['📅', '🎤', '💻', '🏆', '🤝', '🚀'].map((emoji, i) => (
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
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
