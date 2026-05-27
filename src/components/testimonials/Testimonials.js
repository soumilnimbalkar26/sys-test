import React from "react";
import Image from "next/image";
import { Star } from "lucide-react";
import TestimoniCards from "./TestimoniCards";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "CEO, PixelCraft",
    image: "https://placehold.co/100x100/png",
    review:
      "Syspree transformed our online presence completely. Their team delivered a stunning website with exceptional performance and modern UI.",
  },
  {
    id: 2,
    name: "Michael Brown",
    role: "Founder, NovaTech",
    image: "https://placehold.co/100x100/png",
    review:
      "Working with Syspree was an amazing experience. Their attention to detail and innovative ideas helped us scale faster than expected.",
  },
  {
    id: 3,
    name: "Emily Davis",
    role: "Marketing Head, BrightLabs",
    image: "https://placehold.co/100x100/png",
    review:
      "The team delivered beyond our expectations. From branding to UI/UX, everything felt premium and highly professional.",
  },
];

const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="pt-32 pb-20 bg-gray-50 mt-4"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-indigo-600 font-semibold">
            Testimonials
          </span>

          <h2 className="mt-4 text-4xl font-bold text-slate-900">
            What Our Clients Say
          </h2>

          <p className="mt-4 text-slate-600">
            Trusted by startups and businesses worldwide for
            delivering modern digital experiences.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {testimonials?.map((item) => (
            <TestimoniCards key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;