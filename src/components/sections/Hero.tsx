import React from "react";
import { Button } from "@/components/ui/button";
import { SiInstagram, SiWhatsapp } from "react-icons/si";

const whatsappLink = "https://wa.me/917002349561";
const instagramLink = "https://www.instagram.com/bijitkakotiphotography/";

export function Hero() {
  return (
    <section className="relative w-full h-[80vh] min-h-[600px] flex items-end justify-start bg-gray-100">
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url(/bijit-hero.jpg)" }}
      >
        <div className="absolute inset-y-0 left-0 w-full lg:w-1/2 bg-black/30 z-10" />
      </div>

      <div className="container relative z-20 px-4 pb-16 lg:pb-24">
        <div className="bg-black/60 backdrop-blur-sm p-6 lg:p-10 rounded-lg max-w-xl text-white">
          <div className="text-primary font-bold tracking-widest text-sm mb-4">BIJIT KAKATI PHOTOGRAPHY</div>
          <h1 className="font-serif text-4xl lg:text-5xl mb-4 leading-tight">
            Wedding, Portrait & Lifestyle Photography
          </h1>
          <p className="text-lg lg:text-xl text-gray-200 mb-8 font-light">
            Cinematic frames, natural emotions, and story-led photography for weddings, pre-weddings, portraits, and events.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <Button asChild className="bg-primary hover:bg-primary/90 text-white font-bold tracking-wider py-6">
              <a href={whatsappLink} target="_blank" rel="noreferrer">
                <SiWhatsapp className="w-4 h-4" /> BOOK ON WHATSAPP
              </a>
            </Button>
            <Button asChild variant="outline" className="border-white text-gray-900 bg-white hover:bg-gray-100 font-bold tracking-wider py-6">
              <a href="#portfolio">VIEW PORTFOLIO</a>
            </Button>
          </div>

          <div className="space-y-2 text-sm text-gray-300 font-medium">
            <div className="flex items-center gap-2">
              <span className="text-yellow-400">★</span> Portfolio by @bijitkakotiphotography
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gray-400">📞</span> 7002349561 / 75789 53874
            </div>
            <div className="flex items-center gap-2">
              <SiInstagram className="text-gray-400 w-4 h-4" />
              <a href={instagramLink} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                Instagram portfolio
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
