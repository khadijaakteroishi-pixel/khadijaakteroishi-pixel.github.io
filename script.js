console.log("Welcome to Oishi's Portfolio!");

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        console.log("Navigation:", link.textContent);
    });
});