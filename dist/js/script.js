document.addEventListener("DOMContentLoaded", () => {
  // Scroll Up Button
  const scrollUp = document.querySelector(".scroll-up");
  // Navbar
  const navbar = document.querySelector(".navbar");
  // Mobile Menu
  const menuToggle = document.getElementById("mobile-menu");
  const menu = document.querySelector(".menu");

  // Scroll Event
  window.addEventListener("scroll", () => {
    // Scroll Up Button visibility
    if (scrollUp) {
      if (window.scrollY > 500) {
        scrollUp.classList.add("scroll-active");
      } else {
        scrollUp.classList.remove("scroll-active");
      }
    }

    // Navbar glassmorphism background toggle
    if (navbar) {
      if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    }
  });

  // Toggle Mobile Menu
  if (menuToggle && menu) {
    menuToggle.addEventListener("click", () => {
      menuToggle.classList.toggle("active");
      menu.classList.toggle("active");
    });

    // Close menu when clicking links
    document.querySelectorAll(".menu li a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.classList.remove("active");
        menu.classList.remove("active");
      });
    });
  }
});