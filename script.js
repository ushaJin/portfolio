document.addEventListener("DOMContentLoaded", () => {

  const toggleBtn = document.getElementById("themeToggle");
  const icon = toggleBtn.querySelector("i");
  const body = document.body;
  const nav = document.getElementById("navMenu");
  const hero = document.querySelector(".hero");

  /* ===== DEFAULT DARK THEME ===== */
  body.classList.add("dark");
  icon.classList.remove("fa-moon");
  icon.classList.add("fa-sun");

  /* ===== THEME TOGGLE ===== */
  toggleBtn.addEventListener("click", () => {
    body.classList.toggle("dark");
    icon.classList.toggle("fa-moon");
    icon.classList.toggle("fa-sun");
  });

  /* ===== MOBILE MENU ===== */
  window.toggleMenu = function () {
    nav.classList.toggle("show");
  };

  /* ===== DOWNLOAD CV ===== */
  window.downloadCV = function () {
    window.location.href = "files/Resume.pdf";
  };

  /* ===== HERO ANIMATION RESTART ===== */
  function restartHeroAnimations() {
    const typing = document.querySelector(".typing");
    const slideLeft = document.querySelector(".slide-left");
    const slideRight = document.querySelector(".slide-right");

    if (!typing || !slideLeft || !slideRight) return;

    typing.replaceWith(typing.cloneNode(true));
    slideLeft.replaceWith(slideLeft.cloneNode(true));
    slideRight.replaceWith(slideRight.cloneNode(true));
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          restartHeroAnimations();
        }
      });
    },
    { threshold: 0.6 }
  );

  observer.observe(hero);

});
