
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");
  const currentYear = document.getElementById("current-year");

  // Automatic footer year
  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  // Mobile navigation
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

  // Close mobile menu after clicking a link
  navLinks.forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  // Close menu when clicking outside
  document.addEventListener("click", event => {
    const clickedInsideMenu = navMenu.contains(event.target);
    const clickedToggle = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle) {
      closeMenu();
    }
  });

  // Close menu using Escape key
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  // Highlight active navbar section
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const currentId = entry.target.id;

          navLinks.forEach(link => {
            const isCurrent =
              link.getAttribute("href") === `#${currentId}`;

            link.classList.toggle("active", isCurrent);
          });
        }
      });
    }, {
      rootMargin: "-30% 0px -60% 0px",
      threshold: 0
    });

    sections.forEach(section => observer.observe(section));
  }
});

/* ===== LIVE AI & ROBOTICS ANIMATION ===== */

(() => {
    const canvas = document.getElementById("tech-background");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    let width, height;
    let particles = [];
    let animationFrame;

    const symbols = ["AI", "01", "</>", "{ }", "CPU", "⚙"];

    function resizeCanvas() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        width = window.innerWidth;
        height = window.innerHeight;

        canvas.width = width * dpr;
        canvas.height = height * dpr;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        createParticles();
    }

    function createParticles() {
        const count = Math.min(
            Math.floor((width * height) / 11000),
            90
        );

        particles = Array.from({ length: count }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.45,
            vy: (Math.random() - 0.5) * 0.45,
            radius: Math.random() * 2.5 + 1,
            symbol: Math.random() > 0.88
                ? symbols[Math.floor(Math.random() * symbols.length)]
                : null,
            opacity: Math.random() * 0.35 + 0.15
        }));
    }

    function drawParticles() {
        ctx.clearRect(0, 0, width, height);

        particles.forEach((p, i) => {
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0 || p.x > width) p.vx *= -1;
            if (p.y < 0 || p.y > height) p.vy *= -1;

            // Glowing particles
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(253, 71, 102, ${p.opacity})`;
            ctx.shadowBlur = 12;
            ctx.shadowColor = "#fd4766";
            ctx.fill();
            ctx.shadowBlur = 0;

            // Floating AI and programming symbols
            if (p.symbol) {
                ctx.font = "12px monospace";
                ctx.fillStyle = `rgba(28, 153, 254, ${p.opacity})`;
                ctx.fillText(p.symbol, p.x + 8, p.y - 8);
            }

            // Connect nearby particles
            for (let j = i + 1; j < particles.length; j++) {
                const other = particles[j];

                const dx = p.x - other.x;
                const dy = p.y - other.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 135) {
                    const opacity = (1 - distance / 135) * 0.25;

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
        drawParticles();
        animationFrame = requestAnimationFrame(animate);
    }

    resizeCanvas();
    animate();

    window.addEventListener("resize", resizeCanvas);

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            cancelAnimationFrame(animationFrame);
        } else {
            cancelAnimationFrame(animationFrame);
            animate();
        }
    });
})();

