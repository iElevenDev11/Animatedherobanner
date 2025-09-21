// Performance optimization and loading states
document.addEventListener("DOMContentLoaded", function () {
  // Remove loading class when content is ready
  const heroContent = document.querySelector(".hero-content");
  heroContent.classList.remove("loading");

  // Preload gradient animation for better performance
  const hero = document.querySelector(".hero");
  if (hero && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    hero.style.willChange = "auto";
  }

  // Intersection Observer for performance
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.willChange = "transform";
      } else {
        entry.target.style.willChange = "auto";
      }
    });
  });

  const animatedElements = document.querySelectorAll(".hero::before, .hero h1");
  animatedElements.forEach((el) => observer.observe(el));
});

// Keyboard navigation enhancement
document.addEventListener("keydown", function (e) {
  if (e.key === "Enter" || e.key === " ") {
    const focusedElement = document.activeElement;
    if (focusedElement.classList.contains("btn")) {
      e.preventDefault();
      focusedElement.click();
    }
  }
});
