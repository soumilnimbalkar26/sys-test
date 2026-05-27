"use client";

import Link from "next/link";
import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    {
      name: "Home",
      link: "/",
    },
    {
      name: "Services",
      link: "#services",
    },
    {
      name: "Features",
      link: "#features",
    },
    {
      name: "Portfolio",
      link: "#portfolio",
    },
    {
      name: "Pricing",
      link: "#pricing",
    },
    {
      name: "Testimonials",
      link: "#testimonials",
    },
    {
      name: "FAQ",
      link: "#faq",
    },
    {
      name: "Contact",
      link: "#contact",
    },
  ];

  return (
    <header className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md border-b border-slate-200 z-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/">
            <h1 className="text-2xl font-bold text-indigo-600">Syspree</h1>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((item) => (
              <Link
                key={item.name}
                href={item.link}
                className="text-slate-700 font-bold hover:text-indigo-600 transition-colors duration-300"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          {/* <button className="hidden md:block bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl transition-all duration-300">
            Get Started
          </button> */}

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-slate-800"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 pb-6 bg-white border-t border-slate-200">
          <nav className="flex flex-col gap-4 mt-4">
            {navLinks.map((item) => (
              <Link
                key={item.name}
                href={item.link}
                onClick={() => setIsOpen(false)}
                className="text-slate-700 font-bold hover:text-indigo-600 transition-colors duration-300"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Mobile CTA */}
          {/* <button className="w-full mt-6 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl transition-all duration-300">
            Get Started
          </button> */}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
