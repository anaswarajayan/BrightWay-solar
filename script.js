const slides = [...document.querySelectorAll('.slide')];
const dots = [...document.querySelectorAll('.dot')];
const title = document.querySelector('#slideTitle');
const copy = document.querySelector('#slideCopy');
const kicker = document.querySelector('#slideKicker');
const current = document.querySelector('#currentSlide');
let index = 0;
function showSlide(next) {
  index = (next + slides.length) % slides.length;
  const slide = slides[index];
  slides.forEach((item, i) => item.classList.toggle('active', i === index));
  dots.forEach((item, i) => item.classList.toggle('active', i === index));
  title.innerHTML = slide.dataset.title.replace(' ', ' <br>');
  copy.textContent = slide.dataset.copy;
  kicker.textContent = slide.dataset.kicker;
  current.textContent = String(index + 1).padStart(2, '0');
}
slides.forEach(slide => { slide.style.backgroundImage = `url("${slide.dataset.image}")`; });
document.querySelector('#next').addEventListener('click', () => showSlide(index + 1));
document.querySelector('#previous').addEventListener('click', () => showSlide(index - 1));
dots.forEach((dot, i) => dot.addEventListener('click', () => showSlide(i)));
setInterval(() => showSlide(index + 1), 6500);
