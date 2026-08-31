/**
 * ArtTouch Jordan — Portfolio & Modal Module (Strict TypeScript)
 */
const PORTFOLIO_DATA = {
    'piece-1': {
        id: 'piece-1',
        title: 'Monolith Walnut Dining Table',
        category: 'Dining Tables',
        wood: 'American Black Walnut',
        finish: 'Hand-Rubbed Organic Tung Oil & Beeswax',
        dimensions: '280cm (L) × 105cm (W) × 76cm (H)',
        leadTime: '6–8 Weeks',
        image: 'assets/images/dining_table.jpg',
        description: 'Handcrafted from a book-matched pair of FSC-certified American Black Walnut slabs. Features contoured floating trestle joinery, subtle hand-planed chamfered edges, and exposed through-tenon construction engineered for lifetime stability.',
        features: [
            'Book-matched walnut heartwood',
            'Traditional through-tenon jointing',
            'Zero-VOC natural satin oil finish',
            'Seats 8 to 10 guests comfortably',
        ],
    },
    'piece-2': {
        id: 'piece-2',
        title: 'The Sella Sculptural Lounge Chair',
        category: 'Lounge & Seating',
        wood: 'American Black Walnut & Cream Bouclé',
        finish: 'Matte Natural Hardwax-Oil',
        dimensions: '82cm (W) × 88cm (D) × 78cm (H)',
        leadTime: '4–6 Weeks',
        image: 'assets/images/lounge_chair.jpg',
        description: 'An architectural study in organic ergonomics. Hand-sculpted curved walnut armrests flow seamlessly into triangular rear supports. Paired with high-density Italian latex foam wrapped in heavy linen-blend cream bouclé.',
        features: [
            'Mortise-and-tenon solid hardwood frame',
            'Hand-shaped continuous arm-to-leg contour',
            'High-resilience memory latex core',
            'Textured Belgian bouclé wool upholstery',
        ],
    },
    'piece-3': {
        id: 'piece-3',
        title: 'Aura Fluted Tambour Credenza',
        category: 'Storage & Credenzas',
        wood: 'Solid Walnut & Brushed Solid Brass',
        finish: 'Low-Sheen Natural Poly-Oil',
        dimensions: '210cm (W) × 48cm (D) × 75cm (H)',
        leadTime: '6–9 Weeks',
        image: 'assets/images/credenza.jpg',
        description: 'A striking monolithic sideboard featuring precision CNC-milled and hand-finished solid walnut vertical fluting. Conceals soft-close Blum German hardware, internal cord management, and adjustable tempered shelving.',
        features: [
            'Solid fluted walnut front panels',
            'Integrated brushed brass hardware handles',
            'Internal velvet-lined cutlery drawer',
            'Adjustable solid oak interior shelving',
        ],
    },
    'piece-4': {
        id: 'piece-4',
        title: 'Terra Sculpted Low Coffee Table',
        category: 'Living & Tables',
        wood: 'Jordan Valley Olive Wood & Solid Walnut',
        finish: 'Satin Linseed Oil Blend',
        dimensions: '140cm (L) × 75cm (W) × 38cm (H)',
        leadTime: '3–5 Weeks',
        image: 'assets/images/coffee_table.jpg',
        description: 'Celebrates the dramatic, contrasting swirl of ancient Jordan Valley olive wood and dark walnut. Organic bullnose edge profile with solid turned cylinder legs anchored via round wedged tenons.',
        features: [
            'Turned cylinder leg joinery with walnut wedges',
            'Soft organic bullnose edge profile',
            'Deep dramatic wood grain figure',
            'Silky water-resistant satin surface',
        ],
    },
    'piece-5': {
        id: 'piece-5',
        title: 'Artisan Dovetail Keepsake & Display Cabinet',
        category: 'Architectural Joinery',
        wood: 'Select Heartwood Walnut & European Maple',
        finish: 'Hand-Buffed Shellac & Wax',
        dimensions: '90cm (W) × 35cm (D) × 120cm (H)',
        leadTime: '5–7 Weeks',
        image: 'assets/images/wood_joinery.jpg',
        description: 'Exquisite museum-grade cabinetry highlighting hand-cut exposed London dovetails. Designed for collectors of fine horology, ceramics, and bespoke glassware.',
        features: [
            'Exposed hand-cut London dovetails',
            'Book-matched floating door panels',
            'Concealed magnetic brass catches',
            'Solid maple drawer linings',
        ],
    },
    'piece-6': {
        id: 'piece-6',
        title: 'Custom Interior Fit-Outs',
        category: 'Architectural Joinery',
        wood: 'European White Oak & Smoked Ash',
        finish: 'Raw Touch Hardwax',
        dimensions: 'Custom Specifications',
        leadTime: '8–10 Weeks',
        image: 'assets/images/timber_swatches.jpg',
        description: 'Architectural residential and boutique commercial installations. Includes integrated conference tables, executive desks, and custom library paneling crafted to bespoke millimeter tolerances.',
        features: [
            'Bespoke CAD & 3D visualization support',
            'On-site white-glove artisan installation',
            'Concealed smart cable channels',
            'Custom timber selection curation',
        ],
    },
};
export class PortfolioManager {
    constructor() {
        this.filterTabs = document.querySelectorAll('.filter-tab');
        this.portfolioCards = document.querySelectorAll('.portfolio-card');
        this.modalBackdrop = document.getElementById('piece-modal');
        this.modalCloseBtn = document.getElementById('modal-close-btn');
        this.modalImage = document.getElementById('modal-image');
        this.modalCategory = document.getElementById('modal-category');
        this.modalTitle = document.getElementById('modal-title');
        this.modalWood = document.getElementById('modal-wood');
        this.modalFinish = document.getElementById('modal-finish');
        this.modalDimensions = document.getElementById('modal-dimensions');
        this.modalLeadTime = document.getElementById('modal-lead-time');
        this.modalDesc = document.getElementById('modal-desc');
        this.modalFeaturesList = document.getElementById('modal-features-list');
        this.modalCommissionBtn = document.getElementById('modal-commission-btn');
        this.bindEvents();
    }
    bindEvents() {
        this.filterTabs.forEach((tab) => {
            tab.addEventListener('click', () => {
                const category = tab.getAttribute('data-filter');
                if (category)
                    this.filterCategory(category, tab);
            });
        });
        this.portfolioCards.forEach((card) => {
            const pieceId = card.getAttribute('data-piece-id');
            const btn = card.querySelector('.btn-view-details');
            if (btn && pieceId) {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.openModal(pieceId);
                });
            }
        });
        if (this.modalCloseBtn) {
            this.modalCloseBtn.addEventListener('click', () => this.closeModal());
        }
        if (this.modalBackdrop) {
            this.modalBackdrop.addEventListener('click', (e) => {
                if (e.target === this.modalBackdrop)
                    this.closeModal();
            });
        }
        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.modalBackdrop?.classList.contains('is-open')) {
                this.closeModal();
            }
        });
    }
    filterCategory(category, activeTab) {
        this.filterTabs.forEach((tab) => tab.classList.remove('is-active'));
        activeTab.classList.add('is-active');
        this.portfolioCards.forEach((card) => {
            const cardCategory = card.getAttribute('data-category');
            if (category === 'all' || cardCategory === category) {
                card.style.display = 'flex';
                card.style.opacity = '0';
                setTimeout(() => {
                    card.style.transition = 'opacity 300ms ease';
                    card.style.opacity = '1';
                }, 10);
            }
            else {
                card.style.display = 'none';
            }
        });
    }
    openModal(pieceId) {
        const data = PORTFOLIO_DATA[pieceId];
        if (!data || !this.modalBackdrop)
            return;
        if (this.modalImage)
            this.modalImage.src = data.image;
        if (this.modalCategory)
            this.modalCategory.textContent = data.category;
        if (this.modalTitle)
            this.modalTitle.textContent = data.title;
        if (this.modalWood)
            this.modalWood.textContent = data.wood;
        if (this.modalFinish)
            this.modalFinish.textContent = data.finish;
        if (this.modalDimensions)
            this.modalDimensions.textContent = data.dimensions;
        if (this.modalLeadTime)
            this.modalLeadTime.textContent = data.leadTime;
        if (this.modalDesc)
            this.modalDesc.textContent = data.description;
        if (this.modalFeaturesList) {
            this.modalFeaturesList.innerHTML = '';
            data.features.forEach((feat) => {
                const li = document.createElement('li');
                li.style.display = 'flex';
                li.style.alignItems = 'center';
                li.style.gap = '8px';
                li.style.fontSize = 'var(--text-xs)';
                li.style.color = 'var(--color-text-dark-secondary)';
                li.style.marginBottom = '6px';
                li.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-amber-gold)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg> ${feat}`;
                this.modalFeaturesList?.appendChild(li);
            });
        }
        if (this.modalCommissionBtn) {
            this.modalCommissionBtn.onclick = () => {
                this.closeModal();
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                    contactSection.scrollIntoView({ behavior: 'smooth' });
                    const projectTypeSelect = document.getElementById('project-type');
                    if (projectTypeSelect) {
                        projectTypeSelect.value = data.category.includes('Dining')
                            ? 'dining-table'
                            : data.category.includes('Seating')
                                ? 'lounge-chair'
                                : 'credenza';
                    }
                }
            };
        }
        this.modalBackdrop.classList.add('is-open');
        document.body.style.overflow = 'hidden';
    }
    closeModal() {
        if (!this.modalBackdrop)
            return;
        this.modalBackdrop.classList.remove('is-open');
        document.body.style.overflow = '';
    }
}
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => new PortfolioManager());
}
else {
    new PortfolioManager();
}
