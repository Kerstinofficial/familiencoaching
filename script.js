{
// Adresse des Formular-Dienstes. Solange sie leer ist, wird nichts verschickt.
const ZIEL = '';
const f = document.getElementById('formular'), m = document.getElementById('meldung'), b = f.querySelector('button');
f.addEventListener('submit', async e => {
  e.preventDefault();
  if (f.website.value) return;
  if (!ZIEL) { m.textContent = 'Das Formular ist noch nicht verbunden. Deine Nachricht wurde nicht verschickt.'; return; }
  b.disabled = true; m.textContent = 'Wird gesendet …';
  try {
    const r = await fetch(ZIEL, {method: 'POST', body: new FormData(f), headers: {Accept: 'application/json'}});
    if (!r.ok) throw 0;
    f.reset(); m.textContent = 'Danke, deine Nachricht ist angekommen. Ich melde mich bei dir.';
  } catch { m.textContent = 'Das hat leider nicht geklappt. Dein Text ist noch da, bitte versuch es gleich noch einmal.'; }
  b.disabled = false;
});
}
