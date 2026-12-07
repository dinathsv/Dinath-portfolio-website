import { config } from "@/config";
import HeroSection from "./components/HeroSection";
import TechStack from "./components/TechStack";
import FeaturedWork from "./components/FeaturedWork";
import Articles from "./components/Articles";
import Background from "./components/Background";
import AwardsAndCertifications from "./components/AwardsAndCertifications";

export default function Home() {
  return (
    <>
      <HeroSection />
      <Background />
      <TechStack />
      <FeaturedWork projects={config.projects.slice(0, 3)} total={config.projects.length} />
      <AwardsAndCertifications />
      <Articles />
    </>
  );
}
