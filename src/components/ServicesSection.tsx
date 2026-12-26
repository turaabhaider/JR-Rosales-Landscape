import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { SERVICES, type ServiceItem } from "../data/jrRosalesData";

const ServicesSection: React.FC = () => {
  const coreServices = SERVICES.filter((s) => s.featured);
  const additionalServices = SERVICES.filter((s) => !s.featured);
  const [selectedCore, setSelectedCore] = useState<ServiceItem>(
    coreServices[0] ?? SERVICES[0]
  );

  return (
    <section id="services" className="py-24 bg-white border-y rosales-line">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b rosales-line">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs uppercase tracking-[0.24em] text-[#6F964E] font-bold">
              Our Services
            </span>
            <h2 className="text-4xl sm:text-5xl font-serif font-medium text-[#193D2C]">
              Landscaping, Turf &amp; Property Solutions
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#252B27]/75 max-w-md">
            Routine mowing, sod, fencing, grading, seasonal cleanup, and winter
            snow removal from one family crew.
          </p>
        </div>

        {/* Interactive Spotlight */}
        <div className="grid lg:grid-cols-12 gap-7 items-stretch">
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.article
                key={selectedCore.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="relative rounded-[2rem] overflow-hidden min-h-[380px] sm:min-h-[430px] h-full bg-[#193D2C] text-white flex flex-col justify-end p-7 sm:p-9 shadow-card"
              >
                <img
                  src={selectedCore.image}
                  alt={selectedCore.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-75"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#193D2C] via-[#193D2C]/55 to-transparent"
                  aria-hidden="true"
                />
                <div className="relative z-10 space-y-3 max-w-xl">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#6F964E] text-white text-[10px] uppercase tracking-[0.18em] font-bold">
                    <Sparkles size={11} /> Featured Service
                  </span>
                  <h3 className="text-3xl sm:text-4xl font-serif font-medium text-white">
                    {selectedCore.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#F8F7F0]/90 leading-relaxed">
                    {selectedCore.description}
                  </p>
                  <div className="pt-1">
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F8F7F0] text-[#193D2C] text-xs uppercase tracking-[0.16em] font-bold hover:bg-[#6F964E] hover:text-white transition-colors"
                    >
                      Get a Free Estimate <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-3">
            {coreServices.map((service, index) => {
              const isActive = selectedCore.id === service.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setSelectedCore(service)}
                  className={`group text-left rounded-3xl p-5 sm:p-6 border transition-all flex items-center justify-between gap-4 ${
                    isActive
                      ? "bg-[#193D2C] text-white border-[#193D2C] shadow-soft"
                      : "bg-[#F8F7F0] text-[#252B27] rosales-line hover:border-[#6F964E]"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span className="font-mono text-xs font-bold text-[#6F964E] pt-1">
                      0{index + 1}
                    </span>
                    <div className="space-y-1">
                      <h3
                        className={`text-2xl font-serif font-semibold leading-tight ${
                          isActive ? "text-white" : "text-[#193D2C]"
                        }`}
                      >
                        {service.title}
                      </h3>
                      <p
                        className={`text-xs sm:text-sm leading-relaxed ${
                          isActive ? "text-[#D9D0BE]" : "text-[#252B27]/75"
                        }`}
                      >
                        {service.description}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={18}
                    className={`shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                      isActive ? "text-[#6F964E]" : "text-[#193D2C]"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Full Service Ledger */}
        <div className="rounded-[2rem] bg-[#F8F7F0] border rosales-line shadow-soft divide-y rosales-line overflow-hidden">
          {additionalServices.map((service, idx) => (
            <div
              key={service.id}
              className="group p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5 hover:bg-white/85 transition-colors"
            >
              <div className="flex items-start sm:items-center gap-4 sm:gap-6">
                <span className="font-mono text-xs font-bold text-[#6F964E] shrink-0">
                  {String(idx + 4).padStart(2, "0")}
                </span>
                <div className="w-20 h-16 sm:w-24 sm:h-16 rounded-2xl overflow-hidden bg-[#D9D0BE]/40 shrink-0">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="space-y-1">
                  <h3 className="text-2xl font-serif font-semibold text-[#193D2C] leading-tight">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#252B27]/75 max-w-2xl">
                    {service.description}
                  </p>
                </div>
              </div>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 self-start md:self-center px-5 py-2.5 rounded-full bg-[#193D2C] text-white text-xs uppercase tracking-[0.15em] font-bold hover:bg-[#6F964E] transition-colors shrink-0"
              >
                Get a Free Estimate
                <ArrowUpRight size={14} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;