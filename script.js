document.addEventListener('DOMContentLoaded', () => {
    // Scroll Reveal Animation for Feature Cards
    const cards = document.querySelectorAll('.feature-card');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    cards.forEach((card, index) => {
        card.style.opacity = 0;
        card.style.transform = 'translateY(50px)';
        card.style.transition = `all 0.6s ease-out ${index * 0.2}s`;
        observer.observe(card);
    });

    // Simple Parallax Effect on Mouse Move for Hero Section
    const hero = document.querySelector('.hero');
    const shoe = document.querySelector('.floating-shoe');

    hero.addEventListener('mousemove', (e) => {
        const x = (window.innerWidth - e.pageX * 2) / 90;
        const y = (window.innerHeight - e.pageY * 2) / 90;

        shoe.style.transform = `translateX(${x}px) translateY(${y}px) rotate(-15deg)`;
    });

    // Reset transform on mouse leave
    hero.addEventListener('mouseleave', () => {
        shoe.style.transform = 'rotate(-15deg)';
    });
});
