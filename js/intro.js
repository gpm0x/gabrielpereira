(function () {
  'use strict';

  var intro = document.getElementById('pagani-intro');
  if (!intro) return;

  /* If GSAP didn't load for any reason, remove intro gracefully after 1s */
  if (typeof gsap === 'undefined') {
    setTimeout(function () {
      intro.style.display = 'none';
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }, 1000);
    return;
  }

  /* Lock page scroll during intro */
  document.body.style.overflow = 'hidden';
  document.documentElement.style.overflow = 'hidden';

  /* ── Set initial GSAP state (prevents CSS vs GSAP conflicts) ── */
  gsap.set('.intro-scan',          { width: 0, opacity: 1 });
  gsap.set('.intro-headline',      { clipPath: 'inset(0 100% 0 0)' });
  gsap.set('.intro-rule',          { scaleX: 0 });
  gsap.set('.intro-sub',           { clipPath: 'inset(0 100% 0 0)' });
  gsap.set('.intro-corner',        { opacity: 0 });
  gsap.set('.intro-progress-wrap', { opacity: 0 });
  gsap.set('.intro-progress-bar',  { width: '0%' });

  /* ── Master timeline ── */
  var tl = gsap.timeline({
    defaults: { overwrite: 'auto' },
    delay: 0.2,
    onComplete: function () {
      intro.style.display = 'none';
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      /* Notify other scripts that intro is done */
      document.dispatchEvent(new CustomEvent('introDone'));
    }
  });

  tl

    /* ① Scan line shoots from center outward */
    .to('.intro-scan', {
      width: '52vw',
      duration: 0.7,
      ease: 'expo.out'
    })

    /* ② Scan line fades */
    .to('.intro-scan', {
      opacity: 0,
      duration: 0.38,
      ease: 'power2.in'
    }, '-=0.12')

    /* ③ Headline reveals left → right via clip-path */
    .to('.intro-headline', {
      clipPath: 'inset(0 0% 0 0)',
      duration: 1.05,
      ease: 'expo.out'
    }, '-=0.18')

    /* ④ Rule line extends from center */
    .to('.intro-rule', {
      scaleX: 1,
      duration: 0.58,
      ease: 'expo.out'
    }, '-=0.65')

    /* ⑤ Subtitle reveals */
    .to('.intro-sub', {
      clipPath: 'inset(0 0% 0 0)',
      duration: 0.75,
      ease: 'expo.out'
    }, '-=0.4')

    /* ⑥ Corner marks appear with stagger */
    .to('.intro-corner', {
      opacity: 1,
      duration: 0.4,
      stagger: 0.07,
      ease: 'power2.out'
    }, '-=0.42')

    /* ⑦ Progress bar appears and fills */
    .to('.intro-progress-wrap', {
      opacity: 1,
      duration: 0.35
    }, '-=0.28')

    .to('.intro-progress-bar', {
      width: '100%',
      duration: 1.15,
      ease: 'power1.inOut'
    }, '-=0.15')

    /* ⑧ Content exits (fade out) */
    .to(['.intro-text', '.intro-progress-wrap', '.intro-corner'], {
      opacity: 0,
      duration: 0.42,
      ease: 'power2.in',
      stagger: 0.04
    }, '+=0.12')

    /* ⑨ Split-screen reveal */
    .to('.intro-panel-top', {
      yPercent: -100,
      duration: 0.94,
      ease: 'expo.inOut'
    }, '-=0.08')

    .to('.intro-panel-bottom', {
      yPercent: 100,
      duration: 0.94,
      ease: 'expo.inOut'
    }, '<');

})();
