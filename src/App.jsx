import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import FeaturesSection from "./components/FeaturesSection";
import TestimonialSection from "./components/TestimonialSection";
import ExploreSection from "./components/ExploreSection";
import TestimonialHeroSection from "./components/TestimonialHeroSection";
import FooterSection from "./components/FooterSection";

function App() {
  return (
    <div className="scroll-smooth">
      <Navbar />

      <section id="home">
        <HeroSection />
      </section>

      <section id="features">
        <FeaturesSection />
      </section>

      <section id="pricing">
        <TestimonialSection />
      </section>

      <section id="blog">
        <ExploreSection />
      </section>

      <section id="about">
        <TestimonialHeroSection />
      </section>

      <section id="contact">
        <FooterSection />
      </section>
    </div>
  );
}

export default App;