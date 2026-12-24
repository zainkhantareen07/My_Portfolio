
document.addEventListener("DOMContentLoaded", () => {
  // =========================
  // MOBILE NAVIGATION
  // =========================

  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");
  const currentYear = document.getElementById("current-year");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  if (menuToggle && navMenu) {
    function closeMenu() {
      navMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
    }

    menuToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
      );
    });

    navLinks.forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", event => {
      if (
        !navMenu.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeMenu();
    });
  }

  // =========================
  // ACTIVE NAVIGATION LINK
  // =========================

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === `#${entry.target.id}`
            );
          });
        }
      });
    }, {
      rootMargin: "-30% 0px -60% 0px"
    });

    sections.forEach(section => observer.observe(section));
  }

  // =========================
  // LIVE AI / ROBOTICS BACKGROUND
  // =========================

  const canvas = document.getElementById("tech-background");

  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let particles = [];
  let animationFrame;
  let running = true;

  const symbols = ["AI", "01", "</>", "{ }", "CPU", "⚙", "ML"];

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(
      Math.floor((width * height) / 14000),
      85
    );

    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: Math.random() * 2 + 1,
      symbol: Math.random() > 0.9
        ? symbols[Math.floor(Math.random() * symbols.length)]
        : null,
      opacity: Math.random() * 0.3 + 0.15
    }));
  }

  function drawParticles() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach((p, i) => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      // Glowing pink and blue particles
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(253, 71, 102, ${p.opacity})`;
      ctx.shadowBlur = 10;
      ctx.shadowColor = "#fd4766";
      ctx.fill();
      ctx.shadowBlur = 0;

      // AI and coding symbols
      if (p.symbol) {
        ctx.font = "12px monospace";
        ctx.fillStyle = `rgba(28, 153, 254, ${p.opacity})`;
        ctx.fillText(p.symbol, p.x + 9, p.y - 9);
      }

      // Network connections
      for (let j = i + 1; j < particles.length; j++) {
        const other = particles[j];
        const dx = p.x - other.x;
        const dy = p.y - other.y;
        const distance = Math.hypot(dx, dy);

        if (distance < 140) {
          const opacity = (1 - distance / 140) * 0.22;

          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(other.x, other.y);
          ctx.strokeStyle = `rgba(28, 153, 254, ${opacity})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    });
  }

  function animate() {
    if (!running) return;

    drawParticles();
    animationFrame = requestAnimationFrame(animate);
  }

  function stopAnimation() {
    running = false;
    cancelAnimationFrame(animationFrame);
  }

  function startAnimation() {
    if (running) return;
    running = true;
    animate();
  }

  resizeCanvas();
  animate();

  window.addEventListener("resize", resizeCanvas);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopAnimation();
    } else {
      startAnimation();
    }
  });
});
