// Designvorschlag: Menü auf dem Handy, Schatten der Kopfzeile, sanftes Einblenden.
{
const kopf = document.querySelector('.kopfzeile'), burger = kopf.querySelector('.burger');
burger.addEventListener('click', () => {
  const offen = kopf.classList.toggle('offen');
  burger.setAttribute('aria-expanded', offen);
});
kopf.querySelectorAll('.menue a').forEach(a => a.addEventListener('click', () => {
  kopf.classList.remove('offen'); burger.setAttribute('aria-expanded', false);
}));
const schatten = () => kopf.classList.toggle('gescrollt', scrollY > 8);
addEventListener('scroll', schatten, {passive: true}); schatten();

const teile = document.querySelectorAll('.text, .chat > p, .bild, .portrait, .regal article, .weg li, .karte, .faq details, form, .leiste li');
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(eintraege => eintraege.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('da'); io.unobserve(e.target);
    setTimeout(() => e.target.style.transitionDelay = '', 1400);
  }), {rootMargin: '0px 0px -8% 0px'});
  teile.forEach(t => {
    const geschwister = [...t.parentElement.children].filter(k => k.tagName === t.tagName && !k.classList.contains('notiz'));
    t.style.transitionDelay = Math.min(geschwister.indexOf(t), 4) * 90 + 'ms';
    t.classList.add('auftauchen'); io.observe(t);
  });
}
}
