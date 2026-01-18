

export default function AboutPage() {
    return (
        <main className="min-h-screen pt-24 pb-20">
            <div className="max-w-[1920px] mx-auto border-x border-grid bg-white min-h-[calc(100vh-6rem)]">
                <div className="grid grid-cols-1 lg:grid-cols-2 border-b border-grid">
                    <div className="p-8 lg:p-20 border-r border-grid flex flex-col justify-center">
                        <h1 className="font-display font-black text-6xl lg:text-[100px] leading-[0.85] tracking-tighter uppercase text-primary mb-8">
                            ABOUT <br /> UPAI
                        </h1>
                        <p className="font-mono text-sm lg:text-base text-gray-500 max-w-md leading-relaxed mb-8">
                            We are building the largest AI community in Uttar Pradesh. Our mission is to democratize AI education and foster innovation through hackathons, workshops, and open-source contributions.
                        </p>
                    </div>
                    <div className="bg-surface p-8 lg:p-20 flex items-center justify-center">
                        <div className="w-full h-full bg-grid-pattern opacity-50 relative">
                            {/* Visual Placeholder */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 border-2 border-primary rounded-full flex items-center justify-center">
                                <div className="w-32 h-32 border border-black rounded-full animate-pulse"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
