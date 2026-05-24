import React from "react";

const occasions = [
  { id: 1, label: "Wedding Stories", image: "/occ-family.png" },
  { id: 2, label: "Pre-Wedding Shoots", image: "/occ-maternity.png" },
  { id: 3, label: "Portrait Sessions", image: "/occ-grad.png" },
  { id: 4, label: "Engagement Moments", image: "/occ-engagement.png" },
  { id: 5, label: "Editorial Shoots", image: "/occ-birthday.png" },
  { id: 6, label: "Action & Biker Shoots", image: "/occ-pet.png" },
];

export function Occasions() {
  return (
    <section id="services" className="w-full py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center gap-4 mb-12">
          <div className="h-px bg-gray-200 flex-1 max-w-[100px]" />
          <h2 className="font-serif text-3xl text-gray-900 text-center">Photography Services for Every Story</h2>
          <div className="h-px bg-gray-200 flex-1 max-w-[100px]" />
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-8">
          {occasions.map((occ) => (
            <div 
              key={occ.id}
              className="relative group overflow-hidden rounded-lg aspect-square cursor-pointer bg-gray-100"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${occ.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-0 w-full text-center px-3">
                <span className="text-white font-bold tracking-wider text-sm lg:text-base uppercase">
                  {occ.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
