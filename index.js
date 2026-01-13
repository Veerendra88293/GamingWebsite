const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");
const playBtn = document.getElementById("playBtn");
const heroVideo = document.getElementById("heroVideo");

/* Menu toggle */
menuBtn.addEventListener("click", () => {
  navMenu.classList.toggle("open");
});

/* Play video */
playBtn.addEventListener("click", () => {
  heroVideo.currentTime = 0;
  heroVideo.play();
  playBtn.style.display = "none";
});

/* When video ends */
heroVideo.addEventListener("ended", () => {
  heroVideo.pause();
  heroVideo.currentTime = 0; // shows thumbnail again
  playBtn.textContent = "▶ Play Again";
  playBtn.style.display = "inline-block";
});
