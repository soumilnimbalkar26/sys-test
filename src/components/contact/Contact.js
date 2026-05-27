"use client";

import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { useRouter } from "next/navigation";

const Contact = () => {
  const router = useRouter();
  const services = [
    "Web Development",
    "UI/UX Design",
    "SEO Optimization",
    "Brand Strategy",
    "Digital Marketing",
  ];

  const contact = [
    {
      type: "Address",
      value: "Mumbai, Maharashtra, India",
      icon: <MapPin size={20} className="text-indigo-500 mt-1" />,
    },
    {
      type: "Phone",
      value: "+91 12345 67890",
      icon: <Phone size={20} className="text-indigo-500" />,
    },
    {
      type: "email",
      value: "abc@gmail.com",
      icon: <Mail size={20} className="text-indigo-500" />,
    },
  ];
  return (
    <footer id="contact" className="bg-slate-950 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <h2 className="text-3xl font-bold text-indigo-500">Syspree</h2>

            <p className="mt-5 text-slate-400 leading-relaxed">
              We create modern digital experiences that help businesses grow
              faster and stand out online.
            </p>
          </div>

          {/* Quick Links */}

          {/* Services */}
          <div>
            <h3 className="text-xl font-semibold">Services</h3>

            <ul className="mt-6 space-y-4 text-slate-400">
              {services.map((service, index) => (
                <li key={index}>{service}</li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-semibold">Contact Us</h3>

            <div className="mt-6 space-y-5 text-slate-400">
              {contact.map((item, index) => (
                <div className="flex items-start gap-3" key={index}>
                  {item.icon}

                  {item.type === "email" ? (
                    <a
                      href={`mailto:${item.value}`}
                      className="hover:text-indigo-500 transition-all duration-300"
                    >
                      {item.value}
                    </a>
                  ) : item.type === "phone" ? (
                    <a
                      href={`tel:${item.value}`}
                      className="hover:text-indigo-500 transition-all duration-300"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p>{item.value}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm text-center md:text-left">
            © 2026 Syspree. All rights reserved.
          </p>

          <div className="flex items-center gap-6 text-sm text-slate-500">
            <div
              onClick={() => router.push("/privacy-policy")}
              className="hover:text-indigo-500 transition-all duration-300 underline cursor-pointer"
            >
              Privacy Policy
            </div>

            <div
            
              onClick={() => router.push("/terms-and-conditions")}
              className="hover:text-indigo-500 transition-all duration-300 underline cursor-pointer"
            >
              Terms & Conditions
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
