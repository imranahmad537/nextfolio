import { ArrowDownRight } from "lucide-react";

export default function AboutIntro() {
    return (

        <section className="w-full bg-white text-black py-10 px-6 md:px-16 mx-auto" >
            <div className="w-full max-w-[1600px] mx-auto flex flex-col gap-16">
                <div className="flex justify-center">
                    <div className="inline-flex items-center gap-2 bg-[#D4FF59]  transition-all duration-300 text-black px-8 py-3 rounded-full font-medium text-[11px] uppercase tracking-[0.2em] shadow-sm cursor-pointer group">
                        Learn about us
                        <ArrowDownRight size={16} className="group-hover:translate-x-1 group-hover:translate-y-1 transition-transform" />
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start mt-8">
                    <div className="lg:col-span-12 xl:col-span-7 flex flex-col items-start translate-y-2">
                        <h2 className="text-4xl md:text-5xl lg:text-[2.8rem] font-medium tracking-tight leading-[1.15]   text-black max-w-[950px] ">
                            <span className="text-[14px]  font-medium text-black mr-30 inline-block transform tracking-tight leading-[1.1] -translate-y-1">
                                <span className="w-1.5 h-1.5 bg-black  rounded-full inline-block mr-3 mb-0.5"></span>
                                About us
                            </span>
                            Expert full-stack developer and cyber security specialist building resilient, high-performance web applications
                        </h2>
                    </div>

                    <div className="lg:col-span-12 xl:col-span-5 ">
                        <div className="text-[18px] md:text-[16px] text-black leading-relaxed font-light flex flex-col gap-3">
                            <p>
                                I am a globally certified professional specializing in the <span className="px-1.5 py-0.5 bg-gray-100/80 rounded font-semibold text-black inline-block">MERN Stack</span> and <span className="px-1.5 py-0.5 bg-gray-100/80 rounded font-semibold text-black inline-block">Cyber Security</span>, dedicated to delivering secure and scalable digital solutions.
                            </p>
                            <p>
                                With over a decade of dedication to technical excellence, I ensure every project is built with a security-first mindset, offering creative talent, industry knowledge and extremely high standards.
                            </p>
                            <p>
                                I work with ambitious businesses to tailor services to suit their specific needs. My preferred technology stack for building modern web applications is the <span className="px-1.5 py-0.5 bg-gray-100/80 rounded font-semibold text-black inline-block">MERN Stack</span> combined with robust security protocols.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section >
    );
}