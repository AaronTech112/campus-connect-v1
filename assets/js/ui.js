/**
 * CampusConnect — UI Utilities, Toasts, Dialogs & Form Validation (ui.js)
 */

window.CCUI = {
  escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  },

  formatNaira(amount) {
    if (amount === null || amount === undefined || amount === '') return 'Contact for price';
    const num = Number(amount);
    if (Number.isNaN(num) || num === 0) return 'Negotiable';
    return '₦' + num.toLocaleString('en-NG');
  },

  getCategoryMeta(catId) {
    const categories = window.CC_INITIAL_DATA.categories || [];
    return (
      categories.find((c) => c.id === catId) || {
        id: catId,
        name: catId ? catId.charAt(0).toUpperCase() + catId.slice(1) : 'Listing',
        icon: 'bi-grid',
        accent: '#3730A3',
        softBg: '#EEF2FF'
      }
    );
  },

  getWhatsAppLink(listing) {
    const phone = (listing?.provider?.whatsapp || '2348091234501').replace(/\D/g, '');
    const priceText = listing.priceLabel || this.formatNaira(listing.price);
    const msg = `Hi ${listing?.provider?.name || 'there'}! 👋 I saw your listing *"${listing.title}"* (${priceText}) on *CampusConnect FULAFIA*. Is it currently available?`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
  },

  formatNigerianPhone(raw) {
    const digits = String(raw || '2348091234501').replace(/\D/g, '');
    let local = digits;
    if (digits.startsWith('234') && digits.length >= 13) {
      local = '0' + digits.slice(3);
    }
    const telHref = digits.startsWith('234') ? '+' + digits : '+234' + local.replace(/^0/, '');
    const display = local.length === 11
      ? `${local.slice(0, 4)} ${local.slice(4, 7)} ${local.slice(7)}`
      : local;
    return { display, telHref, local };
  },

  /**
   * Modern Web Guidance: persistent-toast-notifications
   * Uses popover="manual" with explicit close button (popovertargetaction="hide") and 3400ms auto-dismiss.
   */
  showToast(message, type = 'default') {
    let stack = document.getElementById('cc-toast-stack');
    if (!stack) {
      stack = document.createElement('div');
      stack.id = 'cc-toast-stack';
      stack.className = 'cc-toast-stack';
      document.body.appendChild(stack);
    }

    const toastId = 'cc-toast-' + Date.now() + '-' + Math.floor(Math.random() * 1000);
    const toast = document.createElement('div');
    toast.id = toastId;
    toast.setAttribute('popover', 'manual');
    toast.className = 'cc-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');

    let iconClass = 'bi-check-circle-fill text-success';
    if (type === 'info') iconClass = 'bi-info-circle-fill text-info';
    if (type === 'warning') iconClass = 'bi-exclamation-triangle-fill text-warning';
    if (type === 'heart') iconClass = 'bi-heart-fill text-danger';

    toast.innerHTML = `
      <div class="d-flex align-items-center gap-2">
        <i class="bi ${iconClass}" aria-hidden="true"></i>
        <span class="small fw-semibold">${this.escapeHtml(message)}</span>
      </div>
      <button type="button" class="cc-toast-close" popovertarget="${toastId}" popovertargetaction="hide" aria-label="Close notification">
        <i class="bi bi-x-lg" aria-hidden="true"></i>
      </button>
    `;

    stack.appendChild(toast);

    const closeBtn = toast.querySelector('.cc-toast-close');
    const dismiss = () => {
      try {
        if (typeof toast.hidePopover === 'function') {
          toast.hidePopover();
        }
      } catch {
        // Ignore if already hidden
      }
      toast.remove();
    };

    closeBtn.addEventListener('click', dismiss);

    try {
      if (typeof toast.showPopover === 'function') {
        toast.showPopover();
      } else {
        toast.classList.add(':popover-open');
        toast.style.display = 'flex';
      }
    } catch {
      toast.style.display = 'flex';
    }

    setTimeout(dismiss, 3400);
  },

  /**
   * Modern Web Guidance: dialog
   * Implements light-dismiss fallback when <dialog closedby="any"> is not natively supported
   */
  initDialogs(root = document) {
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e, dialog) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      for (const dialog of root.querySelectorAll('dialog[closedby="any"]')) {
        if (dialog.dataset.ccBoundDialog) continue;
        dialog.dataset.ccBoundDialog = 'true';
        let pressedOutside = false;
        dialog.addEventListener('pointerdown', (e) => {
          pressedOutside = outside(e, dialog);
        });
        dialog.addEventListener('pointerup', (e) => {
          if (pressedOutside && outside(e, dialog)) dialog.close();
        });
      }
    }

    // Reset dialog.returnValue on close to avoid leaking stale values
    for (const dialog of root.querySelectorAll('dialog')) {
      if (dialog.dataset.ccReturnReset) continue;
      dialog.dataset.ccReturnReset = 'true';
      dialog.addEventListener('close', () => {
        dialog.returnValue = '';
      });
    }
  },

  /**
   * Modern Web Guidance: validate-input-after-interaction
   * Syncs aria-invalid with :user-invalid and provides WeakMap fallback if needed.
   */
  initFormValidation(root = document) {
    const syncAria = (el) => {
      if (!el || typeof el.matches !== 'function') return;
      try {
        if (el.matches(':user-invalid')) {
          el.setAttribute('aria-invalid', 'true');
        } else if (el.hasAttribute('aria-invalid')) {
          el.setAttribute('aria-invalid', 'false');
        }
      } catch {
        // Fallback if :user-invalid selector throws
      }
    };

    root.addEventListener(
      'blur',
      (e) => {
        if (e.target && e.target.checkValidity) syncAria(e.target);
      },
      true
    );

    root.addEventListener('input', (e) => {
      if (e.target && e.target.hasAttribute && e.target.hasAttribute('aria-invalid')) {
        syncAria(e.target);
      }
    });

    if (typeof CSS !== 'undefined' && !CSS.supports('selector(:user-invalid)')) {
      const dirtyState = new WeakMap();
      const updateState = (input) => {
        const isValid = input.checkValidity();
        input.classList.toggle('user-invalid-fallback', !isValid);
        input.classList.toggle('user-valid-fallback', isValid);
        if (!isValid) {
          input.setAttribute('aria-invalid', 'true');
        } else {
          input.removeAttribute('aria-invalid');
        }
      };

      const handleEvent = (event) => {
        const input = event.target;
        if (!input || !input.checkValidity) return;
        if (event.type === 'input' || event.type === 'change') {
          const state = dirtyState.get(input) || { hasInteracted: false, hasBlurred: false };
          state.hasInteracted = true;
          dirtyState.set(input, state);
          if (state.hasBlurred) updateState(input);
        } else if (event.type === 'blur') {
          const state = dirtyState.get(input) || { hasInteracted: false, hasBlurred: false };
          state.hasBlurred = true;
          dirtyState.set(input, state);
          if (state.hasInteracted) updateState(input);
        }
      };

      root.addEventListener('blur', handleEvent, true);
      root.addEventListener('input', handleEvent);
      root.addEventListener('change', handleEvent);
    }
  },

  renderSkeletonCards(count = 4) {
    let html = '';
    for (let i = 0; i < count; i++) {
      html += `
        <div class="col-12 col-sm-6 col-lg-3">
          <div class="cc-listing-card p-2">
            <div class="cc-skeleton" style="height: 165px; width: 100%;"></div>
            <div class="p-2">
              <div class="cc-skeleton mb-2" style="height: 18px; width: 45%;"></div>
              <div class="cc-skeleton mb-2" style="height: 16px; width: 90%;"></div>
              <div class="cc-skeleton" style="height: 14px; width: 65%;"></div>
            </div>
          </div>
        </div>
      `;
    }
    return html;
  }
};

