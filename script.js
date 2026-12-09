function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function getLeapYearExplanation(year) {
  if (isLeapYear(year)) {
    if (year % 400 === 0) {
      return `${year} er et skudår og har 29 dage i februar. Årstallet kan deles med 400.`;
    }
    return `${year} er et skudår og har 29 dage i februar. Årstallet kan deles med 4, men ikke med 100.`;
  }

  if (year % 4 !== 0) {
    return `${year} er ikke et skudår. Årstallet kan ikke deles med 4.`;
  }
  return `${year} er ikke et skudår. Årstallet kan deles med 100, men ikke med 400.`;
}

function toggleExplanation() {
  const explanationDiv = document.getElementById("leap-year-explanation");
  const toggleText = document.getElementById("toggle-explanation-text");
  const isOpen = explanationDiv.classList.contains("show");

  if (isOpen) {
    explanationDiv.classList.remove("show");
    toggleText.classList.remove("show");
    toggleText.querySelector("span").textContent = "Hvorfor?";
  } else {
    explanationDiv.classList.add("show");
    toggleText.classList.add("show");
    toggleText.querySelector("span").textContent = "Skjul forklaring";
  }
  toggleText.setAttribute("aria-expanded", String(!isOpen));
}

function updateLeapYearStatus() {
  const currentYear = new Date().getFullYear();
  document.getElementById("leap-year-status").textContent =
    isLeapYear(currentYear) ? "Ja!" : "Nej!";
  document.getElementById("leap-year-explanation-text").textContent =
    getLeapYearExplanation(currentYear);
}

if (typeof document !== "undefined") {
  const themeToggle = document.getElementById("theme-toggle");
  const preferredDark = window.matchMedia("(prefers-color-scheme: dark)");
  const updateThemeToggle = () => {
    const theme = document.documentElement.style.colorScheme ||
      (preferredDark.matches ? "dark" : "light");
    const label = theme === "dark" ? "Lyst tema" : "Mørkt tema";
    themeToggle.setAttribute("aria-label", label);
    themeToggle.title = label;
    document.getElementById("moon-icon").toggleAttribute("hidden", theme === "dark");
    document.getElementById("sun-icon").toggleAttribute("hidden", theme !== "dark");
  };
  themeToggle.addEventListener("click", () => {
    const theme = document.documentElement.style.colorScheme ||
      (preferredDark.matches ? "dark" : "light");
    document.documentElement.style.colorScheme = theme === "dark" ? "light" : "dark";
    updateThemeToggle();
  });
  preferredDark.addEventListener("change", updateThemeToggle);
  updateThemeToggle();
  themeToggle.hidden = false;

  updateLeapYearStatus();
  document
    .getElementById("toggle-explanation-text")
    .addEventListener("click", toggleExplanation);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      updateLeapYearStatus();
    }
  });
}

if (typeof module !== "undefined") {
  module.exports = { isLeapYear, getLeapYearExplanation };
}
