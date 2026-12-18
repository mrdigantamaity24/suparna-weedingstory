import { MotionConfig } from "framer-motion";
import { LanguageProvider } from "./context/LanguageContext";
import { Navbar } from "./components/Navbar";
import { FloatingPetals } from "./components/FloatingPetals";
import { Hero } from "./components/Hero";
import { LoveStory } from "./components/LoveStory";
import { WeddingDate } from "./components/WeddingDate";
import { WeddingVenue } from "./components/WeddingVenue";
import { FamilyInvitation } from "./components/FamilyInvitation";
import { Countdown } from "./components/Countdown";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <div className="app-shell">
          <FloatingPetals />
          <Navbar />
          <main>
            <Hero />
            <LoveStory />
            <WeddingDate />
            <WeddingVenue />
            <FamilyInvitation />
            <Countdown />
          </main>
          <Footer />
        </div>
      </LanguageProvider>
    </MotionConfig>
  );
}
