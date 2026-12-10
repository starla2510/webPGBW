// ===== Animasi GSAP untuk ASHBOUND =====
// Aman dipakai di semua halaman: bagian yang elemennya tidak ada dilewati.
// Pengguna yang mematikan animasi di sistemnya tidak akan melihat animasi ini.

if (window.gsap) {
  if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const ada = (selector) => document.querySelector(selector);

    // Pemicu saat di-scroll (kalau ScrollTrigger tidak dimuat, animasi langsung jalan)
    const scroll = (trigger, start = "top 85%") =>
      window.ScrollTrigger ? { trigger, start } : undefined;

    // 1. HERO ----------------------------------------------------
    // Navbar turun halus
    if (ada("nav")) {
      gsap.from("nav", { opacity: 0, top: -100, duration: 1.5, ease: "power3.out" });
    }

    // Gambar slider zoom pelan saat halaman dibuka
    if (ada(".mainSwiper .swiper-slide img")) {
      gsap.from(".mainSwiper .swiper-slide img", { scale: 1.3, duration: 2.5, ease: "power2.out" });
    }

    // Thumbnail muncul berurutan dari bawah
    if (ada(".thumb")) {
      gsap.from(".thumb", {
        opacity: 0,
        y: 70,
        duration: 1.1,
        stagger: 0.15,
        delay: 0.5,
        ease: "power2.out",
        clearProps: "transform,opacity",
      });
    }

    // 2. ABOUT ---------------------------------------------------
    if (ada("#about")) {
      gsap.from("#about h1", {
        opacity: 0, y: 70, duration: 1.5, ease: " power2.out",
        scrollTrigger: scroll("#about h1"),
      });

      gsap.from(".textAbout > *", {
        opacity: 0, x: -30, duration: 1.2, stagger: 0.2, ease: "power3.out",
        scrollTrigger: scroll(".textAbout", "top 80%"),
      });

      gsap.from(".imageAbout", {
        opacity: 0, y: 60, duration: 1.5, stagger: 0.2, ease: "power2.out",
        clearProps: "opacity,transform",
        scrollTrigger: scroll(".imageAboutWrap", "top 80%"),
      });
    }

    // 3. MERCH ---------------------------------------------------
    if (ada("#merch")) {
      gsap.from("#merch h1", {
        opacity: 0, y: 70, duration: 1.5, ease: "power2.out",
        scrollTrigger: scroll("#merch h1"),
      });

      gsap.from(".imgMerchWrap", {
        opacity: 0, y: 80, scale: 0.9, duration: 2, stagger: 0.12, ease: "slow(0.7, 0.7, false)",
        scrollTrigger: scroll(".MerchWrap", "top 80%"),
      });
    }

    // CONTACT
    if (ada("#contact")) {
      gsap.from("#contact h1", {
        opacity: 0, y: 70, duration: 1.5, ease: "power2.out",
        scrollTrigger: scroll("#contact h1"),
      });

      gsap.from(".contactText, .contactLinks", {
        opacity: 0, y: 55, duration: 1.5, stagger: 0.2, ease: "power2.out",
        scrollTrigger: scroll(".contactText", "top 85%"),
      });
    }

    // PARALLAX BULAN
    if (ada(".moon") && window.ScrollTrigger) {
      const moon = ada(".moon");
      const galaxy = ada(".galaxy");

      gsap.to(moon, {
        x: () => (galaxy.offsetWidth - moon.offsetWidth) / 2 - moon.offsetLeft,  // ke tengah layar
        y: () => ada("#contact"). offsetTop - moon.offsetTop,                      // turun ke Contact
        scale: 0.6,
        opacity : 1,
        ease: "none",
        scrollTrigger: {
          trigger: ".textAbout",
          start: "bottom 60%",
          end: "max",
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
    }

    // 4. HALAMAN DETAIL GAME -------------------------------------
    if (ada(".game-body")) {
      gsap.from(".game-body img", { opacity: 0, x: -60, duration: 1.5, ease: "power3.out" });
      gsap.from(".game-info > *", {
        opacity: 0, y: 60, duration: 2, stagger: 0.15, delay: 0.3, ease: "power2.out",
      });
    }

    // 5. Elemen apa pun dengan class "reveal" muncul saat di-scroll
    gsap.utils.toArray(".reveal").forEach((el) => {
      gsap.from(el, {
        opacity: 0, y: 50, duration: 1.5, ease: "power2.out",
        scrollTrigger: scroll(el),
      });
    });
  });

  // Hitung ulang posisi scroll setelah semua gambar selesai dimuat
  window.addEventListener("load", () => {
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  });
}