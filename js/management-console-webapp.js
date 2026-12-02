const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    document.addEventListener('DOMContentLoaded', function() {
        document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
    });
