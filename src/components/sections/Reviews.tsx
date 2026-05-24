import React from "react";
import { Star } from "lucide-react";

const notes = [
  { name: "Wedding Client", time: "Experience note", text: "A calm, planned approach for wedding-day coverage, with attention to emotion, detail, and natural moments." },
  { name: "Couple Session", time: "Experience note", text: "Guided poses and candid frames designed to keep the session comfortable, personal, and visually polished." },
  { name: "Portrait Client", time: "Experience note", text: "Portrait direction focused on expression, flattering light, clean composition, and a refined editing mood." },
  { name: "Event Client", time: "Experience note", text: "Coverage can be planned around key moments, venue movement, family frames, and documentary details." },
  { name: "Editorial Shoot", time: "Experience note", text: "Creative lighting, styling references, and frame planning can be discussed before the shoot day." },
  { name: "Action Shoot", time: "Experience note", text: "Dynamic framing for motion-based projects, including bike and lifestyle action concepts." },
];

export function Reviews() {
  return (
    <section id="reviews" className="w-full py-20 bg-[#FAFAF8]">
      <div className="container mx-auto px-4 text-center">
        <h2 className="font-serif text-4xl text-gray-900 mb-4">Client Experience</h2>
        <div className="flex items-center justify-center gap-2 mb-12">
          <div className="flex text-yellow-400">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} className="w-5 h-5 fill-current" />
            ))}
          </div>
          <span className="font-bold text-gray-900">Planned</span>
          <span className="text-gray-500 text-sm">for comfortable, story-focused sessions</span>
        </div>
        
        <div className="flex overflow-x-auto pb-8 -mx-4 px-4 snap-x snap-mandatory gap-6 scrollbar-hide">
          {notes.map((note, idx) => (
            <div key={idx} className="flex-none w-80 bg-white border rounded-lg p-6 text-left shadow-sm snap-start flex flex-col">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center font-bold text-gray-600">
                    {note.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 text-sm">{note.name}</div>
                    <div className="text-xs text-gray-500">{note.time}</div>
                  </div>
                </div>
              </div>
              <div className="flex text-yellow-400 mb-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed flex-1">{note.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
