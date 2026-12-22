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
