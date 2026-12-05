import HeroSection from "./components/HeroSection";
import FeaturedWork from "./components/FeaturedWork";
import TechStack from "./components/TechStack";
import Articles from "./components/Articles";
import Background from "./components/Background";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedWork />
      <TechStack />
      <Articles />
      <Background />
    </>
  );
}
