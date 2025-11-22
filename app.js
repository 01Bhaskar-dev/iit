(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion) {
    document.querySelectorAll('.section').forEach(s => {
      s.style.opacity = 1;
      s.style.transform = 'none';
    });
  }

  if (window.gsap) {
    if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

    gsap.set('.section', {opacity: 0, y: 24});

    if (!reduceMotion) {
      gsap.from('.navbar', {y: -80, opacity: 0, duration: 0.9, ease: 'power3.out'});

      document.querySelectorAll('[data-animate]').forEach(section => {
        gsap.to(section, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            once: true
          }
        });
      });
    }

    const pulse = el => {
      gsap.to(el, {scale: 1.06, duration: 0.18, ease: 'power1.out'});
    };
    const reset = el => {
      gsap.to(el, {scale: 1, duration: 0.18, ease: 'power1.in'});
    };

    document.querySelectorAll('.cta, .btn').forEach(btn => {
      btn.addEventListener('mouseenter', () => pulse(btn));
      btn.addEventListener('mouseleave', () => reset(btn));
      btn.addEventListener('focus', () => pulse(btn));
      btn.addEventListener('blur', () => reset(btn));
    });
  }
})();