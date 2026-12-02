
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function ScrollReveal({
  children,
  className = "",
  direction = "up",
  distance = 60,
  duration = 1,
  start = "top 85%",
}) {
  const elementRef = useRef(null);

  useLayoutEffect(() => {
    const element = elementRef.current;

    if (!element) return;

    const movement = {
      up: { x: 0, y: distance },
      down: { x: 0, y: -distance },
      left: { x: distance, y: 0 },
      right: { x: -distance, y: 0 },
    };

    const media = gsap.matchMedia();

    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap.fromTo(
          element,
          {
            autoAlpha: 0,
            ...movement[direction],
          },
          {
            autoAlpha: 1,
            x: 0,
            y: 0,
            duration,
            ease: "power2.out",
            scrollTrigger: {
              trigger: element,
              start,
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    );

    return () => media.revert();
  }, [direction, distance, duration, start]);

  return (
    <div ref={elementRef} className={className}>
      {children}
    </div>
  );
}

export default ScrollReveal;
