/* =============================================
   SEPUTAR.MINECRAFT — Interactions & Animations
   main.js
   ============================================= */

'use strict';

/* --------------------------------------------------
   1. LOGO IMAGE FALLBACK
   Show "SM" text if the logo image fails to load
-------------------------------------------------- */
(function initLogoFallback() {
  const img = document.getElementById('logoImg');
  const fallback = document.querySelector('.logo-fallback');
  if (!img) return;

  img.addEventListener('error', () => {
    img.style.display = 'none';
    if (fallback) fallback.style.display = 'block';
  });
})();


/* --------------------------------------------------
   2. STAGGERED CARD ENTRY ANIMATION
   Cards slide in from the left, one by one
-------------------------------------------------- */
(function initCardEntryAnimations() {
  const cards = document.querySelectorAll('.link-card');

  cards.forEach((card, i) => {
    // Each card gets an increasing delay
    const delay = 0.55 + i * 0.1;
    card.style.animationDelay = delay + 's';
    card.classList.add('visible');
  });
})();


/* --------------------------------------------------
   3. RIPPLE CLICK EFFECT ON CARDS
   Material-style ripple — pixel yellow color
-------------------------------------------------- */
(function initRippleEffect() {
  const cards = document.querySelectorAll('.link-card');

  cards.forEach(card => {
    card.style.position = 'relative';
    card.style.overflow = 'hidden';

    card.addEventListener('click', function (e) {
      // Remove existing ripples first
      const existing = this.querySelectorAll('.ripple');
      existing.forEach(r => r.remove());

      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      ripple.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
      `;
      this.appendChild(ripple);

      ripple.addEventListener('animationend', () => ripple.remove());
    });
  });
})();


/* --------------------------------------------------
   5. LOGO SPIN ON CLICK
   Click the logo for a fun spin animation
-------------------------------------------------- */
(function initLogoSpin() {
  const logoWrap = document.querySelector('.logo-wrap');
  if (!logoWrap) return;

  let spinning = false;

  logoWrap.addEventListener('click', function () {
    if (spinning) return;
    spinning = true;

    // Remove float animation temporarily
    this.style.animation = 'none';
    this.style.transform = 'rotate(0deg)';

    let deg = 0;
    const target = 360;
    const duration = 400; // ms
    const start = performance.now();

    function spinFrame(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      deg = target * eased;

      logoWrap.style.transform = `rotate(${deg}deg) scale(${1 + 0.08 * Math.sin(progress * Math.PI)})`;

      if (progress < 1) {
        requestAnimationFrame(spinFrame);
      } else {
        logoWrap.style.transform = '';
        // Re-enable float after spin
        setTimeout(() => {
          logoWrap.style.animation = '';
          spinning = false;
        }, 100);
      }
    }

    requestAnimationFrame(spinFrame);
  });
})();


/* --------------------------------------------------
   6. CARD HOVER SOUND FEEDBACK (Visual Pulse)
   Subtle scale pulse on the icon box when card is hovered
   — pure CSS handles this, JS just adds class for control
-------------------------------------------------- */
(function initCardHoverFeedback() {
  const cards = document.querySelectorAll('.link-card');

  cards.forEach(card => {
    card.addEventListener('mouseenter', function () {
      this.querySelector('.icon-box')?.classList.add('icon-pulse');
    });
    card.addEventListener('mouseleave', function () {
      this.querySelector('.icon-box')?.classList.remove('icon-pulse');
    });
  });
})();