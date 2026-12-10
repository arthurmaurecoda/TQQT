const root = document.documentElement;
const storageKey = "tqqt-theme";
const themeEnregistre = localStorage.getItem(storageKey);

root.dataset.theme = themeEnregistre === "dark" ? "dark" : "light";

/* -------------------------------------------------------------------------- THEME TOGGLE */
document.addEventListener("DOMContentLoaded", () => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "theme-toggle";
    button.textContent = root.dataset.theme === "dark" ? "☀︎" : "☾";
    button.setAttribute("aria-label", "Toggle color theme");
    document.body.appendChild(button);

    button.addEventListener("click", () => {
        root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
        const theme = root.dataset.theme;
        localStorage.setItem(storageKey, theme);
        button.textContent = theme === "dark" ? "☀︎" : "☾";
    });

    /* -------------------------------------------------------------------------- BURGER MENU */
    const burger = document.querySelector("#burger");
    const menu = document.querySelector("#site-menu");
    if (burger && menu) {
        burger.addEventListener("click", () => {
            const isOpen = menu.classList.toggle("ouverte");
            burger.setAttribute("aria-expanded", String(isOpen));
            burger.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
        });
    }
});
