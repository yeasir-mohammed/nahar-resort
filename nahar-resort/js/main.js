// Nahar Park & Resort
document.addEventListener('DOMContentLoaded', () => {

  // sticky header
  const header = document.getElementById('siteHeader');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
  onScroll(); window.addEventListener('scroll', onScroll, {passive:true});

  // mobile nav
  const burger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');
  burger?.addEventListener('click', () => nav.classList.toggle('open'));
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

  // reveal on scroll
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('visible'); io.unobserve(e.target);} });
  }, {threshold:.12});
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // counters
  const cIO = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if(!e.isIntersecting) return;
      const el = e.target;
      const target = +el.dataset.count;
      let cur = 0;
      const step = Math.max(1, Math.floor(target/60));
      const t = setInterval(() => {
        cur += step;
        if(cur >= target){cur = target; clearInterval(t);}
        el.textContent = cur + (target>=100?'+':'');
      }, 24);
      cIO.unobserve(el);
    });
  }, {threshold:.4});
  document.querySelectorAll('[data-count]').forEach(el => cIO.observe(el));

  // year
  const yr = document.getElementById('yr');
  if(yr) yr.textContent = new Date().getFullYear();
});
