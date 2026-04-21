// === Animaciones al hacer Scroll (Intersection Observer) ===
document.addEventListener("DOMContentLoaded", function () {
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        observer.unobserve(entry.target); // Solo anima una vez
      }
    });
  }, observerOptions);

  const hiddenElements = document.querySelectorAll('.hidden');
  hiddenElements.forEach((el) => observer.observe(el));
});

// === Formulario de contacto ===
document.getElementById("form-contacto").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("¡Gracias por contactarme, responderé a la brevedad posible!");
  this.reset();
});

// === Imagen que se agranda al hacer clic ===
const perfilImg = document.getElementById('profile-pic');
if (perfilImg) {
  perfilImg.addEventListener('click', function () {
    this.classList.toggle('zoom-activo');
  });
}
