/*!
* Start Bootstrap - New Age v6.0.7 (https://startbootstrap.com/theme/new-age)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-new-age/blob/master/LICENSE)
*/
//
// Scripts
// 

window.addEventListener('DOMContentLoaded', event => {

    // Activate Bootstrap scrollspy on the main nav element
    const mainNav = document.body.querySelector('#mainNav');
    if (mainNav) {
        new bootstrap.ScrollSpy(document.body, {
            target: '#mainNav',
            offset: 74,
        });
    };

    // Collapse responsive navbar when toggler is visible
    const navbarToggler = document.body.querySelector('.navbar-toggler');
    const responsiveNavItems = [].slice.call(
        document.querySelectorAll('#navbarResponsive .nav-link')
    );
    responsiveNavItems.map(function (responsiveNavItem) {
        responsiveNavItem.addEventListener('click', () => {
            if (window.getComputedStyle(navbarToggler).display !== 'none') {
                navbarToggler.click();
            }
        });
    });

    const hotspots = Array.from(document.querySelectorAll('.hotspot'));
    hotspots.forEach((hotspot) => {
        hotspot.addEventListener('mouseenter', () => {
            if (window.matchMedia('(hover: hover) and (min-width: 768px)').matches) {
                hotspots.forEach((item) => item.classList.remove('active'));
                hotspot.classList.add('active');
            }
        });

        hotspot.addEventListener('click', () => {
            hotspots.forEach((item) => item.classList.remove('active'));
            hotspot.classList.add('active');
        });
    });

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealItems = [
        ...document.querySelectorAll('.problem-copy, .problem-visual, .section-heading, .product-stage, .hotspot-panel, .moment-row, .features-grid > div, .feature-list li, .cta-section .container, .faq-grid > div, .accordion-item')
    ];
    const stepItems = Array.from(document.querySelectorAll('.steps-composition li'));

    revealItems.forEach((item) => item.classList.add('reveal'));
    stepItems.forEach((item, index) => {
        item.style.setProperty('--step-index', index);
        item.classList.add('reveal-soft');
    });

    if (reduceMotion) {
        [...revealItems, ...stepItems].forEach((item) => item.classList.add('is-visible'));
    } else {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.14,
            rootMargin: '0px 0px -8% 0px',
        });

        [...revealItems, ...stepItems].forEach((item) => revealObserver.observe(item));
    }

    const parallaxTargets = Array.from(document.querySelectorAll('.hero-image-wrap img, .problem-visual img, .product-stage img'));
    let parallaxTicking = false;

    const updateParallax = () => {
        parallaxTargets.forEach((target) => {
            const rect = target.getBoundingClientRect();
            const progress = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
            const amount = Math.max(-1, Math.min(1, progress)) * -10;
            target.style.setProperty('--parallax-y', `${amount.toFixed(2)}px`);
        });
        parallaxTicking = false;
    };

    if (!reduceMotion) {
        window.addEventListener('scroll', () => {
            if (!parallaxTicking) {
                window.requestAnimationFrame(updateParallax);
                parallaxTicking = true;
            }
        }, { passive: true });
        updateParallax();
    }

});
