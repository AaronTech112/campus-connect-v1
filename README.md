# CampusConnect — FULAFIA Student Discovery Platform

**CampusConnect** is a mobile-first, student-exclusive campus discovery platform built for the **Federal University of Lafia (FULAFIA)**, Nigeria. It connects students who need skills, services, products, or fairly used personal belongings with verified fellow students — with direct one-tap communication over WhatsApp.

---

## 1. Product Categories

1. **Skills (`pages/skills.html`)**: Graphic designers, UI/UX designers, software developers, photographers, video editors, and academic tutors.
2. **Services (`pages/services.html`)**: Executive barbers, hair stylists, makeup artists, express hostel laundry, and catering.
3. **Products (`pages/products.html`)**: Student-run businesses selling fresh pastries, meatpies, parfait, tigernut milk, streetwear fashion, and accessories.
4. **Marketplace (`pages/marketplace.html`)**: Buy and sell fairly used laptops, phones, scientific calculators, gas cylinders, and hostel furniture in Nigerian Naira (`₦`).

---

## 2. Project Structure

```text
Campus Connect/
├── index.html                    # Home / Discover entry point
├── pages/
│   ├── explore.html              # Full search, suggestions, history & filter drawer
│   ├── skills.html               # Skills category browsing (Provider cards)
│   ├── services.html             # Services category browsing (Provider cards)
│   ├── products.html             # Student Businesses & Products browsing
│   ├── marketplace.html          # Fairly used items Marketplace with Condition filter
│   ├── listing-details.html      # Detailed view, gallery, WhatsApp deep-link & safety tips
│   ├── create-listing.html       # Dynamic step-by-step listing publisher with image preview
│   ├── saved.html                # LocalStorage-backed saved listings & category filter
│   ├── profile.html              # Student profile, verification badge & active listings
│   ├── settings.html             # Edit profile form & demo state reset
│   ├── login.html                # Welcome banner & student sign-in
│   ├── register.html             # Essential student registration & basic profile setup modal
│   ├── verification.html         # Student ID upload & interactive 3-state verification preview
│   ├── notifications.html        # Activity notifications & simulated alerts
│   └── admin.html                # Moderator console with Student ID verification review queue
├── assets/
│   ├── css/
│   │   ├── style.css             # Design tokens, typography, layout & modern web rules
│   │   ├── components.css        # Navigation bars, cards, badges, dialogs, popover toasts
│   │   └── responsive.css        # Breakpoints for 360px, 390px, 430px, 768px, 1024px, 1440px
│   ├── js/
│   │   ├── mock-data.js          # FULAFIA student profiles, 18 listings, notifications & admin data
│   │   ├── storage.js            # LocalStorage persistence manager
│   │   ├── ui.js                 # Naira formatter, WhatsApp link builder, toasts & dialogs
│   │   ├── navigation.js         # Shared header & fixed mobile bottom navigation bar
│   │   ├── listings.js           # Listing & Provider card renderers + Save/Sold handlers
│   │   ├── search.js             # Keyword search, multi-criteria filtering & sorting
│   │   └── app.js                # Page controllers & interactive workflows
│   └── images/
│       └── logo-icon.svg         # Brand mark SVG
└── README.md
```

---

## 3. Running Locally

Start any lightweight static server in the project root directory:

```bash
# Using Python 3
python3 -m http.server 8080

# Or using Node.js serve
npx serve -l 8080
```

Then open `http://localhost:8080` in your browser.

