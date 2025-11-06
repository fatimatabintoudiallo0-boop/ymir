// Slider FashionHub
let slideIndex = 0;
const slides = document.querySelectorAll("#fashionhub .slide");
const prev = document.querySelector("#fashionhub .prev");
const next = document.querySelector("#fashionhub .next");

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.remove("active");
        if(i === index) slide.classList.add("active");
    });
}

function nextSlide() {
    slideIndex = (slideIndex + 1) % slides.length;
    showSlide(slideIndex);
}

function prevSlide() {
    slideIndex = (slideIndex - 1 + slides.length) % slides.length;
    showSlide(slideIndex);
}

next.addEventListener("click", nextSlide);
prev.addEventListener("click", prevSlide);

// Auto slide every 5s
setInterval(nextSlide, 5000);

// Initialize
showSlide(slideIndex);
