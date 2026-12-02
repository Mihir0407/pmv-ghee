
import { useEffect, useState } from "react";
import "../styles/Preloader.css";

import pmvLogo from "../assets/images/pmv-logo.png";

function Preloader() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="preloader">
      {/* Horizontal panels */}
      <div className="preloader-panels">
        {Array.from({ length: 10 }).map((_, index) => (
          <div
            className="preloader-panel"
            key={index}
            style={{ "--panel-index": index }}
          />
        ))}
      </div>

      {/* Centre logo */}
      <div className="preloader-logo">
        <img src={pmvLogo} alt="PMV Ghee" />
      </div>
    </div>
  );
}

export default Preloader;
