/* Selector de idioma EN/ES. Castellano por defecto; se recuerda la elección (sx_lang) y ?lang=es la fuerza. */
(function () {
  var h = document.documentElement, b = document.getElementById('idioma');
  var els = [].slice.call(document.querySelectorAll('[data-es]'));
  var imgs = [].slice.call(document.querySelectorAll('[data-es-alt]'));
  var meta = document.querySelector('meta[name="description"]');
  var T = { en: document.title, es: h.getAttribute('data-title-es') || document.title };
  var D = { en: meta ? meta.content : '', es: h.getAttribute('data-desc-es') || (meta ? meta.content : '') };
  els.forEach(function (e) { e.setAttribute('data-en', e.innerHTML); });
  imgs.forEach(function (e) { e.setAttribute('data-en-alt', e.getAttribute('alt')); });
  function set(l) {
    h.setAttribute('data-lang', l); h.lang = l;
    els.forEach(function (e) { e.innerHTML = l === 'es' ? e.getAttribute('data-es') : e.getAttribute('data-en'); });
    imgs.forEach(function (e) { e.setAttribute('alt', l === 'es' ? e.getAttribute('data-es-alt') : e.getAttribute('data-en-alt')); });
    document.title = T[l]; if (meta) meta.content = D[l];
    if (b) { b.textContent = l === 'es' ? 'EN' : 'ES'; b.setAttribute('title', l === 'es' ? 'Switch to English' : 'Ver en castellano'); }
    try { localStorage.setItem('sx_lang', l); } catch (e) {}
  }
  var q = (location.search.match(/[?&]lang=(en|es)/) || [])[1], s = null;
  try { s = localStorage.getItem('sx_lang'); } catch (e) {}
  var l = q || (s === 'es' || s === 'en' ? s : 'es');
  if (l === 'es') set('es'); else { h.setAttribute('data-lang', 'en'); if (b) { b.textContent = 'ES'; b.setAttribute('title', 'Ver en castellano'); } }
  if (b) b.addEventListener('click', function () { set(h.getAttribute('data-lang') === 'es' ? 'en' : 'es'); });
})();
