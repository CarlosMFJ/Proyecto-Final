<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">

  <!-- Salida como fragmento HTML (se usa tanto standalone como inyectado por JS en catalog.html) -->
  <xsl:output method="html" encoding="UTF-8" indent="yes"/>

  <!-- Plantilla raíz: si el XML se abre directamente en el navegador, se ve una página completa -->
  <xsl:template match="/catalogo">
    <html lang="es">
      <head>
        <meta charset="UTF-8"/>
        <title>Catálogo - Carlos Barber Shop</title>
        <link rel="stylesheet" href="../css/styles.css"/>
      </head>
      <body style="padding:2rem;">
        <h1>Catálogo generado desde XML (vista directa)</h1>
        <div class="catalogo-grid">
          <xsl:apply-templates select="item"/>
        </div>
      </body>
    </html>
  </xsl:template>

  <!-- Plantilla reutilizable para cada item: genera una tarjeta -->
  <xsl:template match="item">
    <article class="item-catalogo">
      <header class="cabecera-item">
        <h3><xsl:value-of select="nombre"/></h3>
        <span class="categoria-badge"><xsl:value-of select="categoria"/></span>
      </header>
      <div class="cuerpo-item">
        <p><xsl:value-of select="descripcion"/></p>
      </div>
      <footer class="pie-item">
        <span>RD$ <xsl:value-of select="precio"/></span>
        <span><xsl:value-of select="duracion"/></span>
      </footer>
    </article>
  </xsl:template>

</xsl:stylesheet>
