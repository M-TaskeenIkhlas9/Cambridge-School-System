import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

type Props = {
  children: React.ReactNode;
};

const ScrollToTop: React.FC<Props> = ({ children }) => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) { window.scrollTo({ top: 0, left: 0, behavior: 'auto' }); return; }
    // links like /academics#calendar: wait for the page turn, then glide to the section
    const id = window.setTimeout(() => {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 380);
    return () => window.clearTimeout(id);
  }, [pathname, hash]);

  return <>{children}</>;
};

export default ScrollToTop;

