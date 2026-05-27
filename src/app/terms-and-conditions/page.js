import React from "react";

export const metadata = {
  title: "Terms and Conditions",
  description: "Terms and conditions for our services.",
};

const termsSections = [
  {
    id: 1,
    title: "1. Introduction",
    content:
      "By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.",
  },
  {
    id: 2,
    title: "2. Intellectual Property Rights",
    content:
      "Other than the content you own, under these Terms, we and/or our licensors own all the intellectual property rights and materials contained in this website. You are granted limited license only for purposes of viewing the material contained on this website.",
  },
  {
    id: 3,
    title: "3. Restrictions",
    content:
      "You are specifically restricted from publishing website material in any other media, selling or commercializing website material, publicly performing website material, damaging the website, or impacting user access to the website.",
    list: [
      "Publishing any website material in any other media",
      "Selling or commercializing website material",
      "Publicly performing website material",
      "Using this website in a damaging way",
      "Impacting user access to this website",
    ],
  },
  {
    id: 4,
    title: "4. Limitation of Liability",
    content:
      "In no event shall we, nor any of our officers, directors, and employees, be held liable for anything arising out of or connected with your use of this website.",
  },
  {
    id: 5,
    title: "5. Governing Law & Jurisdiction",
    content:
      "These Terms will be governed by and interpreted in accordance with the laws of the State/Country, and you submit to the jurisdiction of the courts located there for dispute resolution.",
  },
];

export default function TermsAndConditions() {
  return (
    <main className="bg-white py-20">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        
        {/* Heading */}
        <div className="text-center">
          <span className="text-indigo-600 font-semibold uppercase tracking-wider">
            Legal
          </span>

          <h1 className="mt-4 text-4xl md:text-5xl font-bold text-slate-900">
            Terms & Conditions
          </h1>

          <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto">
            Please read these terms and conditions carefully before
            using our services or accessing our website.
          </p>
        </div>

        {/* Terms Sections */}
        <div className="mt-16 space-y-10">
          {termsSections.map((section) => (
            <section
              key={section.id}
              className="bg-slate-50 border border-slate-200 rounded-3xl p-8"
            >
              <h2 className="text-2xl font-semibold text-slate-900">
                {section.title}
              </h2>

              <p className="mt-4 text-slate-600 leading-relaxed">
                {section.content}
              </p>

              {/* Optional List */}
              {section.list && (
                <ul className="list-disc pl-6 mt-4 space-y-2 text-slate-600">
                  {section.list.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Footer Note */}
        <div className="mt-16 text-center">
          <p className="text-slate-500">
            Last updated: May 2026
          </p>
        </div>
      </div>
    </main>
  );
}