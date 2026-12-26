import React from "react";
import { Users, Building2, Layers, ClipboardCheck } from "lucide-react";
import { WHY_CHOOSE_ITEMS } from "../data/jrRosalesData";

const ICONS = [Users, Building2, Layers, ClipboardCheck];

const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-24 bg-white border-y rosales-line">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
          <span className="text-xs uppercase tracking-[0.24em] text-[#6F964E] font-bold">
            Our Promise
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif font-medium text-[#193D2C]">
            Why Choose JR Rosales Landscape?
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div
                key={item.title}
                className="rounded-3xl bg-[#F8F7F0] border rosales-line p-6 shadow-soft space-y-4"
              >
                <div className="w-11 h-11 rounded-2xl bg-[#193D2C] text-[#6F964E] flex items-center justify-center">
                  <Icon size={20} />
                </div>
                <h3 className="text-2xl font-serif font-semibold text-[#193D2C]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#252B27]/75 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;