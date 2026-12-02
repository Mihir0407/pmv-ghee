
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "../../styles/ParallaxImage.css";

gsap.registerPlugin(ScrollTrigger);

function ParallaxImage({
  src,
  alt = "",
  className = "",
  speed = 20,
}) {
  const containerRef = useRef(null);
  const imageRef = useRef(null);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const image = imageRef.current;

    if (!container || !image) return;

    const media = gsap.matchMedia();

    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap.fromTo(
          image,
          { yPercent: -speed },
          {
            yPercent: speed,
            ease: "none",
            scrollTrigger: {
              trigger: container,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    );

    return () => media.revert();
  }, [speed]);

  return (
    <div
      ref={containerRef}
      className={`parallax-image ${className}`}
    >
      <img
        ref={imageRef}
        src={src}
        alt={alt}
        className="parallax-image__media"
      />
    </div>
  );
}

export default ParallaxImage;
