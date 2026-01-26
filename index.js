// index.js

const heroVideo = document.getElementById("heroVideo");

const slides = Array.from(document.querySelectorAll(".hero-slide"));
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const dotsWrap = document.getElementById("carouselDots");

let index = 0;
let timer;

/* Create dots */
const dots = slides.map((_, i) => {
  const d = document.createElement("button");
  d.className = "carousel-dot" + (i === 0 ? " active" : "");
  d.setAttribute("aria-label", `Go to slide ${i + 1}`);
  d.addEventListener("click", () => {
    index = i;
    showSlide(index, true);
  });
  dotsWrap.appendChild(d);
  return d;
});

function stopVideo() {
  if (!heroVideo) return;
  heroVideo.pause();
  heroVideo.currentTime = 0;
  heroVideo.onended = null;
}

function setActiveDot(i) {
  dots.forEach((d) => d.classList.remove("active"));
  dots[i]?.classList.add("active");
}

function showSlide(i, manual = false) {
  slides.forEach((s) => s.classList.remove("active"));
  const current = slides[i];
  current.classList.add("active");
  setActiveDot(i);

  clearTimeout(timer);

  const type = current.dataset.type;

  if (type === "image") {
    stopVideo();
    const duration = Number(current.dataset.duration || 3500);
    timer = setTimeout(() => nextSlide(false), duration);
  }

  if (type === "video") {
    if (heroVideo) {
      heroVideo.currentTime = 0;
      heroVideo.play().catch(() => {});
      heroVideo.onended = () => nextSlide(false);
    } else {
      timer = setTimeout(() => nextSlide(false), 6000);
    }
  }

  // If user clicked next/prev/dot, keep auto moving after action
  if (manual && type === "image") {
    const duration = Number(current.dataset.duration || 3500);
    timer = setTimeout(() => nextSlide(false), duration);
  }
}

function nextSlide(manual = true) {
  index = (index + 1) % slides.length;
  showSlide(index, manual);
}

function prevSlide() {
  index = (index - 1 + slides.length) % slides.length;
  showSlide(index, true);
}

/* Buttons */
nextBtn.addEventListener("click", () => nextSlide(true));
prevBtn.addEventListener("click", prevSlide);

/* Start hero carousel */
if (slides.length > 0) showSlide(index, false);

// ------------------------------
// Left fixed offer carousel (no buttons)
// ------------------------------
const offerSlides = Array.from(document.querySelectorAll("#offerCarousel .offer-slide"));
let offerIndex = 0;

if (offerSlides.length > 0) {
  setInterval(() => {
    offerSlides[offerIndex].classList.remove("active");
    offerIndex = (offerIndex + 1) % offerSlides.length;
    offerSlides[offerIndex].classList.add("active");
  }, 2500); // change speed here
}
