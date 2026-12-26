// Light or dark mode
const THEME_STORAGE_KEY = "portfolio-theme";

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

// Theme toggle
const themeButton = document.getElementById("theme-button");

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark-mode", isDark);

  if (themeButton) {
    themeButton.textContent = isDark ? "☀ Light Mode" : "☾ Dark Mode";
    themeButton.setAttribute("aria-pressed", String(isDark));
  }
}

function getInitialTheme() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "dark" || saved === "light") return saved;
  } catch {
    // Ignore storage access errors (e.g., restricted privacy modes)
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

applyTheme(getInitialTheme());

if (themeButton) {
  // Add an event listener to determine nextTheme from the current DOM state.
  themeButton.addEventListener("click", () => {
    // Check document.body.classList.contains("dark-mode") (true means current mode is dark mode).
    const nextTheme = document.body.classList.contains("dark-mode") ? "light" : "dark";

    // Update the UI and ARIA attributes
    applyTheme(nextTheme);

    // localStorage persistence
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage access errors (e.g., restricted privacy modes)
    }
  });
}

// Copy email feature and button
// Visible on screen
const copyEmailButton = document.getElementById("copy-email-button");
// Visually hidden (.sr-only)
const copyEmailStatus = document.getElementById("copy-email-status");

if (copyEmailButton) {
  copyEmailButton.addEventListener("click", async () => {
    const email = copyEmailButton.dataset.email;
    if (!email) return;

    try {
      await navigator.clipboard.writeText(email);
      // Visible on screen
      copyEmailButton.textContent = "Copied!";
      // Visually hidden (.sr-only)
      if (copyEmailStatus) {
        copyEmailStatus.textContent = "Email address copied to clipboard.";
      }
    }
    catch {
      // Visible on screen
      copyEmailButton.textContent = "Failed to copy!";
      // Visually hidden (.sr-only)
      if (copyEmailStatus) {
        copyEmailStatus.textContent = "Clipboard unavailable; use the Email Anthony link.";
      }
    }

    window.setTimeout(() => {
      copyEmailButton.textContent = "Copy email address";
    }, 2000);
  });
}