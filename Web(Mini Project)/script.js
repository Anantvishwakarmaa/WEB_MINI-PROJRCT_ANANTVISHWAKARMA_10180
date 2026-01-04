// Update footer year
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Animate skills when in view
const skillLevels = document.querySelectorAll(".skill-level");

function animateSkills() {
  const triggerBottom = window.innerHeight * 0.85;

  skillLevels.forEach((bar) => {
    const box = bar.getBoundingClientRect();
    const level = bar.getAttribute("data-level");

    if (box.top < triggerBottom) {
      bar.style.width = level + "%";
    }
  });
}

window.addEventListener("scroll", animateSkills);
window.addEventListener("load", animateSkills);

// Simple active nav link on scroll
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

function setActiveLink() {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", setActiveLink);