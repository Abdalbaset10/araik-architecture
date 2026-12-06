
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let currentSlide = 0;
let slideInterval;

// Display selected slide
function showSlide(index) {

    currentSlide = (index + slides.length) % slides.length;

    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    dots.forEach(dot => {
        dot.classList.remove("active");
    });

    slides[currentSlide].classList.add("active");
    dots[currentSlide].classList.add("active");
}

// Next slide
function nextSlide() {
    showSlide(currentSlide + 1);
}

// Previous slide
function prevSlide() {
    showSlide(currentSlide - 1);
}

// Automatic slideshow
function startSlideshow() {
    slideInterval = setInterval(nextSlide, 5000);
}

// Reset timer after manual navigation
function resetSlideshow() {
    clearInterval(slideInterval);
    startSlideshow();
}

// Arrow events
nextBtn.addEventListener("click", () => {
    nextSlide();
    resetSlideshow();
});

prevBtn.addEventListener("click", () => {
    prevSlide();
    resetSlideshow();
});

// Dot events
dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
        showSlide(index);
        resetSlideshow();
    });
});


/* Mobile Navigation */

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.innerHTML = isOpen
        ? '<i data-lucide="x"></i>'
        : '<i data-lucide="menu"></i>';

    lucide.createIcons();
});

// Close menu when a link is selected

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.innerHTML = '<i data-lucide="menu"></i>';

        lucide.createIcons();
    });
});


// Initialize slideshow
showSlide(0);
startSlideshow();
lucide.createIcons();
