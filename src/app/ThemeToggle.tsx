"use client";

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  root.dataset.manual = "true";
  try {
    localStorage.setItem("jm-theme", next);
  } catch {
    /* Session only */
  }
}

export default function ThemeToggle() {
  return (
    <button
      type="button"
      className="switch"
      title="Switch theme"
      onClick={toggleTheme}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2" />
      </svg>
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z" />
      </svg>
      <span className="sr-only to-light">Switch to light mode</span>
      <span className="sr-only to-dark">Switch to dark mode</span>
    </button>
  );
}
