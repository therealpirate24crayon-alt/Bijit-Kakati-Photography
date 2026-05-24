import React from "react";
import { Check } from "lucide-react";

export function Privacy() {
  return (
    <section className="w-full py-20 bg-[#FAFAF8]">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 w-full">
            <div className="aspect-[4/3] rounded-lg overflow-hidden bg-gray-200">
              <img src="/privacy.png" alt="Couple photography details" className="object-cover w-full h-full" />
            </div>
          </div>
          
          <div className="flex-1 space-y-8">
            <h2 className="font-serif text-4xl text-gray-900">Your memories are handled with care</h2>
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 mt-1"><Check className="text-primary w-6 h-6" /></div>
                <div>
                  <h3 className="font-bold text-xl text-gray-900">Thoughtful Curation</h3>
                  <p className="text-gray-600 mt-1">The strongest frames are selected and edited to preserve the mood of the day.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-shrink-0 mt-1"><Check className="text-primary w-6 h-6" /></div>
                <div>
                  <h3 className="font-bold text-xl text-gray-900">Private Delivery</h3>
                  <p className="text-gray-600 mt-1">Final photos can be delivered through a private digital gallery or shared drive.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-shrink-0 mt-1"><Check className="text-primary w-6 h-6" /></div>
                <div>
                  <h3 className="font-bold text-xl text-gray-900">Usage Discussed Clearly</h3>
                  <p className="text-gray-600 mt-1">Portfolio usage, privacy preferences, and delivery expectations can be discussed before booking.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
