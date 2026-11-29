/**
 * CampusConnect — Shared App Header & Mobile Bottom Navigation (navigation.js)
 * Automatically resolves relative paths between root (index.html) and /pages/*.html
 */

window.CCNavigation = {
  getBasePrefix() {
    const path = window.location.pathname;
    return path.includes('/pages/') ? '../' : '';
  },

  getPagePrefix() {
    const path = window.location.pathname;
    return path.includes('/pages/') ? '' : 'pages/';
  },

  init() {
    const activePage = document.body.dataset.page || 'home';
    this.renderHeader(activePage);
    this.renderBottomNav(activePage);
    this.updateBadges();

    window.addEventListener('cc:saved-updated', () => this.updateBadges());
    window.addEventListener('cc:notifications-updated', () => this.updateBadges());
    window.addEventListener('cc:messages-updated', () => this.updateBadges());
  },

  renderHeader(activePage) {
    const headerHost = document.getElementById('cc-header-slot');
    if (!headerHost) return;

    const base = this.getBasePrefix();
    const pg = this.getPagePrefix();
    const unreadCount = window.CCStorage.getUnreadNotificationCount();
    const unreadMsgs = window.CCStorage.getUnreadMessagesCount();
    const savedCount = window.CCStorage.getSavedIds().length;
    const user = window.CCStorage.getUser();

    headerHost.innerHTML = `
      <header class="cc-app-header">
        <div class="cc-container cc-header-inner">
          <div class="d-flex align-items-center gap-2 gap-sm-3">
            <a href="${base}index.html" class="cc-brand" aria-label="CampusConnect Home">
              <span class="cc-brand-mark"><i class="bi bi-compass-fill"></i></span>
              <span>CampusConnect</span>
            </a>
            <span class="cc-campus-pill" title="Federal University of Lafia">
              <span class="cc-campus-dot"></span>
              <span>FULAFIA</span>
            </span>
          </div>

          <nav class="cc-desktop-nav" aria-label="Primary Navigation">
            <a href="${base}index.html" class="cc-desktop-link ${activePage === 'home' ? 'active' : ''}">
              <i class="bi bi-house-door"></i><span>Discover</span>
            </a>
            <a href="${pg}explore.html" class="cc-desktop-link ${activePage === 'explore' ? 'active' : ''}">
              <i class="bi bi-search"></i><span>Explore</span>
            </a>
            <a href="${pg}services.html" class="cc-desktop-link ${activePage === 'services' ? 'active' : ''}">
              <i class="bi bi-briefcase"></i><span>Services</span>
            </a>
            <a href="${pg}marketplace.html" class="cc-desktop-link ${activePage === 'marketplace' ? 'active' : ''}">
              <i class="bi bi-shop"></i><span>Marketplace</span>
            </a>
            <a href="${pg}food.html" class="cc-desktop-link ${activePage === 'food' ? 'active' : ''}">
              <i class="bi bi-cup-hot"></i><span>Food &amp; Snacks</span>
            </a>
          </nav>

          <div class="cc-header-actions">
            <a href="${pg}create-listing.html" class="cc-btn cc-btn-primary cc-btn-sm d-none d-lg-inline-flex">
              <i class="bi bi-plus-lg"></i>
              <span>Post Listing</span>
            </a>

            <a href="${pg}saved.html" class="cc-icon-btn d-none d-md-inline-flex" aria-label="Saved listings" title="Saved Listings">
              <i class="bi ${activePage === 'saved' ? 'bi-heart-fill text-danger' : 'bi-heart'}"></i>
              <span class="cc-badge-count js-saved-badge" data-count="${savedCount}">${savedCount || ''}</span>
            </a>

            <a href="${pg}messages.html" class="cc-icon-btn" aria-label="Messages" title="In-App Messages">
              <i class="bi ${activePage === 'messages' ? 'bi-chat-dots-fill text-primary' : 'bi-chat-dots'}"></i>
              <span class="cc-badge-count js-msg-badge" data-count="${unreadMsgs}">${unreadMsgs || ''}</span>
            </a>

            <a href="${pg}notifications.html" class="cc-icon-btn" aria-label="Notifications" title="Notifications">
              <i class="bi ${activePage === 'notifications' ? 'bi-bell-fill text-primary' : 'bi-bell'}"></i>
              <span class="cc-badge-count js-notif-badge" data-count="${unreadCount}">${unreadCount || ''}</span>
            </a>

            <a href="${pg}profile.html" class="cc-icon-btn p-0 overflow-hidden d-none d-sm-inline-flex" aria-label="Student Profile" title="${window.CCUI.escapeHtml(user.fullName)}">
              <img src="${window.CCUI.escapeHtml(user.avatar)}" alt="${window.CCUI.escapeHtml(user.fullName)}" width="40" height="40" style="width:100%;height:100%;object-fit:cover;">
            </a>
          </div>
        </div>
      </header>
    `;
  },

  renderBottomNav(activePage) {
    const navHost = document.getElementById('cc-bottom-nav-slot');
    if (!navHost) return;

    const base = this.getBasePrefix();
    const pg = this.getPagePrefix();
    const savedCount = window.CCStorage.getSavedIds().length;

    const isExploreGroup = ['explore', 'services', 'marketplace', 'food'].includes(activePage);

    navHost.innerHTML = `
      <nav class="cc-bottom-nav" aria-label="Mobile Bottom Navigation">
        <a href="${base}index.html" class="cc-bottom-item ${activePage === 'home' ? 'active' : ''}">
          <i class="bi ${activePage === 'home' ? 'bi-house-door-fill' : 'bi-house-door'}"></i>
          <span>Home</span>
        </a>

        <a href="${pg}explore.html" class="cc-bottom-item ${isExploreGroup ? 'active' : ''}">
          <i class="bi ${isExploreGroup ? 'bi-compass-fill' : 'bi-compass'}"></i>
          <span>Explore</span>
        </a>

        <div class="cc-bottom-create-wrap">
          <a href="${pg}create-listing.html" class="cc-bottom-create-btn" aria-label="Sell or Create Listing">
            <i class="bi bi-plus-lg"></i>
          </a>
          <span class="cc-bottom-create-label">Sell / Offer</span>
        </div>

        <a href="${pg}saved.html" class="cc-bottom-item ${activePage === 'saved' ? 'active' : ''}">
          <div class="position-relative d-inline-flex">
            <i class="bi ${activePage === 'saved' ? 'bi-heart-fill' : 'bi-heart'}"></i>
            <span class="cc-badge-count js-saved-badge" data-count="${savedCount}" style="top:-6px;right:-10px;">${savedCount || ''}</span>
          </div>
          <span>Saved</span>
        </a>

        <a href="${pg}profile.html" class="cc-bottom-item ${['profile', 'settings', 'verification'].includes(activePage) ? 'active' : ''}">
          <i class="bi ${['profile', 'settings', 'verification'].includes(activePage) ? 'bi-person-fill' : 'bi-person'}"></i>
          <span>Profile</span>
        </a>
      </nav>
    `;
  },

  updateBadges() {
    const unreadCount = window.CCStorage.getUnreadNotificationCount();
    const unreadMsgs = window.CCStorage.getUnreadMessagesCount();
    const savedCount = window.CCStorage.getSavedIds().length;

    document.querySelectorAll('.js-notif-badge').forEach((el) => {
      el.dataset.count = String(unreadCount);
      el.textContent = unreadCount > 0 ? String(unreadCount) : '';
    });

    document.querySelectorAll('.js-msg-badge').forEach((el) => {
      el.dataset.count = String(unreadMsgs);
      el.textContent = unreadMsgs > 0 ? String(unreadMsgs) : '';
    });

    document.querySelectorAll('.js-saved-badge').forEach((el) => {
      el.dataset.count = String(savedCount);
      el.textContent = savedCount > 0 ? String(savedCount) : '';
    });
  }
};

