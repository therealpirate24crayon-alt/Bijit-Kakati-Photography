import React from "react";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="w-full py-20 bg-[#FAFAF8]">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 space-y-10">
            <h2 className="font-serif text-4xl text-gray-900 mb-8">How It Works</h2>
            
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 rounded-full border-2 border-primary text-primary flex items-center justify-center font-serif text-2xl font-bold">1</div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Share your requirement</h3>
                <p className="text-gray-600 text-lg">Send the date, location, shoot type, and reference style through WhatsApp or Instagram.</p>
              </div>
            </div>
            
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 rounded-full border-2 border-primary text-primary flex items-center justify-center font-serif text-2xl font-bold">2</div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Plan the visual story</h3>
                <p className="text-gray-600 text-lg">The shoot plan, timing, location mood, outfits, and key frames are discussed before the session.</p>
              </div>
            </div>
            
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 rounded-full border-2 border-primary text-primary flex items-center justify-center font-serif text-2xl font-bold">3</div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Shoot, edit, and deliver</h3>
                <p className="text-gray-600 text-lg">Your selected photographs are professionally edited and delivered in a digital gallery.</p>
              </div>
            </div>
          </div>
          
          <div className="flex-1 w-full relative">
            <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-2xl relative bg-gray-200">
              <img src="/how-it-works.png" alt="Couple photography collage" className="object-cover w-full h-full" />
            </div>
            {/* Decorative background shape */}
            <div className="absolute -bottom-6 -right-6 w-full h-full bg-primary/10 rounded-lg -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
