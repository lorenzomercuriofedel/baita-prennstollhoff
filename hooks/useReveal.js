import { useEffect, useRef } from 'react';

/**
 * Hook per scroll-reveal: aggiunge la classe "visible" quando
 * l'elemento entra nel viewport (IntersectionObserver).
 *
 * Il trigger è relativo al viewport (non alla percentuale dell'elemento):
 * appena il bordo superiore entra in vista il contenuto si rivela. Così
 * anche le sezioni molto più alte di una schermata (es. la galleria su
 * mobile) compaiono subito invece di restare invisibili finché non si
 * scrolla a fondo.
 */
export default function useReveal(rootMargin = '0px 0px -10% 0px') {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible');
          observer.unobserve(el);
        }
      },
      { threshold: 0, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  return ref;
}
