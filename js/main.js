// ============================================
// MAIN.JS - VERSION 1.0 (GAMBAR FULL)
// ============================================

// ===== REMOVE PRELOAD & AOS INIT =====
document.addEventListener("DOMContentLoaded", function () {
  // Remove preload
  document.body.classList.remove("preload");

  // Init AOS
  if (typeof AOS !== "undefined") {
    AOS.init({
      once: false,
      mirror: false,
      duration: 800,
      easing: "ease-out-cubic",
      offset: 50,
      disable: window.innerWidth < 768 ? "mobile" : false,
    });
  }
});

// ============================================
// NAVBAR FUNCTIONS
// ============================================

// ===== NAVBAR SCROLL EFFECT =====
document.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  if (navbar) {
    navbar.classList.toggle("scrolled", window.scrollY > 50);
  }
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      const navbarHeight = document.querySelector(".navbar")?.offsetHeight || 80;
      const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight - 20;
      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  });
});

// ============================================
// COUNTER ANIMATION
// ============================================

document.addEventListener("DOMContentLoaded", function () {
  const counters = document.querySelectorAll(".counter-number");

  const animateCounter = (el) => {
    const target = parseFloat(el.getAttribute("data-target"));
    const decimal = parseInt(el.getAttribute("data-decimal")) || 0;
    const duration = 2000;
    const startTime = performance.now();

    const updateCounter = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const currentValue = target * easeOut;

      el.textContent = decimal > 0 ? currentValue.toFixed(decimal) : Math.floor(currentValue);

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        el.textContent = decimal > 0 ? target.toFixed(decimal) : target;
      }
    };

    requestAnimationFrame(updateCounter);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          if (!el.dataset.animated) {
            el.dataset.animated = "true";
            animateCounter(el);
          }
        }
      });
    },
    {
      threshold: 0.3,
      rootMargin: "0px",
    },
  );

  counters.forEach((counter) => observer.observe(counter));
});

// ============================================
// KEYBOARD ACCESSIBILITY
// ============================================

document.querySelectorAll('.portfolio-item[role="button"]').forEach((item) => {
  item.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      this.click();
    }
  });
});

// ============================================
// MODAL PORTOFOLIO - GAMBAR FULL SEPERTI PORT-IMG
// ============================================

