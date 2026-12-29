/* =========================================================
   Pratik Thorat — Portfolio Script
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
    // Current year
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // ---------- Navbar scroll state ----------
    const navbar = document.getElementById('navbar');
    const toTop = document.getElementById('to-top');
    const onScroll = () => {
        const y = window.scrollY;
        navbar.classList.toggle('scrolled', y > 40);
        if (toTop) toTop.classList.toggle('show', y > 500);
        updateActiveNav();
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    // ---------- Mobile menu ----------
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');
    const closeMenu = () => {
        navLinks.classList.remove('open');
        navToggle.classList.remove('open');
    };
    navToggle.addEventListener('click', () => {
        const open = navLinks.classList.toggle('open');
        navToggle.classList.toggle('open', open);
    });
    navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
    document.addEventListener('click', (e) => {
        if (!navLinks.contains(e.target) && !navToggle.contains(e.target)) closeMenu();
    });

    // ---------- Active nav link ----------
    const sections = document.querySelectorAll('section[id]');
    const links = document.querySelectorAll('.nav-links a');
    function updateActiveNav() {
        const pos = window.scrollY + 130;
        let current = '';
        sections.forEach(sec => {
            if (pos >= sec.offsetTop && pos < sec.offsetTop + sec.offsetHeight) current = sec.id;
        });
        links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
    }
    updateActiveNav();

    // ---------- Reveal on scroll ----------
    const revealTargets = document.querySelectorAll(
        '.section-head, .about-main, .about-card, .skill-card, .timeline-item, .project-card, .edu-card, .cert-card, .resume-box, .contact-card, .contact-form, .socials'
    );
    revealTargets.forEach(el => el.classList.add('reveal'));
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
        revealTargets.forEach(el => io.observe(el));
    } else {
        revealTargets.forEach(el => el.classList.add('visible'));
    }

    // ---------- Back to top ----------
    if (toTop) toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // ---------- Contact form (opens email app with prefilled message) ----------
    const form = document.getElementById('contact-form');
    const note = document.getElementById('form-note');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const subject = form.subject.value.trim();
        const message = form.message.value.trim();
        const body = `Hi Pratik,\n\n${message}\n\n— ${name}\n${email}`;
        const mailto = `mailto:pratikthorat4141@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.location.href = mailto;
        if (note) {
            note.textContent = '✓ Opening your email app… If nothing happens, email pratikthorat4141@gmail.com directly.';
            note.classList.add('success');
        }
    });
});
