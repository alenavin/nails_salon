const slides = document.querySelectorAll(".slide");
const nextBtn = document.querySelector(".slider__btn--next");
const prevBtn = document.querySelector(".slider__btn--prev");

let current = 0;

function updateSlides() {
  slides.forEach((slide, index) => {
    slide.classList.remove("active", "left", "right", "small");
    if (index === current) slide.classList.add("active");
    else if (index === (current - 1 + slides.length) % slides.length)
      slide.classList.add("left");
    else if (index === (current + 1) % slides.length)
      slide.classList.add("right");
    else slide.classList.add("small");
  });
}

nextBtn.addEventListener("click", () => {
  current = (current + 1) % slides.length;
  updateSlides();
});

prevBtn.addEventListener("click", () => {
  current = (current - 1 + slides.length) % slides.length;
  updateSlides();
});

updateSlides();
