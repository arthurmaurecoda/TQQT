const root = document.documentElement;
const storageKey = "tqqt-theme";
const themeEnregistre = localStorage.getItem(storageKey);

root.dataset.theme = themeEnregistre === "dark" ? "dark" : "light";

/* -------------------------------------------------------------------------- THEME TOGGLE
   Creates the dark mode button and changes the page theme. */
document.addEventListener("DOMContentLoaded", () => {
    /* Change every logo to the light or dark image. */
    const logos = document.querySelectorAll("img[data-light-src][data-dark-src]");
    const updateLogos = () => {
        logos.forEach((logo) => {
            if (root.dataset.theme === "dark") {
                logo.src = logo.dataset.darkSrc;
            } else {
                logo.src = logo.dataset.lightSrc;
            }
        });
    };

    updateLogos();

    const button = document.createElement("button");
    button.type = "button";
    button.className = "theme-toggle";
    button.textContent = root.dataset.theme === "dark" ? "🔆" : "🌑";
    button.setAttribute("aria-label", "Toggle color theme");
    document.body.appendChild(button);

    /* Switch the theme and save it in the browser. */
    button.addEventListener("click", () => {
        root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
        const theme = root.dataset.theme;
        localStorage.setItem(storageKey, theme);
        button.textContent = theme === "dark" ? "🔆" : "🌑";
        updateLogos();
    });

    /* -------------------------------------------------------------------------- BURGER MENU
       Opens and closes the site menu on small and large screens. */
    const burger = document.getElementById("burger");
    const menu = document.getElementById("site-menu");

    burger.addEventListener("click", function () {
        menu.classList.toggle("ouverte");

        if (menu.classList.contains("ouverte")) {
            burger.setAttribute("aria-expanded", "true");
            burger.setAttribute("aria-label", "Close menu");
        } else {
            burger.setAttribute("aria-expanded", "false");
            burger.setAttribute("aria-label", "Open menu");
        }
    });
});
