import React from "react";

const photos = [
  "/gallery-1.jpg",
  "/gallery-2.jpg",
  "/gallery-3.jpg",
  "/gallery-4.jpg",
  "/gallery-5.jpg",
  "/gallery-6.jpg",
  "/gallery-7.jpg",
  "/gallery-8.jpg",
  "/gallery-9.jpg",
  "/gallery-10.jpg",
  "/gallery-11.jpg",
  "/gallery-12.jpg",
];

export function Gallery() {
  return (
    <section id="portfolio" className="w-full py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="font-serif text-4xl text-gray-900 mb-4 text-center">Selected Work</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          A portfolio selection from weddings, couple shoots, portraits, editorials, and action photography.
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
          {photos.map((src, idx) => (
            <div key={idx} className="aspect-[4/3] relative rounded-lg overflow-hidden bg-gray-100 group">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url(${src})` }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
