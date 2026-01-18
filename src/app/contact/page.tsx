export default function ContactPage() {
    return (
        <main className="min-h-screen pt-24 pb-20">
            <div className="max-w-[1920px] mx-auto border-x border-grid bg-white min-h-[calc(100vh-6rem)]">
                <div className="grid grid-cols-1 lg:grid-cols-2 border-b border-grid">
                    <div className="p-8 lg:p-20 border-r border-grid flex flex-col justify-center">
                        <h1 className="font-display font-black text-6xl lg:text-[100px] leading-[0.85] tracking-tighter uppercase text-primary mb-8">
                            GET IN <br /> TOUCH
                        </h1>
                        <p className="font-mono text-sm lg:text-base text-gray-500 max-w-md leading-relaxed mb-8">
                            Have questions or want to partner with us? Reach out to the team using the form or social channels.
                        </p>
                    </div>
                    <div className="bg-surface p-8 lg:p-20 flex items-center justify-center">
                        <div className="text-9xl font-display font-black text-grid/20 select-none">@</div>
                    </div>
                </div>
            </div>
        </main>
    );
}
