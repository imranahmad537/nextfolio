export default function Stats() {
    const stats = [
        { title: "Completed Projects", value: "50+" },
        { title: "Client Satisfaction", value: "100%" },
        { title: "Global Certifications", value: "3+" },
        { title: "Cups of Coffee", value: "2.4k" }
    ];

    return (
        <section className="bg-white text-black py-10 lg:mb-2 ">
            <div className="px-6 md:px-16 max-w-[1900px] mx-auto">
                <div className="max-w-[1700px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-16 items-center border-b border-gray-100 pb-20">
                    {stats.map((stat, idx) => (
                        <div key={idx} className="flex flex-col items-center text-center group">

                            <span className="text-6xl md:text-7xl lg:text-[6.5rem] font-medium tracking-tighter leading-none mb-6 text-black transition-transform group-hover:-translate-y-2 duration-500">
                                {stat.value}
                            </span>
                            <div className="flex items-start gap-2 mb-6">
                                <span className="text-[20px] font-medium text-gray-900">{stat.title}</span>
                            </div>

                        </div>
                    ))}
                </div>
            </div>
        </section>

    );
}