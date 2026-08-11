// Carga datos.xml, le aplica catalogo.xsl con XSLTProcessor
// y pinta el resultado dentro de #catalogo-contenedor en catalog.html
document.addEventListener('DOMContentLoaded', function () {
  const contenedor = document.getElementById('catalogo-contenedor');
  if (!contenedor) return;

  const filtros = document.querySelectorAll('.filtro-categoria');

  function cargarCatalogo() {
    Promise.all([
      fetch('xml/datos.xml').then((r) => r.text()),
      fetch('xsl/catalogo.xsl').then((r) => r.text())
    ])
      .then(([xmlTexto, xslTexto]) => {
        const parser = new DOMParser();
        const xml = parser.parseFromString(xmlTexto, 'application/xml');
        const xsl = parser.parseFromString(xslTexto, 'application/xml');

        // Revisa errores de parseo (por ejemplo si el XML no fuera válido)
        if (xml.getElementsByTagName('parsererror').length) {
          throw new Error('El archivo datos.xml no se pudo interpretar.');
        }

        if (typeof XSLTProcessor !== 'undefined') {
          const procesador = new XSLTProcessor();
          procesador.importStylesheet(xsl);
          const fragmento = procesador.transformToFragment(xml, document);

          // El XSL genera una página <html> completa; aquí solo tomamos
          // el .catalogo-grid de adentro para insertarlo en catalog.html
          const grid = fragmento.querySelector('.catalogo-grid');
          contenedor.innerHTML = '';
          contenedor.appendChild(grid ? grid : fragmento);
        } else {
          // Respaldo por si el navegador no soporta XSLTProcessor
          renderizarSinXSLT(xml);
        }
      })
      .catch((error) => {
        contenedor.innerHTML =
          '<p class="aviso-carga">No se pudo cargar el catálogo. Si abriste el archivo con doble clic, ' +
          'debes verlo desde un servidor local (ver README) o desde el sitio publicado en GitHub Pages. ' +
          'Detalle técnico: ' + error.message + '</p>';
      });
  }

  // Respaldo manual leyendo directamente el XML con el DOM,
  // por si el navegador del usuario no soporta XSLTProcessor
  function renderizarSinXSLT(xml) {
    const items = xml.getElementsByTagName('item');
    const grid = document.createElement('div');
    grid.className = 'catalogo-grid';

    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      const texto = (tag) => it.getElementsByTagName(tag)[0].textContent;

      const articulo = document.createElement('article');
      articulo.className = 'item-catalogo';
      articulo.innerHTML =
        '<header class="cabecera-item"><h3>' + texto('nombre') + '</h3>' +
        '<span class="categoria-badge">' + texto('categoria') + '</span></header>' +
        '<div class="cuerpo-item"><p>' + texto('descripcion') + '</p></div>' +
        '<footer class="pie-item"><span>RD$ ' + texto('precio') + '</span>' +
        '<span>' + texto('duracion') + '</span></footer>';
      grid.appendChild(articulo);
    }
    contenedor.innerHTML = '';
    contenedor.appendChild(grid);
  }

  function activarFiltros() {
    if (!filtros.length) return;
    filtros.forEach((boton) => {
      boton.addEventListener('click', () => {
        filtros.forEach((b) => b.classList.remove('activo'));
        boton.classList.add('activo');
        const categoria = boton.dataset.categoria;
        const tarjetas = contenedor.querySelectorAll('.item-catalogo');

        if (!tarjetas.length) return; // aún no hay catálogo cargado, no hay nada que filtrar

        tarjetas.forEach((tarjeta) => {
          const badge = tarjeta.querySelector('.categoria-badge').textContent.trim();
          const mostrar = categoria === 'todos' || badge === categoria;
          tarjeta.style.display = mostrar ? '' : 'none';
        });
      });
    });
  }

  // Los filtros se activan de inmediato (no esperan a que el catálogo
  // termine de cargar), así los botones siempre responden al hacer clic.
  activarFiltros();
  cargarCatalogo();
});
