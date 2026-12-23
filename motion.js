/* Page motion. Everything is visible without this file, and nothing here runs
   for people who ask their device for less motion. */
gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ duration: 0.7, ease: 'power3.out' });

// To measure the page, GSAP scrolls to the top and back. With smooth scrolling on,
// some browsers would only do the first half and leave you at the top.
const root = document.documentElement;
ScrollTrigger.addEventListener('refreshInit', () => { root.style.scrollBehavior = 'auto'; });
ScrollTrigger.addEventListener('refresh', () => { root.style.scrollBehavior = ''; });

const $$ = (q) => gsap.utils.toArray(q);
const mm = gsap.matchMedia();

mm.add('(prefers-reduced-motion: no-preference)', () => {
  const undo = [];
  const onView = (trigger, onEnter, start = 'top 75%') => ScrollTrigger.create({ trigger, start, once: true, onEnter });

  // Headings, rows and cards rise into place as you reach them
  const below = $$('.section h2, .section .lede, .motto, .prose p, .rows > *, .steps li, .faq details, .project, .code, .section .actions')
    .filter((el) => el.getBoundingClientRect().top > innerHeight && !el.closest('.project .actions'));
  gsap.set(below, { opacity: 0, y: 28 });
  ScrollTrigger.batch(below, {
    start: 'top 90%',
    once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, stagger: 0.07, clearProps: 'opacity,transform' }),
  });

  // Portfolio map: the lines draw themselves, then a train leaves on each one
  const map = document.querySelector('.intro .tmap');
  if (map) {
    const rails = $$('.intro .rail');
    const trains = $$('.intro .train');
    const run = gsap.timeline({ paused: true });
    trains.forEach((train, i) => {
      // Follow the longest unbroken stretch of the line
      const parts = rails[i].getAttribute('d').split('M').sort((a, b) => b.length - a.length);
      train.style.offsetPath = `path("M${parts[0]}")`;
      run.fromTo(train, { offsetDistance: '0%' }, { offsetDistance: '100%', duration: 3, ease: 'power1.inOut' }, i * 0.2)
        .fromTo(train, { opacity: 0 }, { opacity: 1, duration: 0.2 }, i * 0.2)
        .to(train, { opacity: 0, duration: 0.3 }, i * 0.2 + 2.8);
    });
    gsap.timeline()
      .fromTo(rails, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut', stagger: 0.1, clearProps: 'strokeDasharray,strokeDashoffset' })
      .from('.intro .stops', { opacity: 0, duration: 0.5 }, 1)
      .from('.intro .here', { scale: 0, transformOrigin: '50% 50%', ease: 'back.out(3)' }, 1.2)
      .from('.intro .dest', { opacity: 0 }, 1.3)
      .add(() => run.play(0), 1.6);
    const again = () => { if (run.progress() === 1) run.play(0); };
    map.addEventListener('pointerenter', again);
    undo.push(() => map.removeEventListener('pointerenter', again));
  }

  // R·iving hero: the map drifts slower than the page
  $$('.scene .tmap').forEach((scene) => {
    gsap.to(scene, { y: 90, ease: 'none', scrollTrigger: { trigger: '.arrive', start: 'top top', end: 'bottom top', scrub: true } });
  });

  // Steps: a line fills down the list like a trip between stops
  $$('.steps').forEach((list) => {
    gsap.fromTo(list, { '--p': 0 }, { '--p': 1, ease: 'none', scrollTrigger: { trigger: list, start: 'top 70%', end: 'bottom 60%', scrub: 0.4 } });
  });

  // App screen: the first alarm switches on
  $$('.phone').forEach((phone) => {
    const alarm = phone.querySelector('.alarm.on');
    alarm.classList.remove('on');
    undo.push(() => alarm.classList.add('on'));
    onView(phone, () => gsap.delayedCall(0.5, () => alarm.classList.add('on')), 'top 65%');
  });

  // Station counts count up
  $$('.figures dd').forEach((dd) => {
    const text = dd.textContent;
    const n = { v: 0 };
    undo.push(() => { dd.textContent = text; });
    onView(dd, () => gsap.to(n, {
      v: Number(text.replace(',', '')),
      duration: 1.2,
      onUpdate: () => { dd.textContent = Math.round(n.v).toLocaleString('en-US'); },
      onComplete: () => { dd.textContent = text; },
    }), 'top 90%');
  });

  // Metal detector: reads arrive one at a time, and the fifth in a row jumps
  $$('.reads').forEach((chart) => {
    const bars = chart.querySelectorAll('li');
    gsap.set(bars, { scaleY: 0, transformOrigin: '50% 100%' });
    onView(chart, () => gsap.timeline()
      .to([...bars].slice(0, -1), { scaleY: 1, duration: 0.35, stagger: 0.2 })
      .to(bars[bars.length - 1], { scaleY: 1, duration: 0.7, ease: 'back.out(2.5)' }));
  });

  return () => undo.forEach((f) => f());
});

// Printing shows the whole page, so put everything back first
addEventListener('beforeprint', () => mm.revert());
