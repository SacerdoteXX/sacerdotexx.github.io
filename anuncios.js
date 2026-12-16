/* Anuncios (AdSense) y estadísticas (Google Analytics 4) de la web de SacerdoteX, con consentimiento previo.
   Hasta que el visitante acepta, NO se carga nada de Google ni se guarda ninguna cookie.
   La demo jugable (agentes/play/) define window.SX_SOLO_ESTADISTICAS = true: mide visitas, pero NO carga anuncios. */
(function () {
  var PUB = "ca-pub-6968306273270820", GA = "G-8MBMC98L8R", CLAVE = "sx_anuncios", SOLO_GA = !!window.SX_SOLO_ESTADISTICAS;
  var es = (document.documentElement.lang || "en").indexOf("es") === 0;
  var T = es ? { t: "Usamos cookies de Google para medir las visitas (Analytics)" + (SOLO_GA ? "" : " y para mostrar anuncios") + ". ¿Las aceptas?", si: "Aceptar", no: "Rechazar", cfg: "Opciones de anuncios" }
             : { t: "We use Google cookies to measure visits (Analytics)" + (SOLO_GA ? "" : " and to show ads") + ". Do you accept them?", si: "Accept", no: "Decline", cfg: "Ad choices" };
  function analitica() {
    if (document.getElementById("sx-ga")) return;
    window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); };
    gtag("consent", "default", { ad_storage: "granted", analytics_storage: "granted", ad_user_data: "granted", ad_personalization: "granted" });
    gtag("js", new Date()); gtag("config", GA, { anonymize_ip: true });
    var g = document.createElement("script"); g.id = "sx-ga"; g.async = true; g.src = "https://www.googletagmanager.com/gtag/js?id=" + GA; document.head.appendChild(g);
  }
  function cargar() {
    analitica();
    if (SOLO_GA || document.getElementById("sx-adsense")) return;
    var s = document.createElement("script"); s.id = "sx-adsense"; s.async = true; s.crossOrigin = "anonymous";
    s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + PUB; document.head.appendChild(s);
    huecos();
  }
  /* Huecos manuales: <div class="sx-ad" data-slot="1234567890"></div>. Sin data-slot (aún no creado en AdSense) no se pinta nada.
     Solo tras consentimiento y nunca en la demo jugable. Los Auto anuncios de la consola funcionan a la vez. */
  function huecos() {
    var l = document.querySelectorAll(".sx-ad[data-slot]");
    for (var i = 0; i < l.length; i++) {
      var d = l[i]; if (d.dataset.listo || !d.dataset.slot) continue; d.dataset.listo = "1";
      d.style.cssText = "margin:24px auto;max-width:970px;min-height:90px;text-align:center";
      d.innerHTML = "<small style='display:block;color:#7d8aa0;font:11px system-ui,sans-serif;letter-spacing:.08em'>" + (es ? "PUBLICIDAD" : "ADVERTISEMENT") + "</small>" +
        "<ins class='adsbygoogle' style='display:block' data-ad-client='" + PUB + "' data-ad-slot='" + d.dataset.slot + "' data-ad-format='auto' data-full-width-responsive='true'></ins>";
      try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
    }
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
