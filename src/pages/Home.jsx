
import "../styles/Home.css";

import Hero from "../components/Hero";
import FeaturedProducts from "../components/FeaturedProducts";
import AboutSection from "../components/AboutSection";
import WhyChoosePMV from "../components/WhyChoosePMV";
import GheeMoments from "../components/GheeMoments";
import ContactCTA from "../components/ContactCTA";

import ScrollReveal from "../components/animations/ScrollReveal";

function Home() {
  return (
    <main className="home-page">
      <Hero />

      <ScrollReveal>
        <FeaturedProducts />
      </ScrollReveal>

      <ScrollReveal direction="left">
        <AboutSection />
      </ScrollReveal>

      <ScrollReveal direction="up">
        <WhyChoosePMV />
      </ScrollReveal>

      <ScrollReveal direction="right">
        <GheeMoments />
      </ScrollReveal>

      <ScrollReveal>
        <ContactCTA />
      </ScrollReveal>
    </main>
  );
}

export default Home;
