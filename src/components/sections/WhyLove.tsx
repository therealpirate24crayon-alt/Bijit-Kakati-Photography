import React from "react";

const reasons = [
  { text: "Story-led framing with a cinematic, emotional style", image: "/love-1.png" },
  { text: "Comfortable direction for natural portraits and couple moments", image: "/love-2.png" },
  { text: "Careful editing focused on mood, detail, and timeless color", image: "/love-3.png" },
];

export function WhyLove() {
  return (
    <section className="w-full py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="font-serif text-4xl text-gray-900 mb-12 text-center">Why Choose Bijit Kakati Photography</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reasons.map((reason, idx) => (
            <div key={idx} className="flex flex-col gap-6 items-center text-center">
              <div className="relative w-full aspect-square rounded-full overflow-hidden bg-gray-100 shadow-md">
                <div 
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${reason.image})` }}
                />
              </div>
              <h3 className="text-xl font-bold text-gray-800 px-4">{reason.text}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
