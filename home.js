let name = sessionStorage.getItem("registeredName");

let welcome = document.getElementById("welcomeMessage");

if (name) {
    welcome.textContent = "Welcome, " + name + "!";
    sessionStorage.removeItem("registeredName");
} else {
    welcome.textContent = "Welcome!";
}
