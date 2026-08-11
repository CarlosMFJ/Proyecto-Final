// Menú hamburguesa para móvil
document.addEventListener('DOMContentLoaded', function () {
  const boton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-lista');

  if (boton && nav) {
    boton.addEventListener('click', function () {
      nav.classList.toggle('abierto');
      const expandido = nav.classList.contains('abierto');
      boton.setAttribute('aria-expanded', expandido);
    });
  }
});
