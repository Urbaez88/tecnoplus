// ==========================================================
// catalogo.js - Carga datos.xml, le aplica catalogo.xsl
// y muestra el resultado dentro de catalog.html
//
// NOTA IMPORTANTE: los navegadores nuevos (Chrome y Edge, desde
// noviembre de 2026) ya NO traen XSLT integrado. Por eso este archivo
// descarga una "librería de reemplazo" (polyfill) cuando hace falta.
// ==========================================================

// Dirección de la librería que reemplaza al XSLT del navegador
const URL_POLYFILL = "https://cdn.jsdelivr.net/npm/xslt-polyfill@1.0.23/xslt-polyfill.min.js";

// Función auxiliar: carga un archivo JavaScript externo y espera a que termine
function cargarScript(url) {
  return new Promise(function (resolver, rechazar) {
    const script = document.createElement("script");
    script.src = url;
    script.onload = resolver;
    script.onerror = function () {
      rechazar(new Error("No se pudo descargar la librería XSLT. Revisa tu conexión a internet."));
    };
    document.head.appendChild(script);
  });
}

// Función auxiliar: pide un archivo al servidor y devuelve su texto.
async function pedirArchivo(nombre) {
  const respuesta = await fetch(nombre);
  if (!respuesta.ok) {
    throw new Error(
      "No se encontró el archivo '" + nombre + "' (código " + respuesta.status + "). " +
      "Revisa que esté en la misma carpeta que catalog.html y que se llame exactamente así."
    );
  }
  return await respuesta.text();
}

// Función auxiliar: convierte texto en documento XML y revisa que no tenga errores.
function leerXml(texto, nombre) {
  const documento = new DOMParser().parseFromString(texto, "application/xml");
  const error = documento.querySelector("parsererror");
  if (error) {
    throw new Error("El archivo '" + nombre + "' tiene un error de escritura: " + error.textContent.slice(0, 200));
  }
  return documento;
}

async function cargarCatalogo() {
  const contenedor = document.getElementById("catalogo");

  try {
    // 0. Si el navegador no tiene XSLT, cargamos la librería de reemplazo
    if (typeof XSLTProcessor === "undefined") {
      await cargarScript(URL_POLYFILL);
    }
    if (typeof XSLTProcessor === "undefined") {
      throw new Error("Este navegador no tiene XSLT y la librería de reemplazo no se activó.");
    }

    // 1. Pedimos los dos archivos
    const textoXml = await pedirArchivo("datos.xml");
    const textoXsl = await pedirArchivo("catalogo.xsl");

    // 2. Los convertimos en documentos XML (y revisamos que estén bien escritos)
    const xml = leerXml(textoXml, "datos.xml");
    const xsl = leerXml(textoXsl, "catalogo.xsl");

    // 3. Creamos el procesador XSLT y le damos las reglas de transformación
    const procesador = new XSLTProcessor();
    procesador.importStylesheet(xsl);

    // 4. Transformamos el XML en HTML
    const resultado = procesador.transformToFragment(xml, document);

    if (!resultado || resultado.childNodes.length === 0) {
      throw new Error("La transformación XSLT no produjo ningún contenido.");
    }

    // 5. Vaciamos el contenedor ("Cargando...") y metemos el catálogo
    contenedor.innerHTML = "";
    contenedor.appendChild(resultado);

  } catch (error) {
    // Mostramos el error REAL en la página para saber qué pasó
    contenedor.innerHTML = "";
    const aviso = document.createElement("p");
    aviso.textContent = "No se pudo cargar el catálogo. Detalle: " + error.message;
    aviso.style.color = "#c62828";
    aviso.style.fontWeight = "600";
    contenedor.appendChild(aviso);
    console.error(error);
  }
}

// Ejecutamos la función cuando la página termina de cargar
cargarCatalogo();
