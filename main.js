const slider = document.querySelector("[data-members-slider]");

if (slider) {
  const track = slider.querySelector(".members__track");
  const cards = Array.from(slider.querySelectorAll(".members__card"));
  const prevButton = document.querySelector(".members__button--prev");
  const nextButton = document.querySelector(".members__button--next");
  const currentNode = document.querySelector(".members__counter-current");
  const totalNode = document.querySelector(".members__counter-total");

  let index = 0;
  let autoSlideId = null;

  const getCardsPerView = () => {
    if (window.innerWidth <= 600) {
      return 1;
    }

    if (window.innerWidth <= 900) {
      return 2;
    }

    return 3;
  };

  const getMaxIndex = () => Math.max(cards.length - getCardsPerView(), 0);

  const updateSlider = () => {
    const cardsPerView = getCardsPerView();
    const maxIndex = getMaxIndex();

    index = Math.min(index, maxIndex);

    const offset = (100 / cardsPerView) * index;
    track.style.transform = `translateX(-${offset}%)`;

    currentNode.textContent = String(index + 1);
    totalNode.textContent = String(cards.length);
  };

  const restartAutoSlide = () => {
    window.clearInterval(autoSlideId);
    autoSlideId = window.setInterval(() => {
      const maxIndex = getMaxIndex();
      index = index >= maxIndex ? 0 : index + 1;
      updateSlider();
    }, 4000);
  };

  prevButton.addEventListener("click", () => {
    const maxIndex = getMaxIndex();
    index = index <= 0 ? maxIndex : index - 1;
    updateSlider();
    restartAutoSlide();
  });

  nextButton.addEventListener("click", () => {
    const maxIndex = getMaxIndex();
    index = index >= maxIndex ? 0 : index + 1;
    updateSlider();
    restartAutoSlide();
  });

  window.addEventListener("resize", updateSlider);

  updateSlider();
  restartAutoSlide();
}

const stagesSlider = document.querySelector("[data-stages-slider]");

if (stagesSlider) {
  const track = stagesSlider.querySelector(".stages__slider-track");
  const slides = Array.from(stagesSlider.querySelectorAll(".stages__slide"));
  const prevButton = stagesSlider.querySelector(".stages__button--prev");
  const nextButton = stagesSlider.querySelector(".stages__button--next");
  const dots = Array.from(stagesSlider.querySelectorAll(".stages__dot"));

  let index = 0;

  const updateStagesSlider = () => {
    track.style.transform = `translateX(-${index * 100}%)`;

    prevButton.disabled = index === 0;
    nextButton.disabled = index === slides.length - 1;

    dots.forEach((dot, dotIndex) => {
      const isActive = dotIndex === index;
      dot.classList.toggle("is-active", isActive);

      if (isActive) {
        dot.setAttribute("aria-current", "true");
      } else {
        dot.removeAttribute("aria-current");
      }
    });
  };

  prevButton.addEventListener("click", () => {
    index = Math.max(index - 1, 0);
    updateStagesSlider();
  });

  nextButton.addEventListener("click", () => {
    index = Math.min(index + 1, slides.length - 1);
    updateStagesSlider();
  });

  dots.forEach((dot, dotIndex) => {
    dot.addEventListener("click", () => {
      index = dotIndex;
      updateStagesSlider();
    });
  });

  updateStagesSlider();
}
