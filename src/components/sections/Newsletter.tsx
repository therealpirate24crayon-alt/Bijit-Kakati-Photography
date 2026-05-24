import React from "react";
import { Button } from "@/components/ui/button";
import { SiInstagram, SiWhatsapp } from "react-icons/si";
import { Phone } from "lucide-react";

const whatsappLink = "https://wa.me/917002349561";
const instagramLink = "https://www.instagram.com/bijitkakotiphotography/";

export function Newsletter() {
  return (
    <section id="contact" className="w-full py-16 bg-[#2B2B2B] text-white">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        <h2 className="font-serif text-3xl font-bold tracking-wider mb-4 uppercase">BOOK YOUR PHOTOGRAPHY SESSION</h2>
        <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
          For weddings, portraits, pre-weddings, events, and custom creative shoots, contact Bijit Kakati Photography directly.
        </p>
        
        <div className="flex flex-col sm:flex-row max-w-2xl mx-auto gap-4 justify-center">
          <Button asChild className="bg-primary hover:bg-primary/90 text-white font-bold tracking-widest py-6 px-8 rounded">
            <a href={whatsappLink} target="_blank" rel="noreferrer">
              <SiWhatsapp className="w-5 h-5" /> WHATSAPP
            </a>
          </Button>
          <Button asChild variant="outline" className="border-white text-gray-900 bg-white hover:bg-gray-100 font-bold tracking-widest py-6 px-8 rounded">
            <a href="tel:+917578953874">
              <Phone className="w-5 h-5" /> CALL NOW
            </a>
          </Button>
          <Button asChild variant="outline" className="border-gray-500 text-white hover:bg-white/10 font-bold tracking-widest py-6 px-8 rounded">
            <a href={instagramLink} target="_blank" rel="noreferrer">
              <SiInstagram className="w-5 h-5" /> INSTAGRAM
            </a>
          </Button>
        </div>

        <div className="mt-8 text-sm text-gray-400">
          Phone: <a className="hover:text-white" href="tel:+917002349561">7002349561</a> / <a className="hover:text-white" href="tel:+917578953874">75789 53874</a>
        </div>
      </div>
    </section>
  );
}
