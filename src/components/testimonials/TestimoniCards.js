import { Star } from "lucide-react";
import Image from "next/image";
import React from "react";

const TestimoniCards = ({ item }) => {
  return (
    <>
      <div
        key={item.id}
        className="bg-white rounded-3xl p-8 shadow-lg border border-slate-100 hover:-translate-y-2 transition-all duration-300"
      >
        {/* Stars */}
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, index) => (
            <Star
              key={index}
              size={18}
              className="fill-yellow-400 text-yellow-400"
            />
          ))}
        </div>

        {/* Review */}
        <p className="mt-6 text-slate-600 leading-relaxed">“{item.review}”</p>

        {/* User */}
        <div className="flex items-center gap-4 mt-8">
          <Image
            src={item.image}
            alt={item.name}
            width={60}
            height={60}
            className="rounded-full"
          />

          <div>
            <h4 className="font-semibold text-slate-900">{item.name}</h4>

            <p className="text-sm text-slate-500">{item.role}</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default TestimoniCards;
