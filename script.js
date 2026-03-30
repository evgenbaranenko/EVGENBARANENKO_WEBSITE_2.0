document.addEventListener("DOMContentLoaded", function () {

  // ===== AUTO YEAR =====
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ===== CONTACT FORM =====
  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      alert("Thank you for your message! I will get back to you soon.");
      this.reset();
    });
  }

  // ===== LENIS =====

  let lenis = null;

  if (typeof Lenis !== "undefined") {

    lenis = new Lenis({
      lerp: 0.07,
      wheelMultiplier: 0.85,
      smoothWheel: true,
      smoothTouch: false,
      normalizeWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf); // ✅ БЕЗ ()
    }

    requestAnimationFrame(raf); // ✅ БЕЗ ()
  }

  // ===== LOAD NAVBAR =====
  fetch('nav.html')
    .then(res => res.text())
    .then(data => {
      document.getElementById('nav-placeholder').innerHTML = data;

      initNavScroll(); // 🔥 ВАЖНО
    });

  // ===== NAV SCROLL FUNCTION =====

  function initNavScroll() {
    document.querySelectorAll('.nav a').forEach(link => {
      link.addEventListener('click', function (e) {

        const href = this.getAttribute('href');

        // 👉 если ссылка ведёт на ДРУГУЮ страницу — не мешаем
        if (href.includes('.html')) return;

        // 👉 если это не якорь — тоже не трогаем
        if (!href.startsWith('#')) return;

        e.preventDefault();

        const target = document.querySelector(href);
        if (!target) return;

        const navHeight = document.querySelector('.nav').offsetHeight;

        if (lenis) {
          lenis.scrollTo(target, {
            offset: -(window.innerHeight / 2) + (target.offsetHeight / 2) - navHeight / 2
          });
        } else {
          target.scrollIntoView({ behavior: "smooth", block: "center" });
        }

      });
    });

    // ===== LOAD FOOTER =====
    fetch('footer.html')
      .then(res => res.text())
      .then(data => {
        document.getElementById('footer-placeholder').innerHTML = data;

        // обновляем год после загрузки
        const yearEl = document.getElementById("year");
        if (yearEl) {
          yearEl.textContent = new Date().getFullYear();
        }
      });
  };

  // ===== VIDEOS =====
  document.querySelectorAll('.project-card').forEach(card => {
    const video = card.querySelector('.project-video');

    if (!video) return;

    // добавляем класс
    card.classList.add('has-video');

    card.addEventListener('mouseenter', () => {
      video.currentTime = 0;
      video.play().catch(() => { });
    });

    card.addEventListener('mouseleave', () => {
      video.pause();
      video.currentTime = 0;
    });
  });
});