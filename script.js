// === Formulario de contacto ===
document.getElementById("form-contacto").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Gracias por contactarme, responderé pronto.");
  this.reset();
});

// === Imagen que se agranda al hacer clic ===
const perfilImg = document.querySelector('#sobre-mi img');

perfilImg.addEventListener('click', function () {
  // alterna la clase que aplica el efecto
  this.classList.toggle('zoom-activo');
});
