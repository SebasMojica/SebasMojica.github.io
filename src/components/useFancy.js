import { useEffect, useState } from 'react';

// Heavy effects (WebGL) only on wide screens when the user hasn't asked for reduced motion.
const Q = '(min-width: 760px) and (prefers-reduced-motion: no-preference)';

export default function useFancy() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const m = window.matchMedia(Q);
    const on = () => setOk(m.matches);
    on();
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return ok;
}
