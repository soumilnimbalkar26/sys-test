import Clients from "@/components/clients/Clients";
import Contact from "@/components/contact/Contact";
import HeroSection from "@/components/heroSection/HeroSection";
import Navbar from "@/components/Navbar";
import ScrollToTop from "@/components/ScrollToTop";
import Testimonials from "@/components/testimonials/Testimonials";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <Clients />
        <Testimonials />
        <Contact />
      </main>
      <ScrollToTop/>
    </>
  );
}
