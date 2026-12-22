/* ========================================
   Main Carousel
======================================== */

export function initCarousel() {
  const carousel = document.querySelector(".carousel");

  if (!carousel) return;

  const list = carousel.querySelector(".carousel-list");
  const slides = carousel.querySelectorAll(".carousel-slide");
  const prevButton = carousel.querySelector(".carousel-prev");
  const nextButton = carousel.querySelector(".carousel-next");

  let currentIndex = 0;

  /* 슬라이드 이동 */

  function moveSlide(index) {
    currentIndex = index;

    list.style.transform = `translateX(-${currentIndex * 100}%)`;

    slides.forEach((slide, slideIndex) => {
      slide.inert = slideIndex !== currentIndex;
    });
  }

  /* 이전 버튼 */

  prevButton.addEventListener("click", () => {
    if (currentIndex === 0) {
      moveSlide(slides.length - 1);
    } else {
      moveSlide(currentIndex - 1);
    }
  });

  /* 다음 버튼 */

  nextButton.addEventListener("click", () => {
    if (currentIndex === slides.length - 1) {
      moveSlide(0);
    } else {
      moveSlide(currentIndex + 1);
    }
  });

  moveSlide(0);
}