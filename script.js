/* ==========================================================
   Auntie Esi's Kitchen – JavaScript features
   1. Mobile menu toggle
   2. Light/dark theme saved in localStorage
   3. Menu category filter (menu.html)
   4. Contact form validation (contact.html)
   5. "Open now / closed" status (index.html)
   ========================================================== */

/* ---------- 1. Mobile menu toggle ---------- */
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", isOpen);
    navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });
}

/* ---------- 2. Saved theme ---------- */
const themeToggle = document.querySelector(".theme-toggle");

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  if (themeToggle) {
    const isDark = theme === "dark";
    themeToggle.textContent = isDark ? "☀️ Light" : "🌙 Dark";
    themeToggle.setAttribute("aria-pressed", isDark);
  }
}

// Load the saved theme (default: light)
let savedTheme = "light";
try {
  savedTheme = localStorage.getItem("theme") || "light";
} catch (e) {
  // localStorage may be blocked – just use the default
}
applyTheme(savedTheme);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch (e) {
      /* ignore */
    }
  });
}

/* ---------- 3. Menu filter ---------- */
const filterButtons = document.querySelectorAll(".filter-btn");
const menuItems = document.querySelectorAll(".menu-item");
const filterCount = document.getElementById("filter-count");

function filterMenu(category) {
  let shown = 0;
  menuItems.forEach((item) => {
    const match = category === "all" || item.dataset.category === category;
    item.hidden = !match;
    if (match) shown++;
  });
  if (filterCount) {
    filterCount.textContent = `Showing ${shown} of ${menuItems.length} dishes`;
  }
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-pressed", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
    filterMenu(button.dataset.filter);
  });
});

if (menuItems.length) filterMenu("all");

/* ---------- 4. Contact form validation ---------- */
const form = document.getElementById("contact-form");

function showError(field, message) {
  const errorEl = document.getElementById(`${field.id}-error`);
  errorEl.textContent = message;
  field.classList.toggle("invalid", message !== "");
  field.setAttribute("aria-invalid", message !== "");
}

function validateField(field) {
  const value = field.value.trim();

  switch (field.id) {
    case "name":
      if (value === "") return "Please enter your name.";
      if (value.length < 2) return "Name must be at least 2 characters.";
      break;
    case "email":
      if (value === "") return "Please enter your email address.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Please enter a valid email, e.g. ama@example.com.";
      break;
    case "phone":
      // Optional, but if filled it must look like a phone number
      if (value !== "" && !/^\+?[0-9\s-]{9,15}$/.test(value)) return "Please enter a valid phone number, e.g. 024 123 4567.";
      break;
    case "reason":
      if (value === "") return "Please choose a reason.";
      break;
    case "message":
      if (value.length < 10) return "Your message should be at least 10 characters.";
      break;
  }
  return "";
}

if (form) {
  const fields = form.querySelectorAll("input, select, textarea");
  const success = document.getElementById("form-success");

  // Re-check a field when the user leaves it
  fields.forEach((field) => {
    field.addEventListener("blur", () => showError(field, validateField(field)));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let firstInvalid = null;

    fields.forEach((field) => {
      const message = validateField(field);
      showError(field, message);
      if (message && !firstInvalid) firstInvalid = field;
    });

    if (firstInvalid) {
      success.textContent = "";
      firstInvalid.focus();
      return;
    }

    const name = document.getElementById("name").value.trim().split(" ")[0];
    success.textContent = `Thank you, ${name}! Your message has been sent. We'll reply within a day.`;
    form.reset();
  });
}

/* ---------- 5. Open / closed status ---------- */
const statusEl = document.getElementById("open-status");

if (statusEl) {
  const now = new Date();
  const day = now.getDay(); // 0 = Sunday
  const hour = now.getHours() + now.getMinutes() / 60;

  let openHour = 7, closeHour = 20; // Mon–Fri
  if (day === 6) { openHour = 8; closeHour = 21; } // Saturday
  if (day === 0) { openHour = 13; closeHour = 19; } // Sunday

  const isOpen = hour >= openHour && hour < closeHour;
  statusEl.textContent = isOpen ? "✅ We're open right now. Come through!" : "⏰ We're closed right now. See you soon!";
  statusEl.classList.add(isOpen ? "open" : "closed");
}

/* ---------- Footer year ---------- */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
