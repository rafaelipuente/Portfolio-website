const state = {
  theme: "dark"
};

const themeToggleBtn = document.querySelector("#themeToggle");
const navLinks = Array.from(document.querySelectorAll(".nav-link[href^='#']"));
const brandLink = document.querySelector(".brand-mark");
const sections = Array.from(document.querySelectorAll("main section[id]"));
const form = document.querySelector("#contactForm");
const formStatus = document.querySelector("#formStatus");
const repoList = document.querySelector("#githubRepoList");
const projectCarousel = document.querySelector("#projectCarousel");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const applyTheme = (theme) => {
  document.documentElement.setAttribute("data-theme", theme);
  state.theme = theme;
  const isLight = theme === "light";
  themeToggleBtn.textContent = isLight ? "Dark mode" : "Light mode";
  themeToggleBtn.setAttribute("aria-pressed", String(isLight));
  themeToggleBtn.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
};

const initializeTheme = () => {
  const saved = localStorage.getItem("portfolioTheme");
  if (saved === "dark" || saved === "light") {
    applyTheme(saved);
    return;
  }
  const preferredLight = window.matchMedia("(prefers-color-scheme: light)").matches;
  applyTheme(preferredLight ? "light" : "dark");
};

themeToggleBtn.addEventListener("click", () => {
  const nextTheme = state.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  localStorage.setItem("portfolioTheme", nextTheme);
});

// Smooth anchor navigation that honors reduced-motion preferences.
const closeMobileNav = () => {
  const navCollapse = document.querySelector("#portfolioNav");
  if (navCollapse?.classList.contains("show") && window.bootstrap?.Collapse) {
    window.bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
  }
};

[brandLink, ...navLinks].forEach((link) => {
  if (!link) return;
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const id = link.getAttribute("href");
    const target = document.querySelector(id);
    if (!target) return;
    target.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start"
    });
    closeMobileNav();
  });
});

// IntersectionObserver keeps navbar state synchronized with visible sections.
const observer = new IntersectionObserver((entries) => {
  const visibleEntries = entries.filter((entry) => entry.isIntersecting);
  if (visibleEntries.length === 0) return;
  const topVisible = visibleEntries.sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0].target.id;
  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${topVisible}`;
    link.classList.toggle("active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}, { threshold: [0.35, 0.6] });

sections.forEach((section) => observer.observe(section));

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

const escapeHtml = (value) => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;");

const validateField = (field) => {
  const value = field.value.trim();
  let valid = true;
  if (field.name === "name") valid = value.length > 1;
  if (field.name === "email") valid = isValidEmail(value);
  if (field.name === "message") valid = value.length >= 20;
  field.classList.toggle("is-invalid", !valid);
  return valid;
};

Array.from(form.elements).forEach((field) => {
  if (field.tagName === "INPUT" || field.tagName === "TEXTAREA") {
    field.addEventListener("input", () => validateField(field));
    field.addEventListener("blur", () => validateField(field));
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = ["name", "email", "message"].map((name) => form.elements[name]);
  const allValid = fields.every((field) => validateField(field));
  if (!allValid) {
    formStatus.textContent = "Please correct the highlighted fields before submitting.";
    return;
  }
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`${message}\n\nFrom: ${name} <${email}>`);
  window.location.href = `mailto:rafaelipuente@gmail.com?subject=${subject}&body=${body}`;
  formStatus.textContent = "Opening your email app with this message.";
  form.reset();
});

const loadGithubRepos = async () => {
  try {
    const response = await fetch("https://api.github.com/users/rafaelipuente/repos?per_page=100", {
      headers: { Accept: "application/vnd.github+json" }
    });
    if (!response.ok) throw new Error(`GitHub request failed with ${response.status}`);
    const repos = await response.json();
    const hiddenRepoNames = new Set(["nurseprep"]);
    const featuredRepoNames = ["10-k-analyst", "CompanyDossier", "Traffic-Control-Planner", "AuroraAICompiler"];
    const topRepos = repos
      .filter((repo) => !repo.fork && !hiddenRepoNames.has(repo.name) && typeof repo.description === "string" && repo.description.trim().length > 0)
      .sort((a, b) => {
        const aFeatured = featuredRepoNames.indexOf(a.name);
        const bFeatured = featuredRepoNames.indexOf(b.name);
        if (aFeatured !== -1 || bFeatured !== -1) {
          if (aFeatured === -1) return 1;
          if (bFeatured === -1) return -1;
          return aFeatured - bFeatured;
        }
        return new Date(b.updated_at) - new Date(a.updated_at);
      })
      .slice(0, 6);

    if (topRepos.length === 0) {
      repoList.innerHTML = "<li>No public repositories were found.</li>";
      return;
    }

    repoList.innerHTML = topRepos.map((repo) => (
      `<li>
        <a href="${escapeHtml(repo.html_url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(repo.name)}</a>
        <br>
        <small>${escapeHtml(repo.description)}</small>
      </li>`
    )).join("");
  } catch (error) {
    repoList.innerHTML = "<li>Unable to load repositories right now. Please try again later.</li>";
    console.error(error);
  }
};

document.querySelector("#currentYear").textContent = String(new Date().getFullYear());

// Respect reduced-motion users by disabling carousel auto cycling.
if (projectCarousel && prefersReducedMotion) {
  projectCarousel.removeAttribute("data-bs-ride");
  projectCarousel.setAttribute("data-bs-interval", "false");
  if (window.bootstrap?.Carousel) {
    const carouselInstance = window.bootstrap.Carousel.getOrCreateInstance(projectCarousel, {
      interval: false,
      ride: false
    });
    carouselInstance.pause();
  }
}

initializeTheme();
loadGithubRepos();
