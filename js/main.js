const menuButton = document.querySelector(".menu-button");
const mainNavigation = document.querySelector(".main-navigation");
const navList = document.querySelector(".nav-list");
const navLogin = document.querySelector(".header-actions .nav-login");

if (menuButton && mainNavigation) {
    let mobileLoginItem = null;

    if (navList && navLogin) {
        mobileLoginItem = document.createElement("li");
        mobileLoginItem.className = "nav-login-mobile";

        const mobileLoginLink = document.createElement("a");
        mobileLoginLink.href = navLogin.getAttribute("href");
        mobileLoginLink.textContent = navLogin.textContent;

        mobileLoginItem.appendChild(mobileLoginLink);
        navList.appendChild(mobileLoginItem);
    }

    menuButton.addEventListener("click", () => {
        const isOpen = mainNavigation.classList.toggle("is-open");
        menuButton.setAttribute("aria-expanded", String(isOpen));
    });
}

const businessCards = document.querySelectorAll(".business-card");
const showMoreBtn = document.getElementById("show-more-btn");
const searchForm = document.querySelector(".hero-search-form");
const searchInput = document.getElementById("hero-service");
const locationSelect = document.getElementById("hero-location");
const noResultsMsg = document.getElementById("no-results-msg");

if (businessCards.length > 0 && showMoreBtn) {
    let visibleCount = 6;

    function updateVisibleCards() {
        const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
        const city = locationSelect ? locationSelect.value.trim().toLowerCase() : "";
        const isFiltering = query !== "" || city !== "";

        if (isFiltering) {
            let matchCount = 0;

            for (let i = 0; i < businessCards.length; i++) {
                const text = businessCards[i].textContent.toLowerCase();
                const cityEl = businessCards[i].querySelector(".category-card-desc");
                const cardCity = cityEl ? cityEl.textContent.toLowerCase().replace(/ë/g, "e") : "";

                const matchesQuery = query === "" || text.includes(query);
                const matchesCity = city === "" || cardCity.includes(city);

                if (matchesQuery && matchesCity) {
                    businessCards[i].style.display = "";
                    matchCount++;
                } else {
                    businessCards[i].style.display = "none";
                }
            }

            showMoreBtn.style.display = "none";
            if (noResultsMsg) {
                noResultsMsg.style.display = matchCount === 0 ? "block" : "none";
            }
            return;
        }

        for (let i = 0; i < businessCards.length; i++) {
            businessCards[i].style.display = i < visibleCount ? "" : "none";
        }

        if (noResultsMsg) {
            noResultsMsg.style.display = "none";
        }
        showMoreBtn.style.display = visibleCount >= businessCards.length ? "none" : "";
    }

    updateVisibleCards();

    showMoreBtn.addEventListener("click", () => {
        visibleCount += 10;
        updateVisibleCards();
    });

    if (searchInput) {
        searchInput.addEventListener("input", updateVisibleCards);
    }

    if (locationSelect) {
        locationSelect.addEventListener("change", updateVisibleCards);
    }

    if (searchForm) {
        searchForm.addEventListener("submit", (e) => {
            e.preventDefault();
            updateVisibleCards();
        });
    }
}

const passwordInput = document.getElementById("password");
const togglePasswordBtn = document.getElementById("toggle-password-btn");

if (passwordInput && togglePasswordBtn) {
    togglePasswordBtn.addEventListener("click", () => {
        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            togglePasswordBtn.textContent = "Hide";
        } else {
            passwordInput.type = "password";
            togglePasswordBtn.textContent = "Show";
        }
    });
}