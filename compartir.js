// Botón «Compartir por WhatsApp»: si el móvil deja compartir la imagen (Web Share), la manda con el texto;
// si no, abre WhatsApp con el texto y el enlace (WhatsApp enseña la imagen del día en la vista previa).
document.addEventListener("click", function (e) {
  var a = e.target.closest("a.wa");
  if (!a || !navigator.share || !navigator.canShare) return;
  e.preventDefault();
  var texto = a.getAttribute("data-texto"), url = a.getAttribute("data-url"), img = a.getAttribute("data-img");
  var abrir = function () { window.open(a.href, "_blank", "noopener"); };
  fetch(img).then(function (r) { return r.blob(); }).then(function (b) {
    var f = new File([b], "precio-luz.jpg", { type: "image/jpeg" });
    var datos = { files: [f], text: texto + "\n" + url };
    if (!navigator.canShare(datos)) return abrir();
    return navigator.share(datos).catch(function (err) { if (err && err.name !== "AbortError") abrir(); });
  }).catch(abrir);
});
