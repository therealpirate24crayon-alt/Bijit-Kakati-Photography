import React from "react";

const specialties = [
  "Weddings",
  "Pre-Wedding",
  "Engagement",
  "Portraits",
  "Lifestyle",
  "Editorial",
  "Events",
  "Action Shoots",
  "Couple Stories",
];

export function PressBar() {
  return (
    <section className="w-full bg-white py-6 border-b">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-6">
        <div className="text-xs font-bold text-gray-400 tracking-widest whitespace-nowrap">
          SPECIALIZED IN:
        </div>
        <div className="flex-1 overflow-hidden relative">
          <div className="flex gap-8 items-center animate-pulse md:animate-none overflow-x-auto scrollbar-hide whitespace-nowrap text-gray-300 font-serif text-xl italic">
            {specialties.map((item, idx) => (
              <span key={idx} className="hover:text-gray-400 transition-colors cursor-default">
                {item}
              </span>
            ))}
          </div>
        </div>
        <a href="#contact" className="text-sm font-semibold text-primary hover:underline whitespace-nowrap">
          Discuss your shoot &rarr;
        </a>
      </div>
    </section>
  );
}
