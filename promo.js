// Aviso de la oferta de Premium. Se enseña y se quita solo: fuera de fechas no pinta nada.
(function(){
  var INICIO = Date.parse("2026-12-27T00:00:00+01:00"), FIN = Date.parse("2027-01-07T00:00:00+01:00");
  var PLAY = "https://play.google.com/store/apps/details?id=es.casaenvatios.app";
  if (Date.now() < INICIO || Date.now() >= FIN) return;
  // Guirnalda de luces: un cable ondulado con bombillas de colores, repetido a lo ancho.
  function luces(){
    var colores = ["#ffd45c", "#ff6b5e", "#6fd3a0", "#7cc4ff"], b = "", i, x, y;
    for (i = 0; i < 4; i++) {
      x = 30 + i * 60; y = i % 2 ? 9 : 17;
      b += '<rect x="' + (x - 3) + '" y="' + y + '" width="6" height="5" rx="1" fill="#0a2f27"/><ellipse class="luz l' + i + '" cx="' + x + '" cy="' + (y + 11) + '" rx="5" ry="7.5" fill="' + colores[i] + '"/>';
    }
    return '<svg class="luces" width="100%" height="38" aria-hidden="true"><defs><pattern id="promo-luces" width="240" height="38" patternUnits="userSpaceOnUse">' +
      '<path d="M0 6Q30 30 60 10T120 6Q150 30 180 10T240 6" fill="none" stroke="#0a2f27" stroke-width="2"/>' + b + '</pattern></defs><rect width="100%" height="38" fill="url(#promo-luces)"/></svg>';
  }
  var GORRO = '<svg class="gorro" viewBox="0 0 300 260" aria-hidden="true"><path d="M265 200Q245 20 135 25Q55 30 38 120Q75 85 95 100Q65 150 60 200Z" fill="#e23b3b"/><path d="M95 100Q75 85 38 120Q85 70 135 70Q110 80 95 100Z" fill="#a81c22"/><circle cx="38" cy="130" r="30" fill="#fff"/><rect x="40" y="188" width="245" height="58" rx="29" fill="#fff"/></svg>';
  var ABETO = '<svg class="abeto" viewBox="0 0 120 150" aria-hidden="true"><rect x="52" y="122" width="16" height="22" fill="#7a4a24"/><path d="M60 14L88 56H76L100 92H84L112 126H8L36 92H20L44 56H32Z" fill="#1f9d6b"/><path d="M60 2l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#ffd45c"/><circle cx="52" cy="58" r="5" fill="#ff6b5e"/><circle cx="72" cy="78" r="5" fill="#ffd45c"/><circle cx="42" cy="94" r="5" fill="#7cc4ff"/><circle cx="84" cy="112" r="5" fill="#ff6b5e"/><circle cx="54" cy="114" r="5" fill="#ffd45c"/></svg>';
  var copos = "", i;
  for (i = 0; i < 16; i++) copos += '<i style="left:' + (i * 6.3 + 2) + '%;animation-duration:' + (7 + i * 5 % 6) + 's;animation-delay:-' + (i * 3.7 % 9).toFixed(1) + 's;font-size:' + (10 + i * 7 % 11) + 'px">❄</i>';
  var e = document.createElement("style");
  e.textContent = ".promo{position:relative;overflow:hidden;background:linear-gradient(120deg,#8f1720,#b8232c 55%,#8f1720);color:#fff;border-bottom:4px solid #fff}" +
    ".promo .luces{position:absolute;left:0;top:0;display:block}" +
    ".promo .envoltura{position:relative;display:flex;align-items:center;gap:12px 22px;flex-wrap:wrap;padding-top:44px;padding-bottom:16px}" +
    ".promo .gorro{width:92px;flex:none;transform:rotate(-8deg)}.promo .abeto{width:70px;flex:none}" +
    ".promo .txt{flex:1 1 300px}.promo p{margin:0;line-height:1.35}.promo .t{font-size:17px;font-weight:700}.promo .precio{font-size:30px;font-weight:800;color:#ffd45c;line-height:1.15}" +
    ".promo .precio s{font-size:19px;font-weight:600;color:#ffd9d6;margin-right:8px}.promo .cond{font-size:14px;margin-top:4px}" +
    ".promo .accion{display:flex;flex-direction:column;align-items:center;gap:8px}.promo .queda{font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap}" +
    ".promo a.boton{background:#ffd45c;color:#3b0a0e}.promo a.boton:hover{background:#fff}" +
    ".promo details{flex:1 1 100%;font-size:14px;line-height:1.45}.promo summary{cursor:pointer;text-decoration:underline;width:max-content;max-width:100%}.promo details p{margin-top:6px}" +
    ".promo i{position:absolute;top:-24px;color:#fff;opacity:.35;font-style:normal;pointer-events:none;animation:promo-nieve 9s linear infinite}" +
    "@keyframes promo-nieve{to{transform:translate(24px,340px) rotate(180deg)}}@keyframes promo-luz{50%{opacity:.35}}" +
    ".promo .luz{animation:promo-luz 2.4s ease-in-out infinite}.promo .l1{animation-delay:.6s}.promo .l2{animation-delay:1.2s}.promo .l3{animation-delay:1.8s}" +
    "@media(max-width:700px){.promo .envoltura{gap:10px 14px}.promo .gorro{width:66px}.promo .abeto{display:none}.promo .txt{flex:1 1 200px}.promo .t{font-size:16px}.promo .precio{font-size:21px}.promo .precio s{font-size:15px;margin-right:6px}.promo .accion{flex:1 1 100%;flex-direction:row;justify-content:space-between;flex-wrap:wrap}}" +
    // Tira fina que se queda arriba al bajar, cuando el aviso grande ya no se ve.
    ".promo-tira{position:fixed;left:0;right:0;top:0;z-index:50;background:linear-gradient(120deg,#8f1720,#b8232c 55%,#8f1720);color:#fff;border-bottom:3px solid #fff;box-shadow:0 3px 12px rgba(0,0,0,.3);transform:translateY(-110%);visibility:hidden;transition:transform .25s,visibility .25s}" +
    ".promo-tira.ver{transform:none;visibility:visible}.promo-tira .envoltura{display:flex;align-items:center;gap:12px;padding-top:7px;padding-bottom:7px}" +
    ".promo-tira .gorro{width:38px;flex:none;transform:rotate(-8deg)}.promo-tira p{margin:0;flex:1;line-height:1.25;font-weight:700;font-size:16px}.promo-tira b{color:#ffd45c;font-weight:800}" +
    ".promo-tira .queda{font-size:14px;font-weight:600;white-space:nowrap;font-variant-numeric:tabular-nums}.promo-tira a.boton{background:#ffd45c;color:#3b0a0e;padding:8px 16px;font-size:15px;white-space:nowrap;flex:none}.promo-tira a.boton:hover{background:#fff}" +
    "html.con-tira{scroll-padding-top:72px}" +
    "@media(max-width:350px){.promo-tira .gorro{display:none!important}}" +
    "@media(max-width:700px){.promo-tira .envoltura{gap:10px}.promo-tira p{font-size:13px;min-width:0}.promo-tira .largo{display:none}.promo-tira .queda{display:block;font-size:12px}.promo-tira a.boton{padding:8px 11px;font-size:13px}.promo-tira .gorro{width:34px}}" +
    "@media(prefers-reduced-motion:reduce){.promo-tira{transition:none}.promo i{display:none}.promo .luz{animation:none}}";
  document.head.appendChild(e);
  var s = document.createElement("aside");
  s.className = "promo"; s.setAttribute("aria-label", "Oferta de Navidad de Premium");
  s.innerHTML = '<div aria-hidden="true">' + copos + '</div>' + luces() + '<div class="envoltura">' + GORRO +
    '<div class="txt"><p class="t">Oferta de Navidad: Premium a mitad de precio</p><p class="precio"><s>19,99 €</s>9,99 € el primer año</p>' +
    '<p class="cond">7 días gratis para probarlo. Después del primer año, 19,99 € al año. Solo si nunca has tenido Premium. En la app verás 19,99 €: los 9,99 € salen al pagar.</p></div>' +
    '<div class="accion"><span class="queda"></span><a class="boton" href="' + PLAY + '">Ver en Google Play</a></div>' + ABETO +
    '<details><summary>Condiciones de la oferta</summary><p>Plan anual, hasta el 6 de enero de 2027 a las 23:59, hora peninsular. Se renueva sola y la cancelas cuando quieras en Google Play. La app enseña 19,99 €: los 9,99 € salen en la pantalla de pago de Google Play, antes de confirmar.</p></details></div>';
  document.body.insertBefore(s, document.body.firstChild);
  var t = document.createElement("div");
  t.className = "promo-tira"; t.setAttribute("role", "region"); t.setAttribute("aria-label", "Oferta de Navidad de Premium, resumen");
  t.innerHTML = '<div class="envoltura">' + GORRO + '<p><span class="largo">Oferta de Navidad: </span>Premium <b>9,99 € el primer año</b> <span class="queda"></span></p><a class="boton" href="' + PLAY + '">Ver oferta</a></div>';
  document.body.insertBefore(t, s.nextSibling);
  document.documentElement.classList.add("con-tira");
  if ("IntersectionObserver" in window) new IntersectionObserver(function(v){
    var fuera = !v[v.length - 1].isIntersecting;
    t.classList.toggle("ver", fuera);
  }).observe(s);
  function u(n, uno, varios){ return n + " " + (n === 1 ? uno : varios); }
  function pinta(){
    var m = Math.ceil((FIN - Date.now()) / 60000);
    if (m <= 0) { s.remove(); t.remove(); document.documentElement.classList.remove("con-tira"); clearInterval(reloj); return; }
    var d = Math.floor(m / 1440), h = Math.floor(m % 1440 / 60);
    s.querySelector(".queda").textContent = t.querySelector(".queda").textContent = "Acaba en " + (d ? u(d, "día", "días") + " y " + u(h, "hora", "horas") : h ? u(h, "hora", "horas") + " y " + (m % 60) + " min" : m + " min");
  }
  var reloj = setInterval(pinta, 20000); pinta();
})();
