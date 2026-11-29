document.addEventListener('DOMContentLoaded', function () {
    const navbar = document.getElementById('mainNav');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbarCollapse = document.getElementById('navbarNav');

    function updateNavbar() {
        if (!navbar) return;
        navbar.classList.toggle('scrolled', window.scrollY > 40);
    }

    updateNavbar();
    window.addEventListener('scroll', updateNavbar, { passive: true });

    function closeMobileMenu() {
        if (!navbarCollapse || !navbarCollapse.classList.contains('show')) return;
        if (window.bootstrap && bootstrap.Collapse) {
            const collapse = bootstrap.Collapse.getInstance(navbarCollapse) || new bootstrap.Collapse(navbarCollapse, { toggle: false });
            collapse.hide();
        } else {
            navbarCollapse.classList.remove('show');
        }
    }

    navLinks.forEach(function (link) {
        link.addEventListener('click', function (event) {
            const href = link.getAttribute('href');
            if (!href || !href.startsWith('#') || href.length === 1) return;

            const target = document.querySelector(href);
            if (!target) return;

            event.preventDefault();
            const offset = navbar ? navbar.offsetHeight + 18 : 90;
            const top = target.getBoundingClientRect().top + window.scrollY - offset;

            window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
            closeMobileMenu();

            navLinks.forEach(function (navLink) {
                if (navLink === link) {
                    navLink.setAttribute('aria-current', 'location');
                } else {
                    navLink.removeAttribute('aria-current');
                }
            });
        });
    });

    const sections = Array.from(document.querySelectorAll('main section[id]'));
    const sectionObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;

            const id = entry.target.getAttribute('id');
            navLinks.forEach(function (link) {
                const isActive = link.getAttribute('href') === '#' + id;
                link.classList.toggle('active', isActive);
                if (isActive) {
                    link.setAttribute('aria-current', 'location');
                } else {
                    link.removeAttribute('aria-current');
                }
            });
        });
    }, {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0
    });

    sections.forEach(function (section) {
        sectionObserver.observe(section);
    });

    const revealSelector = '.program-card, .admissions-card, .campus-item, .news-feature, .news-item, .about-card, .contact-card, .contact-form-card, .hero-title, .hero-tagline, .hero-text, .hero-buttons, .hero-image';
    const revealElements = document.querySelectorAll(revealSelector);

    if ('IntersectionObserver' in window && revealElements.length) {
        revealElements.forEach(function (element, index) {
            element.classList.add('reveal');
            element.style.transitionDelay = Math.min(index % 6, 5) * 70 + 'ms';
        });

        const revealObserver = new IntersectionObserver(function (entries, observer) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -40px 0px'
        });

        revealElements.forEach(function (element) {
            revealObserver.observe(element);
        });
    }

    const contactForm = document.querySelector('.contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm && formStatus) {
        contactForm.addEventListener('submit', function (event) {
            event.preventDefault();

            if (!contactForm.checkValidity()) {
                contactForm.reportValidity();
                formStatus.textContent = 'Please complete all required fields.';
                formStatus.className = 'form-status mt-3 is-error';
                return;
            }

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();

            formStatus.textContent = 'Demonstration only: no message was sent. Name: ' + name + '. Email: ' + email + '. Subject: ' + subject + '.';
            formStatus.className = 'form-status mt-3 is-demo';
            contactForm.reset();
        });
    }
});
