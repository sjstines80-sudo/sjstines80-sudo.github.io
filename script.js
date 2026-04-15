const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const navAnchors = [...document.querySelectorAll(".nav-links a")];
const sections = [...document.querySelectorAll("main section")];
const reveals = document.querySelectorAll(".reveal");
const contactForm = document.getElementById("contactForm");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navAnchors.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12 }
);

reveals.forEach((item) => {
  revealObserver.observe(item);
});

function setActiveLink() {
  const scrollPosition = window.scrollY + 150;

  sections.forEach((section) => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute("id");

    if (scrollPosition >= top && scrollPosition < top + height) {
      navAnchors.forEach((link) => {
        link.classList.remove("active");
      });

      const active = document.querySelector(`.nav-links a[href="#${id}"]`);
      if (active) {
        active.classList.add("active");
      }
    }
  });
}

window.addEventListener("scroll", setActiveLink);
window.addEventListener("load", setActiveLink);

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    alert("Connect this form to Formspree, Netlify Forms, or EmailJS before publishing.");
  });
}