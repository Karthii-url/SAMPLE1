const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navigationLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section[id]");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  navLinks.classList.toggle("open", !isExpanded);
});

navigationLinks.forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("open");
  });
});

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navigationLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  { rootMargin: "-35% 0px -55% 0px" },
);

sections.forEach((section) => sectionObserver.observe(section));

const skillsSection = document.querySelector("#skills");
const skillObserver = new IntersectionObserver(
  (entries, observer) => {
    if (!entries[0].isIntersecting) return;
    document.querySelectorAll(".skill").forEach((skill) => {
      skill.style.setProperty("--skill-level", `${skill.dataset.level}%`);
    });
    skillsSection.classList.add("skills-visible");
    observer.disconnect();
  },
  { threshold: 0.25 },
);

skillObserver.observe(skillsSection);

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const fields = {
    name: String(formData.get("name")).trim(),
    email: String(formData.get("email")).trim(),
    message: String(formData.get("message")).trim(),
  };
  const errors = {
    name: fields.name ? "" : "Please enter your name.",
    email: emailPattern.test(fields.email) ? "" : "Please enter a valid email address.",
    message: fields.message ? "" : "Please tell me a little about your project.",
  };

  Object.entries(errors).forEach(([name, error]) => {
    const input = contactForm.elements.namedItem(name);
    const errorElement = document.querySelector(`#${name}-error`);
    input.setAttribute("aria-invalid", String(Boolean(error)));
    errorElement.textContent = error;
  });

  const firstInvalidField = Object.keys(errors).find((name) => errors[name]);
  if (firstInvalidField) {
    formStatus.textContent = "Please check the highlighted fields.";
    formStatus.classList.add("error");
    contactForm.elements.namedItem(firstInvalidField).focus();
    return;
  }

  formStatus.classList.remove("error");
  formStatus.textContent = "Thanks for your note! This demo form doesn't send messages yet.";
  contactForm.reset();
  Object.keys(errors).forEach((name) => {
    contactForm.elements.namedItem(name).removeAttribute("aria-invalid");
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();
