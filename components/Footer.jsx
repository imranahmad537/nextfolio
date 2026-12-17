"use client";
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, ArrowUpRight, Globe } from 'lucide-react';

const Footer = () => {
  const ACCENT_GREEN = '#B8F146';

  const navLinks = [
    // {
    //   title: "Learn",
    //   links: ["About"]
    // },
    {
      title: "Explore",
      links: [
        { name: "Home", href: "/" },
        { name: "Work", href: "/work", tag: "NEW" },
        { name: "Services", href: "/services" },
        { name: "Contact", href: "/contact-us" },
        { name: "About", href: "/about" },
      ]
    },
  ];

  return (
    <footer className="bg-[#080808] rounded-t-4xl pt-24 pb-2 px-6 md:px-12 lg:px-20 text-white font-inter">
      <div className="max-w-[1600px] mx-auto">

        {/* Top Section: CTA and Navigation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20">

          {/* Column 1: Big CTA (Span 5) */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <h2 className="text-5xl md:text-6xl font-medium text-white mb-10 leading-[1.1] tracking-tight">
              Do you like <br />
              what you see?
            </h2>

            <motion.a
              href="/contact-us"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center justify-between group bg-[#D4FF59] text-black font-medium py-3 px-8 rounded-full text-xl transition-all shadow-[0_0_20px_rgba(184,241,70,0.3)]"
            >
              Start a project
              <div className="ml-4 bg-black rounded-full p-1 text-[#B8F146] group-hover:rotate-45 transition-transform duration-300">
                <ArrowUpRight size={20} strokeWidth={3} />
              </div>
            </motion.a>

            {/* <div className="mt-10 flex items-center space-x-4 p-4 rounded-2xl bg-white/5 border border-white/10">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-[#080808] bg-gray-600" />
                ))}
              </div>
              <div>
                <p className="text-xs font-bold text-white tracking-wide uppercase">5.0 Rating</p>
                <p className="text-[10px] text-white/50 tracking-widest uppercase">From 69+ clients</p>
              </div>
            </div> */}
          </div>

          {/* Column 2 & 3: Nav (Span 4) */}
          <div className="lg:col-span-3 grid grid-cols-2 gap-8">
            {navLinks.map((section) => (
              <div key={section.title}>
                <h3 className="text-xs font-bold text-white/30 uppercase tracking-[0.2em] mb-6">{section.title}</h3>
                <ul className="space-y-3">
                  {section.links.map((link, index) => (
                    <li key={index}>
                      <a
                        href={link.href || `/${link.name.toLowerCase()}`}
                        className="text-lg text-white/70 hover:text-[#B8F146] transition-colors flex items-center group"
                      >
                        {typeof link === 'string' ? link : link.name}
                        {link.tag && (
                          <span className="ml-2 px-2 py-0.5 text-[10px] font-black rounded-md bg-[#B8F146] text-black">
                            {link.tag}
                          </span>
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Column 4: Contact (Span 3) */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold text-white/30 uppercase tracking-[0.2em] mb-6">Get in touch</h3>
            <div className="space-y-4">
              <a href="tel:00923131240764" className="flex items-center group text-lg text-white/70 hover:text-white transition-colors">
                <div className="w-10 h-10 shrink-0 rounded-full bg-white/5 flex items-center justify-center mr-4 group-hover:bg-[#B8F146]/20 transition-colors">
                  <Phone size={18} className="group-hover:text-[#B8F146]" />
                </div>
                <span>0092 313 1240764</span>
              </a>

              <a href="mailto:itsimran.dev@gmail.com" className="flex items-center group text-white/70 hover:text-white transition-colors">
                <div className="w-10 h-10 shrink-0 rounded-full bg-white/5 flex items-center justify-center mr-4 group-hover:bg-[#B8F146]/20 transition-colors">
                  <Mail size={18} className="group-hover:text-[#B8F146]" />
                </div>
                <span className="whitespace-nowrap text-sm sm:text-base xl:text-lg">itsimran.dev@gmail.com</span>
              </a>

              <div className="flex items-start group text-lg text-white/70 leading-relaxed">
                <div className="w-10 h-10 shrink-0 rounded-full bg-white/5 flex items-center justify-center mr-4 mt-1">
                  <MapPin size={18} />
                </div>
                <span>Peshawar, <br /> Khyber Pakhtunkhwa, Pakistan</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright and Legal */}
        <div className="pt-5 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          {/* <p className="lg:text-9xl text-5xl text-white/30 ">
            <span className="text-[#B8F146]">x</span>Developer
          </p> */}
          <p className="lg:text-8xl text-5xl font-semibold text-white">
            Empowering Since 2022
          </p>
          {/* <div className="flex space-x-8 text-sm text-white/40 uppercase tracking-widest font-medium">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <span className="hidden md:inline">© 2026 By ImranAhmad</span>
          </div> */}
        </div>
      </div>
      {/* New Added Bottom Legal Text */}
      <div className="mt-10 flex flex-col md:flex-row justify-between items-center text-[14px] text-white/30 gap-4">
        <div className="flex items-center gap-4">
          <span className="font-bold text-white/50">xDeveloper.</span>
          <span>© MadebyImranAhmad 2026</span>
          {/* <span>|</span> */}
          {/* <span>Company Reg Number 10529058</span> */}
        </div>
        <div className="flex items-center gap-6">
          <span>Digital Solutions Provider</span>
          <span>Privacy Policy (you really care?)</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
