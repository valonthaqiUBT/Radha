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