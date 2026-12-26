import React from "react";
import { Phone, MapPin, Clock } from "lucide-react";
import {
  BUSINESS_INFO,
  NAV_LINKS,
  SERVICES,
  SERVICE_AREAS,
} from "../data/jrRosalesData";

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#193D2C] text-[#D9D0BE] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/15">
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-serif text-3xl font-semibold text-white">
              {BUSINESS_INFO.name}
            </h3>
            <p className="text-sm text-[#D9D0BE]/85 leading-relaxed max-w-sm">
              Family-owned landscaping and lawn care serving Memphis, DeSoto
              County, Olive Branch, and surrounding communities.
            </p>
            <p className="inline-flex items-center gap-1.5 text-xs text-white">
              <MapPin size={14} className="text-[#6F964E]" />
              {BUSINESS_INFO.address}
            </p>
          </div>

          <div>
            <h4 className="font-serif text-lg text-white mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#6F964E] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg text-white mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              {SERVICES.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="hover:text-[#6F964E] transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg text-white mb-4">
              Areas &amp; Contact
            </h4>
            <p className="text-xs text-[#D9D0BE]/80 mb-3">
              {SERVICE_AREAS.slice(0, 3).join(", ")}
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-white hover:text-[#6F964E]"
                >
                  <Phone size={15} /> {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li className="inline-flex items-start gap-2 text-xs text-[#D9D0BE]">
                <Clock size={14} className="text-[#6F964E] shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/70">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights
            reserved.
          </p>
          <p className="text-[#6F964E]">
            Prototype by Dixio for JR Rosales Landscape
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;