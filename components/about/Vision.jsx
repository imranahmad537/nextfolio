import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Vision() {
    return (
        <section className="w-full bg-white text-black py-24 px-6 md:px-16 mx-auto">
            <div className="w-full max-w-[2000px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-stretch">

                <div className="relative group flex justify-center lg:justify-start">
                    <div className="w-full max-w-[680px] h-full overflow-hidden rounded-[3rem] rounded-br-[8rem] shadow-2xl relative min-h-[500px]">
                        <img
                            src="/myprofile.jpeg"
                            alt="Vision Image"
                            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500"></div>
                    </div>
                </div>

                <div className="flex flex-col items-start justify-center gap-6 h-full">
                    <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-black rounded-full"></span>
                        <span className="text-[13px] font-semibold tracking-[0.2em] text-black">
                            My Vision
                        </span>
                    </div>

                    <h2 className="text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-medium tracking-tight leading-[1.05] text-black">
                        Building high-performance software while ensuring security at every step.
                    </h2>

                    <p className="text-lg md:text-[20px] text-black leading-relaxed font-light">
                        I produce good work for good people, with the focus on ensuring the client&apos;s success throughout the full process. Building trust through technical excellence often leads to long-term partnerships and shared growth.
                    </p>

                    <div className="w-full bg-[#D4FF59] p-8 md:p-12 rounded-[2.5rem] flex flex-col gap-10 relative mt-4 shadow-sm">
                        <div className="flex flex-col gap-6">
                            <div className="flex gap-1">
                                <span className="w-2 h-2 bg-black rounded-full"></span>
                                <span className="w-2 h-2 bg-black rounded-full"></span>
                            </div>
                            <p className="text-xl md:text-[1.7rem] font-medium text-black leading-tight tracking-tight">
                                My vision has always been to look after the clients I work with, but to also look after the code security just as much. That will get the best results for everyone.
                            </p>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="w-15 h-15 rounded-full overflow-hidden border-2 border-white/50 shadow-sm">
                                <img src="/myprofile.jpeg" alt="Imran Profile" className="w-full h-full object-cover" />
                            </div>
                            <div className="flex flex-col gap-0.5">
                                <span className="font-semibold text-black text-[15px] uppercase tracking-wider">Imran Ahmad</span>
                                <span className="text-gray-800 text-[13px] tracking-[0.1em] font-medium">FOUNDER & CEO, XDeveloper</span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-4 flex w-full justify-end">
                        <Link href="/contact-us" className="inline-flex items-center gap-3 bg-black text-white px-8 py-3.5 rounded-full font-medium text-[11px] uppercase tracking-[0.2em] hover:bg-[#D4FF59] hover:text-black transition-all duration-500 group shadow-lg">
                            Learn about my work
                            <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}