// Menyknappen: visar och döljer menyn i mobilen

console.log("Bagaren röker cigg medans du läser detta");

const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector("#main-nav");

menuButton.addEventListener("click", function () {
    menu.classList.toggle("is-open");

    const isOpen = menu.classList.contains("is-open");
    menuButton.setAttribute("aria-expanded", isOpen);
}); 