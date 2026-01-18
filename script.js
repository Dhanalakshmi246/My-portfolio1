// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navLinksItems = document.querySelectorAll('.nav-links li');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when a link is clicked
navLinksItems.forEach(item => {
    item.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Navbar Scroll Effect (change background on scroll)
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
        navbar.style.padding = "15px 0";
    } else {
        navbar.style.boxShadow = "none";
        navbar.style.padding = "20px 0";
    }
});

// Scroll Animations (Fade-in on scroll)
const observerOptions = {
    threshold: 0.2
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // Only animate once
        }
    });
}, observerOptions);

// Select elements to animate
// Include header (hero) in the observation
const sections = document.querySelectorAll('.section, header');
const cards = document.querySelectorAll('.project-card, .skill-category, .timeline-item, .contact-card, .education-item');

sections.forEach(section => {
    section.classList.add('fade-in');
    observer.observe(section);
});

cards.forEach((card, index) => {
    card.classList.add('fade-in');
    // Add staggered delay for cards. Reset delay calculation per container would be ideal, 
    // but global modulus is a simple approximation that works well enough for grids.
    // However, let's limit the max delay if we have many items.
    // Using a simple modulus 3 or 4 based on expected columns.
    card.style.transitionDelay = `${(index % 4) * 0.1}s`;
    observer.observe(card);
});

// Active Link Highlight
const sectionIds = document.querySelectorAll('section, header');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    const scrollY = window.scrollY;

    sectionIds.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        // Offset for fixed navbar (approx 100px)
        if (scrollY >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(a => {
        a.classList.remove('active');
        if (current && a.getAttribute('href').includes(current)) {
            a.classList.add('active');
        }
    });
});

