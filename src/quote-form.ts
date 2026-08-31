/**
 * ArtTouch Jordan — Commission Form & Timber Swatch Module (Strict TypeScript)
 */

import type { HardwoodSpecies } from './types.js';

export class CommissionFormManager {
  private readonly form: HTMLFormElement | null;
  private readonly swatches: NodeListOf<HTMLElement>;
  private readonly selectedWoodInput: HTMLInputElement | null;
  private readonly toast: HTMLElement | null;
  private readonly toastMessage: HTMLElement | null;

  constructor() {
    this.form = document.getElementById('commission-form') as HTMLFormElement | null;
    this.swatches = document.querySelectorAll('.swatch-option');
    this.selectedWoodInput = document.getElementById('selected-timber-input') as HTMLInputElement | null;
    this.toast = document.getElementById('toast-notification');
    this.toastMessage = document.getElementById('toast-message');

    this.bindEvents();
  }

  private bindEvents(): void {
    this.swatches.forEach((swatch) => {
      swatch.addEventListener('click', () => {
        this.selectSwatch(swatch);
      });

      swatch.addEventListener('keydown', (e: KeyboardEvent) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.selectSwatch(swatch);
        }
      });
    });

    if (this.form) {
      this.form.addEventListener('submit', (e: SubmitEvent) => {
        e.preventDefault();
        this.handleSubmit();
      });
    }
  }

  private selectSwatch(selectedEl: HTMLElement): void {
    this.swatches.forEach((s) => {
      s.classList.remove('is-selected');
      s.setAttribute('aria-checked', 'false');
    });

    selectedEl.classList.add('is-selected');
    selectedEl.setAttribute('aria-checked', 'true');

    const woodType = selectedEl.getAttribute('data-wood') as HardwoodSpecies | null;
    if (this.selectedWoodInput && woodType) {
      this.selectedWoodInput.value = woodType;
    }
  }

  private handleSubmit(): void {
    const nameInput = document.getElementById('client-name') as HTMLInputElement | null;
    const emailInput = document.getElementById('client-email') as HTMLInputElement | null;
    const projectTypeSelect = document.getElementById('project-type') as HTMLSelectElement | null;

    const name = nameInput?.value.trim() ?? '';
    const email = emailInput?.value.trim() ?? '';
    const projectType = projectTypeSelect?.value ?? '';
    const timber = this.selectedWoodInput?.value ?? 'American Black Walnut';

    if (!name || !email || !projectType) {
      this.showToast('Please fill in all required fields.', 'warning');
      return;
    }

    const submitBtn = this.form?.querySelector('button[type="submit"]') as HTMLButtonElement | null;
    const originalText = submitBtn ? submitBtn.innerHTML : '';

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <svg class="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
          <path d="M12 2a10 10 0 0 1 10 10" stroke-linecap="round"></path>
        </svg>
        Submitting Commission...
      `;
    }

    setTimeout(() => {
      this.showToast(
        `Thank you, ${name}. Your commission inquiry for ${timber} has been received. Our master artisan will contact you within 24 hours.`,
        'success'
      );

      this.form?.reset();
      this.swatches.forEach((s, idx) => {
        if (idx === 0) {
          s.classList.add('is-selected');
          s.setAttribute('aria-checked', 'true');
        } else {
          s.classList.remove('is-selected');
          s.setAttribute('aria-checked', 'false');
        }
      });

      if (this.selectedWoodInput) {
        this.selectedWoodInput.value = 'American Black Walnut';
      }

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
      }
    }, 1200);
  }

  public showToast(message: string, _type: 'success' | 'warning' = 'success'): void {
    if (!this.toast) return;

    if (this.toastMessage) {
      this.toastMessage.textContent = message;
    }

    this.toast.classList.add('is-visible');

    setTimeout(() => {
      this.toast?.classList.remove('is-visible');
    }, 6000);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => new CommissionFormManager());
} else {
  new CommissionFormManager();
}
