let currentSlide = 0;

const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const carousel = document.querySelector('.carousel');

function updateCarousel() {
  carousel.style.transform = `translateX(-${currentSlide * 100}%)`;

  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === currentSlide);
  });

  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === currentSlide);
  });
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  updateCarousel();
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  updateCarousel();
}

function goToSlide(index) {
  currentSlide = index;
  updateCarousel();
}

/* OPTIONAL AUTOPLAY */
setInterval(nextSlide, 7000);

const modal = document.getElementById('readMoreModal');

function openModal() {
  modal.classList.add('active');
}

function openModal(index) {
  modal.querySelector("h2").textContent = modalData[index].title;
  modal.querySelector(".modal-subtitle").textContent = modalData[index].subtitle;
  modal.querySelector(".modal-text").textContent = modalData[index].text;

  modal.classList.add('active');
}

function closeModal() {
  modal.classList.remove('active');
}

function toggleDocs() {
  const docCard = document.querySelector('.documentation');
  docCard.classList.toggle('expanded');
}

function toggleDocs() {
  const docCard = document.querySelector('.documentation');
  const btn = docCard.querySelector('.view-more');

  docCard.classList.toggle('expanded');

  btn.textContent = docCard.classList.contains('expanded')
    ? 'View Less'
    : 'View More';
}

const modalData = [
  {
    title: "ABOUT US",
    subtitle: "Islamic • Prestigious • Private Academy",
    text: "Created by Yi. This project focuses on financial literacy."
  },
  {
    title: "RESUME",
    subtitle: "Islamic • Prestigious • Private Academy",
    text: "This is another featured project with different content."
  },
  {
    title: "CONTACT US",
    subtitle: "Islamic • Prestigious • Private Academy",
    text: "Carousel inspired by ReactBits behavior."
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const carousel = document.querySelector(".infinite-carousel");
  const track = document.getElementById("projectTrack");
  
  if (!carousel || !track) return;

  const slides = document.querySelectorAll(".infinite-slide");

  function resizeSlides() {
    const boxWidth = carousel.clientWidth;
    document.querySelectorAll(".infinite-slide").forEach(slide => {
      slide.style.minWidth = `${boxWidth}px`;
    });
  }

  resizeSlides();
  window.addEventListener('resize', resizeSlides);

  slides.forEach(slide => {
    const clone = slide.cloneNode(true);
    track.appendChild(clone);
  });
});