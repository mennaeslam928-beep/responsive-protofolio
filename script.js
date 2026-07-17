// Smooth Scrolling for all navigation links
document.querySelectorAll('nav a, footer a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        // نتحقق إذا كان الرابط يبدأ بـ # عشان يعمل scroll
        if(this.getAttribute('href').startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Add floating effect to cards on hover
document.querySelectorAll('.project-card, .service-card, .skill-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.boxShadow = "0 10px 30px rgba(0,0,0,0.5)";
    });
    card.addEventListener('mouseleave', () => {
        card.style.boxShadow = "none";
    });
});