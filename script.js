const sections = document.querySelectorAll('.skills, .projects, .contact, .skills-section');
const navbar = document.getElementById('navbar');

function revealOnScroll() {
  const triggerBottom = window.innerHeight * 0.85;
  sections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;
    if (sectionTop < triggerBottom) {
      section.classList.add('visible');
    }
  });
}

function toggleNavbarBackground() {
  if (window.scrollY > 50) {
    navbar.classList.add('transparent');
  } else {
    navbar.classList.remove('transparent');
  }
}

function toggleDarkMode() {
  document.body.classList.toggle('dark-mode');
}

window.addEventListener('scroll', () => {
  revealOnScroll();
  toggleNavbarBackground();
});

window.addEventListener('load', () => {
  revealOnScroll();
  toggleNavbarBackground();
});
// Show the About section when it scrolls into view
window.addEventListener('scroll', function () {
  const aboutSection = document.querySelector('.about-container');
  const sectionTop = aboutSection.getBoundingClientRect().top;
  const windowHeight = window.innerHeight;

  if (sectionTop < windowHeight - 100) {
    aboutSection.classList.add('show');
  }
});
