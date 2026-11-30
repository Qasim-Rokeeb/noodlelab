/**
 * NoodleLab Landing — small enhancements
 * - Scroll reveal for sections/cards (respects prefers-reduced-motion)
 * - Subtle header shadow on scroll
 */

(function () {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.querySelector('.site-header');

  // Header elevation on scroll
  function onScroll() {
    if (!header) return;
    if (window.scrollY > 8) {
      header.style.boxShadow = '0 8px 30px rgba(44,44,42,0.08)';
    } else {
      header.style.boxShadow = 'none';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Scroll reveal
  if (prefersReduced) return;

  const revealTargets = document.querySelectorAll(
    '.menu-card, .formula-card, .fuel-card, .how-step, .trust-item, .footer-cta-inner'
  );

  revealTargets.forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(18px)';
    el.style.transition = 'opacity 0.55s ease, transform 0.55s ease, border-color 0.25s ease, box-shadow 0.25s ease';
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealTargets.forEach((el) => observer.observe(el));
})();