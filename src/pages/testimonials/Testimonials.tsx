import React from "react";
import { testinomial } from "../../assets";

type Testimonial = {
  text: string;
  author: string;
};

const testimonials: Testimonial[] = [
  {
    text: "Trip in Minutes made our Bali trip effortless! Everything was well-organized, and the pricing was transparent and unbeatable. Highly recommended!",
    author: "Sanjay",
  },
  {
    text: "Our family vacation to Kerala went smoothly from airport pickup to resort check-in. Quick responses and zero last-minute surprises.",
    author: "Priya M.",
  },
  {
    text: "We rely on Trip in Minutes for our corporate offsites and flight bookings. Coordination is fast, reliable, and stress-free every time.",
    author: "Rohan K.",
  },
];

const Testimonials: React.FC = () => {
  return (
    <section className="w-full bg-white py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 md:mb-12">
          Testimonials
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((item) => (
            <div
              key={item.author}
              className="relative bg-white shadow-xl overflow-hidden rounded-xl"
            >
              {/* Quote Column */}
              <div className="absolute left-0 top-0 h-full w-14 flex items-start justify-center pt-6 z-10">
                <img src={testinomial} alt="quote" className="w-6 h-6" />
              </div>

              {/* Content */}
              <div className="pl-16 pr-6 py-6 relative z-10">
                <p className="text-black text-base leading-relaxed mb-4">
                  {item.text}
                </p>
                <p className="font-semibold text-gray-900 text-sm">
                  – {item.author}
                </p>
              </div>

              {/* Bottom Cut with Shadow */}
              <div className="absolute bottom-0 left-0 w-full h-12 overflow-hidden pointer-events-none">
                <div className="absolute bottom-0 left-0 w-full h-full bg-black/10 blur-lg translate-y-2" />
                <div className="absolute bottom-0 left-0 w-full h-full bg-white transform skew-y-[-4deg] origin-bottom-left" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
