import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useSmoothScroll } from "./SmoothScroll";

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  const lenis = useSmoothScroll();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace("#", "");
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        setTimeout(() => {
          if (lenis) {
            lenis.scrollTo(targetEl, { offset: -80 });
          } else {
            targetEl.scrollIntoView({ behavior: "smooth" });
          }
        }, 80);
        return;
      }
    }

    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, lenis]);

  return null;
};

export default ScrollToTop;
