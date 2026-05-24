import React from "react";

export function Stats() {
  return (
    <section className="w-full bg-[#FAFAF8] py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-gray-200">
          <div className="py-4 md:py-0">
            <div className="font-serif text-5xl font-bold text-gray-900 mb-2">01</div>
            <div className="text-sm font-bold tracking-widest text-gray-500 uppercase">WEDDINGS & PRE-WEDDINGS</div>
          </div>
          <div className="py-4 md:py-0">
            <div className="font-serif text-5xl font-bold text-gray-900 mb-2">02</div>
            <div className="text-sm font-bold tracking-widest text-gray-500 uppercase">PORTRAITS & EDITORIAL</div>
          </div>
          <div className="py-4 md:py-0">
            <div className="font-serif text-5xl font-bold text-gray-900 mb-2">03</div>
            <div className="text-sm font-bold tracking-widest text-gray-500 uppercase">EVENTS & ACTION SHOOTS</div>
          </div>
        </div>
      </div>
    </section>
  );
}
