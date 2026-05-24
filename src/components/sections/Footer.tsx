import React from "react";
import logoPath from "@assets/logo.png";
import { SiInstagram, SiWhatsapp } from "react-icons/si";
import { Camera, Phone } from "lucide-react";

const instagramLink = "https://www.instagram.com/bijitkakotiphotography/";
const whatsappLink = "https://wa.me/917002349561";

export function Footer() {
  return (
    <footer className="w-full bg-[#1A1A1A] text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          <div className="space-y-6">
            <img src={logoPath} alt="Bijit Kakati Photography" className="h-10 brightness-0 invert" />
            <div className="flex gap-4">
              <a href={instagramLink} target="_blank" rel="noreferrer" aria-label="Instagram" className="text-gray-400 hover:text-white transition-colors"><SiInstagram className="w-5 h-5" /></a>
              <a href={whatsappLink} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="text-gray-400 hover:text-white transition-colors"><SiWhatsapp className="w-5 h-5" /></a>
              <a href="tel:+917002349561" aria-label="Phone" className="text-gray-400 hover:text-white transition-colors"><Phone className="w-5 h-5" /></a>
            </div>
            <div className="text-sm text-gray-400 mt-4 space-y-1">
              <p>bijitkakotiphotography</p>
              <p>Wedding, portrait, lifestyle and event photography.</p>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4 text-white uppercase tracking-wider">Explore</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#portfolio" className="hover:text-primary transition-colors">Portfolio</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Services</a></li>
              <li><a href="#how-it-works" className="hover:text-primary transition-colors">Process</a></li>
              <li><a href="#pricing" className="hover:text-primary transition-colors">Packages</a></li>
              <li><a href="#faq" className="hover:text-primary transition-colors">FAQs</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4 text-white uppercase tracking-wider">Services</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>Wedding Stories</li>
              <li>Pre-Wedding Shoots</li>
              <li>Portrait Sessions</li>
              <li>Engagement Moments</li>
              <li>Events & Action Shoots</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4 text-white uppercase tracking-wider">Contact</h4>
            <p className="text-sm text-gray-400 mb-4">For date availability, shoot planning, or a custom quote, contact directly.</p>
            <div className="space-y-3 text-sm text-gray-400">
              <a href="tel:+917002349561" className="flex items-center gap-2 hover:text-primary transition-colors"><Phone className="w-4 h-4" /> 7002349561</a>
              <a href="tel:+917578953874" className="flex items-center gap-2 hover:text-primary transition-colors"><Phone className="w-4 h-4" /> 75789 53874</a>
              <a href={instagramLink} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors"><Camera className="w-4 h-4" /> Instagram Portfolio</a>
            </div>
          </div>

        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap gap-4 text-xs text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of use</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
          <div className="text-xs text-gray-500">
            &copy; 2026 Bijit Kakati Photography
          </div>
        </div>
      </div>
    </footer>
  );
}
