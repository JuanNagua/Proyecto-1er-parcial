document.addEventListener("DOMContentLoaded", () => {
  // mensaje de bienvenida 
  const url = window.location.pathname;
  if (url.includes("index.html")) {
    alert("Bienvenido a la página de la película de John Wick 4, esta página es un tributo a la saga.");
  }

  // para poner el trailer
  const boton = document.getElementById("mostrarTrailer");
  const video = document.getElementById("video");

  if (boton && video) {
    boton.addEventListener("click", () => {
      video.style.display = "block";
      boton.style.display = "none";
    });
  }
//validar review
  const formReview = document.getElementById("form-review");

  if (formReview) {
    formReview.addEventListener("submit", (e) => {
      e.preventDefault();

      const nombre = document.getElementById("nombre").value.trim();
      const apellido = document.getElementById("apellido").value.trim();
      const correo = document.getElementById("correo").value.trim();
      const comentario = document.getElementById("comentario").value.trim();

      if (!nombre || !apellido || !correo || !comentario) {
        alert("Todos los campos son obligatorios");
        return;
      }

      // Validación básica de correo
      const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!regexCorreo.test(correo)) {
        alert("El correo no es válido");
        return;
      }
      alert("¡Gracias por tu review! 🎉");
      formReview.reset();
    });
  }
});