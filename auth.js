const form = document.getElementById("signupForm");
const message = document.getElementById("message");

const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirmPassword");

const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");

// Check how strong the password is
passwordInput.addEventListener("input", function() {
    let password = passwordInput.value;
    let strength = 0;

    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;

    strengthBar.style.width = (strength * 25) + "%";

    if (password.length === 0) {
        strengthText.textContent = "Password must be at least 8 characters";
        strengthBar.style.backgroundColor = "red";
    } else if (strength <= 1) {
        strengthText.textContent = "Weak password";
        strengthBar.style.backgroundColor = "red";
    } else if (strength === 2) {
        strengthText.textContent = "Medium password";
        strengthBar.style.backgroundColor = "blue";
    } else {
        strengthText.textContent = "Strong password";
        strengthBar.style.backgroundColor = "goldenrod";
    }
});

// Show or hide password
const showButtons = document.querySelectorAll(".toggle-password");

showButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        let inputId = button.getAttribute("data-target");
        let input = document.getElementById(inputId);

        if (input.type === "password") {
            input.type = "text";
            button.textContent = "Hide";
        } else {
            input.type = "password";
            button.textContent = "Show";
        }
    });
});

// Check the form when the user submits it
form.addEventListener("submit", function(event) {
    event.preventDefault();

    let fullname = document.getElementById("fullname").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = passwordInput.value;
    let confirmPassword = confirmInput.value;

    if (fullname.length < 2) {
        message.textContent = "Please enter your full name";
        message.className = "error";
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        message.textContent = "Please enter a valid email";
        message.className = "error";
        return;
    }

    if (password.length < 8) {
        message.textContent = "Password must be at least 8 characters";
        message.className = "error";
        return;
    }

    if (!/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
        message.textContent = "Add an uppercase letter and a number";
        message.className = "error";
        return;
    }

    if (password !== confirmPassword) {
        message.textContent = "Passwords do not match";
        message.className = "error";
        return;
    }

    message.textContent = "Signup details submitted successfully!";
    message.className = "success";

    let firstName = fullname.split(" ")[0];

    sessionStorage.setItem("registeredName", firstName);

    form.reset();
    strengthBar.style.width = "0%";
    strengthText.textContent = "Password must be at least 8 characters";

    setTimeout(function() {
        window.location.href = "home.html";
    }, 1000);
});
