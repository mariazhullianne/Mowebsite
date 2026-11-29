const menuToggle =  document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelector(".nav-link");

menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
});

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        menuToggle.setAttribute("aria-expand", false)
    });
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 768){
        navMenu.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false")
    }
});