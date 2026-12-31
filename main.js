document.addEventListener("DOMContentLoaded", () => {
    const elements = document.querySelectorAll(".reveal");

    elements.forEach((element, index) => {
        element.style.opacity = "0";

        setTimeout(() => {
            element.style.transition = "opacity 1s ease";
            element.style.opacity = "1";
        }, index * 250);
    });
});