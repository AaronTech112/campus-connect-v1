/**
 * CampusConnect — Listing Card Renderers & Interactive Actions (listings.js)
 */

window.CCListings = {
  getPagePrefix() {
    return window.location.pathname.includes('/pages/') ? '' : 'pages/';
  },

  /**
   * Renders a standard listing card (used on Home, Explore, Products, Marketplace, Saved).
   * Supports `isLcp: true` to set `fetchpriority="high"` on the first critical card image,
   * and `loading="lazy"` on below-the-fold images (Modern Web Guidance: optimize-image-priority).
   */
  renderListingCard(listing, options = {}) {
    const pg = this.getPagePrefix();
    const isSaved = window.CCStorage.isSaved(listing.id);
    const catMeta = window.CCUI.getCategoryMeta(listing.category);
    const detailsUrl = `${pg}listing-details.html?id=${encodeURIComponent(listing.id)}`;
    const imgUrl = (listing.images && listing.images[0]) || 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80';
    const priceDisplay = listing.priceLabel || window.CCUI.formatNaira(listing.price);
    const isSold = listing.status === 'sold';

    // Modern Web Guidance: optimize-image-priority
    let imgPriorityAttr = 'loading="lazy"';
    if (options.isLcp) {
      imgPriorityAttr = 'fetchpriority="high"';
    } else if (options.aboveFold) {
      imgPriorityAttr = '';
    }

    let conditionBadge = '';
    if (listing.condition) {
      const condLower = listing.condition.toLowerCase();
      let condClass = 'cc-pill-condition';
      let condIcon = '';
      if (condLower === 'fairly used') {
        condClass = 'cc-pill-fairly-used';
        condIcon = '<i class="bi bi-tag-fill"></i>';
      } else if (condLower === 'brand new') {
        condClass = 'cc-pill-brand-new';
        condIcon = '<i class="bi bi-stars"></i>';
      }
      conditionBadge = `<span class="cc-pill-badge ${condClass}">${condIcon}<span>${window.CCUI.escapeHtml(listing.condition)}</span></span>`;
    }

    const soldBadge = isSold
      ? `<span class="cc-pill-badge cc-pill-sold">SOLD</span>`
      : '';

    const verifiedBadge = listing.provider?.verified
      ? `<i class="bi bi-patch-check-fill cc-verified-icon" title="Verified FULAFIA Student"></i>`
      : '';

    const ownerControls = options.showOwnerControls
      ? `
        <div class="d-flex gap-2 mt-2 pt-2 border-top">
          <button type="button" class="cc-btn cc-btn-outline cc-btn-sm flex-grow-1 js-toggle-sold-btn" data-listing-id="${window.CCUI.escapeHtml(listing.id)}">
            <i class="bi ${isSold ? 'bi-arrow-counterclockwise' : 'bi-check2-circle'}"></i>
            <span>${isSold ? 'Mark Available' : 'Mark as Sold'}</span>
          </button>
          <a href="${detailsUrl}" class="cc-btn cc-btn-soft cc-btn-sm" aria-label="View Listing">
            <i class="bi bi-eye"></i>
          </a>
        </div>
      `
      : '';

    return `
      <article class="cc-listing-card ${options.cardClass || ''}" data-listing-id="${window.CCUI.escapeHtml(listing.id)}">
        <div class="cc-card-media">
          <a href="${detailsUrl}" aria-label="${window.CCUI.escapeHtml(listing.title)}">
            <img
              src="${window.CCUI.escapeHtml(imgUrl)}"
              alt="${window.CCUI.escapeHtml(listing.title)}"
              width="400"
              height="275"
              ${imgPriorityAttr}
            >
          </a>
          <div class="cc-card-badges">
            <span class="cc-pill-badge cc-pill-category">
              <i class="bi ${catMeta.icon}"></i>
              <span>${window.CCUI.escapeHtml(catMeta.name)}</span>
            </span>
            ${conditionBadge}
            ${soldBadge}
          </div>
          <button
            type="button"
            class="cc-save-btn js-save-toggle ${isSaved ? 'is-saved' : ''}"
            data-listing-id="${window.CCUI.escapeHtml(listing.id)}"
            aria-label="${isSaved ? 'Remove from saved' : 'Save listing'}"
            aria-pressed="${isSaved ? 'true' : 'false'}"
          >
            <i class="bi ${isSaved ? 'bi-heart-fill' : 'bi-heart'}"></i>
          </button>
        </div>

        <div class="cc-card-body">
          <div class="cc-card-price-row">
            <span class="cc-card-price text-naira">${window.CCUI.escapeHtml(priceDisplay)}</span>
            <span class="cc-card-location">
              <i class="bi bi-geo-alt-fill text-muted"></i>
              <span class="text-truncate" style="max-width: 120px;">${window.CCUI.escapeHtml(listing.location)}</span>
            </span>
          </div>

          <h3 class="cc-card-title line-clamp-2">
            <a href="${detailsUrl}">${window.CCUI.escapeHtml(listing.title)}</a>
          </h3>

          <div class="cc-card-footer">
            <div class="cc-provider-mini">
              <img
                src="${window.CCUI.escapeHtml(listing.provider?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80')}"
                alt="${window.CCUI.escapeHtml(listing.provider?.name || 'Student')}"
                class="cc-avatar-xs"
                width="28"
                height="28"
                loading="lazy"
              >
              <div class="cc-provider-meta">
                <span class="cc-provider-name">
                  <span class="text-truncate">${window.CCUI.escapeHtml(listing.provider?.name || 'FULAFIA Student')}</span>
                  ${verifiedBadge}
                </span>
                <span class="cc-provider-dept">${window.CCUI.escapeHtml(listing.provider?.department || 'FULAFIA')} • ${window.CCUI.escapeHtml(listing.provider?.level || '')}</span>
              </div>
            </div>

            <a
              href="${window.CCUI.getWhatsAppLink(listing)}"
              target="_blank"
              rel="noopener noreferrer"
              class="cc-icon-btn"
              style="width:32px;height:32px;background:var(--cc-whatsapp-soft);color:var(--cc-whatsapp);border-color:#BBF7D0;"
              title="Chat on WhatsApp"
              aria-label="Contact ${window.CCUI.escapeHtml(listing.provider?.name || 'seller')} on WhatsApp"
            >
              <i class="bi bi-whatsapp"></i>
            </a>
          </div>
          ${ownerControls}
        </div>
      </article>
    `;
  },

  /**
   * Renders a specialized Skill or Service Provider Card (used on Skills & Services category pages)
   * Highlights provider profile photo, name, verification badge, department & level, skill/service title,
   * description, rate, and immediate WhatsApp contact action.
   */
  renderProviderCard(listing) {
    const pg = this.getPagePrefix();
    const isSaved = window.CCStorage.isSaved(listing.id);
    const detailsUrl = `${pg}listing-details.html?id=${encodeURIComponent(listing.id)}`;
    const priceDisplay = listing.priceLabel || window.CCUI.formatNaira(listing.price);
    const verifiedBadge = listing.provider?.verified
      ? `<span class="cc-status-badge cc-status-verified" style="padding:2px 8px;font-size:0.68rem;"><i class="bi bi-patch-check-fill"></i> Verified</span>`
      : '';

    const workThumb = (listing.images && listing.images[0]) || '';

    return `
      <article class="cc-talent-card" data-listing-id="${window.CCUI.escapeHtml(listing.id)}">
        <div class="d-flex align-items-start justify-content-between gap-2">
          <div class="cc-talent-header">
            <a href="${detailsUrl}">
              <img
                src="${window.CCUI.escapeHtml(listing.provider?.avatar)}"
                alt="${window.CCUI.escapeHtml(listing.provider?.name)}"
                class="cc-avatar-md"
                width="54"
                height="54"
                loading="lazy"
              >
            </a>
            <div>
              <div class="d-flex align-items-center flex-wrap gap-2 mb-1">
                <a href="${detailsUrl}" class="fw-bold text-dark" style="font-size:0.95rem;">
                  ${window.CCUI.escapeHtml(listing.provider?.name)}
                </a>
                ${verifiedBadge}
              </div>
              <div class="small text-secondary fw-medium">
                ${window.CCUI.escapeHtml(listing.provider?.department)} • ${window.CCUI.escapeHtml(listing.provider?.level)}
              </div>
              <div class="d-flex align-items-center gap-2 mt-1 small text-muted">
                <span><i class="bi bi-star-fill text-warning"></i> <strong>${listing.provider?.rating || '4.9'}</strong> (${listing.provider?.reviewsCount || 12})</span>
                <span>•</span>
                <span><i class="bi bi-geo-alt"></i> ${window.CCUI.escapeHtml(listing.location)}</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            class="cc-save-btn position-static js-save-toggle ${isSaved ? 'is-saved' : ''}"
            data-listing-id="${window.CCUI.escapeHtml(listing.id)}"
            aria-label="${isSaved ? 'Remove from saved' : 'Save provider'}"
            aria-pressed="${isSaved ? 'true' : 'false'}"
          >
            <i class="bi ${isSaved ? 'bi-heart-fill' : 'bi-heart'}"></i>
          </button>
        </div>

        ${workThumb ? `
          <a href="${detailsUrl}" class="d-block rounded-3 overflow-hidden border" style="height: 155px;">
            <img src="${window.CCUI.escapeHtml(workThumb)}" alt="${window.CCUI.escapeHtml(listing.title)}" width="420" height="155" loading="lazy" style="width:100%;height:100%;object-fit:cover;">
          </a>
        ` : ''}

        <div>
          <span class="badge rounded-pill text-bg-light border text-secondary mb-1">${window.CCUI.escapeHtml(listing.subcategory || listing.category)}</span>
          <h3 class="h6 fw-bold mb-1">
            <a href="${detailsUrl}" class="text-dark">${window.CCUI.escapeHtml(listing.title)}</a>
          </h3>
          <p class="small text-secondary mb-0 line-clamp-2">${window.CCUI.escapeHtml(listing.description)}</p>
        </div>

        <div class="mt-auto pt-2 border-top d-flex align-items-center justify-content-between gap-2 flex-wrap">
          <div>
            <span class="d-block text-muted" style="font-size:0.7rem;">Rate / Starting at</span>
            <span class="fw-bold text-naira" style="color:var(--cc-primary);font-size:0.98rem;">${window.CCUI.escapeHtml(priceDisplay)}</span>
          </div>

          <div class="d-flex align-items-center gap-2">
            <a href="${detailsUrl}" class="cc-btn cc-btn-outline cc-btn-sm">Details</a>
            <a
              href="${window.CCUI.getWhatsAppLink(listing)}"
              target="_blank"
              rel="noopener noreferrer"
              class="cc-btn cc-btn-whatsapp cc-btn-sm"
            >
              <i class="bi bi-whatsapp"></i>
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </article>
    `;
  },

  bindGlobalEvents() {
    if (document.body.dataset.ccListingsBound) return;
    document.body.dataset.ccListingsBound = 'true';

    document.addEventListener('click', (e) => {
      // Save / Bookmark toggle
      const saveBtn = e.target.closest('.js-save-toggle');
      if (saveBtn) {
        e.preventDefault();
        const listingId = saveBtn.dataset.listingId;
        if (!listingId) return;
        const added = window.CCStorage.toggleSaved(listingId);

        // Update all matching buttons on the current page
        document.querySelectorAll(`.js-save-toggle[data-listing-id="${listingId}"]`).forEach((btn) => {
          btn.classList.toggle('is-saved', added);
          btn.setAttribute('aria-pressed', added ? 'true' : 'false');
          const icon = btn.querySelector('i');
          if (icon) {
            icon.className = added ? 'bi bi-heart-fill' : 'bi bi-heart';
          }
          const labelSpan = btn.querySelector('.js-save-label');
          if (labelSpan) {
            labelSpan.textContent = added ? 'Saved' : 'Save';
          }
        });

        window.CCUI.showToast(
          added ? 'Added to your Saved Listings' : 'Removed from Saved Listings',
          added ? 'heart' : 'info'
        );
        return;
      }

      // Mark as Sold toggle
      const soldBtn = e.target.closest('.js-toggle-sold-btn');
      if (soldBtn) {
        e.preventDefault();
        const listingId = soldBtn.dataset.listingId;
        const updated = window.CCStorage.toggleListingSold(listingId);
        if (updated) {
          window.CCUI.showToast(
            updated.status === 'sold' ? 'Listing marked as SOLD' : 'Listing marked as Available again',
            'default'
          );
          window.dispatchEvent(new CustomEvent('cc:listings-changed', { detail: { listingId } }));
        }
      }
    });
  }
};

