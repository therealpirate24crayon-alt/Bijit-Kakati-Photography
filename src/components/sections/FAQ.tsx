import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "How do I book a shoot?", a: "You can contact Bijit Kakati Photography through WhatsApp, phone, or Instagram. Share the date, location, shoot type, and reference style to start the discussion." },
  { q: "What types of photography are available?", a: "The portfolio supports weddings, pre-weddings, engagements, portraits, lifestyle shoots, events, editorials, and action or biker shoots." },
  { q: "How is pricing decided?", a: "Pricing depends on shoot type, location, hours of coverage, team requirement, editing requirement, and delivery expectations. A custom quote can be shared after discussion." },
  { q: "Can I share reference photos or mood boards?", a: "Yes. Sharing references helps plan the mood, poses, color style, outfits, and location approach before the shoot." },
  { q: "How will the final photos be delivered?", a: "Edited photographs can be delivered through a private digital gallery or shared drive, based on the agreed workflow." },
  { q: "Can this website be expanded later?", a: "Yes. The current website can later include an admin panel, self-upload gallery, separate albums, booking forms, or client proofing features." },
];

export function FAQ() {
  return (
    <section id="faq" className="w-full py-20 bg-white">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="font-serif text-4xl text-gray-900 mb-12 text-center">Booking FAQs</h2>
        
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, idx) => (
            <AccordionItem key={idx} value={`item-${idx}`}>
              <AccordionTrigger className="text-left font-bold text-lg text-gray-800 hover:text-primary transition-colors">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 text-base leading-relaxed">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
