/**
 * ArtTouch Jordan (arttouchjo) — Commission Form & Timber Selector Module
 */

(function () {
  'use strict';

  const form = document.getElementById('commission-form');
  const swatches = document.querySelectorAll('.swatch-option');
  const selectedWoodInput = document.getElementById('selected-timber-input');
  const toast = document.getElementById('toast-notification');
  const toastMessage = document.getElementById('toast-message');

  // Swatch Selection Handling
  swatches.forEach((swatch) => {
    swatch.addEventListener('click', () => {
      swatches.forEach((s) => s.classList.remove('is-selected'));
      swatch.classList.add('is-selected');

      const woodType = swatch.getAttribute('data-wood');
      if (selectedWoodInput) {
        selectedWoodInput.value = woodType;
      }
    });

    // Keyboard support for swatch buttons
    swatch.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        swatch.click();
      }
    });
  });

  // Form Submission Handler
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('client-name')?.value.trim();
      const email = document.getElementById('client-email')?.value.trim();
      const projectType = document.getElementById('project-type')?.value;
      const timber = selectedWoodInput?.value || 'American Black Walnut';
      const notes = document.getElementById('project-notes')?.value.trim();

      if (!name || !email || !projectType) {
        showToast('Please fill in all required fields.', 'warning');
        return;
      }

      // Simulate successful submission
      const submitBtn = form.querySelector('button[type="submit"]');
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
        showToast(`Thank you, ${name}. Your commission inquiry for ${timber} has been received. Our master artisan will contact you within 24 hours.`, 'success');
        form.reset();
        swatches.forEach((s, idx) => {
          if (idx === 0) s.classList.add('is-selected');
          else s.classList.remove('is-selected');
        });
        if (selectedWoodInput) selectedWoodInput.value = 'American Black Walnut';

        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
        }
      }, 1200);
    });
  }

  function showToast(message, type = 'success') {
    if (!toast) return;

    if (toastMessage) {
      toastMessage.textContent = message;
    }

    toast.classList.add('is-visible');

    setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 6000);
  }

})();
