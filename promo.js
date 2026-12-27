// Aviso de la oferta de Premium. Se enseña y se quita solo: fuera de fechas no pinta nada.
(function(){
  var INICIO = Date.parse("2026-12-27T00:00:00+01:00"), FIN = Date.parse("2027-01-07T00:00:00+01:00");
  var PLAY = "https://play.google.com/store/apps/details?id=es.casaenvatios.app";
  if (Date.now() < INICIO || Date.now() >= FIN) return;
  var e = document.createElement("style");
  e.textContent = ".promo{background:#f2b33d;color:#15211e}.promo .envoltura{display:flex;align-items:center;gap:8px 18px;flex-wrap:wrap;padding-top:12px;padding-bottom:12px}" +
    ".promo p{margin:0;flex:1 1 300px;line-height:1.4}.promo strong{font-size:18px}.promo small{display:block;font-size:14px}" +
    ".promo .queda{font-weight:800;font-variant-numeric:tabular-nums;white-space:nowrap}.promo a.boton{background:#15211e;color:#fff}.promo a.boton:hover{background:#000}";
  document.head.appendChild(e);
  var s = document.createElement("aside");
  s.className = "promo"; s.setAttribute("aria-label", "Oferta de Premium");
  s.innerHTML = '<div class="envoltura"><p><strong>Premium a mitad de precio: 9,99 € el primer año</strong>' +
    '<small>Plan anual, con 7 días gratis para probarlo. Después del primer año, 19,99 € al año. Se renueva sola y la cancelas cuando quieras en Google Play. Solo si nunca has tenido Premium. La app enseña 19,99 €: los 9,99 € salen en la pantalla de pago de Google Play, antes de confirmar. Hasta el 6 de enero de 2027 a las 23:59, hora peninsular.</small></p>' +
    '<span class="queda"></span><a class="boton" href="' + PLAY + '">Ver en Google Play</a></div>';
  document.body.insertBefore(s, document.body.firstChild);
  function u(n, uno, varios){ return n + " " + (n === 1 ? uno : varios); }
  function pinta(){
    var m = Math.ceil((FIN - Date.now()) / 60000);
    if (m <= 0) { s.remove(); clearInterval(reloj); return; }
    var d = Math.floor(m / 1440), h = Math.floor(m % 1440 / 60);
    s.querySelector(".queda").textContent = "Acaba en " + (d ? u(d, "día", "días") + " y " + u(h, "hora", "horas") : h ? u(h, "hora", "horas") + " y " + (m % 60) + " min" : m + " min");
  }
  var reloj = setInterval(pinta, 20000); pinta();
})();
