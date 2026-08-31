/**
 * ArtTouch Jordan — Main Application Shell & Scrollspy (Strict TypeScript)
 */

export class AppShell {
  private readonly header: HTMLElement | null;
  private readonly menuToggle: HTMLButtonElement | null;
  private readonly navDrawer: HTMLElement | null;
  private readonly navClose: HTMLButtonElement | null;
  private readonly mobileLinks: NodeListOf<HTMLAnchorElement>;
  private readonly sections: NodeListOf<HTMLElement>;
  private readonly navLinks: NodeListOf<HTMLAnchorElement>;
  private readonly backToTopBtn: HTMLAnchorElement | null;

  constructor() {
    this.header = document.querySelector('.site-header');
    this.menuToggle = document.getElementById('mobile-menu-toggle') as HTMLButtonElement | null;
    this.navDrawer = document.getElementById('mobile-nav-drawer');
    this.navClose = document.getElementById('mobile-nav-close') as HTMLButtonElement | null;
    this.mobileLinks = document.querySelectorAll('.mobile-nav-link');
    this.sections = document.querySelectorAll('section[id]');
    this.navLinks = document.querySelectorAll('.nav-link');
    this.backToTopBtn = document.getElementById('back-to-top') as HTMLAnchorElement | null;

    this.bindEvents();
    this.initIntersectionObserver();
  }

  private bindEvents(): void {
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
      this.backToTopBtn.addEventListener('click', (e: MouseEvent) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  private handleHeaderScroll(): void {
    if (!this.header) return;
    if (window.scrollY > 40) {
      this.header.classList.add('is-scrolled');
    } else {
      this.header.classList.remove('is-scrolled');
    }
  }

  private openMobileMenu(): void {
    if (!this.navDrawer) return;
    this.navDrawer.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  private closeMobileMenu(): void {
    if (!this.navDrawer) return;
    this.navDrawer.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  private updateScrollSpy(): void {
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

  private initIntersectionObserver(): void {
    const revealElements = document.querySelectorAll(
      '.portfolio-card, .process-step-card, .testimonial-card, .about-media-stack'
    );

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries: IntersectionObserverEntry[], obs: IntersectionObserver) => {
          entries.forEach((entry: IntersectionObserverEntry) => {
            if (entry.isIntersecting) {
              const el = entry.target as HTMLElement;
              el.style.opacity = '1';
              el.style.transform = 'translateY(0)';
              obs.unobserve(el);
            }
          });
        },
        { threshold: 0.1 }
      );

      revealElements.forEach((element) => {
        const el = element as HTMLElement;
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
} else {
  new AppShell();
}
