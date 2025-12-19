// Animación suave para los botones
document.querySelectorAll(".activity-card").forEach((card) => {
  card.addEventListener("mouseenter", function () {
    this.style.transform = "translateY(-10px) rotate(1deg)";
  });
  card.addEventListener("mouseleave", function () {
    this.style.transform = "translateY(0) rotate(0deg)";
  });
});

let currentSlide = 0;
const slides = document.querySelectorAll(".carousel-slide");
const dots = document.querySelectorAll(".carousel-dot");

function showSlide(index) {
  // Manejar el bucle (ir del final al principio y viceversa)
  if (index >= slides.length) currentSlide = 0;
  else if (index < 0) currentSlide = slides.length - 1;
  else currentSlide = index;

  // Quitar la clase 'active' de todos
  slides.forEach((slide) => slide.classList.remove("active"));
  dots.forEach((dot) => dot.classList.remove("active"));

  // Mostrar la actual
  slides[currentSlide].classList.add("active");
  dots[currentSlide].classList.add("active");
}

function changeSlide(direction) {
  showSlide(currentSlide + direction);
}

function goToSlide(index) {
  showSlide(index);
}

// Opcional: Auto-reproducción cada 5 segundos
setInterval(() => changeSlide(1), 5000);
