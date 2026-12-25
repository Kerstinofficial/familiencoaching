// Designvorschlag V2: Menü auf dem Handy und sanftes Einblenden.
{
const kopf = document.querySelector('.kopf'), burger = kopf.querySelector('.burger');
const zu = () => { kopf.classList.remove('offen'); burger.setAttribute('aria-expanded', false); };
burger.addEventListener('click', () => burger.setAttribute('aria-expanded', kopf.classList.toggle('offen')));
kopf.querySelectorAll('.menue a').forEach(a => a.addEventListener('click', zu));

const teile = document.querySelectorAll('h1, .einstieg-text, .einstieg-bild, .nummer, .inhalt > h2, blockquote, .ich, .regal article, .zeitleiste li, .posten, .faq details, .kontakt-innen > div, form');
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(eintraege => eintraege.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('da'); io.unobserve(e.target);
    setTimeout(() => e.target.style.transitionDelay = '', 1500);
  }), {rootMargin: '0px 0px -8% 0px'});
  teile.forEach(t => {
    const nr = [...t.parentElement.children].filter(k => k.tagName === t.tagName).indexOf(t);
    t.style.transitionDelay = Math.min(nr, 4) * 80 + 'ms';
    t.classList.add('auftauchen'); io.observe(t);
  });
}
}
