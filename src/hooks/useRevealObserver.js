import { useEffect } from 'react';

export function useRevealObserver(dependency) {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('.reveal'));

    if (elements.length === 0) {
      return undefined;
    }

    if (typeof IntersectionObserver === 'undefined') {
      elements.forEach((element) => element.classList.add('visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [dependency]);
}