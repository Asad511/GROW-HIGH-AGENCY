// ─── NAV SCROLL ───
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
});

// ─── MOBILE MENU ───
function toggleMobile() {
  document.getElementById('mobileMenu').classList.toggle('open');
}
function closeMobile() {
  document.getElementById('mobileMenu').classList.remove('open');
}

// ─── SCROLL REVEAL ───
function initReveal() {
  const els = document.querySelectorAll('.reveal:not(.visible)');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });
  els.forEach(el => observer.observe(el));
}
document.addEventListener('DOMContentLoaded', initReveal);

// ─── FORM SUBMIT ───
function submitForm(formId, successId) {
  const successEl = document.getElementById(successId);
  if (successEl) {
    successEl.style.display = 'block';
    setTimeout(() => { successEl.style.display = 'none'; }, 6000);
  }
}

// ─── SLIDER (home page only) ───
let currentSlide = 0;
const totalSlides = 4;
let sliderInterval;
let progressInterval;
let progressValue = 0;
const SLIDE_DURATION = 5000;

function goToSlide(index) {
  currentSlide = (index + totalSlides) % totalSlides;
  const track = document.getElementById('sliderTrack');
  if (track) track.style.transform = `translateX(-${currentSlide * 100}%)`;
  document.querySelectorAll('.slider-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === currentSlide);
  });
  resetProgress();
}

function changeSlide(dir) {
  goToSlide(currentSlide + dir);
}

function resetProgress() {
  clearInterval(progressInterval);
  progressValue = 0;
  const bar = document.getElementById('sliderProgress');
  if (bar) bar.style.width = '0%';
  clearInterval(sliderInterval);
  sliderInterval = setInterval(() => changeSlide(1), SLIDE_DURATION);
  progressInterval = setInterval(() => {
    progressValue += 100 / (SLIDE_DURATION / 100);
    if (progressValue > 100) progressValue = 100;
    const bar = document.getElementById('sliderProgress');
    if (bar) bar.style.width = progressValue + '%';
  }, 100);
}

window.addEventListener('load', () => {
  const sliderSection = document.querySelector('.slider-section');
  if (!sliderSection) return;

  resetProgress();

  sliderSection.addEventListener('mouseenter', () => {
    clearInterval(sliderInterval);
    clearInterval(progressInterval);
  });
  sliderSection.addEventListener('mouseleave', () => {
    resetProgress();
  });

  let touchStartX = 0;
  const sliderEl = document.getElementById('sliderTrack');
  if (sliderEl) {
    sliderEl.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; });
    sliderEl.addEventListener('touchend', e => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) changeSlide(diff > 0 ? 1 : -1);
    });
  }
});
