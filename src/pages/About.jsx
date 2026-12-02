
import AboutHeader from "../components/about/AboutHeader";
import AboutStory from "../components/about/AboutStory";
import AboutVisionMission from "../components/about/AboutVisionMission";
import AboutValues from "../components/about/AboutValues";

import ScrollReveal from "../components/animations/ScrollReveal";

import "../styles/About.css";

function About() {
  return (
    <main className="about-page">
      <AboutHeader />

      <ScrollReveal>
        <AboutStory />
      </ScrollReveal>

      <ScrollReveal direction="left">
        <AboutVisionMission />
      </ScrollReveal>

      <ScrollReveal direction="up">
        <AboutValues />
      </ScrollReveal>
    </main>
  );
}

export default About;
