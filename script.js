// Gestão Tech — animações ao rolar a página
const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      entrada.target.classList.add("visivel");
      observador.unobserve(entrada.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll("section, .card, h1, h2, .hero").forEach((elemento, indice) => {
  elemento.classList.add("revelar");
  elemento.style.transitionDelay = (indice % 4) * 0.08 + "s";
  observador.observe(elemento);
});

// Animação magnética adaptada da barra do sistema da farmácia
(function () {
  if (!window.matchMedia("(pointer: fine)").matches) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var grupos = [".menu-flutuante a", ".chips li", ".grid .card", ".galeria figure", ".duo .audience"];
  grupos.forEach(function (seletor) {
    var itens = Array.prototype.slice.call(document.querySelectorAll(seletor));
    itens.forEach(function (item) { item.classList.add("magnetico"); });
    itens.forEach(function (item) {
      item.addEventListener("pointermove", function (e) {
        var r = item.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width / 2)) / r.width;
        var dy = (e.clientY - (r.top + r.height / 2)) / r.height;
        itens.forEach(function (outro) {
          var ro = outro.getBoundingClientRect();
          var dist = Math.hypot(e.clientX - (ro.left + ro.width / 2), e.clientY - (ro.top + ro.height / 2));
          var forca = Math.max(0, 1 - dist / 280);
          outro.style.setProperty("--ms", (1 + forca * 0.09).toFixed(3));
          if (outro === item) {
            outro.style.setProperty("--mx", (dx * 9).toFixed(1) + "px");
            outro.style.setProperty("--my", (dy * 7 - 3).toFixed(1) + "px");
          }
        });
      });
      item.addEventListener("pointerleave", function () {
        itens.forEach(function (outro) {
          outro.style.setProperty("--ms", "1");
          outro.style.setProperty("--mx", "0px");
          outro.style.setProperty("--my", "0px");
        });
      });
    });
  });
})();

// Galeria: clique amplia a tela
(function () {
  var caixa = document.getElementById("lightbox");
  if (!caixa) return;
  var img = caixa.querySelector("img");
  document.querySelectorAll(".galeria figure img").forEach(function (mini) {
    mini.addEventListener("click", function () { img.src = mini.src; img.alt = mini.alt; caixa.hidden = false; });
  });
  caixa.addEventListener("click", function () { caixa.hidden = true; img.removeAttribute("src"); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") caixa.hidden = true; });
})();
