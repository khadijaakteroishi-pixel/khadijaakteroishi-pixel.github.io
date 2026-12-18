console.log("Welcome to Oishi's Portfolio!");

const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('main section[id]');

// Smooth scroll log & active link update on click
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        console.log("Navigation:", link.textContent.trim());
    });
});

// Highlight active nav link while scrolling
const updateActiveLink = () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 140;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (current && link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
};

window.addEventListener('scroll', updateActiveLink);
window.addEventListener('load', updateActiveLink);