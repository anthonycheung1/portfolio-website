// Mobile navigation menu
const menuButton = document.getElementById("menu-button");
const navMenu = document.getElementById("nav-menu");

function setMenuOpen(isOpen) {
  /* If either menuButton or nav is missing (i.e., null or undefined),
     setMenuOpen stops immediately instead of trying to read .classList or call .setAttribute() on nothing.
     This prevents runtime crashes. */
  if (!menuButton || !navMenu) return;

  // Force the class to match `isOpen` rather than blindly flipping state.
  navMenu.classList.toggle("is-open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
}

// Both menuButton and navMenu exist
if (menuButton && navMenu) {
  /* If the user clicks the menu button, then toggle the mobile menu open or closed
     based on its current `.is-open` state by flipping its value. */
  menuButton.addEventListener("click", () => {
    const nextState = !navMenu.classList.contains("is-open");
    setMenuOpen(nextState);
  });

  /* If the user clicks an in-page section link, i.e., 
     any link in nav-menu that contains <a> tags whose href attribute starts with # (attribute-prefix selector),
     then close the mobile menu by calling setMenuOpen(false).
     External links (https://...) or links without an href are left alone. */
  navMenu.querySelectorAll("a[href^='#']").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  /* If the user presses the Escape button and the mobile menu is open,
     then close the mobile menu by calling setMenuOpen(false)
     and return keyboard focus to the toggle button. */
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
      setMenuOpen(false);
      menuButton.focus();
    }
  });
}