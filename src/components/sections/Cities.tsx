import React from "react";
import { Button } from "@/components/ui/button";
import { SiInstagram } from "react-icons/si";

const highlights = [
  { name: "Wedding Stories", image: "/city-la.png" },
  { name: "Portrait Sessions", image: "/city-irvine.png" },
  { name: "Action Shoots", image: "/city-sd.png" },
];

const instagramLink = "https://www.instagram.com/bijitkakotiphotography/";

export function Cities() {
  return (
    <section id="experience" className="w-full py-20 bg-[#FAFAF8]">
      <div className="container mx-auto px-4">
        <h2 className="font-serif text-4xl text-gray-900 mb-2 text-center">Portfolio Highlights</h2>
        <p className="text-center text-gray-600 mb-12">A selected look at weddings, portraits, couple stories, and action frames.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {highlights.map((item, idx) => (
            <div key={idx} className="relative rounded-lg overflow-hidden aspect-[4/3] group cursor-pointer bg-gray-200">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url(${item.image})` }}
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
              <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
                <h3 className="text-white font-serif text-2xl md:text-3xl shadow-sm">{item.name}</h3>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center">
          <Button asChild variant="outline" className="border-gray-300 text-gray-800 font-bold tracking-widest px-8">
            <a href={instagramLink} target="_blank" rel="noreferrer">
              <SiInstagram className="w-4 h-4" /> VIEW INSTAGRAM
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
