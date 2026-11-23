export default function LifeStyle() {
    const getHobbyIcon = (icon) => {
        switch (icon) {
            case 'Zap': return <Zap className="text-black" size={32} />;
            case 'Coffee': return <Coffee className="text-black" size={32} />;
            case 'Globe': return <Globe className="text-white" size={32} />;
            case 'Shield': return <Shield className="text-black" size={32} />;
            default: return <Play size={32} />;
        }
    };
    return (
        <section className="w-full bg-[#f7f7f5] py-28 px-6 md:px-16">
            <div className="w-full max-w-[1700px] mx-auto flex flex-col gap-14">

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                    <div>
                        <div className="flex items-center gap-2 mb-5">
                            <span className="w-1.5 h-1.5 bg-black rounded-full"></span>
                            <span className="text-[11px] font-bold tracking-[0.3em] uppercase text-black/40">Lifestyle</span>
                        </div>
                        <h2 className="text-5xl md:text-7xl font-medium tracking-tighter leading-[0.85] text-black">
                            Beyond<br />
                            <span className="text-black/20 italic">the Code.</span>
                        </h2>
                    </div>
                    <p className="text-black/40 text-base max-w-[280px] font-light leading-relaxed">
                        The best engineers are lifelong students of the world, not just the screen.
                    </p>
                </div>

                {/* Bento Grid — explicit placement to ensure 4 photos + 1 stat */}
                <div className="grid grid-cols-12 gap-4" style={{ gridTemplateRows: '280px 280px' }}>

                    {/* 1. Hero — col 1-6, rows 1-2 */}
                    <div className="col-start-1 col-end-7 row-start-1 row-end-3 relative overflow-hidden rounded-[2rem] group cursor-pointer shadow-xl">
                        <img
                            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1600&auto=format&fit=crop"
                            alt="Developer at work"
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent"></div>
                        <div className="absolute top-6 left-6">
                            <span className="bg-[#D4FF59] text-black text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full">01</span>
                        </div>
                        <div className="absolute bottom-8 left-8 right-8 text-white">
                            <h3 className="text-3xl font-bold tracking-tight leading-tight mb-2">Digital Craft</h3>
                            <p className="text-white/60 text-sm font-light">Turning ideas into high-performance reality, every single day.</p>
                        </div>
                    </div>

                    {/* 2. Stat card — col 7-10, row 1 */}
                    <div className="col-start-7 col-end-10 row-start-1 row-end-2 bg-[#D4FF59] rounded-[2rem] flex flex-col justify-between p-8 group hover:-translate-y-1 transition-transform duration-300">
                        <span className="text-[10px] font-black tracking-[0.3em] uppercase text-black/40">Satisfied Clients</span>
                        <div>
                            <div className="text-6xl font-black tracking-tighter text-black">100%</div>
                            <p className="text-[11px] font-bold uppercase tracking-widest text-black/50 mt-1">Global satisfaction</p>
                        </div>
                    </div>

                    {/* 3. Portrait photo — col 10-13, rows 1-2 */}
                    <div className="col-start-10 col-end-13 row-start-1 row-end-3 relative overflow-hidden rounded-[2rem] group cursor-pointer shadow-lg">
                        <img
                            src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=800&auto=format&fit=crop"
                            alt="Coffee and reading"
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent"></div>
                        <div className="absolute top-5 left-5">
                            <span className="bg-white/20 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full">02</span>
                        </div>
                        <div className="absolute bottom-6 left-6 text-white">
                            <h3 className="text-xl font-bold tracking-tight">Coffee &amp; Focus</h3>
                            <p className="text-white/50 text-xs mt-1">The ritual before every build</p>
                        </div>
                    </div>

                    {/* 4. Landscape photo — col 7-10, row 2 */}
                    <div className="col-start-7 col-end-10 row-start-2 row-end-3 relative overflow-hidden rounded-[2rem] group cursor-pointer shadow-lg">
                        <img
                            src="https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?q=80&w=900&auto=format&fit=crop"
                            alt="Technology exploration"
                            className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                        <div className="absolute top-4 left-4">
                            <span className="bg-[#D4FF59] text-black text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full">03</span>
                        </div>
                        <div className="absolute bottom-5 left-5 text-white">
                            <h3 className="text-lg font-bold tracking-tight">Tech Research</h3>
                            <p className="text-white/50 text-xs mt-0.5">Always on the frontier</p>
                        </div>
                    </div>

                </div>
            </div>
        </section>

    );
}