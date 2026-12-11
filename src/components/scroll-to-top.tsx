import { useEffect } from "react";
import { useLocation } from "react-router";

// Next's router scrolls to the top on navigation; React Router doesn't.
export function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
