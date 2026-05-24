import React from "react";
import { Link } from "wouter";
import logoPath from "@assets/logo.png";
import { Camera, Menu, Phone, X } from "lucide-react";
import { SiInstagram, SiWhatsapp } from "react-icons/si";
import { Button } from "@/components/ui/button";

const whatsappLink = "https://wa.me/917002349561";
const instagramLink = "https://www.instagram.com/bijitkakotiphotography/";

export function Nav() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm border-b">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/">
            <img src={logoPath} alt="Bijit Kakati Photography" className="h-8 w-auto cursor-pointer" />
          </Link>
          <a
            href={instagramLink}
            target="_blank"
            rel="noreferrer"
            className="hidden lg:flex items-center text-sm font-medium text-gray-700 cursor-pointer hover:text-primary"
          >
            <Camera className="w-4 h-4 mr-1 text-primary" />
            @bijitkakotiphotography
          </a>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6 text-[13px] font-bold tracking-wider text-gray-800">
          <a href="#portfolio" className="hover:text-primary transition-colors">PORTFOLIO</a>
          <a href="#services" className="hover:text-primary transition-colors">SERVICES</a>
          <a href="#how-it-works" className="hover:text-primary transition-colors">PROCESS</a>
          <a href="#pricing" className="hover:text-primary transition-colors">PACKAGES</a>
          <a href="#reviews" className="hover:text-primary transition-colors">CLIENTS</a>
          <a href="#contact" className="hover:text-primary transition-colors">CONTACT</a>
          <a href="tel:+917578953874" className="inline-flex items-center gap-1 hover:text-primary transition-colors">
            <Phone className="w-4 h-4" /> 75789 53874
          </a>
          <Button asChild className="bg-primary hover:bg-primary/90 text-white font-bold tracking-wider rounded">
            <a href={whatsappLink} target="_blank" rel="noreferrer">
              <SiWhatsapp className="w-4 h-4" /> BOOK NOW
            </a>
          </Button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden p-2 text-gray-600"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-16 left-0 w-full bg-white shadow-lg border-b p-4 flex flex-col gap-4">
          <a href="#portfolio" className="font-bold text-sm" onClick={() => setMobileMenuOpen(false)}>PORTFOLIO</a>
          <a href="#services" className="font-bold text-sm" onClick={() => setMobileMenuOpen(false)}>SERVICES</a>
          <a href="#how-it-works" className="font-bold text-sm" onClick={() => setMobileMenuOpen(false)}>PROCESS</a>
          <a href="#pricing" className="font-bold text-sm" onClick={() => setMobileMenuOpen(false)}>PACKAGES</a>
          <a href="#contact" className="font-bold text-sm" onClick={() => setMobileMenuOpen(false)}>CONTACT</a>
          <div className="grid grid-cols-2 gap-3 pt-2">
            <Button asChild className="w-full bg-primary hover:bg-primary/90 text-white">
              <a href={whatsappLink} target="_blank" rel="noreferrer">
                <SiWhatsapp className="w-4 h-4" /> WhatsApp
              </a>
            </Button>
            <Button asChild variant="outline" className="w-full border-gray-300 text-gray-800">
              <a href={instagramLink} target="_blank" rel="noreferrer">
                <SiInstagram className="w-4 h-4" /> Instagram
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
