/**
 * CampusConnect — Discovery, Search, Filtering & Sorting Engine (search.js)
 */

window.CCSearch = {
  filterAndSortListings(listings, criteria = {}) {
    const {
      query = '',
      category = 'all',
      subcategory = 'All',
      department = 'all',
      level = 'all',
      maxPrice = null,
      condition = 'all',
      verifiedOnly = false,
      sortBy = 'newest'
    } = criteria;

    const normalizedQuery = query.trim().toLowerCase();

    const filtered = listings.filter((item) => {
      // Category filter
      if (category && category !== 'all' && item.category !== category) {
        return false;
      }

      // Subcategory filter
      if (subcategory && subcategory !== 'All' && item.subcategory !== subcategory) {
        return false;
      }

      // Department filter
      if (department && department !== 'all' && item.provider?.department !== department) {
        return false;
      }

      // Level filter
      if (level && level !== 'all' && item.provider?.level !== level) {
        return false;
      }

      // Max price filter
      if (maxPrice !== null && maxPrice !== '' && !Number.isNaN(Number(maxPrice))) {
        if ((item.price || 0) > Number(maxPrice)) return false;
      }

      // Condition filter
      if (condition && condition !== 'all') {
        if ((item.condition || '').toLowerCase() !== condition.toLowerCase()) return false;
      }

      // Verified only filter
      if (verifiedOnly && !item.provider?.verified) {
        return false;
      }

      // Keyword search across title, description, subcategory, provider name & department, location
      if (normalizedQuery) {
        const haystack = [
          item.title,
          item.description,
          item.category,
          item.subcategory,
          item.location,
          item.provider?.name,
          item.provider?.department,
          item.condition
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();

        // Match all query tokens or phrase
        const tokens = normalizedQuery.split(/\s+/);
        const matchesAll = tokens.every((tok) => haystack.includes(tok));
        if (!matchesAll) return false;
      }

      return true;
    });

    // Sort results
    return [...filtered].sort((a, b) => {
      if (sortBy === 'price-asc') {
        return (a.price || 0) - (b.price || 0);
      }
      if (sortBy === 'price-desc') {
        return (b.price || 0) - (a.price || 0);
      }
      if (sortBy === 'popular') {
        return (b.views || 0) - (a.views || 0);
      }
      // Default: newest
      return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
    });
  }
};

