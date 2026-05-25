import React from "react";
import { marqueeItems } from "../data/mockData";

const MarqueeBanner: React.FC = () => {
  const items = [...marqueeItems, ...marqueeItems];

  return (
    <section className="bg-[#E60023] py-3 md:py-4 overflow-hidden">
      <div className="animate-marquee flex items-center whitespace-nowrap">
        {items.map((item, i) => (
          <React.Fragment key={i}>
            <span className="text-white/90 text-xs sm:text-sm md:text-base font-bold tracking-[0.2em] mx-4 sm:mx-6 md:mx-8">
              {item}
            </span>
            <span className="text-white/40 mx-2">&#9670;</span>
          </React.Fragment>
        ))}
      </div>
    </section>
  );
};

export default MarqueeBanner;
