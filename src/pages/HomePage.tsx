import { Hero } from "../components/sections/Hero";
import { HomeServicesPreview } from "../components/sections/HomeServicesPreview";
import { Process } from "../components/sections/Process";
import { Testimonials } from "../components/sections/Testimonials";

export function HomePage() {
  return (
    <>
      <Hero />
      <HomeServicesPreview />
      <Process />
      <Testimonials />
    </>
  );
}
