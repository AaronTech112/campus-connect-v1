/**
 * CampusConnect — FULAFIA Mock Data Store (3-Pillar Architecture)
 * Pillars:
 *  1. services    — Student skills & campus services (designers, devs, barbers, hair, laundry, tutors)
 *  2. marketplace — Brand new & fairly used physical goods (laptops, phones, fashion, hostel gear)
 *  3. food        — Student food spots, pastries, snacks & chilled drinks
 */

window.CC_INITIAL_DATA = {
  campus: {
    id: 'fulafia',
    shortName: 'FULAFIA',
    fullName: 'Federal University of Lafia',
    state: 'Nasarawa State',
    locations: [
      'Permanent Site (Gandare)',
      'Take-off Site (Akunza)',
      'Gandu Student Lodge Area',
      'Mararraba Akunza',
      'Sabon Pegi',
      'Bukan Sidi',
      'Millionaires Quarters',
      'Female Hostel Block A',
      'Male Hostel Block B'
    ],
    departments: [
      'Computer Science',
      'Software Engineering',
      'Cyber Security',
      'Mass Communication',
      'Biochemistry',
      'Microbiology',
      'Economics',
      'Accounting',
      'Business Administration',
      'Medicine & Surgery',
      'English & Literary Studies',
      'Fine & Applied Arts',
      'Political Science',
      'Mathematics',
      'Industrial Chemistry',
      'Sociology'
    ],
    levels: ['100 Level', '200 Level', '300 Level', '400 Level', '500 Level']
  },

  currentUser: {
    id: 'usr-current',
    fullName: 'Tunde Adeyemi',
    email: 'tunde.adeyemi@student.fulafia.edu.ng',
    university: 'Federal University of Lafia (FULAFIA)',
    department: 'Computer Science',
    level: '400 Level',
    matricNumber: 'FUL/SCI/22/1048',
    campusLocation: 'Permanent Site (Gandare)',
    whatsapp: '2348091234501',
    verificationStatus: 'verified',
    joinedDate: 'October 2024',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    bio: 'Final year Computer Science student at FULAFIA. UI/UX Designer & Frontend Developer building clean mobile & web interfaces for student startups and departmental projects.',
    skillsOffered: ['UI/UX Design (Figma)', 'Web Development', 'Pitch Deck Design', 'CSC 201 & 301 Tutoring'],
    responseRate: '98%',
    responseTime: 'Usually replies in 10 mins'
  },

  popularSearches: [
    'UI/UX designer',
    'Barber',
    'Pastries',
    'Laptop',
    'Fairly used',
    'Photographer',
    'Braids',
    'Parfait',
    'Laundry',
    'Calculator'
  ],

  defaultSearchHistory: [
    'HP EliteBook laptop',
    'Barber in Gandu',
    'Meatpies & pastries',
    'UI/UX designer'
  ],

  categories: [
    {
      id: 'services',
      name: 'Services',
      shortDesc: 'Design, barbing, hair, tutoring & laundry',
      tagline: 'Hire skilled FULAFIA students for tech, design, grooming, beauty, tutoring & laundry',
      icon: 'bi-briefcase-fill',
      accent: '#3730A3',
      softBg: '#EEF2FF',
      subcategories: [
        'All',
        'Design & Tech',
        'Barbing & Grooming',
        'Hair & Beauty',
        'Photography & Video',
        'Academic Tutoring',
        'Laundry & Errands'
      ]
    },
    {
      id: 'marketplace',
      name: 'Marketplace',
      shortDesc: 'New & fairly used gadgets, fashion & gear',
      tagline: 'Buy & sell brand new or fairly used laptops, phones, fashion, textbooks & hostel items',
      icon: 'bi-shop',
      accent: '#1D4ED8',
      softBg: '#EFF6FF',
      subcategories: [
        'All',
        'Laptops & PCs',
        'Phones & Gadgets',
        'Fashion & Accessories',
        'Hostel Furniture',
        'Textbooks & Calculators',
        'Appliances'
      ]
    },
    {
      id: 'food',
      name: 'Food & Snacks',
      shortDesc: 'Pastries, parfait, meals & chilled drinks',
      tagline: 'Order freshly baked pastries, homemade meals, parfait, shawarma & chilled drinks on campus',
      icon: 'bi-cup-hot-fill',
      accent: '#B45309',
      softBg: '#FFFBEB',
      subcategories: [
        'All',
        'Pastries & Small Chops',
        'Cooked Meals',
        'Parfait & Drinks',
        'Grills & Shawarma'
      ]
    }
  ],

  listings: [
    // ==================== 1. SERVICES (SKILLS + SERVICES COMBINED) ====================
    {
      id: 'lst-101',
      title: 'Product UI/UX Design & Mobile App Prototyping in Figma',
      category: 'services',
      subcategory: 'Design & Tech',
      price: 15000,
      priceLabel: 'From ₦15,000',
      pricingType: 'Starting price',
      condition: null,
      featured: true,
      isPopular: true,
      status: 'active',
      createdAt: '2026-11-28T14:30:00Z',
      postedAgo: '2 hours ago',
      location: 'Permanent Site (Gandare)',
      views: 184,
      savedCount: 39,
      availability: 'Available for Final Year Projects & Startups',
      turnaround: '3–5 days delivery',
      images: [
        'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=900&q=80'
      ],
      description: 'Need a clean, modern user interface for your final year CSC/SWE project, hackathon demo, or student startup? I design mobile-first web and app interfaces in Figma with interactive clickable prototypes, complete style guides, and developer handoff notes.\n\nPackage includes:\n• Up to 12 custom mobile or web screens\n• Interactive Figma prototype for project defense\n• Component library & typography system\n• 2 rounds of fast revisions',
      provider: {
        id: 'usr-current',
        name: 'Tunde Adeyemi',
        department: 'Computer Science',
        level: '400 Level',
        verified: true,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
        whatsapp: '2348091234501',
        rating: 4.9,
        reviewsCount: 28
      }
    },
    {
      id: 'lst-201',
      title: 'Executive Campus Barber — Sharp Fades, Beard Trim & Home Service',
      category: 'services',
      subcategory: 'Barbing & Grooming',
      price: 1500,
      priceLabel: '₦1,500 / cut',
      pricingType: 'Fixed price',
      condition: null,
      featured: true,
      isPopular: true,
      status: 'active',
      createdAt: '2026-11-29T08:00:00Z',
      postedAgo: '4 hours ago',
      location: 'Gandu Student Lodge Area',
      views: 315,
      savedCount: 68,
      availability: 'Open daily • 9 AM – 9 PM',
      turnaround: '35 mins per cut',
      images: [
        'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=900&q=80'
      ],
      description: 'Cleanest low taper fades, burst fades, waves, and razor line-ups around Gandu and Permanent Site. Fully sterilized clippers, backup power generator (no NEPA stories!), and aftershave treatment.\n\n• Regular studio cut: ₦1,500\n• Beard trim & dye: ₦1,000\n• Hostel / Lodge call-out service: ₦2,500',
      provider: {
        id: 'usr-201',
        name: 'Victor Audu (Vicky Cutz)',
        department: 'Economics',
        level: '300 Level',
        verified: true,
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
        whatsapp: '2348091234506',
        rating: 4.9,
        reviewsCount: 64
      }
    },
    {
      id: 'lst-102',
      title: 'Flyer, Event Poster & Brand Identity Graphic Designer',
      category: 'services',
      subcategory: 'Design & Tech',
      price: 4500,
      priceLabel: '₦4,500 / flyer',
      pricingType: 'Fixed rate',
      condition: null,
      featured: false,
      isPopular: true,
      status: 'active',
      createdAt: '2026-11-28T10:15:00Z',
      postedAgo: '6 hours ago',
      location: 'Gandu Student Lodge Area',
      views: 142,
      savedCount: 27,
      availability: '24-hour express delivery available',
      turnaround: '24 hours',
      images: [
        'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?auto=format&fit=crop&w=900&q=80'
      ],
      description: 'Stand out on campus WhatsApp statuses and Instagram! I design high-converting flyers for student businesses, departmental dinners, SUG campaigns, church fellowships, and birthday shoots.\n\nDeliverables in high-res PNG, PDF print-ready format, and social media dimensions.',
      provider: {
        id: 'usr-102',
        name: 'Chinedu Okafor',
        department: 'Fine & Applied Arts',
        level: '300 Level',
        verified: true,
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
        whatsapp: '2348091234502',
        rating: 4.8,
        reviewsCount: 41
      }
    },
    {
      id: 'lst-202',
      title: 'Knotless Braids, Boho Curls & Frontal Wig Installation',
      category: 'services',
      subcategory: 'Hair & Beauty',
      price: 6000,
      priceLabel: 'From ₦6,000',
      pricingType: 'Style dependent',
      condition: null,
      featured: false,
      isPopular: true,
      status: 'active',
      createdAt: '2026-11-27T13:10:00Z',
      postedAgo: '1 day ago',
      location: 'Mararraba Akunza',
      views: 248,
      savedCount: 61,
      availability: 'Book 1 day ahead via WhatsApp',
      turnaround: '2–4 hours',
      images: [
        'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80'
      ],
      description: 'Neat, painless, and fast hair styling for FULAFIA ladies! Whether you want medium knotless braids, goddess boho braids, cornrows, or sleek wig revamping and installation before your next class or event.\n\n• Stitch cornrows: ₦4,000\n• Medium knotless braids: ₦6,500\n• Frontal installation & styling: ₦7,500',
      provider: {
        id: 'usr-202',
        name: 'Blessing Oche',
        department: 'Mass Communication',
        level: '300 Level',
        verified: true,
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
        whatsapp: '2348091234507',
        rating: 4.9,
        reviewsCount: 49
      }
    },
    {
      id: 'lst-103',
      title: 'Campus Portrait, Convocation & Birthday Photographer',
      category: 'services',
      subcategory: 'Photography & Video',
      price: 12000,
      priceLabel: '₦12,000 / session',
      pricingType: 'Per session',
      condition: null,
      featured: false,
      isPopular: true,
      status: 'active',
      createdAt: '2026-11-27T16:40:00Z',
      postedAgo: '1 day ago',
      location: 'Take-off Site (Akunza)',
      views: 210,
      savedCount: 54,
      availability: 'Weekends & afternoons',
      turnaround: '48 hours edited delivery',
      images: [
        'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=900&q=80'
      ],
      description: 'Professional outdoor & studio-lit portrait shoots right here at FULAFIA Permanent Site or Akunza. Perfect for birthdays, departmental executives, matriculation, and convocation shoots.\n\n• 6 high-end retouched images + all raw soft copies\n• Sony Alpha A7III + 85mm prime lens\n• Portable strobe lighting included',
      provider: {
        id: 'usr-103',
        name: 'Emmanuel Danjuma',
        department: 'Mass Communication',
        level: '400 Level',
        verified: true,
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
        whatsapp: '2348091234503',
        rating: 5.0,
        reviewsCount: 33
      }
    },
    {
      id: 'lst-203',
      title: 'Express Student Laundry, Starch & Ironing (Free Lodge Pickup)',
      category: 'services',
      subcategory: 'Laundry & Errands',
      price: 3500,
      priceLabel: '₦3,500 / basket',
      pricingType: 'Per basket (15 clothes)',
      condition: null,
      featured: false,
      isPopular: true,
      status: 'active',
      createdAt: '2026-11-26T11:00:00Z',
      postedAgo: '2 days ago',
      location: 'Gandu Student Lodge Area',
      views: 173,
      savedCount: 35,
      availability: 'Pickup Mon–Sat • 48hr turnaround',
      turnaround: '48 hours',
      images: [
        'https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=900&q=80'
      ],
      description: 'Focus on your lectures and exams while we handle your laundry! We pick up your clothes from your lodge in Gandu, Akunza, or Permanent Site, wash with premium detergent, steam-iron, fold neatly, and deliver back within 48 hours.\n\n• 15-piece student basket: ₦3,500\n• Duvet / Bedsheet wash: ₦2,000\n• Ironing only (10 pieces): ₦1,500',
      provider: {
        id: 'usr-203',
        name: 'Musa Abdullahi',
        department: 'Business Administration',
        level: '400 Level',
        verified: true,
        avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=300&q=80',
        whatsapp: '2348091234508',
        rating: 4.7,
        reviewsCount: 31
      }
    },
    {
      id: 'lst-104',
      title: 'Full-Stack Web & Final Year Project Developer (Python / Django / JS)',
      category: 'services',
      subcategory: 'Design & Tech',
      price: 25000,
      priceLabel: 'From ₦25,000',
      pricingType: 'Project-based',
      condition: null,
      featured: false,
      isPopular: false,
      status: 'active',
      createdAt: '2026-11-26T09:20:00Z',
      postedAgo: '2 days ago',
      location: 'Permanent Site (Gandare)',
      views: 118,
      savedCount: 22,
      availability: 'Open for 2 new projects this month',
      turnaround: '1–2 weeks',
      images: [
        'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80'
      ],
      description: 'Building a web platform for your student business or need technical guidance and clean implementation for your 400L project? I build fast, responsive web applications and walk you through every line of code so you can defend your project with 100% confidence.',
      provider: {
        id: 'usr-104',
        name: 'Sadiq Abubakar',
        department: 'Software Engineering',
        level: '400 Level',
        verified: true,
        avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80',
        whatsapp: '2348091234504',
        rating: 4.9,
        reviewsCount: 19
      }
    },
    {
      id: 'lst-105',
      title: '100L–200L Calculus, Statistics & Engineering Maths Private Tutor',
      category: 'services',
      subcategory: 'Academic Tutoring',
      price: 3000,
      priceLabel: '₦3,000 / week',
      pricingType: 'Weekly sessions',
      condition: null,
      featured: false,
      isPopular: false,
      status: 'active',
      createdAt: '2026-11-25T09:00:00Z',
      postedAgo: '3 days ago',
      location: 'Permanent Site (Gandare)',
      views: 96,
      savedCount: 18,
      availability: 'Mon, Wed & Fri (4 PM – 6 PM)',
      turnaround: '3 sessions per week',
      images: [
        'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=900&q=80'
      ],
      description: 'Struggling with MTH 101, MTH 102, or STA 201? I break down complex calculus, differential equations, and probability questions using past FULAFIA exam questions. One-on-one or small study groups of max 4 students at the Faculty of Science reading room.',
      provider: {
        id: 'usr-105',
        name: 'Grace Agbo',
        department: 'Mathematics',
        level: '400 Level',
        verified: true,
        avatar: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=300&q=80',
        whatsapp: '2348091234505',
        rating: 4.9,
        reviewsCount: 24
      }
    },
    {
      id: 'lst-204',
      title: 'Soft Glam Makeup & Gele Tying for Birthdays, Shoot & Matric',
      category: 'services',
      subcategory: 'Hair & Beauty',
      price: 8000,
      priceLabel: '₦8,000 / session',
      pricingType: 'Per session',
      condition: null,
      featured: false,
      isPopular: false,
      status: 'active',
      createdAt: '2026-11-25T15:00:00Z',
      postedAgo: '3 days ago',
      location: 'Sabon Pegi',
      views: 129,
      savedCount: 29,
      availability: 'Available 7 days a week',
      turnaround: '1 hour',
      images: [
        'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80'
      ],
      description: 'Skin-like, sweat-resistant soft glam makeup tailored for Lafia weather! Includes brow sculpting, mink lashes, and complimentary lip gloss touch-up kit. Studio walk-in at Sabon Pegi or home service to your hostel.',
      provider: {
        id: 'usr-204',
        name: 'Halima Musa',
        department: 'Sociology',
        level: '200 Level',
        verified: false,
        avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80',
        whatsapp: '2348091234509',
        rating: 4.8,
        reviewsCount: 16
      }
    },

    // ==================== 2. MARKETPLACE (BRAND NEW & FAIRLY USED GOODS) ====================
    {
      id: 'lst-401',
      title: 'HP EliteBook 840 G6 — Core i5 (8th Gen), 16GB RAM, 256GB SSD',
      category: 'marketplace',
      subcategory: 'Laptops & PCs',
      price: 215000,
      priceLabel: '₦215,000',
      pricingType: 'Slightly negotiable',
      condition: 'Fairly Used',
      featured: true,
      isPopular: true,
      status: 'active',
      createdAt: '2026-11-29T07:15:00Z',
      postedAgo: '5 hours ago',
      location: 'Permanent Site (Gandare)',
      views: 428,
      savedCount: 93,
      availability: 'Available for physical inspection at Faculty of Computing',
      turnaround: 'Instant handover',
      images: [
        'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80'
      ],
      description: 'Selling my super clean HP EliteBook 840 G6 because I recently upgraded after my SIWES internship. Zero scratches, keyboard backlight works perfectly, and battery lasts 5+ hours of continuous coding or movie streaming.\n\nSpecs:\n• Intel Core i5-8365U Processor\n• 16GB DDR4 RAM / 256GB NVMe Fast SSD\n• 14-inch Full HD IPS Anti-Glare Display\n• Bang & Olufsen Audio, Type-C Charging, Fingerprint Reader\n• Original 65W HP Blue-pin Charger + Free Laptop Sleeve included',
      provider: {
        id: 'usr-current',
        name: 'Tunde Adeyemi',
        department: 'Computer Science',
        level: '400 Level',
        verified: true,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
        whatsapp: '2348091234501',
        rating: 4.9,
        reviewsCount: 28
      }
    },
    {
      id: 'lst-303',
      title: 'Unisex Heavyweight Streetwear Tees, Cargo Pants & Tote Bags',
      category: 'marketplace',
      subcategory: 'Fashion & Accessories',
      price: 7500,
      priceLabel: '₦7,500',
      pricingType: 'Per item',
      condition: 'Brand New',
      featured: true,
      isPopular: false,
      status: 'active',
      createdAt: '2026-11-28T14:20:00Z',
      postedAgo: '1 day ago',
      location: 'Permanent Site (Gandare)',
      views: 194,
      savedCount: 44,
      availability: 'Sizes M, L, XL, XXL in stock',
      turnaround: 'Free campus meetup delivery',
      images: [
        'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=80'
      ],
      description: 'Upgrade your lecture wardrobe with breathable 100% cotton drop-shoulder tees, durable canvas tote bags for notebooks/laptops, and relaxed-fit cargo trousers.\n\n• Heavyweight Drop-Shoulder Tee: ₦7,500\n• Aesthetic Corduroy Tote Bag (with zipper): ₦4,000\n• 6-Pocket Combat Cargo Pants: ₦12,500',
      provider: {
        id: 'usr-303',
        name: 'Kemi Olawale (Kemi Fits)',
        department: 'Accounting',
        level: '300 Level',
        verified: true,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
        whatsapp: '2348091234512',
        rating: 4.8,
        reviewsCount: 38
      }
    },
    {
      id: 'lst-402',
      title: '6kg Camping Gas Cylinder + Burner Ring (Graduating Student Sale)',
      category: 'marketplace',
      subcategory: 'Appliances',
      price: 16500,
      priceLabel: '₦16,500',
      pricingType: 'Fixed price',
      condition: 'Fairly Used',
      featured: false,
      isPopular: true,
      status: 'active',
      createdAt: '2026-11-28T17:30:00Z',
      postedAgo: '18 hours ago',
      location: 'Gandu Student Lodge Area',
      views: 189,
      savedCount: 41,
      availability: 'Pickup at Gandu any time today',
      turnaround: 'Ready for pickup',
      images: [
        'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=900&q=80'
      ],
      description: 'Finished my final exams and clearing out my lodge! 6kg steel gas cylinder bought brand new last session. No rust, valve is 100% tight and safe, comes with heavy-duty burner ring and still has about 1.5kg of gas inside.',
      provider: {
        id: 'usr-402',
        name: 'Samuel Eze',
        department: 'Economics',
        level: '400 Level',
        verified: true,
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
        whatsapp: '2348091234514',
        rating: 4.8,
        reviewsCount: 12
      }
    },
    {
      id: 'lst-403',
      title: 'Casio fx-991EX ClassWiz Scientific Calculator + Drawing Set',
      category: 'marketplace',
      subcategory: 'Textbooks & Calculators',
      price: 9500,
      priceLabel: '₦9,500',
      pricingType: 'Fixed price',
      condition: 'Fairly Used',
      featured: false,
      isPopular: false,
      status: 'active',
      createdAt: '2026-11-27T19:00:00Z',
      postedAgo: '2 days ago',
      location: 'Permanent Site (Gandare)',
      views: 145,
      savedCount: 33,
      availability: 'Meetup at Faculty of Science',
      turnaround: 'Same day',
      images: [
        'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?auto=format&fit=crop&w=900&q=80'
      ],
      description: 'Original solar + battery Casio fx-991EX ClassWiz calculator (552 functions, matrix & equation solver). Essential for 100L/200L Science, Maths, and Computing students. Screen is crystal clear with slide-on hard cover included.',
      provider: {
        id: 'usr-403',
        name: 'Ibrahim Aliyu',
        department: 'Industrial Chemistry',
        level: '300 Level',
        verified: true,
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
        whatsapp: '2348091234515',
        rating: 4.9,
        reviewsCount: 9
      }
    },
    {
      id: 'lst-304',
      title: 'Minimalist Blue-Light Glasses, Silver Watches & Leather Straps',
      category: 'marketplace',
      subcategory: 'Fashion & Accessories',
      price: 5500,
      priceLabel: '₦5,500',
      pricingType: 'Per piece',
      condition: 'Brand New',
      featured: false,
      isPopular: false,
      status: 'active',
      createdAt: '2026-11-26T10:00:00Z',
      postedAgo: '3 days ago',
      location: 'Millionaires Quarters',
      views: 138,
      savedCount: 26,
      availability: 'In stock — inspect before paying',
      turnaround: 'Same-day meetup at Faculty',
      images: [
        'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=80'
      ],
      description: 'Protect your eyes during late-night coding or reading sessions with anti-glare blue-light blocking frames, or elevate your outfit with classic stainless steel & leather watches. All watches come in a neat gift box.',
      provider: {
        id: 'usr-304',
        name: 'Chisom Nwachukwu',
        department: 'Political Science',
        level: '200 Level',
        verified: true,
        avatar: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=300&q=80',
        whatsapp: '2348091234513',
        rating: 4.7,
        reviewsCount: 21
      }
    },
    {
      id: 'lst-404',
      title: 'Student Study Table, Padded Chair & Rechargeable Desk Lamp',
      category: 'marketplace',
      subcategory: 'Hostel Furniture',
      price: 24000,
      priceLabel: '₦24,000',
      pricingType: 'Negotiable',
      condition: 'Fairly Used',
      featured: false,
      isPopular: false,
      status: 'active',
      createdAt: '2026-11-26T12:10:00Z',
      postedAgo: '3 days ago',
      location: 'Mararraba Akunza',
      views: 167,
      savedCount: 37,
      availability: 'Inspect at Akunza',
      turnaround: 'Pickup ready',
      images: [
        'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=900&q=80'
      ],
      description: 'Sturdy wooden reading desk with storage drawer, comfortable padded iron-frame chair, and a free USB rechargeable LED reading lamp. Ideal for a fresher or anyone moving into a self-con lodge in Akunza or Gandu.',
      provider: {
        id: 'usr-404',
        name: 'Fatima Suleiman',
        department: 'English & Literary Studies',
        level: '400 Level',
        verified: true,
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
        whatsapp: '2348091234516',
        rating: 5.0,
        reviewsCount: 14
      }
    },
    {
      id: 'lst-405',
      title: 'Samsung Galaxy A34 5G (128GB / 6GB RAM) — Awesome Graphite',
      category: 'marketplace',
      subcategory: 'Phones & Gadgets',
      price: 175000,
      priceLabel: '₦175,000',
      pricingType: 'Slightly negotiable',
      condition: 'Like New',
      featured: false,
      isPopular: true,
      status: 'active',
      createdAt: '2026-11-25T15:40:00Z',
      postedAgo: '4 days ago',
      location: 'Permanent Site (Gandare)',
      views: 276,
      savedCount: 52,
      availability: 'Inspect on campus during daytime',
      turnaround: 'Same day',
      images: [
        'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=900&q=80'
      ],
      description: 'Clean UK-used Samsung A34 5G with 120Hz Super AMOLED screen and 5000mAh two-day battery. Comes with original carton, receipt, 25W fast charger adapter, and two silicone cases. Never opened or repaired.',
      provider: {
        id: 'usr-405',
        name: 'Chinedu Okafor',
        department: 'Fine & Applied Arts',
        level: '300 Level',
        verified: true,
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
        whatsapp: '2348091234502',
        rating: 4.8,
        reviewsCount: 41
      }
    },

    // ==================== 3. FOOD & SNACKS (STUDENT VENDORS) ====================
    {
      id: 'lst-301',
      title: 'Amina’s Oven Fresh Meatpies, Cinnamon Rolls & Small Chops Box',
      category: 'food',
      subcategory: 'Pastries & Small Chops',
      price: 3500,
      priceLabel: '₦3,500 / box',
      pricingType: 'Combo platter',
      condition: null,
      featured: true,
      isPopular: true,
      status: 'active',
      createdAt: '2026-11-29T09:30:00Z',
      postedAgo: '3 hours ago',
      location: 'Permanent Site (Gandare)',
      views: 392,
      savedCount: 84,
      availability: 'Daily delivery across Permanent Site & Gandu (12 PM – 5 PM)',
      turnaround: 'Same-day delivery',
      images: [
        'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=80'
      ],
      description: 'Craving warm, flaky pastries after lectures? Amina’s Bakes makes fresh, generously filled beef meatpies, glazed cinnamon rolls, banana bread, and crunchy small chops boxes every morning.\n\n• Solo Student Treat Box (6 Samosa, 6 Spring rolls, Puff-puff + Peppered Chicken): ₦3,500\n• Rich Banana Bread Loaf (Chocolate chip / Walnut): ₦4,000\n• Pack of 4 Jumbo Beef Meatpies: ₦3,200\n• Birthday Parfait & Cake Foil Combos from ₦5,000',
      provider: {
        id: 'usr-301',
        name: 'Amina Bello (Amina’s Bakes)',
        department: 'Biochemistry',
        level: '300 Level',
        verified: true,
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
        whatsapp: '2348091234510',
        rating: 5.0,
        reviewsCount: 92
      }
    },
    {
      id: 'lst-302',
      title: 'Zainab’s Creamy Greek Yogurt Parfait & Tigernut Milk (Kunu Aya)',
      category: 'food',
      subcategory: 'Parfait & Drinks',
      price: 2500,
      priceLabel: '₦2,500 / 500ml cup',
      pricingType: 'Per cup / bottle',
      condition: null,
      featured: false,
      isPopular: true,
      status: 'active',
      createdAt: '2026-11-28T11:45:00Z',
      postedAgo: '1 day ago',
      location: 'Take-off Site (Akunza)',
      views: 221,
      savedCount: 51,
      availability: 'Available daily from 11 AM',
      turnaround: 'Instant pickup or bike delivery',
      images: [
        'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80'
      ],
      description: 'Beat the Lafia sun with thick, creamy layered Greek yogurt parfait topped with toasted granola, apples, grapes, coconut flakes, and pure honey. We also bottle ice-cold spiced Tigernut Milk (Kunu Aya) and Zobo with pineapple infusion!\n\n• 500ml Loaded Parfait Cup: ₦2,500\n• 75cl Chilled Tigernut Milk: ₦1,200\n• 75cl Fruity Zobo: ₦800',
      provider: {
        id: 'usr-302',
        name: 'Zainab Ibrahim',
        department: 'Microbiology',
        level: '400 Level',
        verified: true,
        avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
        whatsapp: '2348091234511',
        rating: 4.9,
        reviewsCount: 57
      }
    },
    {
      id: 'lst-501',
      title: 'Smoky Party Jollof Rice, Fried Plantain & Peppered Chicken Bowls',
      category: 'food',
      subcategory: 'Cooked Meals',
      price: 2200,
      priceLabel: '₦2,200 / bowl',
      pricingType: 'Per meal pack',
      condition: null,
      featured: false,
      isPopular: true,
      status: 'active',
      createdAt: '2026-11-29T10:00:00Z',
      postedAgo: '2 hours ago',
      location: 'Gandu Student Lodge Area',
      views: 264,
      savedCount: 63,
      availability: 'Hot meals ready 12 PM – 7 PM daily',
      turnaround: '20 mins campus delivery',
      images: [
        'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=900&q=80'
      ],
      description: 'Too tired to cook after evening lectures? Order hot, rich smoky party Jollof or Fried Rice served with sweet dodo (plantain), coleslaw, and tender peppered chicken or beef.\n\n• Student Classic Bowl (Jollof + Plantain + Chicken): ₦2,200\n• Stir-Fry Spaghetti & Peppered Turkey: ₦2,800\n• Weekend Soup Bowls (2L Egusi / Afang) available on pre-order',
      provider: {
        id: 'usr-501',
        name: 'Favour Ojo (Fav’s Kitchen)',
        department: 'Business Administration',
        level: '300 Level',
        verified: true,
        avatar: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=300&q=80',
        whatsapp: '2348091234517',
        rating: 4.9,
        reviewsCount: 47
      }
    },
    {
      id: 'lst-502',
      title: 'Loaded Beef & Chicken Shawarma + Grilled Asun Night Spot',
      category: 'food',
      subcategory: 'Grills & Shawarma',
      price: 2800,
      priceLabel: '₦2,800 / wrap',
      pricingType: 'Double sausage',
      condition: null,
      featured: false,
      isPopular: false,
      status: 'active',
      createdAt: '2026-11-28T19:00:00Z',
      postedAgo: '16 hours ago',
      location: 'Mararraba Akunza',
      views: 198,
      savedCount: 42,
      availability: 'Evenings • 4 PM – 10 PM daily',
      turnaround: '15 mins fresh grill',
      images: [
        'https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&w=900&q=80'
      ],
      description: 'Creamy, spicy, generously stuffed chicken & beef shawarma wrapped fresh to order right near Akunza junction. Also serving peppered spicy Asun and grilled catfish on weekends!\n\n• Classic Chicken Shawarma (Double Sausage): ₦2,800\n• Jumbo Mixed Beef & Chicken Shawarma: ₦3,500\n• Spicy Asun Pack: ₦3,000',
      provider: {
        id: 'usr-502',
        name: 'Danladi Grill House',
        department: 'Economics',
        level: '400 Level',
        verified: true,
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
        whatsapp: '2348091234518',
        rating: 4.8,
        reviewsCount: 39
      }
    }
  ],

  notifications: [
    {
      id: 'notif-1',
      type: 'verified',
      title: 'Your student account has been verified',
      message: 'Welcome to the verified FULAFIA community! Your listings now carry the blue Student Verification badge for higher trust.',
      time: '15 mins ago',
      unread: true,
      link: 'profile.html',
      icon: 'bi-patch-check-fill',
      iconClass: 'notif-icon-emerald'
    },
    {
      id: 'notif-2',
      type: 'saved',
      title: 'Someone saved your listing',
      message: 'Amina Bello and 3 other students at Permanent Site bookmarked your "HP EliteBook 840 G6 — Core i5 (8th Gen)" listing.',
      time: '2 hours ago',
      unread: true,
      link: 'listing-details.html?id=lst-401',
      icon: 'bi-heart-fill',
      iconClass: 'notif-icon-rose'
    },
    {
      id: 'notif-3',
      type: 'published',
      title: 'Your listing has been published',
      message: '"Product UI/UX Design & Mobile App Prototyping in Figma" is live and discoverable under FULAFIA Services.',
      time: 'Yesterday',
      unread: false,
      link: 'listing-details.html?id=lst-101',
      icon: 'bi-megaphone-fill',
      iconClass: 'notif-icon-indigo'
    },
    {
      id: 'notif-4',
      type: 'expiring',
      title: 'Your listing is about to expire in 3 days',
      message: 'Renew your Marketplace listing "HP EliteBook 840 G6" with one tap to keep it at the top of campus search results, or mark it as sold.',
      time: '2 days ago',
      unread: false,
      link: 'profile.html',
      icon: 'bi-clock-history',
      iconClass: 'notif-icon-amber'
    }
  ],

  conversations: [
    {
      id: 'conv-lst-301',
      listingId: 'lst-301',
      listingTitle: 'Amina’s Oven Fresh Meatpies, Cinnamon Rolls & Small Chops Box',
      listingPrice: '₦3,500 / box',
      listingImage: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=300&q=80',
      sellerName: 'Amina Bello (Amina’s Bakes)',
      sellerDept: 'Biochemistry • 300 Level',
      sellerAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
      sellerPhone: '2348091234510',
      sellerVerified: true,
      unreadCount: 1,
      updatedAt: '12 mins ago',
      messages: [
        {
          id: 'm-1',
          sender: 'me',
          text: 'Hi Amina, is the Solo Student Treat Box available for delivery to Faculty of Computing by 2 PM?',
          offerAmount: null,
          time: '1:40 PM'
        },
        {
          id: 'm-2',
          sender: 'seller',
          text: 'Yes! Fresh batch just came out of the oven. Send your exact hall or tap WhatsApp if you want it dropped at the Faculty gate.',
          offerAmount: null,
          time: '1:48 PM'
        }
      ]
    },
    {
      id: 'conv-lst-402',
      listingId: 'lst-402',
      listingTitle: '6kg Camping Gas Cylinder + Burner Ring (Graduating Student Sale)',
      listingPrice: '₦16,500',
      listingImage: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=300&q=80',
      sellerName: 'Samuel Eze',
      sellerDept: 'Economics • 400 Level',
      sellerAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
      sellerPhone: '2348091234514',
      sellerVerified: true,
      unreadCount: 0,
      updatedAt: 'Yesterday',
      messages: [
        {
          id: 'm-3',
          sender: 'me',
          text: 'Hello Samuel, can I inspect the gas cylinder at Gandu tomorrow? Would you take ₦15,000?',
          offerAmount: 15000,
          time: 'Yesterday'
        }
      ]
    }
  ],

  adminData: {
    metrics: {
      totalStudents: 2840,
      pendingVerifications: 4,
      verifiedStudents: 2418,
      activeListings: 612,
      reportedListings: 2
    },
    verificationQueue: [
      {
        id: 'ver-101',
        studentName: 'Halima Musa',
        matricNumber: 'FUL/SOC/24/2109',
        department: 'Sociology',
        level: '200 Level',
        email: 'halima.musa@student.fulafia.edu.ng',
        submittedAt: '22 mins ago',
        status: 'pending',
        idCardPreview: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=600&q=80',
        studentAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80',
        note: 'FULAFIA Student ID Card + Course Registration Form (2025/2026 Session)'
      },
      {
        id: 'ver-102',
        studentName: 'Bulus Yohanna',
        matricNumber: 'FUL/CSC/23/1184',
        department: 'Cyber Security',
        level: '300 Level',
        email: 'bulus.yohanna@student.fulafia.edu.ng',
        submittedAt: '1 hour ago',
        status: 'pending',
        idCardPreview: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=600&q=80',
        studentAvatar: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=300&q=80',
        note: 'Library ID Card + Departmental Fee Receipt'
      },
      {
        id: 'ver-103',
        studentName: 'Deborah Ocheme',
        matricNumber: 'FUL/MED/24/0042',
        department: 'Medicine & Surgery',
        level: '200 Level',
        email: 'deborah.ocheme@student.fulafia.edu.ng',
        submittedAt: '3 hours ago',
        status: 'pending',
        idCardPreview: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=600&q=80',
        studentAvatar: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=300&q=80',
        note: 'College of Medicine ID Card (Permanent Site)'
      },
      {
        id: 'ver-104',
        studentName: 'Usman Danladi',
        matricNumber: 'FUL/MGT/25/3091',
        department: 'Accounting',
        level: '100 Level',
        email: 'usman.danladi@student.fulafia.edu.ng',
        submittedAt: '5 hours ago',
        status: 'pending',
        idCardPreview: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=600&q=80',
        studentAvatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=300&q=80',
        note: 'Provisional Admission Letter + School Fees Receipt'
      }
    ],
    reportedListings: [
      {
        id: 'rep-01',
        listingId: 'lst-405',
        listingTitle: 'Samsung Galaxy A34 5G (128GB / 6GB RAM)',
        reporter: 'Anonymous Student (200L)',
        reason: 'Seller took long to reply on WhatsApp',
        reportedAt: '4 hours ago',
        status: 'open'
      },
      {
        id: 'rep-02',
        listingId: 'lst-204',
        listingTitle: 'Soft Glam Makeup & Gele Tying',
        reporter: 'Kemi Olawale',
        reason: 'Provider has not completed student ID verification yet',
        reportedAt: '1 day ago',
        status: 'open'
      }
    ],
    recentActivity: [
      { id: 'act-1', text: 'Amina Bello published "Amina’s Oven Fresh Meatpies & Small Chops"', time: '3 hours ago', type: 'listing' },
      { id: 'act-2', text: 'Tunde Adeyemi listed "HP EliteBook 840 G6" (Fairly Used) in Marketplace', time: '5 hours ago', type: 'marketplace' },
      { id: 'act-3', text: 'Admin verified Grace Agbo (FUL/SCI/22/0819 • Mathematics)', time: 'Yesterday', type: 'verify' },
      { id: 'act-4', text: '19 new FULAFIA students joined CampusConnect this week', time: '2 days ago', type: 'user' }
    ]
  }
};
