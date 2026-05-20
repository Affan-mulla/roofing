import RoofingProcess from "@/Components/Process";
import WhyChooseUs from "@/Components/WhyChooseus";
import RecentProjects from "@/Components/Work";
import AboutSection from "@/Sections/About";
import ScheduleService from "@/Sections/Contact";
import Footer from "@/Sections/Footer";
import Hero from "@/Sections/HeroSection";
import RoofingServices from "@/Sections/Services";
import TestimonialsSection from "@/Sections/Testimonial";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center w-full px-2 pt-2">
      <Hero />
      <AboutSection/>
      <RoofingServices />
      <RoofingProcess/>
      <WhyChooseUs/>
      <RecentProjects/>
      <TestimonialsSection/>
      <ScheduleService/>
      <Footer/>
    </main>
  );
}
