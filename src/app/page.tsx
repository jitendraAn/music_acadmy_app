import FeaturedSection from "./components/FeaturedSection";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import InstructionSection from "./components/Instructors";
import MusicSchoolTestmonial from "./components/MusocSchoolTestmonial";
import UpCommingWebniar from "./components/UpcommingWebniar";
import WhyChooseUsSection from "./components/WhyChooseUs";

export default function Home() {
  return (
    <main className=" min-h-screen bg-black/[0.96] antialiased bg-grid-white/[0.02]">
      <HeroSection />
      <FeaturedSection />
      <WhyChooseUsSection />
      <MusicSchoolTestmonial/>
      <UpCommingWebniar/>
      <InstructionSection />
      <Footer/>
    </main>
  );
}
