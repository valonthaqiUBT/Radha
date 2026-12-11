const accountTabs = document.querySelectorAll(".account-tab");
const submitBtn = document.getElementById("submit-btn");
const registerForm = document.getElementById("register-form");
const formMessage = document.getElementById("form-message");

function showMessage(text, color) {
    formMessage.textContent = text;
    formMessage.style.color = color;
    formMessage.style.display = "block";
}

for (let i = 0; i < accountTabs.length; i++) {
    accountTabs[i].addEventListener("click", function () {
        for (let j = 0; j < accountTabs.length; j++) {
            accountTabs[j].classList.remove("is-active");
        }

        accountTabs[i].classList.add("is-active");

        if (accountTabs[i].textContent === "Biznes") {
            submitBtn.textContent = "Regjistrohu si biznes";
        } else {
            submitBtn.textContent = "Regjistrohu si klient";
        }
    });
}

if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const fullName = document.getElementById("full-name").value;
        const email = document.getElementById("email").value;
        const phone = document.getElementById("phone").value;
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirm-password").value;
        const termsAccepted = document.getElementById("terms").checked;

        if (!fullName || !email || !phone || !password || !confirmPassword) {
            showMessage("Ju lutem plotësoni të gjitha fushat.", "#b4433a");
            return;
        }

        if (password.length < 6) {
            showMessage("Fjalëkalimi duhet të ketë të paktën 6 karaktere.", "#b4433a");
            return;
        }

        if (password !== confirmPassword) {
            showMessage("Fjalëkalimet nuk përputhen.", "#b4433a");
            return;
        }

        if (!termsAccepted) {
            showMessage("Ju lutem pranoni kushtet e përdorimit.", "#b4433a");
            return;
        }

        showMessage("Regjistrimi u krye me sukses!", "#202820");
        registerForm.reset();
    });
}

