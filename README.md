# Anthony's Portfolio Website

A responsive personal portfolio website built to showcase my frontend development projects, skills, and transferable strengths from mathematics education.

## Live Demo

[View the live website](https://anthonycheung1.github.io/portfolio-website)

## Repository

[View the source code](https://github.com/anthonycheung1/portfolio-website)

---

## About the Project

This website is my personal frontend developer portfolio.

It was designed to provide a simple and accessible way for potential employers and recruiters to learn about my background, view my projects, and contact me.

The website was built from scratch using HTML, CSS, and JavaScript without relying on a frontend framework or build step.

The project also serves as a practical demonstration of fundamental frontend development skills, including:

- Semantic HTML
- Responsive CSS with custom properties, Grid, and Flexbox
- JavaScript DOM manipulation and event handling
- `localStorage` persistence and `prefers-color-scheme` detection
- Accessibility, keyboard navigation, and light/dark theme switching

---

## Features

### Responsive Navigation

The navigation adapts to smaller screens.

On mobile devices, the main navigation links can be opened and closed using a Menu button.

- Updates `aria-expanded` to communicate the current state to assistive technologies.
- Automatically closes when an in-page section link is selected.
- Closes when the `Escape` key is pressed and returns focus to the Menu button.

### Light/Dark Mode

Users can switch between light and dark colour themes using the theme button.

- Built with CSS custom properties under `:root` and `body.dark-mode` so colours, borders, hover states, and focus rings stay consistent.
- Saves the user's preference in `localStorage` (with safe fallback for restricted privacy modes).
- Respects the operating system's `prefers-color-scheme` setting on initial load when no preference is saved.
- Updates the button label and `aria-pressed` attribute to reflect the current state.

### Responsive Project Grid

The projects section uses CSS Grid to adapt the number of columns according to screen size:

- One column on small screens
- Two columns on tablet-sized screens (768px and up)
- Three columns on larger desktop screens (1024px and up)

Cards also align footer links with `margin-top: auto` and currently display `Planned` status badges (with dashed-border styling on draft cards) instead of dead placeholder links.

### Accessible Navigation and Controls

Accessibility was considered throughout the project.

Examples include:

- Semantic HTML elements such as `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, and `<footer>`
- A skip link (`Skip to main content`) for keyboard users
- `aria-expanded` for the mobile navigation button and `aria-pressed` for the theme button
- `role="status"` and `aria-live="polite"` feedback when copying the email address
- Keyboard-visible `:focus-visible` outlines
- Proper `<button>` elements for interactive controls
- Reduced-motion support using `prefers-reduced-motion`

### Contact Actions

The Contact section provides a direct `mailto:` link, a link to GitHub, and a one-click **Copy email address** button using the Clipboard API with graceful fallback feedback.

### Responsive Design

The website is designed to work across:

- Mobile phones
- Tablets
- Laptops
- Desktop computers

CSS media queries and fluid typography (`clamp()`) are used to adjust the navigation, headings, and project layout at different viewport widths.

---

## Technologies Used

### HTML

Used for:

- Semantic page structure (`Hero`, `About Me`, `Skills & Tooling`, `Projects`, `Contact`)
- Metadata and Open Graph tags for link previews
- Navigation and skip link
- Project content and technology lists
- Contact information and accessible interactive elements

### CSS

Used for:

- Design tokens via CSS custom properties
- Page layout with CSS Grid and Flexbox
- Responsive design and fluid typography
- Light and dark mode theming
- Hover and `:focus-visible` states
- Transitions and `prefers-reduced-motion` handling

### JavaScript

Used for:

- Mobile navigation toggle, link-click closing, and `Escape`-key handling
- DOM manipulation and event handling
- Theme persistence with `localStorage` and `prefers-color-scheme` fallback
- Clipboard copy feedback for the contact email
- Updating ARIA accessibility attributes

---

## Running Locally

No build tools are required:

```bash
git clone https://github.com/anthonycheung1/portfolio-website.git
cd portfolio-website