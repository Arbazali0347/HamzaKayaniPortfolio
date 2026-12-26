import React from 'react';
import { motion } from 'framer-motion';
import showcase from '../assets/show4.webp';
import showcase2 from '../assets/show2.webp';
import showcase3 from '../assets/show_3.jpg';
import showcase4 from '../assets/show3.webp';

const showcaseItems = [
  {
    id: 1,
    img: showcase3,
    alt: 'Trade Alpha Zone grand event highlight',
    layoutClass: 'col-span-1 md:col-span-2 h-[320px] sm:h-[380px] md:h-[460px]',
  },
  {
    id: 2,
    img: showcase2,
    alt: 'Live trading competition and mentorship session',
    layoutClass: 'col-span-1 md:col-span-1 h-[320px] sm:h-[380px] md:h-[460px]',
  },
  {
    id: 3,
    img: showcase,
    alt: 'Award ceremony and community milestone',
    layoutClass: 'col-span-1 md:col-span-1 h-[280px] sm:h-[320px] md:h-[340px]',
  },
  {
    id: 4,
    img: showcase4,
    alt: 'Campus initiative led by Hamza Kayani',
    layoutClass: 'col-span-1 md:col-span-2 h-[280px] sm:h-[320px] md:h-[340px]',
  },
];

const Showcase = () => {
  return (
    <section className="bg-[#080808] py-20 md:py-28 px-6 md:px-20 overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-12 md:mb-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="max-w-xl"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-[1px] bg-[#0066FF]" />
              <span className="text-[#0066FF] tracking-[0.5em] uppercase text-[10px] font-semibold">
                Impact & Milestones
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight leading-tight">
              Where <span className="italic font-serif opacity-70">Vision</span>
              <br />
              Transforms Communities.
            </h2>
          </motion.div>

          <p className="max-w-xs text-gray-300/60 text-[11px] font-light leading-relaxed tracking-widest uppercase italic">
            A visual showcase of TAZ grand events, live trading competitions, award ceremonies, and campus initiatives led by Hamza Kayani.
          </p>
        </div>

        {/* Lightweight Asymmetric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {showcaseItems.map((item) => (
            <div
              key={item.id}
              className={`relative overflow-hidden group rounded-sm bg-[#111] border border-white/5 ${item.layoutClass}`}
            >
              <img
                src={item.img}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover opacity-75 group-hover:opacity-100 group-hover:scale-[1.03] transition-[transform,opacity] duration-500 ease-out"
              />

              {/* Lightweight Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/85 via-transparent to-transparent pointer-events-none" />

              {/* Bottom Accent Line */}
              <div className="absolute bottom-6 left-6 right-6 pointer-events-none">
                <div className="w-8 group-hover:w-full h-[1px] bg-[#0066FF] transition-[width] duration-400 ease-out" />
              </div>

              {/* Corner Frame */}
              <div className="absolute top-5 right-5 w-5 h-5 border-t border-r border-white/20 group-hover:border-[#0066FF] transition-colors duration-300 pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Bottom Accent */}
        <div className="mt-14 md:mt-16 flex justify-center">
          <div className="flex flex-col items-center">
            <p className="text-[9px] tracking-[0.8em] text-white/30 uppercase mb-4 text-center">
              Trade Alpha Zone Ecosystem — Karachi
            </p>
            <div className="w-[1px] h-12 bg-gradient-to-b from-[#0066FF] to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Showcase;
