// Schalter „Original | Neu | V2“ für den Vergleich der Designvorschläge.
// Wird auf allen drei Startseiten eingebunden. Zum Entfernen einfach die
// <script>-Zeile auf jeder Seite löschen.
{
const treffer = location.pathname.match(/\/(entwurf(?:-2)?)\/(?:index\.html)?$/);
const hier = treffer ? treffer[1] : 'original', basis = treffer ? '../' : '';
const seiten = [['original', 'Original', ''], ['entwurf', 'Neu', 'entwurf/'], ['entwurf-2', 'V2', 'entwurf-2/']];
const css = `
.vgl{position:fixed;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:50;display:flex;align-items:center;gap:4px;padding:5px;background:#283530;color:#fff;border-radius:99px;box-shadow:0 12px 30px -8px rgba(0,0,0,.45);font:700 14px/1 "Nunito Sans",system-ui,sans-serif;white-space:nowrap}
.vgl a,.vgl button,.vgl span{all:unset;cursor:pointer;padding:10px 16px;border-radius:99px;color:#fff}
.vgl a:hover,.vgl button:hover{background:rgba(255,255,255,.14)}
.vgl .an{background:#fff;color:#283530;cursor:default}
.vgl .an:hover{background:#fff}
.vgl button{border-left:1px solid rgba(255,255,255,.2);border-radius:0 99px 99px 0;margin-left:4px;font-weight:600}
.vgl :focus-visible{outline:2px solid #F6E1E1;outline-offset:2px}
body{padding-bottom:72px}
@media(max-width:420px){.vgl{font-size:13px}.vgl a,.vgl button,.vgl span{padding:10px 11px}}
@media print{.vgl{display:none}}`;
const stil = document.createElement('style'); stil.textContent = css; document.head.append(stil);

const leiste = document.createElement('div');
leiste.className = 'vgl'; leiste.setAttribute('role', 'navigation'); leiste.setAttribute('aria-label', 'Vergleich der Gestaltungen');
leiste.innerHTML = seiten.map(([id, name, pfad]) => id === hier
  ? `<span class="an" aria-current="page">${name}</span>`
  : `<a href="${basis + pfad || './'}">${name}</a>`).join('')
  + (treffer ? '<button type="button" aria-pressed="true">Erklärungen</button>' : '');
document.body.append(leiste);

// Beim Wechsel an derselben Stelle der Seite bleiben.
const anker = location.hash && document.getElementById(location.hash.slice(1));
if (anker) addEventListener('load', () => anker.scrollIntoView({behavior: 'instant'}));
leiste.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  let id = '';
  document.querySelectorAll('main section[id]').forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .4) id = s.id; });
  if (id) link.href = link.getAttribute('href').split('#')[0] + '#' + id;
}));

const knopf = leiste.querySelector('button');
if (knopf) {
  let aus = false;
  try { aus = localStorage.getItem('entwurf-erklaerungen') === 'aus'; } catch {}
  const setzen = () => {
    document.body.classList.toggle('ohne-notizen', aus);
    knopf.setAttribute('aria-pressed', !aus);
    knopf.textContent = aus ? 'Erklärungen an' : 'Erklärungen aus';
  };
  knopf.addEventListener('click', () => {
    aus = !aus; setzen();
    try { localStorage.setItem('entwurf-erklaerungen', aus ? 'aus' : 'an'); } catch {}
  });
  setzen();
}
}
