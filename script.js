/**
 * Monarch Developments Luxury Landing Page
 * Vanilla JavaScript Implementation
 */

document.addEventListener('DOMContentLoaded', function() {
    // --- Mobile Menu Toggle ---
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.querySelector('.main-nav');
    const header = document.getElementById('header');

    menuToggle.addEventListener('click', function() {
        mainNav.classList.toggle('active');
        // Change icon
        const icon = this.querySelector('i');
        if (mainNav.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
            // Change color when menu is open
            icon.style.color = '#222';
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
            // Reset color based on scroll state
            if (header.classList.contains('scrolled')) {
                icon.style.color = '#222';
            } else {
                icon.style.color = '#fff';
            }
        }
    });

    // Close menu when clicking a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mainNav.classList.remove('active');
            menuToggle.querySelector('i').classList.remove('fa-times');
            menuToggle.querySelector('i').classList.add('fa-bars');
        });
    });

    // --- Sticky Header on Scroll ---
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
            // Update menu toggle color
            const icon = menuToggle.querySelector('i');
            if (!mainNav.classList.contains('active')) {
                icon.style.color = '#222';
            }
        } else {
            header.classList.remove('scrolled');
            // Update menu toggle color
            const icon = menuToggle.querySelector('i');
            if (!mainNav.classList.contains('active')) {
                icon.style.color = '#fff';
            }
        }
    });

    // --- Smooth Scrolling for anchor links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const headerHeight = header.offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Set current year in footer ---
    const currentYearSpan = document.getElementById('currentYear');
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }

    // --- Scroll Reveal Animation ---
    const revealElements = document.querySelectorAll('.project-card, .amenity-card, .testimonial-card, .gallery-item');
    
    const revealObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    // Apply initial styles
    revealElements.forEach(el => {
        if (!el.classList.contains('project-card')) { // Project cards have their own animation
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            revealObserver.observe(el);
        }
    });

    // --- CTA Button Interaction ---
    const ctaButtons = document.querySelectorAll('.btn-primary, .btn-secondary');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (this.getAttribute('href') === '#contact') {
                e.preventDefault();
                // In a real implementation, this would open a modal or contact form
                console.log('CTA clicked - would open contact modal');
                // For demo, we'll just scroll to contact section (handled by smooth scroll)
            }
        });
    });

    // --- Project Card Hover Enhancement ---
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.5s cubic-bezier(0.165, 0.84, 0.44, 1)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transition = 'all 0.5s cubic-bezier(0.165, 0.84, 0.44, 1)';
        });
    });
});