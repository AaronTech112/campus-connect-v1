/**
 * CampusConnect — LocalStorage Persistence Layer (storage.js)
 * Manages listings, saved bookmarks, student profile, notifications, search history & admin state.
 */

const CC_STORAGE_KEYS = {
  LISTINGS: 'cc_fulafia_listings_v2',
  SAVED_IDS: 'cc_fulafia_saved_v2',
  USER: 'cc_fulafia_user_v2',
  NOTIFICATIONS: 'cc_fulafia_notifs_v2',
  SEARCH_HISTORY: 'cc_fulafia_search_history_v2',
  ADMIN: 'cc_fulafia_admin_v2',
  AUTH_STATE: 'cc_fulafia_auth_v2',
  MESSAGES: 'cc_fulafia_messages_v2'
};

window.CCStorage = {
  init() {
    if (!localStorage.getItem(CC_STORAGE_KEYS.LISTINGS)) {
      localStorage.setItem(CC_STORAGE_KEYS.LISTINGS, JSON.stringify(window.CC_INITIAL_DATA.listings));
    }
    if (!localStorage.getItem(CC_STORAGE_KEYS.SAVED_IDS)) {
      localStorage.setItem(CC_STORAGE_KEYS.SAVED_IDS, JSON.stringify(['lst-102', 'lst-301', 'lst-401']));
    }
    if (!localStorage.getItem(CC_STORAGE_KEYS.USER)) {
      localStorage.setItem(CC_STORAGE_KEYS.USER, JSON.stringify(window.CC_INITIAL_DATA.currentUser));
    }
    if (!localStorage.getItem(CC_STORAGE_KEYS.NOTIFICATIONS)) {
      localStorage.setItem(CC_STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(window.CC_INITIAL_DATA.notifications));
    }
    if (!localStorage.getItem(CC_STORAGE_KEYS.SEARCH_HISTORY)) {
      localStorage.setItem(CC_STORAGE_KEYS.SEARCH_HISTORY, JSON.stringify(window.CC_INITIAL_DATA.defaultSearchHistory));
    }
    if (!localStorage.getItem(CC_STORAGE_KEYS.ADMIN)) {
      localStorage.setItem(CC_STORAGE_KEYS.ADMIN, JSON.stringify(window.CC_INITIAL_DATA.adminData));
    }
    if (!localStorage.getItem(CC_STORAGE_KEYS.AUTH_STATE)) {
      localStorage.setItem(CC_STORAGE_KEYS.AUTH_STATE, JSON.stringify({ isLoggedIn: true }));
    }
    if (!localStorage.getItem(CC_STORAGE_KEYS.MESSAGES)) {
      localStorage.setItem(CC_STORAGE_KEYS.MESSAGES, JSON.stringify(window.CC_INITIAL_DATA.conversations || []));
    }
  },

  getListings() {
    try {
      return JSON.parse(localStorage.getItem(CC_STORAGE_KEYS.LISTINGS)) || window.CC_INITIAL_DATA.listings;
    } catch {
      return window.CC_INITIAL_DATA.listings;
    }
  },

  saveListings(listings) {
    localStorage.setItem(CC_STORAGE_KEYS.LISTINGS, JSON.stringify(listings));
  },

  getListingById(id) {
    return this.getListings().find((item) => item.id === id) || null;
  },

  addListing(newListing) {
    const listings = this.getListings();
    listings.unshift(newListing);
    this.saveListings(listings);

    // Also add a notification
    this.addNotification({
      id: 'notif-' + Date.now(),
      type: 'published',
      title: 'Your listing has been published',
      message: `"${newListing.title}" is now live on CampusConnect FULAFIA.`,
      time: 'Just now',
      unread: true,
      link: `listing-details.html?id=${newListing.id}`,
      icon: 'bi-megaphone-fill',
      iconClass: 'notif-icon-indigo'
    });

    return newListing;
  },

  toggleListingSold(listingId) {
    const listings = this.getListings();
    const target = listings.find((l) => l.id === listingId);
    if (!target) return null;
    target.status = target.status === 'sold' ? 'active' : 'sold';
    this.saveListings(listings);
    return target;
  },

  deleteListing(listingId) {
    const listings = this.getListings().filter((l) => l.id !== listingId);
    this.saveListings(listings);
  },

  getSavedIds() {
    try {
      return JSON.parse(localStorage.getItem(CC_STORAGE_KEYS.SAVED_IDS)) || [];
    } catch {
      return [];
    }
  },

  isSaved(listingId) {
    return this.getSavedIds().includes(listingId);
  },

  toggleSaved(listingId) {
    const saved = this.getSavedIds();
    const idx = saved.indexOf(listingId);
    let added = false;
    if (idx > -1) {
      saved.splice(idx, 1);
    } else {
      saved.unshift(listingId);
      added = true;
    }
    localStorage.setItem(CC_STORAGE_KEYS.SAVED_IDS, JSON.stringify(saved));
    window.dispatchEvent(new CustomEvent('cc:saved-updated', { detail: { saved, listingId, added } }));
    return added;
  },

  getUser() {
    try {
      return JSON.parse(localStorage.getItem(CC_STORAGE_KEYS.USER)) || window.CC_INITIAL_DATA.currentUser;
    } catch {
      return window.CC_INITIAL_DATA.currentUser;
    }
  },

  updateUser(partial) {
    const updated = { ...this.getUser(), ...partial };
    localStorage.setItem(CC_STORAGE_KEYS.USER, JSON.stringify(updated));
    return updated;
  },

  getNotifications() {
    try {
      return JSON.parse(localStorage.getItem(CC_STORAGE_KEYS.NOTIFICATIONS)) || window.CC_INITIAL_DATA.notifications;
    } catch {
      return window.CC_INITIAL_DATA.notifications;
    }
  },

  saveNotifications(notifs) {
    localStorage.setItem(CC_STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifs));
    window.dispatchEvent(new CustomEvent('cc:notifications-updated'));
  },

  addNotification(notif) {
    const notifs = this.getNotifications();
    notifs.unshift(notif);
    this.saveNotifications(notifs);
  },

  markAllNotificationsRead() {
    const notifs = this.getNotifications().map((n) => ({ ...n, unread: false }));
    this.saveNotifications(notifs);
  },

  markNotificationRead(id) {
    const notifs = this.getNotifications().map((n) => (n.id === id ? { ...n, unread: false } : n));
    this.saveNotifications(notifs);
  },

  getUnreadNotificationCount() {
    return this.getNotifications().filter((n) => n.unread).length;
  },

  getSearchHistory() {
    try {
      return JSON.parse(localStorage.getItem(CC_STORAGE_KEYS.SEARCH_HISTORY)) || [];
    } catch {
      return [];
    }
  },

  addSearchHistory(term) {
    const cleaned = (term || '').trim();
    if (!cleaned) return;
    let history = this.getSearchHistory().filter((item) => item.toLowerCase() !== cleaned.toLowerCase());
    history.unshift(cleaned);
    history = history.slice(0, 6);
    localStorage.setItem(CC_STORAGE_KEYS.SEARCH_HISTORY, JSON.stringify(history));
  },

  clearSearchHistory() {
    localStorage.setItem(CC_STORAGE_KEYS.SEARCH_HISTORY, JSON.stringify([]));
  },

  getAdminData() {
    try {
      return JSON.parse(localStorage.getItem(CC_STORAGE_KEYS.ADMIN)) || window.CC_INITIAL_DATA.adminData;
    } catch {
      return window.CC_INITIAL_DATA.adminData;
    }
  },

  saveAdminData(data) {
    localStorage.setItem(CC_STORAGE_KEYS.ADMIN, JSON.stringify(data));
  },

  getConversations() {
    try {
      return JSON.parse(localStorage.getItem(CC_STORAGE_KEYS.MESSAGES)) || window.CC_INITIAL_DATA.conversations || [];
    } catch {
      return window.CC_INITIAL_DATA.conversations || [];
    }
  },

  saveConversations(convs) {
    localStorage.setItem(CC_STORAGE_KEYS.MESSAGES, JSON.stringify(convs));
    window.dispatchEvent(new CustomEvent('cc:messages-updated'));
  },

  getUnreadMessagesCount() {
    return this.getConversations().reduce((sum, c) => sum + (c.unreadCount || 0), 0);
  },

  markConversationRead(convId) {
    const convs = this.getConversations();
    const target = convs.find((c) => c.id === convId);
    if (target && target.unreadCount > 0) {
      target.unreadCount = 0;
      this.saveConversations(convs);
    }
  },

  sendListingMessage({ listing, text, offerAmount = null }) {
    const convs = this.getConversations();
    const convId = 'conv-' + listing.id;
    const nowLabel = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const msgObj = {
      id: 'm-' + Date.now(),
      sender: 'me',
      text: text.trim(),
      offerAmount: offerAmount ? Number(offerAmount) : null,
      time: nowLabel
    };

    let conv = convs.find((c) => c.id === convId);
    if (!conv) {
      conv = {
        id: convId,
        listingId: listing.id,
        listingTitle: listing.title,
        listingPrice: listing.priceLabel || window.CCUI.formatNaira(listing.price),
        listingImage: (listing.images && listing.images[0]) || '',
        sellerName: listing.provider?.name || 'FULAFIA Student',
        sellerDept: `${listing.provider?.department || 'FULAFIA'} • ${listing.provider?.level || ''}`,
        sellerAvatar: listing.provider?.avatar || '',
        sellerPhone: listing.provider?.whatsapp || '2348091234501',
        sellerVerified: Boolean(listing.provider?.verified),
        unreadCount: 0,
        updatedAt: 'Just now',
        messages: []
      };
      convs.unshift(conv);
    } else {
      // Move active conversation to top
      const idx = convs.indexOf(conv);
      if (idx > 0) {
        convs.splice(idx, 1);
        convs.unshift(conv);
      }
    }

    conv.messages.push(msgObj);
    conv.updatedAt = 'Just now';
    this.saveConversations(convs);
    return conv;
  },

  appendMessageToConversation(convId, sender, text, offerAmount = null) {
    const convs = this.getConversations();
    const conv = convs.find((c) => c.id === convId);
    if (!conv) return null;
    const nowLabel = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    conv.messages.push({
      id: 'm-' + Date.now() + '-' + Math.floor(Math.random() * 100),
      sender,
      text: text.trim(),
      offerAmount: offerAmount ? Number(offerAmount) : null,
      time: nowLabel
    });
    conv.updatedAt = 'Just now';
    if (sender === 'seller') {
      conv.unreadCount = (conv.unreadCount || 0) + 1;
    }
    this.saveConversations(convs);
    return conv;
  },

  resetDemoData() {
    Object.values(CC_STORAGE_KEYS).forEach((key) => localStorage.removeItem(key));
    this.init();
  }
};

window.CCStorage.init();

