const toggle = document.getElementById('toggle');
const option = document.getElementById('option');

// Buka / tutup menu di mobile
toggle.addEventListener('click', () => option.classList.toggle('active'));

// Tutup menu setelah salah satu link diklik
option.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => option.classList.remove('active'));
});


const swiper = new Swiper('.swiper', {
  speed: 700,
  loop: true,
  effect: "fade",
  fadeEffect: {
    mode: "cross-fade"
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev"
  },
  autoplay: true
});


// typed js

document.addEventListener("DOMContentLoaded", () => {
    const sharedOptions = {
        typeSpeed: 60,
        backSpeed: 60,
        backDelay: 2000,
        startDelay: 300,
        loop: true
    };

    new Typed("#typed-sultan", {
        ...sharedOptions,
        strings: ["Sultan Fatir",  '<span class="ubah">Artist</span>']
    });

    new Typed("#typed-raafi", {
        ...sharedOptions,
        strings: ["Ra'afi Malik", '<span class="ubah">Programmer</span>']
    });
});