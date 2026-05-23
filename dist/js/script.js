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

  // Project image slideshow (rotates only while hovering the card)
  document.querySelectorAll("[data-slideshow]").forEach((slideshow) => {
    const slides = slideshow.querySelectorAll(".slide");
    const dots = slideshow.querySelectorAll(".dot");
    if (slides.length < 2) return;

    const hoverTarget = slideshow.closest(".box") || slideshow;
    let current = 0;
    let timer;

    const goTo = (index) => {
      slides[current].classList.remove("is-active");
      dots[current]?.classList.remove("is-active");
      current = (index + slides.length) % slides.length;
      slides[current].classList.add("is-active");
      dots[current]?.classList.add("is-active");
    };

    const start = () => {
      stop();
      goTo(current + 1);
      timer = setInterval(() => goTo(current + 1), 1200);
    };
    const stop = () => {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    };
    const reset = () => {
      stop();
      goTo(0);
    };

    dots.forEach((dot, i) => {
      dot.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        stop();
        goTo(i);
      });
    });

    hoverTarget.addEventListener("mouseenter", start);
    hoverTarget.addEventListener("mouseleave", reset);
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