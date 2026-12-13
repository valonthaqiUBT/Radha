// Mobile menu
const menuButton = document.querySelector(".menu-button");
const mainNavigation = document.querySelector(".main-navigation");

if (menuButton) {
    menuButton.addEventListener("click", function () {
        mainNavigation.classList.toggle("is-open");
    });
}

// Search on the explore page
const searchForm = document.querySelector(".hero-search-form");
const searchInput = document.getElementById("hero-service");
const locationSelect = document.getElementById("hero-location");
const businessCards = document.querySelectorAll(".business-card");
const noResultsMsg = document.getElementById("no-results-msg");
const showMoreBtn = document.getElementById("show-more-btn");

let showAll = false;

function showCards() {
    const text = searchInput.value.toLowerCase();
    const city = locationSelect.value.toLowerCase();
    let shown = 0;

    for (let i = 0; i < businessCards.length; i++) {
        const cardText = businessCards[i].textContent.toLowerCase();
        const matches = cardText.includes(text) && cardText.includes(city);

        if (matches && (shown < 6 || showAll)) {
            businessCards[i].style.display = "block";
            shown++;
        } else {
            businessCards[i].style.display = "none";
        }
    }

    if (shown === 0) {
        noResultsMsg.style.display = "block";
    } else {
        noResultsMsg.style.display = "none";
    }
}

if (searchForm) {
    showCards();

    searchInput.addEventListener("input", showCards);
    locationSelect.addEventListener("change", showCards);

    searchForm.addEventListener("submit", function (e) {
        e.preventDefault();
        showCards();
    });

    showMoreBtn.addEventListener("click", function () {
        showAll = true;
        showMoreBtn.style.display = "none";
        showCards();
    });
}

// Show / hide password
const passwordInput = document.getElementById("password");
const togglePasswordBtn = document.getElementById("toggle-password-btn");

if (togglePasswordBtn) {
    togglePasswordBtn.addEventListener("click", function () {
        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            togglePasswordBtn.textContent = "Hide";
        } else {
            passwordInput.type = "password";
            togglePasswordBtn.textContent = "Show";
        }
    });
}

// Image slider
const slides = document.querySelectorAll(".slide");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
let currentSlide = 0;

function showSlide(n) {
    slides[currentSlide].hidden = true;
    currentSlide = n;

    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }
    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    slides[currentSlide].hidden = false;
}

if (prevBtn) {
    prevBtn.addEventListener("click", function () {
        showSlide(currentSlide - 1);
    });

    nextBtn.addEventListener("click", function () {
        showSlide(currentSlide + 1);
    });

    setInterval(function () {
        showSlide(currentSlide + 1);
    }, 4000);
}
