/**
 * VERRE — Central Template Configuration
 * Edit this single file to rebrand the entire website in minutes.
 */

export const siteConfig = {
  features: {
    enableSmoothScroll: true,
    enableIntroCurtain: true,
  },

  /**
   * Zero-backend email form integration.
   * Leave endpoints empty to run in clean Interactive Demo Mode.
   * - For Formspree: set formProvider to 'formspree' and paste your endpoint URL (e.g. 'https://formspree.io/f/xxxxxx').
   * - For Web3Forms: set formProvider to 'web3forms' and paste your access key.
   */
  integrations: {
    formProvider: 'demo', // 'demo' | 'formspree' | 'web3forms'
    formspreeEndpoint: '',
    web3formsAccessKey: '',
    subjectPrefix: '[VERRE]',
  },

  brand: {
    name: 'VERRE',
    tagline: 'Seasonal Gastronomy & Cellar Wine',
    eyebrow: 'SOHO · NEW YORK · EST. 2019',
    seasonLabel: 'Autumn / Winter 2026',
    heroHeadlineLead: 'HEARTH',
    heroHeadlineItalic: '&',
    heroHeadlineEnd: 'CELLAR',
    heroSubcopy:
      'An intimate dining room devoted to wood-fired seasonal cuisine and rare old-world vintages.',
    dressCode: 'Smart Elegant',
    copyright: '© 2026 VERRE Dining Room. All rights reserved.',
  },

  contact: {
    addressLine1: '142 Mercer Street',
    addressLine2: 'SoHo, New York, NY 10012',
    coordinates: '40.7243° N, 74.0005° W',
    phone: '+1 (212) 555-0194',
    emails: {
      reservations: 'reservations@verredining.com',
      events: 'events@verredining.com',
      press: 'press@verredining.com',
    },
    mapsUrl: 'https://maps.google.com/?q=142+Mercer+Street+New+York',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=142+Mercer+Street,+New+York,+NY+10012&t=&z=15&ie=UTF8&iwloc=&output=embed',
    parking: 'Complimentary evening valet available from 5:30 PM',
    instagram: 'https://instagram.com',
    hours: [
      { label: 'Dinner', value: 'Tue – Sun · 17:30 – 23:00' },
      { label: 'Wine Bar', value: 'Tue – Sun · 17:00 – 00:30' },
      { label: 'Closed', value: 'Monday' },
    ],
    weeklyHours: [
      { day: 'Monday', time: 'Closed' },
      { day: 'Tuesday', time: '5:30 PM – 11:00 PM' },
      { day: 'Wednesday', time: '5:30 PM – 11:00 PM' },
      { day: 'Thursday', time: '5:30 PM – 11:00 PM' },
      { day: 'Friday', time: '5:00 PM – 12:30 AM' },
      { day: 'Saturday', time: '5:00 PM – 12:30 AM' },
      { day: 'Sunday', time: '5:00 PM – 10:30 PM' },
    ],
    seatings: ['18:00', '19:30', '21:00'],
  },

  images: {
    hero: '/images/hero.webp',
    chefPortrait: '/images/chef.webp',
    chefDetail: '/images/chef-detail.webp',
    reservationSide: '/images/space-cellar.webp',
    exterior: '/images/space-main.webp',
  },

  philosophy: {
    chapter: '01 — THE HOUSE',
    headline: 'Restraint on the plate. Warmth in the room.',
    body: 'At Verre, every dish begins with peak-season Northeast harvests, dry-aged cuts, and line-caught coastal fish—prepared over white oak embers and paired with grower champagnes and small-production European wines.',
    quote:
      '“Great dining needs no spectacle—only honest ingredients, quiet precision, and a glass poured at the right moment.”',
    chefName: 'Chef Julian Mercer',
    chefRole: 'Executive Chef & Co-Founder',
  },

  signatureDishes: [
    {
      name: 'Dry-Aged Prime Ribeye',
      course: 'Main · White Oak Hearth',
      image: '/images/dish-ribeye.webp',
    },
    {
      name: 'Hokkaido Scallop',
      course: 'Starter · Brown Butter Dashi',
      image: '/images/dish-scallop.webp',
    },
    {
      name: 'Black Truffle Tagliolini',
      course: 'Main · Périgord Truffle',
      image: '/images/dish-truffle.webp',
    },
    {
      name: 'Smoked Rosemary Negroni',
      course: 'Cellar · Bar Program',
      image: '/images/dish-cocktail.webp',
    },
    {
      name: 'Grower Champagne Pour',
      course: 'Cellar · 1,200 Labels',
      image: '/images/dish-champagne.webp',
    },
  ],

  menuCategories: [
    {
      id: 'starters',
      label: 'Starters',
      items: [
        {
          name: 'Bluefin Crudo',
          price: '$26',
          description: 'White soy, pickled green strawberry, Meyer lemon oil, chive blossom.',
          tag: "Chef's Pick",
          image: '/images/dish-crudo.webp',
        },
        {
          name: 'Hokkaido Scallop',
          price: '$28',
          description: 'Brown butter dashi, charred leek, finger lime, toasted buckwheat.',
          image: '/images/dish-scallop.webp',
        },
        {
          name: 'Wagyu Beef Tartare',
          price: '$25',
          description: 'Hand-cut A5 cap, smoked egg yolk, shallot jam, grilled sourdough.',
          image: '/images/dish-tartare.webp',
        },
        {
          name: 'Heirloom Beetroot & Burrata',
          price: '$21',
          description: 'Salt-baked golden beets, aged balsamic, pistachio dukkah, tarragon.',
          tag: 'Vegetarian',
          image: '/images/dish-burrata.webp',
        },
        {
          name: 'Seared Hudson Foie Gras',
          price: '$31',
          description: 'Spiced fig compote, toasted brioche, Sauternes reduction.',
          image: '/images/dish-foiegras.webp',
        },
      ],
    },
    {
      id: 'mains',
      label: 'Mains',
      items: [
        {
          name: 'Dry-Aged Prime Ribeye (14oz)',
          price: '$68',
          description: '45-day aged over white oak, bone marrow jus, charred pearl onions.',
          tag: "Chef's Pick",
          image: '/images/dish-ribeye.webp',
        },
        {
          name: 'Line-Caught Black Cod',
          price: '$48',
          description: 'Champagne beurre blanc, braised fennel, trout roe, sea beans.',
          image: '/images/dish-cod.webp',
        },
        {
          name: 'Roast Rohan Duck Breast',
          price: '$52',
          description: 'Black cherry glaze, parsnip purée, crispy salsify, thyme jus.',
          image: '/images/dish-duck.webp',
        },
        {
          name: 'Hand-Cut Black Truffle Tagliolini',
          price: '$44',
          description: '36-month Parmigiano-Reggiano, cultured butter, Périgord truffle.',
          tag: 'Vegetarian',
          image: '/images/dish-truffle.webp',
        },
        {
          name: 'Herb-Crusted Rack of Lamb',
          price: '$58',
          description: 'Smoked eggplant, baby artichokes, rosemary lamb demi-glace.',
          image: '/images/dish-lamb.webp',
        },
      ],
    },
    {
      id: 'tasting',
      label: 'Tasting',
      items: [
        {
          name: 'The Autumn Progression (6 Courses)',
          price: '$165',
          description:
            'Seasonal chef tasting curated daily from market arrivals. Optional sommelier wine pairing $110.',
          tag: "Chef's Pick",
          image: '/images/dish-tasting-autumn.webp',
        },
        {
          name: 'The Cellar Table (8 Courses)',
          price: '$220',
          description:
            'Extended progression featuring reserve caviar, dry-aged wagyu, and rare cellar pours. Optional reserve pairing $165.',
          image: '/images/dish-tasting-cellar.webp',
        },
      ],
    },
    {
      id: 'cellar',
      label: 'Cellar',
      items: [
        {
          name: 'Verre Martini',
          price: '$22',
          description: 'Cold-distilled gin, dry vermouth, olive brine mist, lemon twist.',
          tag: "Chef's Pick",
          image: '/images/dish-martini.webp',
        },
        {
          name: 'Smoked Negroni',
          price: '$21',
          description: 'Small-batch gin, aged Campari, sweet vermouth, charred rosemary.',
          image: '/images/dish-cocktail.webp',
        },
        {
          name: 'Midnight Fig Old Fashioned',
          price: '$23',
          description: 'Single-barrel bourbon, roasted fig syrup, walnut bitters.',
          image: '/images/dish-oldfashioned.webp',
        },
        {
          name: '2016 Champagne Billecart-Salmon Brut',
          price: '$34',
          description: 'Served by the glass from magnum. Crisp brioche, citrus zest, fine mousse.',
          image: '/images/dish-champagne.webp',
        },
        {
          name: '2020 Meursault, Domaine Roulot',
          price: '$42',
          description: 'Côte de Beaune, Burgundy. Mineral tension, hazelnut, white peach.',
          image: '/images/dish-whitewine.webp',
        },
        {
          name: '2018 Gevrey-Chambertin, Burgundy',
          price: '$38',
          description: 'Velvety dark cherry, forest floor, supple oak finish.',
          image: '/images/dish-redwine.webp',
        },
      ],
    },
  ],

  spaces: [
    {
      number: '01',
      name: 'The Main Dining Room',
      capacity: '48 Seats',
      atmosphere: 'Candlelit & Architectural',
      bestFor: 'Intimate Dinners & Evenings Out',
      description:
        'Low-lit travertine tables, custom smoked-oak banquettes, and acoustic warmth designed for unhurried, quiet conversation.',
      image: '/images/space-main.webp',
    },
    {
      number: '02',
      name: 'The Wine Cellar',
      capacity: '14 Guests · Private',
      atmosphere: 'Secluded & Glass-Enclosed',
      bestFor: 'Executive Dinners & Celebrations',
      description:
        'Surrounded by 1,200 curated old-world bottles behind floor-to-ceiling smoked glass with a dedicated sommelier and bespoke tasting menu.',
      image: '/images/space-cellar.webp',
    },
    {
      number: '03',
      name: "The Chef's Counter",
      capacity: '8 Seats',
      atmosphere: 'Hearthside & Interactive',
      bestFor: 'Tasting Menu & Culinary Enthusiasts',
      description:
        'Front-row seats facing the open white-oak hearth, offering direct interaction with our kitchen team and off-menu seasonal courses.',
      image: '/images/space-counter.webp',
    },
  ],

  pressQuotes: [
    {
      quote:
        'A masterclass in quiet confidence—Verre proves New York fine dining can feel both razor-sharp and deeply welcoming.',
      source: 'The Culinary Review',
      year: '2026',
    },
    {
      quote:
        'From the first pour of grower Champagne to the ember-kissed ribeye, every detail lands without ever shouting.',
      source: 'Metro Dining Guide',
      year: '2025',
    },
    {
      quote:
        'One of SoHo’s most atmospheric rooms—intimate, shadowy, and effortlessly timeless.',
      source: 'Table & Cellar Magazine',
      year: '2025',
    },
  ],

  accolades: [
    'MICHELIN GUIDE LISTED',
    'WINE SPECTATOR AWARD OF EXCELLENCE',
    'NEW YORK DINING TOP 50',
  ],
};
