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

// Scroll-triggered reveal animation for Contact section
const contactSection = document.querySelector('#contact');

if (contactSection) {
    contactSection.classList.add('contact-animate');

    if ('IntersectionObserver' in window) {
        const contactObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        contactObserver.observe(contactSection);
    } else {
        // Fallback for older browsers
        contactSection.classList.add('is-visible');
    }
}