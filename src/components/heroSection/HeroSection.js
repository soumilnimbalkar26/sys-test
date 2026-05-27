"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Play, Rocket } from "lucide-react";
import StatCards from "./StatCards";

const HeroSection = () => {
  const countsData = [
    {
      position: "-bottom-6 -left-6",
      bgContainer: "bg-white border border-slate-200",
      titleColor: "text-slate-500",
      valueColor: "text-slate-900",
      title: "Monthly Growth",
      value: "+45%",
    },
    {
      position: "-top-6 -right-6",
      bgContainer: "bg-indigo-600 text-white",
      titleColor: "opacity-80",
      valueColor: "",
      title: "Active Users",
      value: "12K+",
    },
  ];

  const statsData = [
    { value: "250+", label: "Projects" },
    { value: "98%", label: "Success Rate" },
    { value: "120+", label: "Clients" },
  ];
  return (
    <section className="relative overflow-hidden bg-white pt-32 pb-20" id="home">
      {/* Background Blur Effects */}
      {/* <div className="absolute top-0 left-0 w-72 h-72 bg-indigo-200 rounded-full blur-3xl opacity-40"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-200 rounded-full blur-3xl opacity-40"></div> */}

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-100 text-indigo-700 font-medium text-sm">
              <Rocket size={20} /> Digital Growth Experts
            </div>

            {/* Heading */}
            <h1 className="mt-6 text-5xl md:text-6xl font-bold leading-tight text-slate-900">
              Build Your Brand With Modern Digital Solutions
            </h1>

            {/* Description */}
            <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
              We help startups and businesses grow with powerful web
              experiences, modern UI/UX, branding, and scalable digital
              strategies.
            </p>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-6 text-center lg:text-left">
              {statsData?.map((stat, index) => (
                <StatCards key={index} index={index} stat={stat} />
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            {/* Main Card */}
            <div className="relative bg-white rounded-3xl shadow-2xl p-4 md:p-6 border border-slate-200">
              <Image
                src="https://placehold.co/800x600/png"
                alt="Dashboard Preview"
                width={800}
                height={600}
                className="rounded-2xl w-full h-auto"
                priority
              />

              {/* Floating Cards */}
              {countsData?.map((card, index) => (
                <div
                  key={index}
                  className={`absolute ${card.position} ${card.bgContainer} shadow-xl rounded-2xl p-4 hidden sm:block`}
                >
                  <p className={`text-sm ${card.titleColor}`}>{card.title}</p>

                  <h4 className={`text-2xl font-bold mt-1 ${card.valueColor}`}>
                    {card.value}
                  </h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
