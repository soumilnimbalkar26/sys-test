import React from "react";
import Image from "next/image";

const clients = [
  {
    id: 1,
    name: "Google",
    logo: "https://placehold.co/160x80/png",
  },
  {
    id: 2,
    name: "Spotify",
    logo: "https://placehold.co/160x80/png",
  },
  {
    id: 3,
    name: "Netflix",
    logo: "https://placehold.co/160x80/png",
  },
  {
    id: 4,
    name: "Slack",
    logo: "https://placehold.co/160x80/png",
  },
  {
    id: 5,
    name: "Airbnb",
    logo: "https://placehold.co/160x80/png",
  },
];

const Clients = () => {
  return (
    <section
      id="clients"
      className="relative overflow-hidden bg-white pt-32 pb-20"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        
        {/* Heading */}
        <div className="text-center">
          <span className="text-indigo-600 font-semibold uppercase tracking-wider">
            Trusted Worldwide
          </span>

          <h2 className="mt-4 text-4xl font-bold text-slate-900">
            Our Clients
          </h2>

          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            We collaborate with leading startups and global
            companies to create impactful digital experiences.
          </p>
        </div>

        {/* Clients Strip */}
        <div className="mt-14 bg-linear-to-r from-indigo-600 to-purple-600 rounded-3xl p-8 md:p-10 shadow-2xl">
          <div className="flex flex-wrap justify-around items-center gap-8">
            
            {clients.map((client) => (
              <div
                key={client.id}
                className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 flex items-center justify-center hover:bg-white/20 transition-all duration-300"
              >
                <Image
                  src={client.logo}
                  alt={client.name}
                  width={140}
                  height={60}
                  className="object-contain opacity-90 hover:opacity-100 transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Clients;