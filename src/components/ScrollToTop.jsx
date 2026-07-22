import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * ScrollToTop scrolls the window back to the top (0, 0) whenever
 * the current pathname changes.
 */
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
