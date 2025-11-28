document.addEventListener("DOMContentLoaded", () => {
  // ===============================
  // 1) Ano do rodapé
  // ===============================
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ===============================
  // 2) Menu mobile (hambúrguer + X + overlay)
  // ===============================
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (menuToggle && mainNav) {
    // Cria overlay (fundo escurecido atrás do menu)
    const overlay = document.createElement("div");
    overlay.id = "menuOverlay";
    document.body.appendChild(overlay);

    function abrirMenu() {
      mainNav.classList.add("open");
      menuToggle.classList.add("active");   // transforma hambúrguer em X
      overlay.classList.add("show");
    }

    function fecharMenu() {
      mainNav.classList.remove("open");
      menuToggle.classList.remove("active");
      overlay.classList.remove("show");
    }

    // Clique no botão hambúrguer / X
    menuToggle.addEventListener("click", (event) => {
      event.stopPropagation(); // evita disparar clique "fora"
      if (mainNav.classList.contains("open")) {
        fecharMenu();
      } else {
        abrirMenu();
      }
    });

    // Clique em qualquer link do menu fecha o menu
    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        fecharMenu();
      });
    });

    // Clique no overlay fecha o menu
    overlay.addEventListener("click", () => {
      fecharMenu();
    });

    // Clique em qualquer lugar fora do menu fecha o menu
    document.addEventListener("click", (event) => {
      const clickDentroMenu = mainNav.contains(event.target);
      const clickNoToggle = menuToggle.contains(event.target);

      if (!clickDentroMenu && !clickNoToggle) {
        fecharMenu();
      }
    });

    // Segurança extra: ao mudar para desktop, garante o menu fechado
    window.addEventListener("resize", () => {
      if (window.innerWidth > 880) {
        fecharMenu();
      }
    });
  }

  // ===============================
  // 3) Animação de entrada das sessões (scroll reveal)
  // ===============================
  const sections = document.querySelectorAll("section");

  if (sections.length > 0) {
    // Estado inicial: escondido
    sections.forEach((section, index) => {
      section.classList.add("section-hidden");
      // Primeira dobra (hero) começa visível
      if (index === 0) {
        section.classList.add("section-visible");
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("section-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
      }
    );

    sections.forEach((section, index) => {
      if (index !== 0) {
        observer.observe(section);
      }
    });
  }
});
