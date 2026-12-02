
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "../../styles/PinnedStory.css";

gsap.registerPlugin(ScrollTrigger);

function PinnedStory({
  children,
  className = "",
  start = "top top",
  scrollPerScene = 100,
}) {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const scenes = section.querySelectorAll(".story-step");

    if (!scenes.length) return;

    const media = gsap.matchMedia();

    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap.set(scenes, {
          autoAlpha: 0,
          y: 40,
        });

        gsap.set(scenes[0], {
          autoAlpha: 1,
          y: 0,
        });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start,
            end: `+=${scenes.length * scrollPerScene}%`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
          },
        });

        scenes.forEach((scene, index) => {
          if (index === 0) return;

          timeline
            .to(scenes[index - 1], {
              autoAlpha: 0,
              y: -40,
              duration: 1,
            })
            .fromTo(
              scene,
              {
                autoAlpha: 0,
                y: 40,
              },
              {
                autoAlpha: 1,
                y: 0,
                duration: 1,
              },
              "<"
            );
        });

        return () => {
          timeline.scrollTrigger?.kill();
          timeline.kill();
        };
      }
    );

    return () => media.revert();
  }, [start, scrollPerScene]);

  return (
    <section
      ref={sectionRef}
      className={`pinned-story ${className}`}
    >
      <div className="pinned-story__inner">
        {children}
      </div>
    </section>
  );
}

export default PinnedStory;
