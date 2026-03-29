import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { OverviewSection } from "./components/OverviewSection";
import { LearningRoadmap } from "./components/LearningRoadmap";
import { InteractiveSkills } from "./components/InteractiveSkills";
import { TechnologiesSection } from "./components/TechnologiesSection";
import { TeamSection } from "./components/TeamSection";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <OverviewSection />
      <div id="roadmap">
        <LearningRoadmap />
      </div>
      <div id="skills">
        <InteractiveSkills />
      </div>
      <div id="technologies">
        <TechnologiesSection />
      </div>
      <div id="team">
        <TeamSection />
      </div>
      <Footer />
    </div>
  );
}