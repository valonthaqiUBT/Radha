const accountTabs = document.querySelectorAll(".account-tab");
const submitBtn = document.getElementById("submit-btn");
const registerForm = document.getElementById("register-form");
const formMessage = document.getElementById("form-message");

let selectedRole = "client";

for (let i = 0; i < accountTabs.length; i++) {
    accountTabs[i].addEventListener("click", () => {
        for (let j = 0; j < accountTabs.length; j++) {
            accountTabs[j].classList.remove("is-active");
        }

        accountTabs[i].classList.add("is-active");
        selectedRole = accountTabs[i].getAttribute("data-role");

        if (selectedRole === "business") {
            submitBtn.textContent = "Regjistrohu si biznes";
        } else {
            submitBtn.textContent = "Regjistrohu si klient";
        }
    });
}

if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const fullName = document.getElementById("full-name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirm-password").value;
        const termsAccepted = document.getElementById("terms").checked;

        formMessage.classList.remove("is-success");

        if (!fullName || !email || !phone || !password || !confirmPassword) {
            formMessage.textContent = "Ju lutem plotësoni të gjitha fushat.";
            formMessage.style.display = "block";
            return;
        }

        if (password.length < 6) {
            formMessage.textContent = "Fjalëkalimi duhet të ketë të paktën 6 karaktere.";
            formMessage.style.display = "block";
            return;
        }

        if (password !== confirmPassword) {
            formMessage.textContent = "Fjalëkalimet nuk përputhen.";
            formMessage.style.display = "block";
            return;
        }

        if (!termsAccepted) {
            formMessage.textContent = "Ju lutem pranoni kushtet e përdorimit.";
            formMessage.style.display = "block";
            return;
        }

        formMessage.classList.add("is-success");
        formMessage.textContent = "Regjistrimi u krye me sukses!";
        formMessage.style.display = "block";
        registerForm.reset();
    });
}

