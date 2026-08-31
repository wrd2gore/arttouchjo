/**
 * ArtTouch Jordan — Main Application Shell & Scrollspy (Strict TypeScript)
 */
export class AppShell {
    constructor() {
        this.header = document.querySelector('.site-header');
        this.menuToggle = document.getElementById('mobile-menu-toggle');
        this.navDrawer = document.getElementById('mobile-nav-drawer');
        this.navClose = document.getElementById('mobile-nav-close');
        this.mobileLinks = document.querySelectorAll('.mobile-nav-link');
        this.sections = document.querySelectorAll('section[id]');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.backToTopBtn = document.getElementById('back-to-top');
        this.bindEvents();
        this.initIntersectionObserver();
    }
    bindEvents() {
        window.addEventListener('scroll', () => {
            this.handleHeaderScroll();
            this.updateScrollSpy();
        }, { passive: true });
        this.handleHeaderScroll();
        if (this.menuToggle) {
            this.menuToggle.addEventListener('click', () => this.openMobileMenu());
        }
        if (this.navClose) {
            this.navClose.addEventListener('click', () => this.closeMobileMenu());
        }
        this.mobileLinks.forEach((link) => {
            link.addEventListener('click', () => this.closeMobileMenu());
        });
        if (this.backToTopBtn) {
            this.backToTopBtn.addEventListener('click', (e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }
    }
    handleHeaderScroll() {
        if (!this.header)
            return;
        if (window.scrollY > 40) {
            this.header.classList.add('is-scrolled');
        }
        else {
            this.header.classList.remove('is-scrolled');
        }
    }
    openMobileMenu() {
        if (!this.navDrawer)
            return;
        this.navDrawer.classList.add('is-open');
        document.body.style.overflow = 'hidden';
    }
    closeMobileMenu() {
        if (!this.navDrawer)
            return;
        this.navDrawer.classList.remove('is-open');
        document.body.style.overflow = '';
    }
    updateScrollSpy() {
        const scrollY = window.pageYOffset;
        this.sections.forEach((current) => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120;
            const sectionId = current.getAttribute('id');
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                this.navLinks.forEach((link) => {
                    link.classList.remove('is-active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('is-active');
                    }
                });
            }
        });
    }
    initIntersectionObserver() {
        const revealElements = document.querySelectorAll('.portfolio-card, .process-step-card, .testimonial-card, .about-media-stack');
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const el = entry.target;
                        el.style.opacity = '1';
                        el.style.transform = 'translateY(0)';
                        obs.unobserve(el);
                    }
                });
            }, { threshold: 0.1 });
            revealElements.forEach((element) => {
                const el = element;
                el.style.opacity = '0';
                el.style.transform = 'translateY(24px)';
                el.style.transition =
                    'opacity 600ms cubic-bezier(0.16, 1, 0.3, 1), transform 600ms cubic-bezier(0.16, 1, 0.3, 1)';
                observer.observe(el);
            });
        }
    }
}
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => new AppShell());
}
else {
    new AppShell();
}
