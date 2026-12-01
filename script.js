let currentSlide = 0;

const slides = document.querySelectorAll(".slide");
const totalSlides = slides.length;

const slideCounter = document.getElementById("slideCounter");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

function goToSlide(slideIndex) {
    if (slideIndex < 0 || slideIndex >= totalSlides) {
        return;
    }

    slides[currentSlide].classList.remove("active");

    currentSlide = slideIndex;

    slides[currentSlide].classList.add("active");

    updateNavigation();
}

function nextSlide() {
    if (currentSlide < totalSlides - 1) {
        goToSlide(currentSlide + 1);
    }
}

function previousSlide() {
    if (currentSlide > 0) {
        goToSlide(currentSlide - 1);
    }
}

function updateNavigation() {
    slideCounter.textContent =
        (currentSlide + 1) + " / " + totalSlides;

    prevBtn.disabled = currentSlide === 0;

    nextBtn.disabled = currentSlide === totalSlides - 1;

    if (currentSlide === totalSlides - 1) {
        nextBtn.textContent = "Finished ✓";
    } else {
        nextBtn.textContent = "Next →";
    }
}

function showAnswer(answerIndex) {
    const answer = document.getElementById("answer" + answerIndex);

    const isAlreadyOpen = answer.classList.contains("show");

    document.querySelectorAll(".faq-answer").forEach(function(item) {
        item.classList.remove("show");
    });

    if (!isAlreadyOpen) {
        answer.classList.add("show");
    }
}

/* Keyboard navigation */

document.addEventListener("keydown", function(event) {
    if (event.key === "ArrowRight") {
        nextSlide();
    }

    if (event.key === "ArrowLeft") {
        previousSlide();
    }
});

/* Start website */

updateNavigation();