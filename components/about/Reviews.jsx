import { ArrowUpRight, ArrowDownRight, Play, Zap, Coffee, Globe, Shield } from 'lucide-react';
export default function Reviews() {
    const reviews = [
        { color: "bg-[#f5f5f5]", stars: "★★★★★", text: "Imran built an astoundingly fast and scalable platform using the MERN stack. His attention to detail and security-first mindset gave us incredible peace of mind. Highly recommend his services!", author: "Ali Khan", role: "Startup Founder" },
        { color: "bg-[#f5f5f5]", stars: "★★★★★", text: "Working with Imran was a breeze. He translated our complex business requirements into a sleek, highly functional web app. The performance optimizations he implemented were world-class.", author: "Sarah Jenkins", role: "Tech Lead" },
        { color: "bg-[#f5f5f5]", stars: "★★★★★", text: "Not only is he a brilliant full-stack developer, but his understanding of cybersecurity meant our e-commerce platform launched without a single vulnerability flagged in our audit.", author: "David Wallace", role: "E-Commerce Director" },
    ];


    return (
        <section className="px-6 md:px-16 max-w-[1900px] mx-auto mb-2 overflow-hidden py-32">
            <div className="flex flex-col lg:flex-row gap-12 items-center">
                <div className="lg:w-1/3 flex flex-col items-start min-w-[300px] z-20 bg-white pr-8">
                    <div className="flex items-center gap-2 text-yellow-500 text-sm mb-4">
                        <span>★★★★★</span>
                        <span className="text-gray-500 text-xs">5.0 from verified clients</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-medium tracking-tight leading-[1.1] mb-8">
                        People love my work, and I love building for them
                    </h2>
                    <button className="bg-[#D4FF59] hover:bg-[#c6f846] transition-colors text-black px-6 py-2.5 rounded-full flex items-center gap-2 font-bold text-sm shadow-[2px_2px_0_0_#000]">
                        Read more Reviews <ArrowUpRight size={18} />
                    </button>
                </div>

                <div className="lg:w-2/3 relative w-full overflow-hidden py-4">
                    <div className="absolute left-0 top-0 h-full w-24 z-10 pointer-events-none bg-gradient-to-r from-white to-transparent" />
                    <div className="animate-marquee gap-6 flex items-stretch">
                        {[...reviews, ...reviews, ...reviews].map((review, idx) => (
                            <div key={idx} className={`${review.color} p-8 md:p-10 rounded-[3rem] w-[350px] h-[350px] md:w-[450px] md:h-[450px] flex flex-col justify-between flex-shrink-0 cursor-grab active:cursor-grabbing hover:shadow-lg transition-all`}>
                                <div>
                                    <div className="text-2xl tracking-widest mb-6">{review.stars}</div>
                                    <p className="text-lg md:text-xl leading-relaxed tracking-tight mb-12">
                                        {review.text}
                                    </p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-lg bg-[#D4FF59] flex items-center justify-center font-bold text-xl uppercase">
                                        {review.author[0]}
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="font-bold text-sm">{review.author}</span>
                                        <span className="text-xs text-gray-500">{review.role}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>

    );
}