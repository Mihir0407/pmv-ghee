
import { useLocation } from "react-router-dom";
import Preloader from "./Preloader";

function PageTransition() {
  const location = useLocation();

  return <Preloader key={location.pathname} />;
}

export default PageTransition;
