
const playButton = document.getElementById("playGame");
const backGame = document.getElementById("backGame");
const fullscreenButton = document.getElementById("fullscreenGame");

const gameDetail = document.getElementById("gameDetail");
const gamePlayer = document.getElementById("gamePlayer");
const gameFrame = document.getElementById("gameFrame");

const gameURL = "https://hextris.github.io/hextris/";

// PLAY GAME
playButton.addEventListener("click", () => {

    // Sembunyikan detail game
    gameDetail.classList.add("hidden");

    // Hilangkan tombol back home
    document.querySelector(".back").style.display = "none";

    // Tampilkan game player
    gamePlayer.classList.add("active");

    // Jalankan game
    gameFrame.src = gameURL;

});

// KEMBALI KE DETAIL
backGame.addEventListener("click", () => {

    // Sembunyikan game player
    gamePlayer.classList.remove("active");

    // Tampilkan detail game
    gameDetail.classList.remove("hidden");

    // Tampilkan tombol back home
    document.querySelector(".back").style.display = "";

    // Hentikan game
    gameFrame.src = "about:blank";

});

// FULLSCREEN
fullscreenButton.addEventListener("click", () => {

    if (gameFrame.requestFullscreen) {
        gameFrame.requestFullscreen();
    }

});
