const privacySections = [
  {
    id: 1,
    title: "1. Information We Collect",
    content:
      "We may collect personal information such as your name, email address, phone number, and any other information you voluntarily provide when you contact us or fill out forms on our website.",
  },
  {
    id: 2,
    title: "2. How We Use Your Information",
    content:
      "We use the information we collect to provide and improve our services, communicate with you, and personalize your experience on our website.",
  },
  {
    id: 3,
    title: "3. Data Security",
    content:
      "We implement appropriate security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction.",
  },
  {
    id: 4,
    title: "4. Cookies & Tracking",
    content:
      "Our website may use cookies and similar tracking technologies to enhance user experience and analyze website performance.",
  },
  {
    id: 5,
    title: "5. Third-Party Services",
    content:
      "We may use trusted third-party tools and services that help us operate our business and improve our services.",
  },
];

export default function PrivacyPolicy() {
  return (
    <main className="bg-white py-20">
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        
        {/* Heading */}
        <div className="text-center">
          <span className="text-indigo-600 font-semibold uppercase tracking-wider">
            Legal
          </span>

          <h1 className="mt-4 text-4xl md:text-5xl font-bold text-slate-900">
            Privacy Policy
          </h1>

          <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto">
            At Syspree, we are committed to protecting your privacy.
            This Privacy Policy explains how we collect, use, and
            safeguard your personal information when you visit our
            website or use our services.
          </p>
        </div>

        {/* Sections */}
        <div className="mt-16 space-y-10">
          {privacySections.map((section) => (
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