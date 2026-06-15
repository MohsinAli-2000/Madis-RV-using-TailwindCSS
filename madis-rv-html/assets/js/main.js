/**
 * Site behaviour — carousels (Owl) and small UI toggles.
 * Initialised after partial includes land so shared markup is present.
 */
(function () {
  function initCarousels() {
    if (!window.jQuery || !jQuery.fn.owlCarousel) return;

    // Shop by RV Type (nav driven by custom Tailwind buttons below)
    jQuery(".rv-type-carousel").owlCarousel({
      margin: 24,
      nav: false,
      dots: false,
      responsive: {
        0: { items: 1.2 },
        640: { items: 2.2 },
        1024: { items: 3.2 },
        1280: { items: 5 },
      },
    });

    // Specials banner (one slide at a time; arrows below drive it)
    jQuery(".specials-carousel").owlCarousel({
      items: 1,
      loop: true,
      nav: false,
      dots: false,
      autoplay: true,
      autoplayTimeout: 5000,
      autoplayHoverPause: true,
    });

    // Brand page: lifestyle gallery
    jQuery(".brand-gallery").owlCarousel({
      margin: 8,
      loop: true,
      autoplay: true,
      autoplayTimeout: 3500,
      autoplayHoverPause: true,
      dots: false,
      nav: false,
      responsive: {
        0: { items: 1.2 },
        640: { items: 2.2 },
        1024: { items: 3 },
      },
    });

    // Brand page: RV series models (nav driven by custom buttons)
    jQuery(".series-carousel").owlCarousel({
      margin: 40,
      nav: false,
      dots: false,
      responsive: {
        0: { items: 1.3 },
        640: { items: 2.3 },
        1024: { items: 3.3 },
        1280: { items: 4 },
      },
    });

    // Parts page: popular RV parts categories (nav driven by custom buttons)
    jQuery(".parts-carousel").owlCarousel({
      margin: 24,
      nav: false,
      dots: false,
      responsive: {
        0: { items: 1.2 },
        640: { items: 2.2 },
        1024: { items: 3.2 },
        1280: { items: 4 },
      },
    });

    // Brand logos strip
    jQuery(".brand-carousel").owlCarousel({
      items: 6,
      margin: 24,
      loop: true,
      autoplay: true,
      autoplayTimeout: 2500,
      autoplayHoverPause: true,
      dots: false,
      nav: false,
      responsive: {
        0: { items: 2 },
        640: { items: 3 },
        1024: { items: 4 },
        1280: { items: 5 },
      },
    });
  }

  function initCarouselNav() {
    if (!window.jQuery) return;
    document.querySelectorAll("[data-carousel-prev]").forEach((btn) => {
      btn.addEventListener("click", () =>
        jQuery("." + btn.getAttribute("data-carousel-prev")).trigger("prev.owl.carousel")
      );
    });
    document.querySelectorAll("[data-carousel-next]").forEach((btn) => {
      btn.addEventListener("click", () =>
        jQuery("." + btn.getAttribute("data-carousel-next")).trigger("next.owl.carousel")
      );
    });
  }

  function initMenuToggle() {
    const btn = document.querySelector("[data-menu-toggle]");
    const menu = document.querySelector("[data-mobile-menu]");
    if (!btn || !menu) return;
    btn.addEventListener("click", () => menu.classList.toggle("hidden"));
  }

  function init() {
    initCarousels();
    initCarouselNav();
    initMenuToggle();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
