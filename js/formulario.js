// ==========================================================
// formulario.js - Validación y mensaje de éxito del formulario
// ==========================================================

// 1. Buscamos en la página los elementos que vamos a usar
const formulario = document.getElementById("formulario-contacto");
const mensajeEstado = document.getElementById("mensaje-estado");

// 2. "Escuchamos" el momento en que el usuario intenta enviar el formulario.
//    Este evento solo se activa si TODOS los campos pasaron la validación HTML5.
formulario.addEventListener("submit", function (evento) {
  // Evita que la página se recargue (comportamiento normal de un formulario)
  evento.preventDefault();

  // 3. Leemos lo que escribió la persona en el campo nombre
  const nombre = document.getElementById("nombre").value.trim();

  // 4. Mostramos un mensaje de éxito (textContent es la forma segura de poner texto)
  mensajeEstado.textContent = "Gracias, " + nombre + ". Tu mensaje fue enviado correctamente.";
  mensajeEstado.style.color = "var(--color-ok)";

  // 5. Limpiamos el formulario para dejarlo listo otra vez
  formulario.reset();
});

// 6. Si la persona vuelve a escribir, borramos el mensaje anterior
formulario.addEventListener("input", function () {
  mensajeEstado.textContent = "";
});

// 7. Mensajes de error en español para el correo electrónico
const campoCorreo = document.getElementById("correo");

campoCorreo.addEventListener("input", function () {
  if (campoCorreo.validity.typeMismatch) {
    campoCorreo.setCustomValidity("Escribe un correo válido, por ejemplo: nombre@correo.com");
  } else {
    // Importante: se vacía el mensaje cuando el correo ya está bien
    campoCorreo.setCustomValidity("");
  }
});
