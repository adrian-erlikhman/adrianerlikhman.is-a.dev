/* Founder redesign (10 Dec 2026). Small and self-contained: the miyagi walkthrough (six steps that advance on their own while
   on screen, click to jump), the hero reel under reduced motion, and the section reveal. site.js still runs everything else. */
(function(){
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // the fencing strip in the hero: a still under reduced motion or Save-Data
  const reel = document.querySelector('.fx-reel video');
  if (reel && (reduce || (navigator.connection && navigator.connection.saveData))) { reel.removeAttribute('autoplay'); reel.pause(); }

  // miyagi: six steps, one picture each
  const demo = document.querySelector('.fx-demo');
  if (demo) {
    const btns = [...demo.querySelectorAll('.fx-st button')], imgs = [...demo.querySelectorAll('.fx-sc img')];
    let i = 0, t = null, seen = false, held = false;
    const STEP = 5200;
    const show = n => {
      i = (n + btns.length) % btns.length;
      btns.forEach((b, k) => { b.classList.toggle('on', k === i); b.toggleAttribute('aria-current', k === i); });
      imgs.forEach((im, k) => im.classList.toggle('on', k === i));
      demo.style.setProperty('--step', STEP + 'ms');
      btns[i].classList.remove('run'); void btns[i].offsetWidth; if (!reduce && !held) btns[i].classList.add('run');
    };
    const tick = () => { clearTimeout(t); if (seen && !held && !reduce) t = setTimeout(() => { show(i + 1); tick(); }, STEP); };
    btns.forEach((b, k) => b.addEventListener('click', () => { held = true; clearTimeout(t); show(k); }));
    demo.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); held = true; show(i + 1); btns[i].focus(); }
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); held = true; show(i - 1); btns[i].focus(); }
    });
    imgs.forEach(im => { im.loading = 'eager'; });
    new IntersectionObserver(es => es.forEach(e => { seen = e.isIntersecting; if (seen) { show(i); tick(); } else clearTimeout(t); }),
      { threshold: .35 }).observe(demo);
  }

  // sections rise in once, the first time they are on screen
  if (!reduce && 'IntersectionObserver' in window) {
    const els = document.querySelectorAll('main.nb > section.sec');
    els.forEach(el => el.classList.add('fx-in'));
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('fx-on'); io.unobserve(e.target); } }),
      { rootMargin: '0px 0px -8% 0px' });
    els.forEach(el => io.observe(el));
    // never leave a section hidden: anything above the fold, or still hidden after a deep link, shows at once
    const sweep = () => els.forEach(el => { if (el.getBoundingClientRect().top < innerHeight) el.classList.add('fx-on'); });
    sweep(); addEventListener('hashchange', () => setTimeout(sweep, 60)); addEventListener('load', sweep);
  }
})();
