import React from "react";
import { MapPin, ExternalLink } from "lucide-react";
import { BUSINESS_INFO, SERVICE_AREAS } from "../data/jrRosalesData";

const MAP_QUERY = encodeURIComponent(BUSINESS_INFO.address);
const MAP_EMBED_SRC = `https://www.google.com/maps?q=${MAP_QUERY}&z=10&output=embed`;
const MAP_OPEN_SRC = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Memphis TN and Olive Branch MS"
)}`;

const ServiceAreasSection: React.FC = () => {
  return (
    <section className="py-24 bg-[#193D2C] text-[#F8F7F0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <span className="text-xs uppercase tracking-[0.24em] text-[#6F964E] font-bold">
              Service Areas
            </span>
            <h2 className="text-4xl sm:text-5xl font-serif font-medium text-white">
              Proudly Serving Memphis &amp; Surrounding Communities
            </h2>
            <p className="text-sm sm:text-base text-[#D9D0BE] leading-relaxed">
              Dispatched from {BUSINESS_INFO.address} across the Mid-South
              state line.
            </p>

            <div className="space-y-2.5 pt-1">
              {SERVICE_AREAS.map((area) => (
                <div
                  key={area}
                  className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/10 border border-white/15 text-sm font-semibold text-white"
                >
                  <MapPin size={16} className="text-[#6F964E] shrink-0" />
                  <span>{area}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[2rem] bg-[#F8F7F0] p-3 shadow-card overflow-hidden">
              <div className="relative h-[400px] sm:h-[440px] rounded-[1.5rem] overflow-hidden bg-[#D9D0BE]/40">
                <iframe
                  title="JR Rosales Landscape Memphis and DeSoto County map"
                  src={MAP_EMBED_SRC}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>
              <div className="px-4 pt-4 pb-2 flex items-center justify-between gap-3 text-[#193D2C]">
                <span className="text-xs uppercase tracking-[0.16em] font-bold">
                  {BUSINESS_INFO.address}
                </span>
                <a
                  href={MAP_OPEN_SRC}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-bold hover:text-[#6F964E]"
                >
                  Google Maps
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceAreasSection;