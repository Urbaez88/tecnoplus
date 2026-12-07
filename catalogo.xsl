<?xml version="1.0" encoding="UTF-8"?>
<!-- catalogo.xsl: el "traductor" que convierte datos.xml en HTML visible. -->
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">

  <!-- Le decimos que el resultado será HTML -->
  <xsl:output method="html" encoding="UTF-8" indent="yes"/>

  <!-- Esta plantilla se aplica a la raíz <catalogo> del XML -->
  <xsl:template match="/catalogo">

    <!-- count() cuenta cuántos productos hay -->
    <p class="resumen">
      Mostrando <strong><xsl:value-of select="count(producto)"/></strong> productos
    </p>

    <div class="productos">
      <!-- for-each repite este bloque por CADA <producto> del XML -->
      <xsl:for-each select="producto">
        <article class="producto">

          <span class="etiqueta"><xsl:value-of select="categoria"/></span>
          <h2><xsl:value-of select="nombre"/></h2>
          <p class="marca">Marca: <xsl:value-of select="marca"/></p>
          <p class="descripcion"><xsl:value-of select="descripcion"/></p>

          <!-- format-number da formato al precio: 45990 pasa a 45,990.00 -->
          <p class="precio">RD$ <xsl:value-of select="format-number(precio, '#,##0.00')"/></p>

          <!-- choose/when funciona como un "si... entonces... si no..." -->
          <xsl:choose>
            <xsl:when test="stock &gt; 0">
              <p class="stock">Disponible: <xsl:value-of select="stock"/> unidades</p>
            </xsl:when>
            <xsl:otherwise>
              <p class="stock agotado">Agotado</p>
            </xsl:otherwise>
          </xsl:choose>

        </article>
      </xsl:for-each>
    </div>

  </xsl:template>

</xsl:stylesheet>
