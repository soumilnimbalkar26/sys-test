import HeroSection from "@/components/heroSection/HeroSection";
import Navbar from "@/components/Navbar";
import Testimonials from "@/components/testimonials/Testimonials";

export default function Home() {
  return (
    <>
        <Navbar/>
        <main>
          <HeroSection/>
          <Testimonials />
          
        </main>
    </>
  );
}
