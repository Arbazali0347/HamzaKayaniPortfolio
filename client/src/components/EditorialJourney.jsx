import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Compass, ShieldCheck } from 'lucide-react';

const EditorialJourney = () => {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#080808] py-24 md:py-32 px-6 md:px-16 overflow-x-clip border-t border-white/5"
    >
      {/* Subtle Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-[#0066FF]/5 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <span className="text-[#0066FF] tracking-[0.7em] uppercase text-[10px] font-bold block mb-4">
            The Standard
          </span>
          <h2 className="text-3xl sm:text-5xl font-light text-white tracking-tight uppercase">
            Discipline <span className="italic font-serif text-white/50">In Motion.</span>
          </h2>
          <p className="text-white/50 text-xs md:text-sm mt-4 tracking-[0.14em] font-light">
            How Hamza Kayani translates multi-generational market mentorship into practical execution.
          </p>
        </div>

        {/* Center Scroll Line + Alternating Cards */}
        <div className="relative space-y-12 md:space-y-20">
          {/* Track (Desktop Center) */}
          <div className="hidden md:block absolute left-1/2 top-4 bottom-4 -translate-x-1/2 w-[1px] bg-white/10 pointer-events-none">
            <motion.div
              style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
              className="w-full h-full bg-gradient-to-b from-[#0066FF] via-[#0066FF] to-[#0066FF]/20"
            />
          </div>

          {/* Card 1: Slides in from LEFT */}
          <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-6 md:gap-12">
            <motion.div
              initial={{ opacity: 0, x: -70 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="relative bg-[#0b0b0b] border border-white/10 hover:border-[#0066FF]/50 rounded-3xl p-7 md:p-10 transition-colors duration-300"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="text-[#0066FF] text-[10px] uppercase tracking-[0.45em] font-bold">
                  01 · Heritage & Mentorship
                </span>
                <span className="w-9 h-9 rounded-full bg-[#0066FF]/10 border border-[#0066FF]/30 flex items-center justify-center text-[#0066FF]">
                  <Compass className="w-4 h-4" />
                </span>
              </div>

              <h3 className="text-2xl md:text-3xl font-light text-white tracking-tight mb-3">
                Second-Generation <span className="italic font-serif text-white/55">Clarity.</span>
              </h3>

              <p className="text-white/60 text-xs md:text-sm leading-relaxed font-light mb-6">
                Shaped under 25+ years of seasoned market heritage, Hamza Kayani leads Trade Alpha Zone in Karachi with a clear focus on structure, patience, and real-chart accountability.
              </p>

              <div className="pt-5 border-t border-white/5 flex flex-wrap items-center justify-between gap-3 text-[10px] uppercase tracking-[0.28em]">
                <span className="text-white/40">Focus: XAU/USD · FX · BTC</span>
                <span className="text-[#0066FF] font-semibold">Karachi Ecosystem</span>
              </div>
            </motion.div>

            {/* Right Node Indicator (Desktop) */}
            <div className="hidden md:flex items-center justify-start pl-6">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-[#0066FF] shadow-[0_0_16px_#0066FF]" />
                <span className="text-[10px] uppercase tracking-[0.4em] text-white/35">
                  Foundation
                </span>
              </div>
            </div>
          </div>

          {/* Card 2: Slides in from RIGHT */}
          <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-6 md:gap-12">
            {/* Left Node Indicator (Desktop) */}
            <div className="hidden md:flex items-center justify-end pr-6 order-2 md:order-1">
              <div className="flex items-center gap-3">
                <span className="text-[10px] uppercase tracking-[0.4em] text-white/35">
                  Execution
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#0066FF] shadow-[0_0_16px_#0066FF]" />
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 70 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="order-1 md:order-2 relative bg-[#0b0b0b] border border-white/10 hover:border-[#0066FF]/50 rounded-3xl p-7 md:p-10 transition-colors duration-300"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="text-[#0066FF] text-[10px] uppercase tracking-[0.45em] font-bold">
                  02 · Execution & Risk
                </span>
                <span className="w-9 h-9 rounded-full bg-[#0066FF]/10 border border-[#0066FF]/30 flex items-center justify-center text-[#0066FF]">
                  <ShieldCheck className="w-4 h-4" />
                </span>
              </div>

              <h3 className="text-2xl md:text-3xl font-light text-white tracking-tight mb-3">
                Practical <span className="italic font-serif text-white/55">Risk First.</span>
              </h3>

              <p className="text-white/60 text-xs md:text-sm leading-relaxed font-light mb-6">
                Built on the principle of "Financial Education for Everyone" — emphasizing fixed stop-losses, disciplined risk-to-reward planning, and live-market execution over guesswork.
              </p>

              <div className="pt-5 border-t border-white/5 flex flex-wrap items-center justify-between gap-3 text-[10px] uppercase tracking-[0.28em]">
                <span className="text-white/40">SMC · ICT · Structure</span>
                <span className="text-[#0066FF] font-semibold">100% Practical</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EditorialJourney;
