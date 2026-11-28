// open an url in a new tab
function viewMainPage() {
    window.open('https://mechaman122.itch.io/bubble-marine', '_blank');
}

const menuToggle = document.querySelector(".hamburger-menu");
const sidebar = document.querySelector(".sidebar");

if (menuToggle instanceof HTMLButtonElement && sidebar instanceof HTMLElement) {
    const setMenuOpen = (isOpen, restoreFocus = false) => {
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        sidebar.classList.toggle("is-open", isOpen);
        sidebar.setAttribute("aria-hidden", String(!isOpen));

        if (isOpen) {
            sidebar.removeAttribute("inert");
            sidebar.querySelector("a")?.focus();
        } else {
            sidebar.setAttribute("inert", "");
            if (restoreFocus) {
                menuToggle.focus();
            }
        }
    };

    menuToggle.addEventListener("click", () => {
        setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true", true);
    });

    sidebar.addEventListener("click", (event) => {
        if (event.target instanceof Element && event.target.closest("a")) {
            setMenuOpen(false, true);
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
            event.preventDefault();
            setMenuOpen(false, true);
        }
    });

    document.addEventListener("pointerdown", (event) => {
        if (
            menuToggle.getAttribute("aria-expanded") === "true"
            && event.target instanceof Node
            && !menuToggle.contains(event.target)
            && !sidebar.contains(event.target)
        ) {
            setMenuOpen(false, true);
        }
    });

    document.addEventListener("focusin", (event) => {
        if (
            menuToggle.getAttribute("aria-expanded") === "true"
            && event.target instanceof Node
            && !menuToggle.contains(event.target)
            && !sidebar.contains(event.target)
        ) {
            setMenuOpen(false);
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 768) {
            const focusWasInMenu = menuToggle.contains(document.activeElement) || sidebar.contains(document.activeElement);
            setMenuOpen(false);
            if (focusWasInMenu) {
                document.querySelector(".topnav a:not(:first-child)")?.focus();
            }
        }
    });
}
