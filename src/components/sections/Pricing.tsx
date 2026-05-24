import React from "react";
import { Button } from "@/components/ui/button";
import { SiWhatsapp } from "react-icons/si";

const whatsappLink = "https://wa.me/917002349561";

export function Pricing() {
  return (
    <section id="pricing" className="w-full py-20 bg-white">
      <div className="container mx-auto px-4 text-center max-w-5xl">
        <h2 className="font-serif text-4xl text-gray-900 mb-4">Custom Packages for Your Shoot</h2>
        <p className="text-xl text-gray-600 mb-12 font-light">Packages can be discussed based on event type, location, duration, and deliverables.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* PORTRAIT */}
          <div className="border rounded-lg p-8 flex flex-col items-center bg-white shadow-sm">
            <div className="text-sm font-bold tracking-widest text-gray-500 uppercase mb-4">PORTRAIT</div>
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-6">
              <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Portrait Session</h3>
            <div className="text-3xl font-serif text-primary mb-4">Custom</div>
            <p className="text-gray-500 text-sm mt-auto">Ideal for solo portraits, editorial looks, couple portraits, and personal branding.</p>
          </div>

          {/* MOST POPULAR */}
          <div className="border-2 border-primary rounded-lg p-8 flex flex-col items-center bg-white shadow-xl relative transform md:-translate-y-4">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white text-xs font-bold tracking-widest uppercase px-4 py-1 rounded-full">
              MOST REQUESTED
            </div>
            <div className="text-sm font-bold tracking-widest text-primary uppercase mb-4 mt-2">WEDDING</div>
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
              <span className="text-primary font-bold text-xl">∞</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Wedding Story</h3>
            <div className="text-3xl font-serif text-primary mb-4">Quote</div>
            <div className="bg-yellow-50 text-yellow-800 text-sm font-medium px-3 py-1 rounded mb-4">
              Coverage planned after discussion
            </div>
            <p className="text-gray-500 text-sm mt-auto">For weddings, pre-weddings, engagement ceremonies, and full-day story coverage.</p>
          </div>

          {/* EVENT */}
          <div className="border rounded-lg p-8 flex flex-col items-center bg-white shadow-sm">
            <div className="text-sm font-bold tracking-widest text-gray-500 uppercase mb-4">EVENT</div>
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-6">
              <span className="text-gray-600 font-bold text-xl">24</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Event Coverage</h3>
            <div className="text-3xl font-serif text-primary mb-4">Flexible</div>
            <div className="bg-yellow-50 text-yellow-800 text-sm font-medium px-3 py-1 rounded mb-4">
              Hourly or full-event options
            </div>
            <p className="text-gray-500 text-sm mt-auto">Best for cultural events, lifestyle projects, product visuals, and action shoots.</p>
          </div>
        </div>

        <Button asChild className="bg-primary hover:bg-primary/90 text-white font-bold tracking-wider py-6 px-12 text-lg">
          <a href={whatsappLink} target="_blank" rel="noreferrer">
            <SiWhatsapp className="w-5 h-5" /> REQUEST A QUOTE
          </a>
        </Button>
      </div>
    </section>
  );
}
