/**
 * CampusConnect — Main Application Controller (app.js)
 * Connects page-specific views, interactive filters, forms, modals, and localStorage state.
 */

window.CCApp = {
  init() {
    window.CCStorage.init();
    window.CCNavigation.init();
    window.CCListings.bindGlobalEvents();
    window.CCUI.initDialogs(document);
    window.CCUI.initFormValidation(document);

    // Conditionally load popover polyfill only if missing (Modern Web Guidance: persistent-toast-notifications)
    if (!('popover' in HTMLElement.prototype)) {
      import('https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js').catch(() => {});
    }

    const page = document.body.dataset.page || 'home';

    switch (page) {
      case 'home':
        this.initHomePage();
        break;
      case 'explore':
        this.initExplorePage();
        break;
      case 'services':
      case 'marketplace':
      case 'food':
        this.initCategoryPage(page);
        break;
      case 'details':
        this.initListingDetailsPage();
        break;
      case 'create':
        this.initCreateListingPage();
        break;
      case 'saved':
        this.initSavedPage();
        break;
      case 'profile':
        this.initProfilePage();
        break;
      case 'settings':
        this.initSettingsPage();
        break;
      case 'login':
      case 'register':
        this.initAuthPage(page);
        break;
      case 'verification':
        this.initVerificationPage();
        break;
      case 'notifications':
        this.initNotificationsPage();
        break;
      case 'messages':
        this.initMessagesPage();
        break;
      case 'admin':
        this.initAdminPage();
        break;
      default:
        break;
    }
  },

  /* ========================================================================
     A. HOME / DISCOVER PAGE
     ======================================================================== */
  initHomePage() {
    const user = window.CCStorage.getUser();
    const greetingEl = document.getElementById('home-greeting-name');
    if (greetingEl && user?.fullName) {
      greetingEl.textContent = user.fullName.split(' ')[0];
    }

    const renderSections = () => {
      const listings = window.CCStorage.getListings();

      // 1. Featured Listings
      const featuredEl = document.getElementById('home-featured-list');
      if (featuredEl) {
        const featured = listings.filter((l) => l.featured).slice(0, 4);
        featuredEl.innerHTML = featured
          .map((item, idx) => `
            <div class="cc-hscroll-card">
              ${window.CCListings.renderListingCard(item, { isLcp: idx === 0, aboveFold: idx < 2 })}
            </div>
          `)
          .join('');
      }

      // 2. Popular Services & Talent Around Campus
      const servicesEl = document.getElementById('home-popular-services');
      if (servicesEl) {
        const services = listings.filter((l) => l.category === 'services').slice(0, 4);
        servicesEl.innerHTML = services
          .map((item) => `
            <div class="col-12 col-md-6">
              ${window.CCListings.renderProviderCard(item)}
            </div>
          `)
          .join('');
      }

      // 3. Fresh Food & Snacks on Campus
      const foodEl = document.getElementById('home-food-snacks');
      if (foodEl) {
        const foods = listings.filter((l) => l.category === 'food').slice(0, 4);
        foodEl.innerHTML = foods
          .map((item) => `
            <div class="col-12 col-sm-6 col-lg-3">
              ${window.CCListings.renderListingCard(item)}
            </div>
          `)
          .join('');
      }

      // 4. Marketplace — Brand New & Fairly Used Items
      const marketEl = document.getElementById('home-marketplace-items');
      if (marketEl) {
        const market = listings.filter((l) => l.category === 'marketplace').slice(0, 4);
        marketEl.innerHTML = market
          .map((item) => `
            <div class="col-12 col-sm-6 col-lg-3">
              ${window.CCListings.renderListingCard(item)}
            </div>
          `)
          .join('');
      }

      // 5. Recently Added Across Campus
      const recentEl = document.getElementById('home-recent-listings');
      if (recentEl) {
        const recent = [...listings]
          .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
          .slice(0, 4);
        recentEl.innerHTML = recent
          .map((item) => `
            <div class="col-12 col-sm-6 col-lg-3">
              ${window.CCListings.renderListingCard(item)}
            </div>
          `)
          .join('');
      }
    };

    renderSections();
    window.addEventListener('cc:listings-changed', renderSections);

    // Home Search form redirects to pages/explore.html?q=...
    const homeSearchForm = document.getElementById('home-search-form');
    if (homeSearchForm) {
      homeSearchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = document.getElementById('home-search-input');
        const q = (input?.value || '').trim();
        if (q) window.CCStorage.addSearchHistory(q);
        window.location.href = `pages/explore.html${q ? '?q=' + encodeURIComponent(q) : ''}`;
      });
    }
  },

  /* ========================================================================
     B. EXPLORE / SEARCH PAGE
     ======================================================================== */
  initExplorePage() {
    const params = new URLSearchParams(window.location.search);
    const state = {
      query: params.get('q') || '',
      category: params.get('category') || 'all',
      department: params.get('department') || 'all',
      level: params.get('level') || 'all',
      maxPrice: params.get('maxPrice') || '',
      condition: params.get('condition') || 'all',
      verifiedOnly: params.get('verified') === 'true',
      sortBy: params.get('sort') || 'newest'
    };

    const searchInput = document.getElementById('explore-search-input');
    const resultsGrid = document.getElementById('explore-results-grid');
    const resultsCount = document.getElementById('explore-results-count');
    const historyWrap = document.getElementById('explore-history-chips');
    const suggestionsWrap = document.getElementById('explore-suggestion-chips');
    const sortSelect = document.getElementById('explore-sort-select');
    const deptSelect = document.getElementById('filter-department');
    const levelSelect = document.getElementById('filter-level');
    const priceInput = document.getElementById('filter-max-price');
    const conditionSelect = document.getElementById('filter-condition');
    const verifiedCheck = document.getElementById('filter-verified-only');

    // Populate departments & levels
    if (deptSelect) {
      deptSelect.innerHTML = `<option value="all">All Departments</option>` +
        window.CC_INITIAL_DATA.campus.departments
          .map((d) => `<option value="${window.CCUI.escapeHtml(d)}">${window.CCUI.escapeHtml(d)}</option>`)
          .join('');
      deptSelect.value = state.department;
    }

    if (levelSelect) {
      levelSelect.innerHTML = `<option value="all">All Levels (100L–500L)</option>` +
        window.CC_INITIAL_DATA.campus.levels
          .map((l) => `<option value="${window.CCUI.escapeHtml(l)}">${window.CCUI.escapeHtml(l)}</option>`)
          .join('');
      levelSelect.value = state.level;
    }

    if (searchInput) searchInput.value = state.query;
    if (sortSelect) sortSelect.value = state.sortBy;
    if (priceInput) priceInput.value = state.maxPrice;
    if (conditionSelect) conditionSelect.value = state.condition;
    if (verifiedCheck) verifiedCheck.checked = state.verifiedOnly;

    const renderSearchHistory = () => {
      if (!historyWrap) return;
      const history = window.CCStorage.getSearchHistory();
      const historyContainer = document.getElementById('explore-history-section');
      if (!history.length) {
        if (historyContainer) historyContainer.style.display = 'none';
        return;
      }
      if (historyContainer) historyContainer.style.display = 'block';
      historyWrap.innerHTML = history
        .map(
          (term) => `
          <button type="button" class="cc-chip js-quick-search-term" data-term="${window.CCUI.escapeHtml(term)}">
            <i class="bi bi-clock-history text-muted"></i>
            <span>${window.CCUI.escapeHtml(term)}</span>
          </button>
        `
        )
        .join('');
    };

    if (suggestionsWrap) {
      suggestionsWrap.innerHTML = window.CC_INITIAL_DATA.popularSearches
        .map(
          (term) => `
          <button type="button" class="cc-chip js-quick-search-term" data-term="${window.CCUI.escapeHtml(term)}">
            <i class="bi bi-search text-primary"></i>
            <span>${window.CCUI.escapeHtml(term)}</span>
          </button>
        `
        )
        .join('');
    }

    const updateCategoryChipsUI = () => {
      document.querySelectorAll('.js-explore-cat-chip').forEach((chip) => {
        chip.classList.toggle('active', chip.dataset.category === state.category);
      });
    };

    const runSearch = (withSkeleton = false) => {
      updateCategoryChipsUI();
      const allListings = window.CCStorage.getListings();
      const matches = window.CCSearch.filterAndSortListings(allListings, state);

      const renderMatches = () => {
        if (resultsCount) {
          resultsCount.textContent = `${matches.length} ${matches.length === 1 ? 'listing' : 'listings'} found at FULAFIA`;
        }

        if (!resultsGrid) return;

        if (matches.length === 0) {
          resultsGrid.innerHTML = `
            <div class="col-12">
              <div class="cc-empty-state">
                <div class="cc-empty-icon"><i class="bi bi-search"></i></div>
                <h3 class="h5 fw-bold mb-2">No matching listings found</h3>
                <p class="text-secondary small mb-3 mx-auto" style="max-width: 400px;">
                  We couldn't find any FULAFIA listings matching your current search or filter criteria. Try clearing some filters or searching a broader keyword.
                </p>
                <button type="button" class="cc-btn cc-btn-primary cc-btn-sm" id="js-reset-explore-btn">
                  <i class="bi bi-arrow-counterclockwise"></i>
                  <span>Reset All Filters</span>
                </button>
              </div>
            </div>
          `;
          return;
        }

        resultsGrid.innerHTML = matches
          .map(
            (item, idx) => `
            <div class="col-12 col-sm-6 col-lg-4 col-xl-3">
              ${window.CCListings.renderListingCard(item, { isLcp: idx === 0 })}
            </div>
          `
          )
          .join('');
      };

      if (withSkeleton && resultsGrid) {
        resultsGrid.innerHTML = window.CCUI.renderSkeletonCards(4);
        setTimeout(renderMatches, 180);
      } else {
        renderMatches();
      }
    };

    renderSearchHistory();
    runSearch(false);

    // Search input events
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.query = e.target.value;
        runSearch(false);
      });
    }

    const exploreForm = document.getElementById('explore-search-form');
    if (exploreForm) {
      exploreForm.addEventListener('submit', (e) => {
        e.preventDefault();
        state.query = searchInput?.value || '';
        if (state.query.trim()) {
          window.CCStorage.addSearchHistory(state.query.trim());
          renderSearchHistory();
        }
        runSearch(true);
      });
    }

    // Clear history button
    const clearHistBtn = document.getElementById('js-clear-search-history');
    if (clearHistBtn) {
      clearHistBtn.addEventListener('click', () => {
        window.CCStorage.clearSearchHistory();
        renderSearchHistory();
        window.CCUI.showToast('Search history cleared', 'info');
      });
    }

    // Quick search term clicks & reset clicks
    document.addEventListener('click', (e) => {
      const termBtn = e.target.closest('.js-quick-search-term');
      if (termBtn) {
        const term = termBtn.dataset.term || '';
        state.query = term;
        if (searchInput) searchInput.value = term;
        window.CCStorage.addSearchHistory(term);
        renderSearchHistory();
        runSearch(true);
      }

      const catChip = e.target.closest('.js-explore-cat-chip');
      if (catChip) {
        state.category = catChip.dataset.category || 'all';
        runSearch(true);
      }

      if (e.target.closest('#js-reset-explore-btn') || e.target.closest('#js-clear-filters-btn')) {
        state.query = '';
        state.category = 'all';
        state.department = 'all';
        state.level = 'all';
        state.maxPrice = '';
        state.condition = 'all';
        state.verifiedOnly = false;
        state.sortBy = 'newest';
        if (searchInput) searchInput.value = '';
        if (deptSelect) deptSelect.value = 'all';
        if (levelSelect) levelSelect.value = 'all';
        if (priceInput) priceInput.value = '';
        if (conditionSelect) conditionSelect.value = 'all';
        if (verifiedCheck) verifiedCheck.checked = false;
        if (sortSelect) sortSelect.value = 'newest';
        runSearch(true);
      }
    });

    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        state.sortBy = e.target.value;
        runSearch(false);
      });
    }

    const applyFiltersBtn = document.getElementById('js-apply-filters-btn');
    if (applyFiltersBtn) {
      applyFiltersBtn.addEventListener('click', () => {
        if (deptSelect) state.department = deptSelect.value;
        if (levelSelect) state.level = levelSelect.value;
        if (priceInput) state.maxPrice = priceInput.value;
        if (conditionSelect) state.condition = conditionSelect.value;
        if (verifiedCheck) state.verifiedOnly = verifiedCheck.checked;
        const filterDialog = document.getElementById('explore-filter-dialog');
        if (filterDialog && filterDialog.open) filterDialog.close();
        runSearch(true);
        window.CCUI.showToast('Filters applied', 'default');
      });
    }
  },

  /* ========================================================================
     C. CATEGORY PAGES (Skills, Services, Products, Marketplace)
     ======================================================================== */
  initCategoryPage(categoryId) {
    const catMeta = window.CCUI.getCategoryMeta(categoryId);
    const state = {
      query: '',
      category: categoryId,
      subcategory: 'All',
      department: 'all',
      level: 'all',
      condition: 'all',
      sortBy: 'newest'
    };

    const subcatContainer = document.getElementById('category-subcat-chips');
    const resultsGrid = document.getElementById('category-listings-grid');
    const countEl = document.getElementById('category-results-count');
    const searchInput = document.getElementById('category-search-input');
    const deptFilter = document.getElementById('category-dept-filter');
    const levelFilter = document.getElementById('category-level-filter');
    const conditionFilter = document.getElementById('category-condition-filter');
    const sortFilter = document.getElementById('category-sort-filter');

    if (subcatContainer && catMeta.subcategories) {
      subcatContainer.innerHTML = catMeta.subcategories
        .map(
          (sub) => `
          <button type="button" class="cc-chip js-subcat-chip ${sub === 'All' ? 'active' : ''}" data-subcat="${window.CCUI.escapeHtml(sub)}">
            ${window.CCUI.escapeHtml(sub)}
          </button>
        `
        )
        .join('');
    }

    if (deptFilter) {
      deptFilter.innerHTML = `<option value="all">All Departments</option>` +
        window.CC_INITIAL_DATA.campus.departments
          .map((d) => `<option value="${window.CCUI.escapeHtml(d)}">${window.CCUI.escapeHtml(d)}</option>`)
          .join('');
    }

    if (levelFilter) {
      levelFilter.innerHTML = `<option value="all">All Levels</option>` +
        window.CC_INITIAL_DATA.campus.levels
          .map((l) => `<option value="${window.CCUI.escapeHtml(l)}">${window.CCUI.escapeHtml(l)}</option>`)
          .join('');
    }

    const renderCategoryListings = () => {
      const allListings = window.CCStorage.getListings();
      const filtered = window.CCSearch.filterAndSortListings(allListings, state);

      if (countEl) {
        countEl.textContent = `${filtered.length} ${filtered.length === 1 ? 'listing' : 'listings'}`;
      }

      if (!resultsGrid) return;

      if (filtered.length === 0) {
        resultsGrid.innerHTML = `
          <div class="col-12">
            <div class="cc-empty-state">
              <div class="cc-empty-icon"><i class="bi ${catMeta.icon}"></i></div>
              <h3 class="h5 fw-bold mb-1">No ${window.CCUI.escapeHtml(catMeta.name)} listings match this filter</h3>
              <p class="small text-secondary mb-3">Try selecting "All" subcategories or resetting the department filter.</p>
              <button type="button" class="cc-btn cc-btn-outline cc-btn-sm" id="js-cat-reset">Reset Filters</button>
            </div>
          </div>
        `;
        return;
      }

      const useProviderCards = categoryId === 'services';

      resultsGrid.innerHTML = filtered
        .map((item, idx) => {
          if (useProviderCards) {
            return `<div class="col-12 col-md-6">${window.CCListings.renderProviderCard(item)}</div>`;
          }
          return `<div class="col-12 col-sm-6 col-lg-4 col-xl-3">${window.CCListings.renderListingCard(item, { isLcp: idx === 0 })}</div>`;
        })
        .join('');
    };

    renderCategoryListings();

    document.addEventListener('click', (e) => {
      const subBtn = e.target.closest('.js-subcat-chip');
      if (subBtn) {
        state.subcategory = subBtn.dataset.subcat || 'All';
        document.querySelectorAll('.js-subcat-chip').forEach((b) => b.classList.toggle('active', b === subBtn));
        renderCategoryListings();
      }

      if (e.target.closest('#js-cat-reset')) {
        state.query = '';
        state.subcategory = 'All';
        state.department = 'all';
        state.level = 'all';
        state.condition = 'all';
        if (searchInput) searchInput.value = '';
        if (deptFilter) deptFilter.value = 'all';
        if (levelFilter) levelFilter.value = 'all';
        if (conditionFilter) conditionFilter.value = 'all';
        document.querySelectorAll('.js-subcat-chip').forEach((b) => b.classList.toggle('active', b.dataset.subcat === 'All'));
        renderCategoryListings();
      }
    });

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.query = e.target.value;
        renderCategoryListings();
      });
    }
    if (deptFilter) {
      deptFilter.addEventListener('change', (e) => {
        state.department = e.target.value;
        renderCategoryListings();
      });
    }
    if (levelFilter) {
      levelFilter.addEventListener('change', (e) => {
        state.level = e.target.value;
        renderCategoryListings();
      });
    }
    if (conditionFilter) {
      conditionFilter.addEventListener('change', (e) => {
        state.condition = e.target.value;
        renderCategoryListings();
      });
    }
    if (sortFilter) {
      sortFilter.addEventListener('change', (e) => {
        state.sortBy = e.target.value;
        renderCategoryListings();
      });
    }
  },

  /* ========================================================================
     D. LISTING DETAILS PAGE
     ======================================================================== */
  initListingDetailsPage() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id') || 'lst-101';
    const container = document.getElementById('listing-details-root');
    const similarGrid = document.getElementById('similar-listings-grid');
    const mobileBar = document.getElementById('listing-mobile-cta-bar');

    let currentListing = null;
    let contactRevealed = false;

    const renderDetails = () => {
      const listing = window.CCStorage.getListingById(id) || window.CCStorage.getListings()[0];
      if (!listing || !container) return;
      currentListing = listing;

      document.title = `${listing.title} — CampusConnect FULAFIA`;
      const isSaved = window.CCStorage.isSaved(listing.id);
      const catMeta = window.CCUI.getCategoryMeta(listing.category);
      const priceDisplay = listing.priceLabel || window.CCUI.formatNaira(listing.price);
      const waLink = window.CCUI.getWhatsAppLink(listing);
      const phoneInfo = window.CCUI.formatNigerianPhone(listing.provider?.whatsapp);
      const images = listing.images && listing.images.length ? listing.images : ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80'];
      const isSold = listing.status === 'sold';

      container.innerHTML = `
        <div class="mb-3 d-flex align-items-center justify-content-between flex-wrap gap-2">
          <a href="explore.html" class="cc-btn cc-btn-outline cc-btn-sm">
            <i class="bi bi-arrow-left"></i>
            <span>Back to listings</span>
          </a>
          <div class="d-flex align-items-center gap-2">
            <button type="button" class="cc-btn cc-btn-outline cc-btn-sm js-save-toggle ${isSaved ? 'is-saved' : ''}" data-listing-id="${window.CCUI.escapeHtml(listing.id)}">
              <i class="bi ${isSaved ? 'bi-heart-fill text-danger' : 'bi-heart'}"></i>
              <span class="js-save-label">${isSaved ? 'Saved' : 'Save'}</span>
            </button>
            <button type="button" class="cc-btn cc-btn-outline cc-btn-sm" id="js-share-listing-btn">
              <i class="bi bi-share"></i>
              <span>Share</span>
            </button>
          </div>
        </div>

        <div class="row g-4">
          <!-- Image Gallery Column -->
          <div class="col-12 col-lg-7">
            <div class="bg-white border rounded-4 overflow-hidden shadow-xs">
              <div class="position-relative" style="aspect-ratio: 16/11; background: #F1F5F9;">
                <img
                  id="details-main-img"
                  src="${window.CCUI.escapeHtml(images[0])}"
                  alt="${window.CCUI.escapeHtml(listing.title)}"
                  fetchpriority="high"
                  width="800"
                  height="550"
                  style="width:100%;height:100%;object-fit:cover;"
                >
                <div class="cc-card-badges">
                  <span class="cc-pill-badge cc-pill-category">
                    <i class="bi ${catMeta.icon}"></i>
                    <span>${window.CCUI.escapeHtml(catMeta.name)}</span>
                  </span>
                  ${listing.condition ? `<span class="cc-pill-badge ${listing.condition.toLowerCase() === 'fairly used' ? 'cc-pill-fairly-used' : listing.condition.toLowerCase() === 'brand new' ? 'cc-pill-brand-new' : 'cc-pill-condition'}">${window.CCUI.escapeHtml(listing.condition)}</span>` : ''}
                  ${isSold ? `<span class="cc-pill-badge cc-pill-sold">SOLD</span>` : ''}
                </div>
              </div>

              ${images.length > 1 ? `
                <div class="p-3 d-flex gap-2 overflow-auto border-top">
                  ${images
                    .map(
                      (img, idx) => `
                    <button
                      type="button"
                      class="p-0 border rounded-3 overflow-hidden js-gallery-thumb ${idx === 0 ? 'border-primary border-2' : ''}"
                      data-src="${window.CCUI.escapeHtml(img)}"
                      style="width: 76px; height: 56px; flex-shrink: 0;"
                      aria-label="View image ${idx + 1}"
                    >
                      <img src="${window.CCUI.escapeHtml(img)}" alt="Thumbnail ${idx + 1}" width="76" height="56" style="width:100%;height:100%;object-fit:cover;">
                    </button>
                  `
                    )
                    .join('')}
                </div>
              ` : ''}
            </div>

            <!-- Description Card -->
            <div class="bg-white border rounded-4 p-3 p-sm-4 mt-3">
              <h2 class="h6 fw-bold mb-2">About this ${window.CCUI.escapeHtml(catMeta.name.toLowerCase())} listing</h2>
              <p class="text-secondary mb-3" style="white-space: pre-line; line-height: 1.65;">${window.CCUI.escapeHtml(listing.description)}</p>

              <div class="row g-2 pt-3 border-top small">
                <div class="col-6 col-sm-4">
                  <span class="text-muted d-block">Campus Location</span>
                  <span class="fw-semibold text-dark"><i class="bi bi-geo-alt-fill text-primary me-1"></i>${window.CCUI.escapeHtml(listing.location)}</span>
                </div>
                <div class="col-6 col-sm-4">
                  <span class="text-muted d-block">Availability / Turnaround</span>
                  <span class="fw-semibold text-dark">${window.CCUI.escapeHtml(listing.availability || listing.turnaround || 'Available now')}</span>
                </div>
                <div class="col-6 col-sm-4">
                  <span class="text-muted d-block">Posted</span>
                  <span class="fw-semibold text-dark">${window.CCUI.escapeHtml(listing.postedAgo || 'Recently')}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Summary & Provider Profile Column -->
          <div class="col-12 col-lg-5">
            <div class="bg-white border rounded-4 p-3 p-sm-4 mb-3">
              <div class="d-flex align-items-center justify-content-between gap-2 mb-2">
                <span class="badge rounded-pill text-bg-light border text-secondary">${window.CCUI.escapeHtml(listing.subcategory || catMeta.name)}</span>
                <span class="small text-muted"><i class="bi bi-eye me-1"></i>${listing.views || 120} views</span>
              </div>

              <h1 class="h4 fw-bold mb-2">${window.CCUI.escapeHtml(listing.title)}</h1>

              <div class="d-flex align-items-baseline gap-2 mb-3">
                <span class="h3 fw-bolder text-naira mb-0" style="color: var(--cc-primary);">${window.CCUI.escapeHtml(priceDisplay)}</span>
                ${listing.pricingType ? `<span class="small text-muted">(${window.CCUI.escapeHtml(listing.pricingType)})</span>` : ''}
              </div>

              <div class="d-grid gap-2">
                <!-- Primary CTA: Lite In-App Chat / Make an Offer -->
                <button
                  type="button"
                  id="js-open-quick-chat"
                  class="cc-btn cc-btn-primary py-3 fs-6 ${isSold ? 'disabled opacity-50' : ''}"
                  ${isSold ? 'disabled' : ''}
                >
                  <i class="bi bi-chat-dots-fill fs-5"></i>
                  <span>${isSold ? 'Item Marked as Sold' : 'Start Chat / Make an Offer'}</span>
                </button>

                <!-- Secondary Row: WhatsApp + Show Contact (Jiji-style) -->
                <div class="row g-2">
                  <div class="col-6">
                    <a
                      href="${waLink}"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="cc-btn cc-btn-whatsapp w-100 ${isSold ? 'disabled opacity-50' : ''}"
                    >
                      <i class="bi bi-whatsapp"></i>
                      <span>WhatsApp</span>
                    </a>
                  </div>
                  <div class="col-6">
                    <button
                      type="button"
                      id="js-show-contact-btn"
                      class="cc-btn cc-btn-outline w-100"
                    >
                      <i class="bi bi-telephone-fill text-primary"></i>
                      <span>${contactRevealed ? 'Hide Contact' : 'Show Contact'}</span>
                    </button>
                  </div>
                </div>

                <!-- Click-to-Reveal Phone Number Box -->
                <div id="details-contact-reveal" class="cc-contact-reveal-box" style="display: ${contactRevealed ? 'flex' : 'none'};">
                  <div>
                    <span class="d-block text-muted" style="font-size: 0.72rem;">Seller Phone Number</span>
                    <span class="fw-bold text-dark fs-6 font-monospace">${window.CCUI.escapeHtml(phoneInfo.display)}</span>
                  </div>
                  <div class="d-flex align-items-center gap-2">
                    <a href="tel:${window.CCUI.escapeHtml(phoneInfo.telHref)}" class="cc-btn cc-btn-primary cc-btn-sm">
                      <i class="bi bi-telephone-outbound-fill"></i>
                      <span>Call</span>
                    </a>
                    <button type="button" class="cc-btn cc-btn-outline cc-btn-sm js-copy-phone-btn" data-phone="${window.CCUI.escapeHtml(phoneInfo.local)}">
                      <i class="bi bi-clipboard"></i>
                      <span>Copy</span>
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  class="cc-btn cc-btn-outline cc-btn-sm js-toggle-sold-btn mt-1"
                  data-listing-id="${window.CCUI.escapeHtml(listing.id)}"
                >
                  <i class="bi ${isSold ? 'bi-arrow-counterclockwise' : 'bi-check2-circle'}"></i>
                  <span>${isSold ? 'Mark as Available Again' : 'Mark Listing as Sold'}</span>
                </button>
              </div>

              <div class="mt-3 p-3 rounded-3" style="background: var(--cc-surface-subtle);">
                <div class="d-flex align-items-start gap-2 small text-secondary">
                  <i class="bi bi-shield-check text-primary fs-6 mt-1"></i>
                  <div>
                    <strong class="text-dark d-block">FULAFIA Campus Safety Tip</strong>
                    Meet in open, well-lit campus locations like your Faculty quadrangle, Permanent Site library walkway, or Take-off Site gate. Inspect items physically before paying.
                  </div>
                </div>
              </div>
            </div>

            <!-- Seller / Provider Card -->
            <div class="bg-white border rounded-4 p-3 p-sm-4">
              <span class="text-uppercase text-muted fw-bold d-block mb-2" style="font-size: 0.7rem; letter-spacing: 0.05em;">
                Student Provider / Seller
              </span>

              <div class="d-flex align-items-center gap-3 mb-3">
                <img
                  src="${window.CCUI.escapeHtml(listing.provider?.avatar)}"
                  alt="${window.CCUI.escapeHtml(listing.provider?.name)}"
                  class="cc-avatar-md"
                  width="56"
                  height="56"
                >
                <div>
                  <div class="d-flex align-items-center gap-2 flex-wrap">
                    <h3 class="h6 fw-bold mb-0">${window.CCUI.escapeHtml(listing.provider?.name)}</h3>
                    ${listing.provider?.verified
                      ? `<span class="cc-status-badge cc-status-verified"><i class="bi bi-patch-check-fill"></i> Verified</span>`
                      : `<span class="cc-status-badge cc-status-unverified">Unverified</span>`
                    }
                  </div>
                  <div class="small text-secondary mt-1">
                    ${window.CCUI.escapeHtml(listing.provider?.department)} • ${window.CCUI.escapeHtml(listing.provider?.level)}
                  </div>
                  <div class="small text-muted">
                    <i class="bi bi-star-fill text-warning"></i> ${listing.provider?.rating || '4.9'} rating • FULAFIA
                  </div>
                </div>
              </div>

              <div class="d-flex gap-2">
                <a href="profile.html" class="cc-btn cc-btn-soft cc-btn-sm flex-grow-1">
                  <i class="bi bi-person-badge"></i>
                  <span>View Student Profile</span>
                </a>
                <button type="button" class="cc-btn cc-btn-outline cc-btn-sm text-danger" id="js-open-report-dialog">
                  <i class="bi bi-flag"></i>
                  <span>Report</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      `;

      // Update Sticky Mobile CTA Bar (Clean 3-option access on mobile)
      if (mobileBar) {
        mobileBar.innerHTML = `
          <button type="button" class="cc-btn cc-btn-primary flex-grow-1 js-mobile-open-chat" ${isSold ? 'disabled' : ''}>
            <i class="bi bi-chat-dots-fill"></i>
            <span>Chat / Offer</span>
          </button>
          <a href="${waLink}" target="_blank" rel="noopener noreferrer" class="cc-icon-btn" style="background:var(--cc-whatsapp);color:#fff;border-color:var(--cc-whatsapp);" aria-label="Chat on WhatsApp" title="WhatsApp">
            <i class="bi bi-whatsapp"></i>
          </a>
          <a href="tel:${window.CCUI.escapeHtml(phoneInfo.telHref)}" class="cc-icon-btn" aria-label="Call seller" title="Call ${window.CCUI.escapeHtml(phoneInfo.display)}">
            <i class="bi bi-telephone-fill text-primary"></i>
          </a>
          <button type="button" class="cc-icon-btn js-save-toggle ${isSaved ? 'is-saved' : ''}" data-listing-id="${window.CCUI.escapeHtml(listing.id)}" aria-label="Save listing">
            <i class="bi ${isSaved ? 'bi-heart-fill' : 'bi-heart'}"></i>
          </button>
        `;
      }

      // Render Similar Listings
      if (similarGrid) {
        const similar = window.CCStorage.getListings()
          .filter((l) => l.category === listing.category && l.id !== listing.id)
          .slice(0, 4);
        similarGrid.innerHTML = similar
          .map((item) => `<div class="col-12 col-sm-6 col-lg-3">${window.CCListings.renderListingCard(item)}</div>`)
          .join('');
      }
    };

    renderDetails();
    window.addEventListener('cc:listings-changed', renderDetails);

    // Gallery thumbnail switcher, Share button, and Report modal
    document.addEventListener('click', (e) => {
      const thumb = e.target.closest('.js-gallery-thumb');
      if (thumb) {
        const mainImg = document.getElementById('details-main-img');
        if (mainImg && thumb.dataset.src) {
          mainImg.src = thumb.dataset.src;
          document.querySelectorAll('.js-gallery-thumb').forEach((t) => t.classList.remove('border-primary', 'border-2'));
          thumb.classList.add('border-primary', 'border-2');
        }
      }

      if (e.target.closest('#js-share-listing-btn')) {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(window.location.href).catch(() => {});
        }
        window.CCUI.showToast('Listing link copied to clipboard!', 'default');
      }

      if (e.target.closest('#js-open-report-dialog')) {
        const reportDialog = document.getElementById('report-listing-dialog');
        if (reportDialog && typeof reportDialog.showModal === 'function') {
          reportDialog.showModal();
        }
      }

      // Show / Hide Contact (Jiji-style click-to-reveal)
      if (e.target.closest('#js-show-contact-btn')) {
        contactRevealed = !contactRevealed;
        const box = document.getElementById('details-contact-reveal');
        const btn = document.getElementById('js-show-contact-btn');
        if (box) box.style.display = contactRevealed ? 'flex' : 'none';
        if (btn) {
          btn.innerHTML = `<i class="bi bi-telephone-fill text-primary"></i><span>${contactRevealed ? 'Hide Contact' : 'Show Contact'}</span>`;
        }
        if (contactRevealed) {
          window.CCUI.showToast('Seller phone number revealed', 'info');
        }
      }

      // Copy Phone Number
      const copyBtn = e.target.closest('.js-copy-phone-btn');
      if (copyBtn && copyBtn.dataset.phone) {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(copyBtn.dataset.phone).catch(() => {});
        }
        window.CCUI.showToast(`Copied ${copyBtn.dataset.phone} to clipboard!`, 'default');
      }

      // Open Quick In-App Chat / Make an Offer Dialog
      if (e.target.closest('#js-open-quick-chat') || e.target.closest('.js-mobile-open-chat')) {
        const chatDialog = document.getElementById('quick-chat-dialog');
        const titleEl = document.getElementById('quick-chat-title');
        const offerGroup = document.getElementById('quick-chat-offer-group');
        if (currentListing && titleEl) {
          titleEl.textContent = `Message ${currentListing.provider?.name || 'Seller'}`;
        }
        if (offerGroup && currentListing) {
          offerGroup.style.display = currentListing.category === 'food' ? 'none' : 'block';
        }
        if (chatDialog && typeof chatDialog.showModal === 'function') {
          chatDialog.showModal();
        }
      }

      // Quick Chat Prompt Chips
      const chipBtn = e.target.closest('.js-quick-chat-chip');
      if (chipBtn && chipBtn.dataset.msg) {
        const msgInput = document.getElementById('quick-chat-text');
        if (msgInput) {
          msgInput.value = chipBtn.dataset.msg;
          msgInput.focus();
        }
      }
    });

    const quickChatForm = document.getElementById('quick-chat-form');
    if (quickChatForm) {
      quickChatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!currentListing) return;
        const text = document.getElementById('quick-chat-text')?.value.trim();
        const offerVal = document.getElementById('quick-chat-offer')?.value;
        if (!text) return;

        const conv = window.CCStorage.sendListingMessage({
          listing: currentListing,
          text,
          offerAmount: offerVal ? Number(offerVal) : null
        });

        const chatDialog = document.getElementById('quick-chat-dialog');
        if (chatDialog && chatDialog.open) chatDialog.close();
        quickChatForm.reset();

        window.CCUI.showToast('Message sent! Seller notified via email & app inbox.', 'default');
        setTimeout(() => {
          window.location.href = `messages.html?conv=${encodeURIComponent(conv.id)}`;
        }, 700);
      });
    }

    const reportForm = document.getElementById('report-listing-form');
    if (reportForm) {
      reportForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const reportDialog = document.getElementById('report-listing-dialog');
        if (reportDialog && reportDialog.open) reportDialog.close();
        reportForm.reset();
        window.CCUI.showToast('Report submitted to CampusConnect FULAFIA admins.', 'info');
      });
    }
  },

  /* ========================================================================
     E. CREATE LISTING PAGE
     ======================================================================== */
  initCreateListingPage() {
    const typeCards = document.querySelectorAll('.js-listing-type-card');
    const categoryInput = document.getElementById('create-category-input');
    const subcatSelect = document.getElementById('create-subcategory');
    const conditionGroup = document.getElementById('create-condition-group');
    const priceLabel = document.getElementById('create-price-label');
    const titleInput = document.getElementById('create-title');
    const imageInput = document.getElementById('create-image-input');
    const previewContainer = document.getElementById('create-image-previews');
    const form = document.getElementById('create-listing-form');

    let uploadedImages = [];

    const sampleCategoryPhotos = {
      services: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=900&q=80',
      marketplace: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80',
      food: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80'
    };

    const setListingType = (catId) => {
      if (categoryInput) categoryInput.value = catId;
      typeCards.forEach((card) => {
        const isMatch = card.dataset.category === catId;
        card.classList.toggle('border-primary', isMatch);
        card.classList.toggle('bg-primary-subtle', isMatch);
        card.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
      });

      const catMeta = window.CCUI.getCategoryMeta(catId);
      if (subcatSelect && catMeta.subcategories) {
        const subs = catMeta.subcategories.filter((s) => s !== 'All');
        subcatSelect.innerHTML = subs
          .map((s) => `<option value="${window.CCUI.escapeHtml(s)}">${window.CCUI.escapeHtml(s)}</option>`)
          .join('');
      }

      if (conditionGroup) {
        conditionGroup.style.display = catId === 'marketplace' ? 'block' : 'none';
      }

      if (priceLabel) {
        if (catId === 'services') {
          priceLabel.textContent = 'Starting Rate in Naira (₦) — Optional';
        } else {
          priceLabel.textContent = 'Price in Naira (₦)';
        }
      }

      if (titleInput) {
        const placeholders = {
          services: 'e.g., UI/UX Designer, Executive Campus Barber, or Knotless Braids',
          marketplace: 'e.g., HP EliteBook Core i5 Laptop or Heavyweight Streetwear Tee',
          food: 'e.g., Oven Fresh Beef Meatpies, Small Chops Box, or Greek Yogurt Parfait'
        };
        titleInput.placeholder = placeholders[catId] || '';
      }
    };

    typeCards.forEach((card) => {
      card.addEventListener('click', () => setListingType(card.dataset.category));
    });

    setListingType('services');

    const renderPreviews = () => {
      if (!previewContainer) return;
      if (!uploadedImages.length) {
        previewContainer.innerHTML = '';
        return;
      }
      previewContainer.innerHTML = uploadedImages
        .map(
          (src, idx) => `
          <div class="position-relative border rounded-3 overflow-hidden" style="width: 96px; height: 74px;">
            <img src="${src}" alt="Upload preview ${idx + 1}" style="width:100%;height:100%;object-fit:cover;">
            <button type="button" class="btn btn-sm btn-danger position-absolute top-0 end-0 p-0 js-remove-preview" data-idx="${idx}" style="width:22px;height:22px;line-height:1;" aria-label="Remove photo">
              &times;
            </button>
          </div>
        `
        )
        .join('');
    };

    if (imageInput) {
      imageInput.addEventListener('change', (e) => {
        const files = Array.from(e.target.files || []).slice(0, 4);
        files.forEach((file) => {
          const reader = new FileReader();
          reader.onload = (ev) => {
            if (ev.target?.result && uploadedImages.length < 4) {
              uploadedImages.push(String(ev.target.result));
              renderPreviews();
            }
          };
          reader.readAsDataURL(file);
        });
      });
    }

    document.addEventListener('click', (e) => {
      const remBtn = e.target.closest('.js-remove-preview');
      if (remBtn) {
        const idx = Number(remBtn.dataset.idx);
        uploadedImages.splice(idx, 1);
        renderPreviews();
      }
    });

    // Pre-fill user WhatsApp number & populate campus locations select
    const waInput = document.getElementById('create-whatsapp');
    const locSelect = document.getElementById('create-location');
    const user = window.CCStorage.getUser();
    if (waInput && user?.whatsapp) {
      waInput.value = user.whatsapp;
    }
    if (locSelect && window.CC_INITIAL_DATA?.campus?.locations) {
      locSelect.innerHTML = window.CC_INITIAL_DATA.campus.locations
        .map((loc) => `<option value="${window.CCUI.escapeHtml(loc)}">${window.CCUI.escapeHtml(loc)}</option>`)
        .join('');
      if (user?.campusLocation && window.CC_INITIAL_DATA.campus.locations.includes(user.campusLocation)) {
        locSelect.value = user.campusLocation;
      }
    }

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!form.checkValidity()) {
          form.reportValidity();
          return;
        }

        const catId = categoryInput?.value || 'services';
        const title = document.getElementById('create-title')?.value.trim();
        const subcategory = subcatSelect?.value || 'All';
        const priceVal = document.getElementById('create-price')?.value;
        const priceNum = priceVal ? Number(priceVal) : 0;
        const condition = catId === 'marketplace'
          ? document.getElementById('create-condition')?.value || 'Fairly Used'
          : null;
        const location = document.getElementById('create-location')?.value.trim() || 'Permanent Site (Gandare)';
        const availability = 'Discuss details on WhatsApp';
        const description = document.getElementById('create-description')?.value.trim();
        const whatsapp = (waInput?.value || user.whatsapp || '2348091234501').replace(/\D/g, '');

        const newListing = {
          id: 'lst-' + Date.now(),
          title,
          category: catId,
          subcategory,
          price: priceNum,
          priceLabel: priceNum > 0 ? window.CCUI.formatNaira(priceNum) : 'Contact for price',
          pricingType: catId === 'marketplace' ? 'Slightly negotiable' : 'Student rate',
          condition,
          featured: true,
          isPopular: true,
          status: 'active',
          createdAt: new Date().toISOString(),
          postedAgo: 'Just now',
          location,
          views: 1,
          savedCount: 0,
          availability,
          turnaround: availability,
          images: uploadedImages.length ? uploadedImages : [sampleCategoryPhotos[catId]],
          description,
          provider: {
            id: user.id || 'usr-current',
            name: user.fullName || 'Tunde Adeyemi',
            department: user.department || 'Computer Science',
            level: user.level || '400 Level',
            verified: user.verificationStatus === 'verified',
            avatar: user.avatar,
            whatsapp,
            rating: 5.0,
            reviewsCount: 1
          }
        };

        window.CCStorage.addListing(newListing);
        window.CCUI.showToast('Listing published to CampusConnect FULAFIA!', 'default');

        setTimeout(() => {
          window.location.href = `listing-details.html?id=${encodeURIComponent(newListing.id)}`;
        }, 700);
      });
    }
  },

  /* ========================================================================
     F. SAVED LISTINGS PAGE
     ======================================================================== */
  initSavedPage() {
    const grid = document.getElementById('saved-listings-grid');
    const countEl = document.getElementById('saved-count-label');
    const clearBtn = document.getElementById('js-clear-saved-btn');
    let activeCat = 'all';

    const renderSaved = () => {
      const savedIds = window.CCStorage.getSavedIds();
      const allListings = window.CCStorage.getListings();
      let savedListings = savedIds
        .map((id) => allListings.find((l) => l.id === id))
        .filter(Boolean);

      if (activeCat !== 'all') {
        savedListings = savedListings.filter((l) => l.category === activeCat);
      }

      if (countEl) {
        countEl.textContent = `${savedListings.length} saved ${savedListings.length === 1 ? 'item' : 'items'}`;
      }

      if (clearBtn) {
        clearBtn.style.display = savedIds.length > 0 ? 'inline-flex' : 'none';
      }

      if (!grid) return;

      if (savedListings.length === 0) {
        grid.innerHTML = `
          <div class="col-12">
            <div class="cc-empty-state">
              <div class="cc-empty-icon"><i class="bi bi-heart"></i></div>
              <h2 class="h5 fw-bold mb-2">No saved listings yet</h2>
              <p class="small text-secondary mb-3 mx-auto" style="max-width: 380px;">
                Tap the heart icon on any skill, service, student product, or marketplace item around FULAFIA to bookmark it here for quick WhatsApp contact.
              </p>
              <a href="explore.html" class="cc-btn cc-btn-primary cc-btn-sm">
                <i class="bi bi-compass"></i>
                <span>Explore FULAFIA Listings</span>
              </a>
            </div>
          </div>
        `;
        return;
      }

      grid.innerHTML = savedListings
        .map((item) => `<div class="col-12 col-sm-6 col-lg-4 col-xl-3">${window.CCListings.renderListingCard(item)}</div>`)
        .join('');
    };

    renderSaved();
    window.addEventListener('cc:saved-updated', renderSaved);

    document.addEventListener('click', (e) => {
      const chip = e.target.closest('.js-saved-cat-chip');
      if (chip) {
        activeCat = chip.dataset.category || 'all';
        document.querySelectorAll('.js-saved-cat-chip').forEach((c) => c.classList.toggle('active', c === chip));
        renderSaved();
      }
    });

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        localStorage.setItem(CC_STORAGE_KEYS.SAVED_IDS, JSON.stringify([]));
        window.dispatchEvent(new CustomEvent('cc:saved-updated'));
        window.CCUI.showToast('Cleared all saved listings', 'info');
      });
    }
  },

  /* ========================================================================
     G. STUDENT PROFILE PAGE
     ======================================================================== */
  initProfilePage() {
    const renderProfile = () => {
      const user = window.CCStorage.getUser();
      const allListings = window.CCStorage.getListings();
      const myListings = allListings.filter((l) => l.provider?.id === 'usr-current' || l.provider?.name === user.fullName);

      const headerEl = document.getElementById('profile-header-card');
      const skillsEl = document.getElementById('profile-skills-tags');
      const listingsEl = document.getElementById('profile-active-listings');
      const countEl = document.getElementById('profile-listings-count');

      let badgeHtml = `<span class="cc-status-badge cc-status-verified"><i class="bi bi-patch-check-fill"></i> Verified FULAFIA Student</span>`;
      if (user.verificationStatus === 'pending') {
        badgeHtml = `<a href="verification.html" class="cc-status-badge cc-status-pending"><i class="bi bi-hourglass-split"></i> Verification Pending (Reviewing)</a>`;
      } else if (user.verificationStatus === 'unverified') {
        badgeHtml = `<a href="verification.html" class="cc-status-badge cc-status-unverified"><i class="bi bi-shield-exclamation"></i> Not Verified — Tap to Verify ID</a>`;
      }

      if (headerEl) {
        headerEl.innerHTML = `
          <div class="d-flex flex-column flex-sm-row align-items-start align-items-sm-center justify-content-between gap-3 mb-3">
            <div class="d-flex align-items-center gap-3">
              <img
                src="${window.CCUI.escapeHtml(user.avatar)}"
                alt="${window.CCUI.escapeHtml(user.fullName)}"
                width="78"
                height="78"
                fetchpriority="high"
                style="width:78px;height:78px;border-radius:22px;object-fit:cover;border:3px solid var(--cc-primary-soft);"
              >
              <div>
                <div class="d-flex align-items-center flex-wrap gap-2 mb-1">
                  <h1 class="h4 fw-bold mb-0">${window.CCUI.escapeHtml(user.fullName)}</h1>
                  ${badgeHtml}
                </div>
                <div class="text-secondary fw-medium small">
                  ${window.CCUI.escapeHtml(user.department)} • ${window.CCUI.escapeHtml(user.level)}
                </div>
                <div class="text-muted small mt-1">
                  <i class="bi bi-geo-alt-fill text-primary"></i> ${window.CCUI.escapeHtml(user.campusLocation)} • Matric: <span class="fw-semibold">${window.CCUI.escapeHtml(user.matricNumber)}</span>
                </div>
              </div>
            </div>

            <div class="d-flex flex-wrap gap-2 w-100 w-sm-auto justify-content-sm-end">
              <a href="settings.html" class="cc-btn cc-btn-outline cc-btn-sm">
                <i class="bi bi-sliders"></i>
                <span>Edit Profile</span>
              </a>
              <a href="verification.html" class="cc-btn cc-btn-soft cc-btn-sm">
                <i class="bi bi-person-vcard"></i>
                <span>ID Verification</span>
              </a>
            </div>
          </div>

          <p class="text-secondary mb-3">${window.CCUI.escapeHtml(user.bio)}</p>

          <div class="row g-2 pt-3 border-top text-center">
            <div class="col-4">
              <span class="h6 fw-bold d-block mb-0">${myListings.length}</span>
              <span class="small text-muted">Listings</span>
            </div>
            <div class="col-4 border-start border-end">
              <span class="h6 fw-bold d-block mb-0">4.9 <i class="bi bi-star-fill text-warning small"></i></span>
              <span class="small text-muted">Student Rating</span>
            </div>
            <div class="col-4">
              <span class="h6 fw-bold d-block mb-0">${window.CCUI.escapeHtml(user.responseRate || '98%')}</span>
              <span class="small text-muted">WhatsApp Reply</span>
            </div>
          </div>
        `;
      }

      if (skillsEl && user.skillsOffered) {
        skillsEl.innerHTML = user.skillsOffered
          .map((skill) => `<span class="cc-chip">${window.CCUI.escapeHtml(skill)}</span>`)
          .join('');
      }

      if (countEl) {
        countEl.textContent = `${myListings.length} listings`;
      }

      if (listingsEl) {
        if (!myListings.length) {
          listingsEl.innerHTML = `
            <div class="col-12">
              <div class="cc-empty-state">
                <h3 class="h6 fw-bold">You haven't posted any listings yet</h3>
                <a href="create-listing.html" class="cc-btn cc-btn-primary cc-btn-sm mt-2">Create Your First Listing</a>
              </div>
            </div>
          `;
        } else {
          listingsEl.innerHTML = myListings
            .map(
              (item) => `
              <div class="col-12 col-sm-6 col-lg-4">
                ${window.CCListings.renderListingCard(item, { showOwnerControls: true })}
              </div>
            `
            )
            .join('');
        }
      }
    };

    renderProfile();
    window.addEventListener('cc:listings-changed', renderProfile);
  },

  /* ========================================================================
     G2. PROFILE SETTINGS PAGE
     ======================================================================== */
  initSettingsPage() {
    const user = window.CCStorage.getUser();
    const form = document.getElementById('profile-settings-form');
    if (!form) return;

    const setVal = (id, val) => {
      const el = document.getElementById(id);
      if (el && val !== undefined) el.value = val;
    };

    setVal('settings-fullname', user.fullName);
    setVal('settings-email', user.email);
    setVal('settings-department', user.department);
    setVal('settings-level', user.level);
    setVal('settings-location', user.campusLocation);
    setVal('settings-whatsapp', user.whatsapp);
    setVal('settings-bio', user.bio);
    setVal('settings-skills', (user.skillsOffered || []).join(', '));

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const skillsRaw = document.getElementById('settings-skills')?.value || '';
      const skillsOffered = skillsRaw
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

      window.CCStorage.updateUser({
        fullName: document.getElementById('settings-fullname')?.value.trim() || user.fullName,
        email: document.getElementById('settings-email')?.value.trim() || user.email,
        department: document.getElementById('settings-department')?.value || user.department,
        level: document.getElementById('settings-level')?.value || user.level,
        campusLocation: document.getElementById('settings-location')?.value || user.campusLocation,
        whatsapp: document.getElementById('settings-whatsapp')?.value.trim() || user.whatsapp,
        bio: document.getElementById('settings-bio')?.value.trim() || user.bio,
        skillsOffered
      });

      window.CCUI.showToast('Profile settings saved!', 'default');
      setTimeout(() => {
        window.location.href = 'profile.html';
      }, 650);
    });

    const resetBtn = document.getElementById('js-reset-demo-data');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        window.CCStorage.resetDemoData();
        window.CCUI.showToast('Prototype demo data restored to default!', 'info');
        setTimeout(() => window.location.reload(), 600);
      });
    }
  },

  /* ========================================================================
     H. AUTHENTICATION & VERIFICATION SCREENS
     ======================================================================== */
  initAuthPage(page) {
    if (page === 'login') {
      const loginForm = document.getElementById('auth-login-form');
      if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
          e.preventDefault();
          if (!loginForm.checkValidity()) {
            loginForm.reportValidity();
            return;
          }
          window.CCUI.showToast('Signed in to CampusConnect FULAFIA!', 'default');
          setTimeout(() => {
            window.location.href = '../index.html';
          }, 600);
        });
      }
    }

    if (page === 'register') {
      const regForm = document.getElementById('auth-register-form');
      const setupDialog = document.getElementById('profile-setup-dialog');
      const setupForm = document.getElementById('profile-setup-form');

      if (regForm) {
        regForm.addEventListener('submit', (e) => {
          e.preventDefault();
          if (!regForm.checkValidity()) {
            regForm.reportValidity();
            return;
          }

          const fullName = document.getElementById('reg-fullname')?.value.trim();
          const email = document.getElementById('reg-email')?.value.trim();
          const department = document.getElementById('reg-department')?.value;
          const level = document.getElementById('reg-level')?.value;
          const matricNumber = document.getElementById('reg-matric')?.value.trim();

          window.CCStorage.updateUser({
            fullName,
            email,
            department,
            level,
            matricNumber,
            verificationStatus: 'unverified'
          });

          window.CCUI.showToast('Account created! Complete your quick profile setup.', 'default');
          if (setupDialog && typeof setupDialog.showModal === 'function') {
            setupDialog.showModal();
          } else {
            window.location.href = 'verification.html';
          }
        });
      }

      if (setupForm) {
        setupForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const whatsapp = document.getElementById('setup-whatsapp')?.value.trim();
          const campusLocation = document.getElementById('setup-location')?.value;
          const bio = document.getElementById('setup-bio')?.value.trim();

          window.CCStorage.updateUser({
            whatsapp: whatsapp || '2348091234501',
            campusLocation: campusLocation || 'Permanent Site (Gandare)',
            bio: bio || 'FULAFIA student on CampusConnect.'
          });

          if (setupDialog && setupDialog.open) setupDialog.close();
          window.CCUI.showToast('Profile setup complete! Redirecting to ID Verification...', 'default');
          setTimeout(() => {
            window.location.href = 'verification.html';
          }, 650);
        });
      }
    }
  },

  initVerificationPage() {
    const user = window.CCStorage.getUser();
    const stateBanner = document.getElementById('verification-status-banner');
    const stateButtons = document.querySelectorAll('.js-sim-verify-state');
    const idFileInput = document.getElementById('verify-id-upload');
    const idPreviewWrap = document.getElementById('verify-id-preview');
    const verifyForm = document.getElementById('student-verification-form');

    const renderVerificationState = (status) => {
      window.CCStorage.updateUser({ verificationStatus: status });

      stateButtons.forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.state === status);
      });

      if (!stateBanner) return;

      if (status === 'verified') {
        stateBanner.innerHTML = `
          <div class="p-4 rounded-4 border" style="background: #F0FDF4; border-color: #BBF7D0 !important;">
            <div class="d-flex align-items-start gap-3">
              <div class="notif-icon-wrap notif-icon-emerald"><i class="bi bi-patch-check-fill"></i></div>
              <div>
                <span class="cc-status-badge cc-status-verified mb-2"><i class="bi bi-patch-check-fill"></i> Verified Student</span>
                <h2 class="h5 fw-bold mb-1">Your FULAFIA student identity is verified</h2>
                <p class="small text-secondary mb-0">
                  Your profile and listings display the official blue Student Verification badge. Fellow students can transact with you with higher confidence.
                </p>
              </div>
            </div>
          </div>
        `;
      } else if (status === 'pending') {
        stateBanner.innerHTML = `
          <div class="p-4 rounded-4 border" style="background: #FFFBEB; border-color: #FDE68A !important;">
            <div class="d-flex align-items-start gap-3">
              <div class="notif-icon-wrap notif-icon-amber"><i class="bi bi-hourglass-split"></i></div>
              <div>
                <span class="cc-status-badge cc-status-pending mb-2"><i class="bi bi-clock-history"></i> Verification Pending</span>
                <h2 class="h5 fw-bold mb-1">We are reviewing your FULAFIA Student ID</h2>
                <p class="small text-secondary mb-0">
                  Your submission is currently in the queue. Verification is reviewed manually by the CampusConnect FULAFIA team and takes <strong>up to 24 hours</strong>.
                </p>
              </div>
            </div>
          </div>
        `;
      } else {
        stateBanner.innerHTML = `
          <div class="p-4 rounded-4 border bg-white">
            <div class="d-flex align-items-start gap-3">
              <div class="notif-icon-wrap notif-icon-indigo"><i class="bi bi-person-vcard"></i></div>
              <div>
                <span class="cc-status-badge cc-status-unverified mb-2">Not Verified</span>
                <h2 class="h5 fw-bold mb-1">Verify your FULAFIA Student ID</h2>
                <p class="small text-secondary mb-0">
                  Upload a clear photo of your FULAFIA Student ID Card, Library Card, or current session Course Registration Form. Verification is reviewed by the CampusConnect team and may take up to 24 hours.
                </p>
              </div>
            </div>
          </div>
        `;
      }
    };

    renderVerificationState(user.verificationStatus || 'verified');

    stateButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextState = btn.dataset.state;
        renderVerificationState(nextState);
        window.CCUI.showToast(`Switched preview to "${nextState.toUpperCase()}" state`, 'info');
      });
    });

    if (idFileInput && idPreviewWrap) {
      idFileInput.addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
          idPreviewWrap.innerHTML = `
            <div class="mt-3 p-2 border rounded-3 bg-light d-inline-block">
              <img src="${ev.target.result}" alt="Student ID Preview" style="max-height: 160px; border-radius: 8px;">
              <span class="d-block small text-success fw-semibold mt-1"><i class="bi bi-check-circle-fill"></i> ${window.CCUI.escapeHtml(file.name)} ready to submit</span>
            </div>
          `;
        };
        reader.readAsDataURL(file);
      });
    }

    if (verifyForm) {
      verifyForm.addEventListener('submit', (e) => {
        e.preventDefault();
        renderVerificationState('pending');
        window.CCUI.showToast('Student ID submitted! Review takes up to 24 hours.', 'default');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  },

  /* ========================================================================
     I. NOTIFICATIONS PAGE
     ======================================================================== */
  initNotificationsPage() {
    const listEl = document.getElementById('notifications-list');
    const markAllBtn = document.getElementById('js-mark-all-read');
    const simNotifBtn = document.getElementById('js-simulate-notification');

    const renderNotifications = () => {
      const notifs = window.CCStorage.getNotifications();
      if (!listEl) return;

      if (!notifs.length) {
        listEl.innerHTML = `
          <div class="cc-empty-state">
            <div class="cc-empty-icon"><i class="bi bi-bell"></i></div>
            <h2 class="h5 fw-bold">You're all caught up</h2>
            <p class="small text-secondary mb-0">New alerts about your listings and verification will appear here.</p>
          </div>
        `;
        return;
      }

      listEl.innerHTML = notifs
        .map(
          (n) => `
          <a
            href="${window.CCUI.escapeHtml(n.link || '#')}"
            class="d-flex align-items-start gap-3 p-3 rounded-4 border bg-white mb-2 text-decoration-none js-notif-item ${n.unread ? 'border-primary-subtle shadow-xs' : 'opacity-75'}"
            data-notif-id="${window.CCUI.escapeHtml(n.id)}"
            style="${n.unread ? 'background: #FAFBFF !important;' : ''}"
          >
            <div class="notif-icon-wrap ${window.CCUI.escapeHtml(n.iconClass || 'notif-icon-indigo')}">
              <i class="bi ${window.CCUI.escapeHtml(n.icon || 'bi-bell-fill')}"></i>
            </div>
            <div class="flex-grow-1 min-w-0">
              <div class="d-flex align-items-center justify-content-between gap-2 mb-1">
                <h3 class="h6 fw-bold mb-0 text-dark">${window.CCUI.escapeHtml(n.title)}</h3>
                <span class="small text-muted text-nowrap">${window.CCUI.escapeHtml(n.time)}</span>
              </div>
              <p class="small text-secondary mb-0">${window.CCUI.escapeHtml(n.message)}</p>
            </div>
            ${n.unread ? `<span class="badge rounded-pill bg-primary" style="width:9px;height:9px;padding:0;margin-top:6px;" title="Unread"></span>` : ''}
          </a>
        `
        )
        .join('');
    };

    renderNotifications();
    window.addEventListener('cc:notifications-updated', renderNotifications);

    if (markAllBtn) {
      markAllBtn.addEventListener('click', () => {
        window.CCStorage.markAllNotificationsRead();
        window.CCUI.showToast('All notifications marked as read', 'default');
      });
    }

    if (simNotifBtn) {
      simNotifBtn.addEventListener('click', () => {
        window.CCStorage.addNotification({
          id: 'notif-' + Date.now(),
          type: 'saved',
          title: 'Someone saved your listing',
          message: 'Victor Audu (300L Economics) bookmarked your UI/UX Design listing and clicked your WhatsApp link.',
          time: 'Just now',
          unread: true,
          link: 'listing-details.html?id=lst-101',
          icon: 'bi-heart-fill',
          iconClass: 'notif-icon-rose'
        });
        window.CCUI.showToast('New campus activity notification received!', 'heart');
      });
    }

    document.addEventListener('click', (e) => {
      const item = e.target.closest('.js-notif-item');
      if (item && item.dataset.notifId) {
        window.CCStorage.markNotificationRead(item.dataset.notifId);
      }
    });
  },

  /* ========================================================================
     I2. LITE IN-APP MESSAGES INBOX PAGE
     ======================================================================== */
  initMessagesPage() {
    const params = new URLSearchParams(window.location.search);
    const listPane = document.getElementById('messages-list-pane');
    const threadPane = document.getElementById('messages-thread-pane');
    const convListEl = document.getElementById('messages-conv-list');
    const threadRootEl = document.getElementById('messages-thread-root');

    const convsInitial = window.CCStorage.getConversations();
    let activeConvId = params.get('conv') || (convsInitial[0]?.id || null);
    let mobileShowingThread = Boolean(params.get('conv'));

    const updateMobilePaneVisibility = () => {
      if (!listPane || !threadPane) return;
      const isMobile = window.innerWidth < 768;
      if (isMobile) {
        listPane.style.display = mobileShowingThread ? 'none' : 'block';
        threadPane.style.display = mobileShowingThread ? 'flex' : 'none';
      } else {
        listPane.style.display = 'block';
        threadPane.style.display = 'flex';
      }
    };

    const renderMessages = () => {
      const convs = window.CCStorage.getConversations();
      if (!activeConvId && convs.length) {
        activeConvId = convs[0].id;
      }

      if (convListEl) {
        if (!convs.length) {
          convListEl.innerHTML = `
            <div class="p-4 text-center small text-muted">
              <i class="bi bi-chat-dots fs-3 d-block mb-2"></i>
              No messages yet. Tap <strong>Start Chat</strong> on any listing to message a student seller.
            </div>
          `;
        } else {
          convListEl.innerHTML = convs
            .map((c) => {
              const lastMsg = c.messages[c.messages.length - 1];
              const isActive = c.id === activeConvId;
              return `
                <button
                  type="button"
                  class="cc-chat-list-item js-select-conv ${isActive ? 'active' : ''}"
                  data-conv-id="${window.CCUI.escapeHtml(c.id)}"
                >
                  <img src="${window.CCUI.escapeHtml(c.sellerAvatar)}" alt="${window.CCUI.escapeHtml(c.sellerName)}" class="cc-chat-avatar">
                  <div class="min-w-0 w-100">
                    <div class="d-flex align-items-center justify-content-between gap-2">
                      <span class="fw-bold small text-dark text-truncate">${window.CCUI.escapeHtml(c.sellerName)}</span>
                      <span class="text-muted text-nowrap flex-shrink-0" style="font-size:0.68rem;">${window.CCUI.escapeHtml(c.updatedAt)}</span>
                    </div>
                    <div class="small text-primary fw-semibold line-clamp-1" style="font-size:0.75rem;">${window.CCUI.escapeHtml(c.listingTitle)}</div>
                    <div class="d-flex align-items-start justify-content-between gap-2 mt-1">
                      <span class="small text-secondary line-clamp-2" style="font-size:0.76rem;line-height:1.35;">${window.CCUI.escapeHtml(lastMsg?.text || '')}</span>
                      ${c.unreadCount > 0 ? `<span class="badge rounded-pill bg-primary flex-shrink-0" style="font-size:0.65rem;">${c.unreadCount}</span>` : ''}
                    </div>
                  </div>
                </button>
              `;
            })
            .join('');
        }
      }

      const activeConv = convs.find((c) => c.id === activeConvId);
      if (!threadRootEl) return;

      if (!activeConv) {
        threadRootEl.innerHTML = `
          <div class="d-flex flex-column align-items-center justify-content-center h-100 p-4 text-center">
            <div class="cc-empty-icon"><i class="bi bi-chat-square-text"></i></div>
            <h2 class="h6 fw-bold mb-1">Select a conversation</h2>
            <p class="small text-secondary mb-0">Start a lite in-app chat from any FULAFIA listing to ask questions or make an offer.</p>
          </div>
        `;
        updateMobilePaneVisibility();
        return;
      }

      window.CCStorage.markConversationRead(activeConv.id);
      const phoneInfo = window.CCUI.formatNigerianPhone(activeConv.sellerPhone);
      const waHref = `https://wa.me/${String(activeConv.sellerPhone || '2348091234501').replace(/\D/g, '')}?text=${encodeURIComponent(`Hi ${activeConv.sellerName}, following up on "${activeConv.listingTitle}" from CampusConnect FULAFIA.`)}`;

      threadRootEl.innerHTML = `
        <!-- Thread Header -->
        <div class="p-2 p-sm-3 border-bottom bg-white d-flex align-items-center justify-content-between gap-2 min-w-0">
          <div class="d-flex align-items-center gap-2 min-w-0 flex-grow-1">
            <button type="button" class="cc-icon-btn d-md-none flex-shrink-0 js-back-to-conv-list" style="width:34px;height:34px;" aria-label="Back to chats">
              <i class="bi bi-arrow-left"></i>
            </button>
            <img src="${window.CCUI.escapeHtml(activeConv.sellerAvatar)}" alt="${window.CCUI.escapeHtml(activeConv.sellerName)}" class="cc-chat-avatar">
            <div class="min-w-0 flex-grow-1">
              <div class="d-flex align-items-center gap-1 min-w-0">
                <h2 class="h6 fw-bold mb-0 text-truncate">${window.CCUI.escapeHtml(activeConv.sellerName)}</h2>
                ${activeConv.sellerVerified ? `<i class="bi bi-patch-check-fill cc-verified-icon flex-shrink-0"></i>` : ''}
              </div>
              <span class="small text-muted d-block text-truncate" style="font-size:0.74rem;">${window.CCUI.escapeHtml(activeConv.sellerDept)}</span>
            </div>
          </div>

          <div class="d-flex align-items-center gap-1 flex-shrink-0">
            <a href="tel:${window.CCUI.escapeHtml(phoneInfo.telHref)}" class="cc-btn cc-btn-outline cc-btn-sm px-2 px-sm-3" title="Call ${window.CCUI.escapeHtml(phoneInfo.display)}" aria-label="Call seller">
              <i class="bi bi-telephone-fill text-primary"></i>
              <span class="d-none d-sm-inline">Call</span>
            </a>
            <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="cc-btn cc-btn-whatsapp cc-btn-sm px-2 px-sm-3" aria-label="Chat on WhatsApp">
              <i class="bi bi-whatsapp"></i>
              <span class="d-none d-sm-inline">WhatsApp</span>
            </a>
          </div>
        </div>

        <!-- Listing Context Strip -->
        <div class="px-2 px-sm-3 py-2 border-bottom d-flex align-items-center justify-content-between gap-2 min-w-0" style="background:#F8FAFC;">
          <a href="listing-details.html?id=${encodeURIComponent(activeConv.listingId)}" class="d-flex align-items-center gap-2 min-w-0 flex-grow-1 text-decoration-none">
            ${activeConv.listingImage ? `<img src="${window.CCUI.escapeHtml(activeConv.listingImage)}" alt="" class="cc-chat-thumb">` : ''}
            <div class="min-w-0 flex-grow-1">
              <span class="d-block small fw-bold text-dark text-truncate">${window.CCUI.escapeHtml(activeConv.listingTitle)}</span>
              <span class="d-block small fw-bold text-naira" style="color:var(--cc-primary);font-size:0.78rem;">${window.CCUI.escapeHtml(activeConv.listingPrice)}</span>
            </div>
          </a>
          <button type="button" class="cc-btn cc-btn-soft cc-btn-sm flex-shrink-0 text-nowrap js-sim-seller-reply" data-conv-id="${window.CCUI.escapeHtml(activeConv.id)}" style="min-height:30px;padding:4px 9px;font-size:0.72rem;">
            <i class="bi bi-reply-fill"></i>
            <span>Sim Reply</span>
          </button>
        </div>

        <!-- Messages Feed -->
        <div class="cc-chat-messages" id="messages-scroll-box">
          ${activeConv.messages
            .map((m) => `
              <div class="cc-chat-bubble ${m.sender === 'me' ? 'cc-chat-bubble-me' : 'cc-chat-bubble-them'}">
                ${m.offerAmount ? `<div class="cc-offer-pill"><i class="bi bi-tag-fill"></i> Offer: ${window.CCUI.formatNaira(m.offerAmount)}</div>` : ''}
                <div>${window.CCUI.escapeHtml(m.text)}</div>
                <div class="text-end mt-1" style="font-size:0.65rem;opacity:0.75;">${window.CCUI.escapeHtml(m.time)}</div>
              </div>
            `)
            .join('')}
        </div>

        <!-- Message Composer -->
        <form id="messages-reply-form" class="cc-chat-composer" data-conv-id="${window.CCUI.escapeHtml(activeConv.id)}">
          <input
            type="text"
            id="messages-reply-input"
            class="cc-input py-2"
            style="min-height:42px;"
            placeholder="Write a reply... (Seller gets email & app alert)"
            required
            autocomplete="off"
          >
          <button type="submit" class="cc-btn cc-btn-primary cc-btn-sm px-3" style="min-height:42px;">
            <i class="bi bi-send-fill"></i>
            <span class="d-none d-sm-inline">Send</span>
          </button>
        </form>
      `;

      const scrollBox = document.getElementById('messages-scroll-box');
      if (scrollBox) scrollBox.scrollTop = scrollBox.scrollHeight;
      updateMobilePaneVisibility();
    };

    renderMessages();
    window.addEventListener('resize', updateMobilePaneVisibility);

    document.addEventListener('click', (e) => {
      const selectBtn = e.target.closest('.js-select-conv');
      if (selectBtn) {
        activeConvId = selectBtn.dataset.convId;
        mobileShowingThread = true;
        renderMessages();
      }

      if (e.target.closest('.js-back-to-conv-list')) {
        mobileShowingThread = false;
        updateMobilePaneVisibility();
      }

      const simBtn = e.target.closest('.js-sim-seller-reply');
      if (simBtn && simBtn.dataset.convId) {
        window.CCStorage.appendMessageToConversation(
          simBtn.dataset.convId,
          'seller',
          'Yes, it is still available! Let me know when you are free on campus or tap WhatsApp/Call so we can meet up.'
        );
        window.CCStorage.markConversationRead(simBtn.dataset.convId);
        renderMessages();
        window.CCUI.showToast('Simulated seller reply received!', 'info');
      }
    });

    document.addEventListener('submit', (e) => {
      const replyForm = e.target.closest('#messages-reply-form');
      if (!replyForm) return;
      e.preventDefault();
      const input = document.getElementById('messages-reply-input');
      const text = (input?.value || '').trim();
      const convId = replyForm.dataset.convId;
      if (!text || !convId) return;

      window.CCStorage.appendMessageToConversation(convId, 'me', text);
      renderMessages();
      window.CCUI.showToast('Reply sent! Email notification triggered for seller.', 'default');
    });
  },

  /* ========================================================================
     J. ADMIN DASHBOARD PAGE
     ======================================================================== */
  initAdminPage() {
    const renderAdmin = () => {
      const adminData = window.CCStorage.getAdminData();
      const listings = window.CCStorage.getListings();
      const pendingQueue = adminData.verificationQueue.filter((q) => q.status === 'pending');

      // Metrics
      const setMetric = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = Number(val).toLocaleString();
      };

      setMetric('admin-metric-students', adminData.metrics.totalStudents);
      setMetric('admin-metric-pending', pendingQueue.length);
      setMetric('admin-metric-verified', adminData.metrics.verifiedStudents);
      setMetric('admin-metric-listings', listings.length);
      setMetric('admin-metric-reported', adminData.reportedListings.filter((r) => r.status === 'open').length);

      // Verification Queue
      const queueContainer = document.getElementById('admin-verification-queue');
      if (queueContainer) {
        if (pendingQueue.length === 0) {
          queueContainer.innerHTML = `
            <div class="cc-empty-state py-4">
              <div class="cc-empty-icon"><i class="bi bi-check2-all"></i></div>
              <h3 class="h6 fw-bold mb-1">All student verification requests reviewed!</h3>
              <p class="small text-secondary mb-0">There are currently 0 pending FULAFIA student ID submissions.</p>
            </div>
          `;
        } else {
          queueContainer.innerHTML = pendingQueue
            .map(
              (req) => `
              <div class="p-3 border rounded-4 bg-white mb-3">
                <div class="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between gap-3">
                  <div class="d-flex align-items-center gap-3">
                    <img src="${window.CCUI.escapeHtml(req.studentAvatar)}" alt="${window.CCUI.escapeHtml(req.studentName)}" width="52" height="52" class="rounded-3 object-fit-cover border">
                    <div>
                      <div class="d-flex align-items-center gap-2 flex-wrap">
                        <h3 class="h6 fw-bold mb-0">${window.CCUI.escapeHtml(req.studentName)}</h3>
                        <span class="badge text-bg-light border text-dark font-monospace">${window.CCUI.escapeHtml(req.matricNumber)}</span>
                      </div>
                      <div class="small text-secondary">
                        ${window.CCUI.escapeHtml(req.department)} • ${window.CCUI.escapeHtml(req.level)}
                      </div>
                      <div class="small text-muted mt-1">
                        <i class="bi bi-file-earmark-person me-1"></i>${window.CCUI.escapeHtml(req.note)} • <span>${window.CCUI.escapeHtml(req.submittedAt)}</span>
                      </div>
                    </div>
                  </div>

                  <div class="d-flex align-items-center gap-2 w-100 w-md-auto justify-content-end">
                    <button
                      type="button"
                      class="cc-btn cc-btn-outline cc-btn-sm js-admin-inspect-id"
                      data-id="${window.CCUI.escapeHtml(req.id)}"
                    >
                      <i class="bi bi-eye"></i>
                      <span>Inspect ID</span>
                    </button>
                    <button
                      type="button"
                      class="cc-btn cc-btn-whatsapp cc-btn-sm js-admin-verify-action"
                      data-id="${window.CCUI.escapeHtml(req.id)}"
                      data-action="approve"
                    >
                      <i class="bi bi-check-lg"></i>
                      <span>Approve</span>
                    </button>
                    <button
                      type="button"
                      class="cc-btn cc-btn-danger-soft cc-btn-sm js-admin-verify-action"
                      data-id="${window.CCUI.escapeHtml(req.id)}"
                      data-action="reject"
                    >
                      <i class="bi bi-x-lg"></i>
                      <span>Reject</span>
                    </button>
                  </div>
                </div>
              </div>
            `
            )
            .join('');
        }
      }

      // Reported Listings
      const reportedContainer = document.getElementById('admin-reported-list');
      if (reportedContainer) {
        const openReports = adminData.reportedListings.filter((r) => r.status === 'open');
        if (!openReports.length) {
          reportedContainer.innerHTML = `<p class="small text-muted mb-0">No active reported listings.</p>`;
        } else {
          reportedContainer.innerHTML = openReports
            .map(
              (rep) => `
              <div class="p-3 border rounded-3 bg-white mb-2 d-flex align-items-center justify-content-between gap-2 flex-wrap">
                <div>
                  <h4 class="small fw-bold mb-1">${window.CCUI.escapeHtml(rep.listingTitle)}</h4>
                  <p class="small text-danger mb-0"><i class="bi bi-exclamation-circle me-1"></i>${window.CCUI.escapeHtml(rep.reason)}</p>
                  <span class="text-muted" style="font-size:0.72rem;">Reported by ${window.CCUI.escapeHtml(rep.reporter)} • ${window.CCUI.escapeHtml(rep.reportedAt)}</span>
                </div>
                <div class="d-flex gap-2">
                  <a href="listing-details.html?id=${encodeURIComponent(rep.listingId)}" class="cc-btn cc-btn-outline cc-btn-sm">View</a>
                  <button type="button" class="cc-btn cc-btn-soft cc-btn-sm js-admin-dismiss-report" data-report-id="${window.CCUI.escapeHtml(rep.id)}">Resolve</button>
                </div>
              </div>
            `
            )
            .join('');
        }
      }

      // Recent Activity
      const activityContainer = document.getElementById('admin-recent-activity');
      if (activityContainer) {
        activityContainer.innerHTML = adminData.recentActivity
          .map(
            (act) => `
            <div class="d-flex align-items-start gap-2 py-2 border-bottom small">
              <i class="bi bi-dot text-primary fs-5 lh-1"></i>
              <div class="flex-grow-1">
                <span class="text-dark">${window.CCUI.escapeHtml(act.text)}</span>
                <span class="d-block text-muted" style="font-size:0.72rem;">${window.CCUI.escapeHtml(act.time)}</span>
              </div>
            </div>
          `
          )
          .join('');
      }
    };

    renderAdmin();

    // Admin actions: Approve / Reject / Inspect ID / Resolve Report
    document.addEventListener('click', (e) => {
      const actionBtn = e.target.closest('.js-admin-verify-action');
      if (actionBtn) {
        const reqId = actionBtn.dataset.id;
        const action = actionBtn.dataset.action;
        const adminData = window.CCStorage.getAdminData();
        const target = adminData.verificationQueue.find((q) => q.id === reqId);
        if (!target) return;

        target.status = action === 'approve' ? 'approved' : 'rejected';
        if (action === 'approve') {
          adminData.metrics.verifiedStudents += 1;
          adminData.recentActivity.unshift({
            id: 'act-' + Date.now(),
            text: `Admin approved student ID verification for ${target.studentName} (${target.matricNumber})`,
            time: 'Just now',
            type: 'verify'
          });
          window.CCUI.showToast(`Approved ${target.studentName}'s FULAFIA verification!`, 'default');
        } else {
          adminData.recentActivity.unshift({
            id: 'act-' + Date.now(),
            text: `Admin requested clearer ID upload from ${target.studentName} (${target.matricNumber})`,
            time: 'Just now',
            type: 'reject'
          });
          window.CCUI.showToast(`Rejected ${target.studentName}'s ID submission`, 'warning');
        }

        window.CCStorage.saveAdminData(adminData);
        const idDialog = document.getElementById('admin-id-preview-dialog');
        if (idDialog && idDialog.open) idDialog.close();
        renderAdmin();
      }

      const inspectBtn = e.target.closest('.js-admin-inspect-id');
      if (inspectBtn) {
        const reqId = inspectBtn.dataset.id;
        const adminData = window.CCStorage.getAdminData();
        const target = adminData.verificationQueue.find((q) => q.id === reqId);
        const idDialog = document.getElementById('admin-id-preview-dialog');
        const idDialogBody = document.getElementById('admin-id-preview-body');
        if (target && idDialog && idDialogBody) {
          idDialogBody.innerHTML = `
            <div class="d-flex align-items-center gap-3 mb-3">
              <img src="${window.CCUI.escapeHtml(target.studentAvatar)}" alt="${window.CCUI.escapeHtml(target.studentName)}" width="54" height="54" class="rounded-3 object-fit-cover">
              <div>
                <h3 class="h6 fw-bold mb-0">${window.CCUI.escapeHtml(target.studentName)}</h3>
                <div class="small text-secondary">${window.CCUI.escapeHtml(target.department)} • ${window.CCUI.escapeHtml(target.level)}</div>
                <span class="badge text-bg-light border text-dark font-monospace mt-1">${window.CCUI.escapeHtml(target.matricNumber)}</span>
              </div>
            </div>
            <div class="border rounded-3 overflow-hidden mb-3 bg-light">
              <img src="${window.CCUI.escapeHtml(target.idCardPreview)}" alt="Student ID Document" style="width:100%;max-height:260px;object-fit:cover;">
            </div>
            <p class="small text-secondary mb-3"><strong>Submitted Document:</strong> ${window.CCUI.escapeHtml(target.note)}</p>
            <div class="d-flex justify-content-end gap-2">
              <button type="button" class="cc-btn cc-btn-danger-soft cc-btn-sm js-admin-verify-action" data-id="${window.CCUI.escapeHtml(target.id)}" data-action="reject">
                <i class="bi bi-x-lg"></i> Reject Submission
              </button>
              <button type="button" class="cc-btn cc-btn-whatsapp cc-btn-sm js-admin-verify-action" data-id="${window.CCUI.escapeHtml(target.id)}" data-action="approve">
                <i class="bi bi-check-lg"></i> Approve & Verify Student
              </button>
            </div>
          `;
          idDialog.showModal();
        }
      }

      const dismissReportBtn = e.target.closest('.js-admin-dismiss-report');
      if (dismissReportBtn) {
        const repId = dismissReportBtn.dataset.reportId;
        const adminData = window.CCStorage.getAdminData();
        const rep = adminData.reportedListings.find((r) => r.id === repId);
        if (rep) {
          rep.status = 'resolved';
          window.CCStorage.saveAdminData(adminData);
          window.CCUI.showToast('Report marked as resolved', 'info');
          renderAdmin();
        }
      }
    });
  }
};

document.addEventListener('DOMContentLoaded', () => {
  window.CCApp.init();
});