document.addEventListener("DOMContentLoaded", function () {
  const modal = document.getElementById("modalPortfolio");
  if (!modal) return;

  // ===== PROJECT DATA =====
  const projectData = {
    "Inventory Management System": {
      type: "Web App",
      client: "PT. Indoguna Utama",
      duration: "14 minggu",
      year: "2022",
      description:
        "Pengembangan aplikasi inventaris berbasis website PT. Indoguna Utama bertujuan untuk mentransformasi sistem pengelolaan stok dari manual menjadi digital agar pencatatan barang masuk dan keluar dapat dilakukan secara akurat, efisien, dan real-time.",
      stack: ["Laravel 12", "Bootstrap 5", "MySQL", "Chart.js", "WebSocket", "Ajax", "JQuery", "RestfulAPI"],
      features: ["Dashboard realtime dengan WebSocket", "Visualisasi data interaktif (Chart.js)", "Sistem notifikasi otomatis", "Export laporan (PDF/Excel)", "Manajemen user & permission", "History transaksi lengkap"],
      liveDemo: "#",
      github: "#",
      image: "ilustrasi-co-working-space.png",
      bg: "linear-gradient(135deg, #d4dcec, #e8ecf5)",
    },
    "Resources Management System": {
      type: "Web App",
      client: "A Lecturer in the Multimedia Engineering Technology Study Program",
      duration: "14 minggu",
      year: "2023",
      description: "Optimalkan beban mengajar dengan sistem penjadwalan otomatis terpadu yang memudahkan pengelolaan resource dan jadwal dosen secara efisien.",
      stack: ["Codeigniter 4", "Bootstrap 5", "MySQL", "Ajax", "JQuery"],
      features: ["Penjadwalan otomatis terpadu", "Manajemen resource dosen", "Pembatasan 5 mata kuliah per dosen", "Pengaturan ulang jadwal mingguan", "Validasi konflik jadwal", "Laporan dan analitik"],
      liveDemo: "#",
      github: "#",
      bg: "linear-gradient(135deg, #cfd8e8, #dce4f0)",
    },
    SUHI: {
      type: "Web App",
      client: "SDHD Banjar Jakarta Utara",
      duration: "14 minggu",
      year: "2024",
      description: "Aplikasi mencari riwayat perpindahan umat hindu secara real time.",
      stack: ["Laravel 12", "Bootstrap 5", "MySQL", "Chart.js", "WebSocket", "Ajax", "JQuery", "RestfulAPI"],
      features: ["Dashboard realtime dengan WebSocket", "Visualisasi data interaktif (Chart.js)", "Sistem notifikasi otomatis", "Export laporan (PDF/Excel)", "Manajemen user & permission"],
      liveDemo: "#",
      github: "#",
      bg: "linear-gradient(135deg, #d0d4e4, #dce0ec)",
    },
  };

  // ===== TYPE CONFIGURATION =====
  const typeConfig = {
    "Web App": {
      badgeClass: "bg-primary bg-opacity-10 text-primary",
    },
    Mobile: {
      badgeClass: "bg-danger bg-opacity-10 text-danger",
    },
    "E-commerce": {
      badgeClass: "bg-success bg-opacity-10 text-success",
    },
    Dashboard: {
      badgeClass: "bg-info bg-opacity-10 text-info",
    },
  };

  // ===== HELPER FUNCTIONS =====
  function createTechTags(stack) {
    if (!stack || stack.length === 0) return '<span class="tech-tag">—</span>';
    return stack.map((tech) => `<span class="tech-tag">${tech}</span>`).join("");
  }

  function createFeatureList(features) {
    if (!features || features.length === 0) return "<li>—</li>";
    return features.map((feature) => `<li><i class="bi bi-check-circle-fill" style="color: var(--success);"></i> ${feature}</li>`).join("");
  }

  // ===== SET PROJECT IMAGE - FULL SEPERTI PORT-IMG =====
  function setProjectImageFull(data, title) {
    const projectImage = document.getElementById("modalProjectImage");
    const projectIconImg = projectImage?.querySelector(".project-icon img");

    // Set background
    if (projectImage) {
      projectImage.style.background = data.bg || "linear-gradient(135deg, #d4dcec, #e8ecf5)";
      // Pastikan padding 0 untuk full
      projectImage.style.padding = "0 !important";
      projectImage.style.overflow = "hidden";
    }

    // Set gambar - FULL seperti PORT-IMG (100% x 100%, object-fit: cover)
    if (projectIconImg && data.image) {
      projectIconImg.setAttribute("src", data.image);
      projectIconImg.setAttribute("alt", title);
      // Ukuran FULL - SAMA DENGAN PORT-IMG
      projectIconImg.style.width = "100%";
      projectIconImg.style.height = "100%";
      projectIconImg.style.objectFit = "cover";
      projectIconImg.style.display = "block";
      projectIconImg.style.flexShrink = "0";
      // Hapus batasan ukuran
      projectIconImg.style.maxWidth = "none";
      projectIconImg.style.maxHeight = "none";
    }
  }

  // ===== GET IMAGE FROM CARD =====
  function getCardImage(trigger) {
    const cardImg = trigger?.querySelector(".port-img img");
    if (cardImg) {
      return {
        src: cardImg.getAttribute("src"),
        alt: cardImg.getAttribute("alt") || "Project Image",
      };
    }
    return null;
  }

  // ===== SHOW MODAL HANDLER =====
  modal.addEventListener("show.bs.modal", function (event) {
    const trigger = event.relatedTarget;
    const title = trigger.getAttribute("data-title") || "Judul Proyek";
    let data = projectData[title];

    // Fallback jika data tidak ditemukan
    if (!data) {
      console.warn("Data tidak ditemukan untuk:", title);
      data = {
        type: "Web App",
        client: "—",
        duration: "—",
        year: "2026",
        description: "Detail proyek tidak tersedia.",
        stack: ["—"],
        features: ["—"],
        liveDemo: "#",
        github: "#",
        image: "ilustrasi-co-working-space.png",
        bg: "linear-gradient(135deg, #d4dcec, #e8ecf5)",
      };
    }

    // ===== SET GAMBAR FULL DARI CARD ATAU DATA =====
    const cardImage = getCardImage(trigger);
    const imageSrc = cardImage?.src || data.image;
    const imageAlt = cardImage?.alt || title;

    // Update data dengan gambar dari card
    data.image = imageSrc;

    // Set gambar full
    setProjectImageFull(data, title);

    // ===== SET BADGE =====
    const badge = document.getElementById("modalProjectType");
    const config = typeConfig[data.type] || typeConfig["Web App"];
    badge.textContent = data.type || "Web App";
    badge.className = "badge " + (config.badgeClass || "bg-secondary bg-opacity-10 text-secondary");

    // ===== SET BASIC DATA =====
    document.getElementById("modalProjectTitle").textContent = title;
    document.getElementById("modalClient").textContent = data.client || "—";
    document.getElementById("modalDuration").textContent = data.duration || "—";
    document.getElementById("modalYear").textContent = data.year || "2026";
    document.getElementById("modalStories").textContent = data.description || "—";

    // ===== SET TECH STACK =====
    document.getElementById("modalStack").innerHTML = createTechTags(data.stack);

    // ===== SET FEATURES =====
    document.getElementById("modalFeatures").innerHTML = createFeatureList(data.features);

    // ===== SET LINKS =====
    document.getElementById("modalLiveDemo").href = data.liveDemo || "#";
    document.getElementById("modalGithub").href = data.github || "#";
  });

  // ===== CLOSE MODAL WITH ESCAPE KEY =====
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      const modalInstance = bootstrap.Modal.getInstance(modal);
      if (modalInstance) {
        modalInstance.hide();
      }
    }
  });

  // ===== CLOSE MODAL WITH CLICK OUTSIDE =====
  modal.addEventListener("click", function (e) {
    if (e.target === this) {
      const modalInstance = bootstrap.Modal.getInstance(this);
      if (modalInstance) {
        modalInstance.hide();
      }
    }
  });
});
