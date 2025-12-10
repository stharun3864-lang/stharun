let index = 0;
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

// SHOW A SLIDE
function showSlide(n) {
    // Loop the index safely
    index = (n + slides.length) % slides.length;

    slides.forEach(s => s.classList.remove("active"));
    dots.forEach(d => d.classList.remove("active"));

    slides[index].classList.add("active");
    dots[index].classList.add("active");
}

// AUTO SLIDE FUNCTION
function autoSlide() {
    showSlide(index + 1);
}

// DOT CLICK SLIDE CHANGE
dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
        showSlide(i);
    });
});

// RUN AUTO SLIDE EVERY 4 SECONDS
setInterval(autoSlide,2000);

// INITIAL CALL
showSlide(index);
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('show');
        navToggle.classList.toggle('open');
    });
}

