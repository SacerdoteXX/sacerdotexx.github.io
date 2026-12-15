/* Anuncios de la web de SacerdoteX (AdSense) con consentimiento previo.
   Hasta que el visitante acepta, NO se carga nada de Google ni se guarda ninguna cookie de publicidad.
   La demo jugable (agentes/play/) no carga este archivo: no lleva anuncios. */
(function () {
  var PUB = "ca-pub-6968306273270820", CLAVE = "sx_anuncios";
  var es = (document.documentElement.lang || "en").indexOf("es") === 0;
  var T = es ? { t: "Esta web puede mostrar anuncios de Google. ¿Aceptas que usen cookies para personalizarlos y medirlos?", si: "Aceptar", no: "Rechazar", cfg: "Opciones de anuncios" }
             : { t: "This site may show Google ads. Do you accept cookies to personalise and measure them?", si: "Accept", no: "Decline", cfg: "Ad choices" };
  function cargar() {
    if (document.getElementById("sx-adsense")) return;
    var s = document.createElement("script"); s.id = "sx-adsense"; s.async = true; s.crossOrigin = "anonymous";
    s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + PUB; document.head.appendChild(s);
  }
  function guardar(v) { try { localStorage.setItem(CLAVE, v); } catch (e) {} }
  function leer() { try { return localStorage.getItem(CLAVE); } catch (e) { return null; } }
  function barra() {
    var b = document.createElement("div"); b.id = "sx-consent"; b.setAttribute("role", "dialog"); b.setAttribute("aria-label", T.cfg);
    b.style.cssText = "position:fixed;left:0;right:0;bottom:0;z-index:9999;background:#0b1220;color:#e6edf7;border-top:1px solid #2dd4bf;padding:14px 16px;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:center;font:15px system-ui,sans-serif";
    b.innerHTML = "<span style='max-width:60ch'>" + T.t + "</span>";
    function boton(txt, v) { var x = document.createElement("button"); x.textContent = txt; x.style.cssText = "padding:9px 18px;border-radius:4px;border:1px solid #2dd4bf;background:" + (v === "si" ? "#2dd4bf" : "transparent") + ";color:" + (v === "si" ? "#06121a" : "#2dd4bf") + ";font-weight:700;cursor:pointer";
      x.onclick = function () { guardar(v); b.remove(); if (v === "si") cargar(); }; return x; }
    b.appendChild(boton(T.no, "no")); b.appendChild(boton(T.si, "si")); document.body.appendChild(b);
  }
  window.sxOpcionesAnuncios = function () { var o = document.getElementById("sx-consent"); if (o) o.remove(); guardar(""); barra(); };
  document.addEventListener("DOMContentLoaded", function () {
    var v = leer(); if (v === "si") cargar(); else if (v !== "no") barra();
  });
})();
