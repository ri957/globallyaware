 // Max's JS start
const menuButton = document.querySelector(".menu-button");
const menu = document.getElementById("topicNav");

menuButton.addEventListener("click", function () {
    const open = !menu.classList.contains("menu-open");
    menu.classList.toggle("menu-open", open);
});

window.addEventListener("resize", function () {
    if (window.innerWidth >= 992) {
        menu.classList.remove("menu-open");
    }
});

document.querySelectorAll(".material-button").forEach(function (heading) {
    heading.addEventListener("click", function () {
        const item = heading.parentElement;
        const answer = item.querySelector(".answer");
        const isOpen = heading.getAttribute("aria-pressed") === "true";
        document.querySelectorAll(".material-button").forEach(function (otherHeading) {
            const otherItem = otherHeading.parentElement;
            otherItem.querySelector(".answer").hidden = true;
            otherHeading.setAttribute("aria-pressed", "false");
        });
        answer.hidden = isOpen;
        heading.setAttribute("aria-pressed", String(!isOpen));
    });
});

const emailForm = document.getElementById("emailForm");
if (emailForm) {
    const emailInput = document.getElementById("emailAddress");
    const emailMessage = document.getElementById("emailMessage");

    emailForm.addEventListener("submit", function (event) {
        event.preventDefault();
        emailInput.value = emailInput.value.trim();
        const valid = emailInput.checkValidity() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value);
        emailInput.setAttribute("aria-invalid", String(!valid));
        emailMessage.className = "email-message " + (valid ? "success" : "error");
        emailMessage.textContent = valid
            ? "Email verified."
            : "Enter an email address such as name@example.com.";
        if (valid) emailForm.reset();
        else emailInput.focus();
    });

    emailInput.addEventListener("input", function () {
        emailInput.removeAttribute("aria-invalid");
        emailMessage.textContent = "";
    });
}
 // Max's JS end
