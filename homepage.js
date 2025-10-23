document.addEventListener("DOMContentLoaded", () => {
  // ===== HAMBURGER MENU / DRAWER =====
  const menuBtn = document.getElementById("menu-btn");
  const drawer = document.getElementById("drawer");
  const overlay = document.getElementById("overlay");

  if (menuBtn && drawer && overlay) {
    // Toggle drawer open/close
    menuBtn.addEventListener("click", () => {
      const isOpen = drawer.classList.toggle("open");
      overlay.classList.toggle("show", isOpen);
      menuBtn.classList.toggle("active", isOpen);
      menuBtn.classList.toggle("slide", isOpen);
    });

    // Close drawer function (used in multiple places)
    function closeDrawer() {
      drawer.classList.remove("open");
      overlay.classList.remove("show");
      menuBtn.classList.remove("active", "slide");
    }

    // Close when clicking overlay
    overlay.addEventListener("click", closeDrawer);

    // Close when clicking any link inside drawer
    drawer.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeDrawer);
    });

    // Close drawer if clicking anywhere else on the page (hero, header, etc.)
    document.addEventListener("click", (e) => {
      const clickedInsideDrawer = e.target.closest("#drawer");
      const clickedMenuBtn = e.target.closest("#menu-btn");
      if (!clickedInsideDrawer && !clickedMenuBtn && drawer.classList.contains("open")) {
        closeDrawer();
      }
    });
  }

  // ===== HERO & THUMBNAIL SLIDESHOW =====
  const hero = document.querySelector(".hero");
  const heroSlides = document.querySelectorAll(".hero-slide");
  const thumbnails = document.querySelectorAll(".thumbnail");
  let currentIndex = 0;
  let heroInterval;
  let heroResumeTimer;

  if (hero && heroSlides.length && thumbnails.length) {
    const showHeroSlide = (index) => {
      heroSlides.forEach((slide, i) => {
        slide.classList.toggle("active", i === index);
        thumbnails[i].classList.toggle("active", i === index);
      });
      hero.style.backgroundImage = `url(${thumbnails[index].src})`;
      currentIndex = index;
    };

    const nextHeroSlide = () => {
      currentIndex = (currentIndex + 1) % heroSlides.length;
      showHeroSlide(currentIndex);
    };

    const startHeroSlideshow = () => {
      heroInterval = setInterval(nextHeroSlide, 4000);
    };

    const stopHeroSlideshow = () => clearInterval(heroInterval);

    // ===== ZOOM PREVIEW =====
    const zoomPreview = document.getElementById("zoomPreview");
    const zoomImage = document.getElementById("zoomImage");

    const showZoomPreview = (imageSrc) => {
      if (!zoomPreview || !zoomImage) return;
      zoomImage.src = imageSrc;
      zoomPreview.classList.add("show");
    };

    if (zoomPreview) {
      zoomPreview.addEventListener("click", (e) => {
        if (!e.target.closest(".zoom-content")) {
          zoomPreview.classList.remove("show");
        }
      });
    }

    thumbnails.forEach((thumb, index) => {
      thumb.addEventListener("click", (e) => {
        e.stopPropagation();
        stopHeroSlideshow();
        showHeroSlide(index);
        showZoomPreview(thumb.src);

        clearTimeout(heroResumeTimer);
        heroResumeTimer = setTimeout(startHeroSlideshow, 6000);
      });
    });

    // Init slideshow
    showHeroSlide(0);
    startHeroSlideshow();
  }

  // ===== ABOUT SECTION ANIMATION =====
  const aboutText = document.querySelector(".about-text");
  if (aboutText) {
    const elements = aboutText.querySelectorAll("h2, p, .btn");

    elements.forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(20px)";
      el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            aboutText.classList.add("visible");
            elements.forEach((el, i) => {
              setTimeout(() => {
                el.style.opacity = "1";
                el.style.transform = "translateY(0)";
              }, i * 250);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(aboutText);
  }

  // ===== REVEAL ANIMATION FOR "GET IT SOLD" & "OUR SERVICES" =====
  const revealSections = document.querySelectorAll(".get-sold-section, .our-services");

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const items = entry.target.querySelectorAll(".sold-item, .service-item");
        items.forEach((item, index) => {
          setTimeout(() => {
            item.classList.add("visible");
          }, index * 200);
        });

        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.25 }
  );

  revealSections.forEach((section) => revealObserver.observe(section));

  // ===== FOOTER FADE-IN ANIMATION =====
  const footer = document.querySelector(".footer");
  if (footer) {
    const revealFooter = () => {
      const rect = footer.getBoundingClientRect();
      if (rect.top < window.innerHeight - 50) {
        footer.classList.add("visible");
        window.removeEventListener("scroll", revealFooter);
      }
    };
    window.addEventListener("scroll", revealFooter);
    revealFooter();
  }

  // ===== SMOOTH SCROLLING FOR NAV LINKS =====
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(e) {
      const hash = this.getAttribute("href");
      if (!hash || hash === "#") return; // skip empty links
      const target = document.querySelector(hash);
      if (!target) return;
      e.preventDefault();

      const headerHeight = document.querySelector(".main-header")?.offsetHeight || 0;
      const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

      window.scrollTo({
        top: offsetTop,
        behavior: "smooth"
      });

      history.pushState(null, "", hash);
    });
  });

  // ===== HEADER SHRINK ON SCROLL =====
  const header = document.querySelector(".main-header");
  if (header) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 50) {
        header.classList.add("shrink");
      } else {
        header.classList.remove("shrink");
      }
    });
  }
});
