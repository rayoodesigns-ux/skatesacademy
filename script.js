alert('script is working');
// 1. MOBILE MENU
const menuToggle = document.querySelector('.menu-toggle');
const navbar = document.querySelector('.navbar');

if (menuToggle && navbar) {
    navbar.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            navbar.classList.remove('open');
        });
    });
}

// 2. FADE-IN ON SCROLL
const revealItems = document.querySelectorAll(
    '.section-heading, .activities-grid, .videos-grid, .about, .join-form'
);

revealItems.forEach(function (item) {
    item.classList.add('reveal');
});

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

revealItems.forEach(function (item) {
    observer.observe(item);
});