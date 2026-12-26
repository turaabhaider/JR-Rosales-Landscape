import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Users } from "lucide-react";
import { BUSINESS_INFO } from "../data/jrRosalesData";

const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-[88vh] flex flex-col justify-between overflow-hidden bg-[#193D2C] text-[#F8F7F0]"
    >
      <img
        src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=85"
        alt="Professionally landscaped residential property with lush grass and garden beds"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      <div
        className="absolute inset-0 bg-gradient-to-r from-[#193D2C]/95 via-[#193D2C]/72 to-[#193D2C]/25"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#193D2C]/88 via-transparent to-[#193D2C]/35"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full pt-24 pb-12 flex-1 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="max-w-2xl space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/12 backdrop-blur-md border border-[#D9D0BE]/35 text-xs font-semibold text-white">
            <Users size={14} className="text-[#6F964E]" />
            <span>Family-Owned &amp; Operated | Residential &amp; Commercial</span>
          </div>

          <h1 className="text-4xl sm:text-6xl xl:text-[4.6rem] font-serif font-medium leading-[1.04] text-white">
            Beautiful Landscapes. Better Outdoor Living.
          </h1>

          <p className="text-base sm:text-lg text-[#F8F7F0]/85 leading-relaxed max-w-xl">
            Family-owned landscaping services dedicated to keeping residential
            and commercial properties looking their best throughout Memphis and
            surrounding communities.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#6F964E] text-white text-sm font-bold hover:bg-[#F8F7F0] hover:text-[#193D2C] transition-colors shadow-soft group"
            >
              Request a Free Estimate
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/12 backdrop-blur-md border border-white/30 text-white text-sm font-semibold hover:bg-white/20 transition-colors"
            >
              Explore Our Services
            </a>
          </div>
        </motion.div>
      </div>

      <div className="relative z-10 border-t border-white/15 bg-[#193D2C]/75 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#D9D0BE]">
          <span className="font-semibold text-white">
            {BUSINESS_INFO.name} · {BUSINESS_INFO.address}
          </span>
          <a
            href={BUSINESS_INFO.phoneHref}
            className="font-bold text-white hover:text-[#6F964E] transition-colors"
          >
            {BUSINESS_INFO.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;