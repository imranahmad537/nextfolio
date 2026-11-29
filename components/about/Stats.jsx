export default function Stats() {
    const stats = [
        { title: "Completed Projects", value: "50+" },
        { title: "Client Satisfaction", value: "100%" },
        { title: "Global Certifications", value: "3+" },
        { title: "Cups of Coffee", value: "2.4k" }
    ];

    return (
        <section className="bg-white text-black py-8 sm:py-10 lg:mb-2">
            <div className="px-4 sm:px-6 md:px-12 lg:px-16 max-w-[1900px] mx-auto">
                <div className="max-w-[1700px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 md:gap-8 lg:gap-14 xl:gap-16 items-center border-b border-gray-100 pb-12 sm:pb-16 md:pb-20">
                    {stats.map((stat, idx) => (
                        <div key={idx} className="flex flex-col items-center text-center group">

                            <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[6.5rem] font-medium tracking-tighter leading-none mb-3 sm:mb-5 lg:mb-6 text-black transition-transform group-hover:-translate-y-2 duration-500">
                                {stat.value}
                            </span>
                            <div className="flex items-start gap-2 mb-2 sm:mb-4 lg:mb-6">
                                <span className="text-sm sm:text-base md:text-lg lg:text-[20px] font-medium text-gray-900">{stat.title}</span>
                            </div>

                        </div>
                    ))}
                </div>
            </div>
        </section>

    );
}