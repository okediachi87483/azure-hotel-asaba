import { Room, Restaurant, SpaService, EventVenue, Review } from './types';

export const AZURE_DETAILS = {
  name: "Azure Grand Hotel",
  location: "Saint-Jean-Cap-Ferrat, Côte d'Azur, France",
  address: "12 Avenue Léopold II, 06230 Saint-Jean-Cap-Ferrat, France",
  phone: "+33 4 93 76 50 00",
  email: "concierge@azuregrandhotel.com",
  established: "1922",
  coordinates: { lat: 43.6888, lng: 7.3315 }
};

export const ROOMS_DATA: Room[] = [
  {
    id: "deluxe-marine",
    name: "Deluxe Marine Room",
    type: "room",
    description: "An elegant sanctuary overlooking the sea, featuring premium French oak details and a private sunrise terrace.",
    longDescription: "Bathed in the radiant light of the French Riviera, the Deluxe Marine Room blends timeless European architecture with contemporary coastal sophistication. Each room features custom-designed furnishings, a private marble-finished terrace, high-ceiling layouts, and premium Belgian linen. The spa-inspired bathroom is crafted in Turkish Calacatta marble with a deep soaking tub and a separate rain shower, complete with signature Hermès amenities.",
    price: 300,
    size: 48,
    maxGuests: 2,
    bedType: "King Size Imperial",
    view: "Panoramic Mediterranean Sea",
    rating: 4.9,
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: ["Hermès Bath Amenities", "Private Sunrise Terrace", "Bang & Olufsen Sound System", "Fully-stocked Sommelier Bar", "24/7 Dedicated Butler Service", "Complimentary High-speed Wi-Fi", "In-room Nespresso Creatista", "Silk Bathrobes & Slippers"],
    highlight: "Private Sunset Balcony"
  },
  {
    id: "azure-suite",
    name: "Azure Signature Suite",
    type: "suite",
    description: "A gorgeous dual-room suite boasting panoramic vistas of the peninsula, formal salon, and an open-air fireplace.",
    longDescription: "The Azure Signature Suite represents the height of boutique luxury. Designed with a discrete foyer, an expansive salon for social entertaining, and a private master bedroom, it offers absolute seclusion. Guests can lounge by the dual-aspect terrace featuring an outdoor fireplace, bespoke daybeds, and dining alcoves. Curated oil paintings by local Côte d'Azur artists grace the walls, creating an atmosphere of an elite private residence.",
    price: 300,
    size: 85,
    maxGuests: 3,
    bedType: "King Size Presidential",
    view: "Breathtaking Cap-Ferrat Bay",
    rating: 5.0,
    images: [
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: ["VIP Airport Transfers", "Turkey Calacatta Marble Bathroom", "Dedicated 24-Hour Royal Butler", "Complimentary Daily Champagne & Caviar", "Private Terrace with Fireplace", "Bang & Olufsen Entertainment Suite", "Bespoke Pillow Menu", "In-suite Spa Treatment Space"],
    highlight: "Exclusive Wine Cabinet"
  },
  {
    id: "grand-presidential",
    name: "The Grand Riviera Suite",
    type: "suite",
    description: "An exceptional residence featuring triple-aspect ocean terraces, private dining salon, and elite wellness pavilion.",
    longDescription: "Designed for world leaders, royals, and discerning connoisseurs of comfort, the Grand Riviera Suite is unmatched in prestige. Occupying a private wing of the top floor, it commands 270-degree views of the glistening Mediterranean Sea. The suite contains a grand salon with a Steinway grand piano, a state-of-the-art media lounge, a 10-seat private dining room with custom silver service, and an open-air plunge pool perched over the azure waters.",
    price: 300,
    size: 160,
    maxGuests: 4,
    bedType: "Two Imperial Kings",
    view: "270° Horizon Sea & Yacht Harbor",
    rating: 4.98,
    images: [
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: ["Rolls-Royce Chauffeur Service", "Infinity Plunge Pool on Terrace", "Steinway & Sons Grand Piano", "In-suite Wellness Room & Sauna", "Chef de Cuisine In-suite Dining", "Unlimited Spa Treatments", "High-Security Foyer", "Prestige Caviar Welcome Flight"],
    highlight: "Perched Ocean Plunge Pool"
  },
  {
    id: "royal-villa",
    name: "Villa d'Azur (Private Sanctuary)",
    type: "villa",
    description: "A legendary private estate hidden in pine groves, featuring an infinity pool, private beach path, and private chef.",
    longDescription: "Villa d'Azur is an absolute masterwork of privacy and prestige. Secluded amidst ancient Riviera pines and manicured Tuscan gardens, this detached multi-level villa includes its own security entrance, an infinity pool blending seamlessly into the horizon, and direct private beach access. With three master suites, separate staff quarters, a fully equipped Bulthaup kitchen, and generous stone-paved terraces, it delivers an incomparable residential resort lifestyle.",
    price: 300,
    size: 310,
    maxGuests: 6,
    bedType: "Three Imperial Kings",
    view: "Private Beach & Unobstructed Sea",
    rating: 5.0,
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: ["Private Beach Path Access", "Heated Infinity Edge Pool", "24/7 Private Chef & Butler Staff", "Personal Yacht Mooring Rights", "Curated Private Wine Cellar", "Gated Security Guard Detail", "Custom Electric Golf Cart", "Daily Botanical Turndown Experience"],
    highlight: "Private Beach Entry"
  }
];

export const RESTAURANTS_DATA: Restaurant[] = [
  {
    id: "l-azure-michelin",
    name: "L'Azur (3 Michelin Stars)",
    cuisine: "Modern French Riviera Haute Cuisine",
    description: "An unforgettable gastronomic journey highlighting local marine treasures and heirloom herbs under starlight.",
    longDescription: "Led by legendary Chef de Cuisine Jean-Luc Fontaine, L'Azur has retained its 3 Michelin stars for over a decade. Every ingredient is sourced directly from our private organic estate in the Nice hills or harvested by generational fishers of Cap-Ferrat. The restaurant floats above the sea on a stone pavilion, offering floor-to-ceiling glass paneling that slides open to allow the soft Mediterranean breeze to complement the olfactory masterpiece of the dishes.",
    hours: "19:00 - 23:00 (Reservations Required)",
    chef: {
      name: "Jean-Luc Fontaine",
      role: "Chef de Cuisine (3 Michelin Stars)",
      bio: "Trained in Paris under French culinary grandmasters, Jean-Luc Fontaine has pioneered a revolutionary approach to marine-focused haute cuisine. He focuses on absolute simplicity, intense reductions, and wild botanical pairings.",
      image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=400&h=400&q=80"
    },
    signatureDish: {
      name: "Mediterranean Blue Lobster",
      description: "Gently butter-poached Cap-Ferrat lobster, wild lavender infusion, verbena-scented carrot reductions, and local glasswort caviar.",
      image: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=600&q=80"
    },
    menu: [
      {
        category: "Les Entrées",
        items: [
          { name: "Symphonie de Crabe Bleu", description: "Blue swimmer crab, citrus gelée, green apple snow, and wild bronze fennel.", price: 68 },
          { name: "Foie Gras Poêlé au Miel d'Azur", description: "Pan-roasted duck liver, preserved wild figs, Grand Marnier glaze, brioche toast.", price: 72 },
          { name: "Carpaccio de Saint-Jacques", description: "Hand-dived scallop carpaccio, Riviera lemon emulsion, black winter truffle.", price: 75, tag: "Signature" }
        ]
      },
      {
        category: "Les Plats Principaux",
        items: [
          { name: "Le Homard de Fontaine", description: "Our poached blue lobster signature finished with botanical emulsions.", price: 145, tag: "Award Winning" },
          { name: "Turbot Rôti aux Herbes de la Côte", description: "Wild-caught Atlantic turbot crust-baked with local rosemary, sea asparagus foam.", price: 120 },
          { name: "A5 Wagyu d'Or et de Truffe", description: "Imperial Wagyu tenderloin, potato mille-feuille, rich bone-marrow sauce, shaved Périgord truffle.", price: 165 }
        ]
      },
      {
        category: "Les Desserts",
        items: [
          { name: "Le Citron de Menton d'Or", description: "Candied organic Menton lemon shell filled with lemon verbena cream, crisp white meringue, and 24k edible gold.", price: 38, tag: "Signature" },
          { name: "Chocolat de Madagascar en Texture", description: "72% single-origin chocolate soufflé, cocoa nib crunch, Fleur de Sel caramel ice cream.", price: 35 }
        ]
      }
    ],
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "marina-club",
    name: "The Marina Terrace Lounge",
    cuisine: "Sophisticated Mediterranean Tapas & Fine Champagne",
    description: "A premium open-air beachside retreat offering artisan mixology, live jazz, and sweeping horizon sunsets.",
    longDescription: "A stylish coastal bar where elite travelers, yacht owners, and hotel guests converge. Offering an expansive list of vintage Champagnes, bespoke gin infusions, and a wood-fired coastal grill, the Marina Terrace Lounge is the quintessential venue for watching the sunset paint the sea in hues of gold and violet.",
    hours: "11:00 - 01:00",
    chef: {
      name: "Amélie Dubois",
      role: "Head Mixologist & Curator",
      bio: "Amélie brings 12 years of luxury hospitality design in London and Monaco. Her cocktail menus are inspired by botanical perfumes, historical spirits, and sensory mistings.",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&h=400&q=80"
    },
    signatureDish: {
      name: "Côte d'Azur Infusion No. 7",
      description: "Prestige Gin infused with wild rosemary, hand-pressed white peach elixir, champagne float, and lavender smoke perfume.",
      image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=600&q=80"
    },
    menu: [
      {
        category: "Artisan Cocktails & Champagne",
        items: [
          { name: "Imperial Royal Fizz", description: "Dom Pérignon Vintage, white peach nectar, pure edible gold dust.", price: 42, tag: "Prestige" },
          { name: "Rosemary Riviera Collins", description: "House rosemary-distilled gin, wild honeycomb syrup, fresh hand-squeezed yellow lemon juice.", price: 28 }
        ]
      },
      {
        category: "Coastal Tapas & Oysters",
        items: [
          { name: "Gillardeau Oysters Flight (Six)", description: "Premium French Gillardeau No. 2 oysters served on sea ice with champagne mignonette.", price: 54, tag: "Fresh Daily" },
          { name: "Imperial Oscietra Caviar (30g)", description: "Traditional silver service caviar, blinis, classic accompaniments, and ice-chilled Belvedere Vodka.", price: 210 }
        ]
      }
    ],
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80"
  }
];

export const SPA_SERVICES_DATA: SpaService[] = [
  {
    id: "royal-marine-massage",
    name: "Royal Caviar Facial & Marine Remineralization",
    category: "facial",
    duration: 90,
    price: 320,
    description: "An ultra-luxurious skin treatment using wild sturgeon caviar extracts, cooling jade jaderollers, and custom micro-infusions of hyaluronic acid for a flawless, glowing complexion.",
    benefits: ["Instant visual skin plumping", "Deep marine cellular regeneration", "Reduction of fine-lines and stress tension", "Flawless red-carpet radiance"],
    image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "deep-sensory-hot-stone",
    name: "Mediterranean Botanical Hot Stone Massage",
    category: "massage",
    duration: 80,
    price: 240,
    description: "A restorative deep-tissue therapy utilizing heated basalt volcanic stones, organic lavender, and rosemary aromatherapy oils to soothe standard muscle knots and ease tension.",
    benefits: ["Complete lymphatic system drainage", "Deep skeletal muscle relaxation", "Promotes profound therapeutic sleep", "Aromatherapy stress release"],
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "himalayan-salt-scrub",
    name: "Cap-Ferrat Sea Salt & Gold Leaf Body Scrub",
    category: "body",
    duration: 60,
    price: 195,
    description: "A purifying full-body exfoliation combining rich mineralized sea salt from our Cap-Ferrat bays, cold-pressed almond oil, and micro-shimmering 24k gold leaf skin polishes.",
    benefits: ["Exquisite full-body skin soft-glow", "Removes dry and dead epidermal cells", "Increases dermal micro-circulation", "Luxurious aromatic scent trail"],
    image: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "azure-signature-ritual",
    name: "The Azure Horizon Serenity Ritual",
    category: "ritual",
    duration: 150,
    price: 550,
    description: "The ultimate wellness path. Includes a remineralizing salt scrub, a deeply immersive full-body hot stone massage, a marine-infusion facial, and ends with a glass of prestige Champagne in your private open-air sea-view jacuzzi suite.",
    benefits: ["Total mind, body, and spiritual rejuvenation", "Complete physical detoxification", "Prestige private suite experience", "Champagne and fresh organic fruit pairing"],
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80"
  }
];

export const VENUES_DATA: EventVenue[] = [
  {
    id: "grand-ballroom",
    name: "The Imperial Belle Époque Ballroom",
    capacity: { banquet: 250, cocktail: 400, theater: 350 },
    size: 450,
    description: "A historic masterwork of architecture, boasting vaulted ceilings, intricate hand-painted fresco murals, 12 sparkling Baccarat crystal chandeliers, and giant arched windows opening onto formal maritime gardens.",
    features: ["Pre-rigged professional state-of-the-art stage lighting", "12 Baccarat crystal historic chandeliers", "Direct garden arrival driveway for VIP limousines", "Inlaid walnut parquetry dancefloor", "Discrete service corridors for catering"],
    images: [
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    id: "mediterranean-pavilion",
    name: "The Cliffside Horizon Pavilion",
    capacity: { banquet: 120, cocktail: 200, theater: 150 },
    size: 220,
    description: "A state-of-the-art modernist glass enclosure perched dramatically on the Cap-Ferrat cliffs, presenting 180-degree unobstructed panoramas of the sea. Perfect for elite luxury weddings and high-end summits.",
    features: ["Retractable smart glass walls for open-air climate", "Suspended outdoor firepits", "Cantilevered ocean-view wedding altar", "Pre-installed high-fidelity Bose sound array", "Direct connection to the main hotel lounge"],
    images: [
      "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80"
    ]
  }
];

export const REVIEWS_DATA: Review[] = [
  {
    id: "rev-1",
    author: "Sir William Abernathy",
    rating: 5,
    date: "2026-06-15",
    comment: "An absolute masterclass in hospitality. The attention to detail is remarkable—our royal butler knew my preference for Earl Grey tea before I could even ask. Villa d'Azur is an architectural marvel.",
    stayType: "Villa Guest"
  },
  {
    id: "rev-2",
    author: "Princess Sophia of Monaco",
    rating: 5,
    date: "2026-05-28",
    comment: "L'Azur restaurant was a culinary triumph. The blue lobster poché with local verbena has redefined my expectations of fine dining. Azure Grand Hotel remains our favorite summer haven.",
    stayType: "Signature Suite Guest"
  },
  {
    id: "rev-3",
    author: "Elena Rostova",
    rating: 5,
    date: "2026-06-20",
    comment: "The Spa Serenity Ritual was the highlight of my summer. Resting in the sea-view jacuzzi with premium Champagne and listening to the breaking Mediterranean waves is pure heaven.",
    stayType: "Spa Visitor"
  }
];

export const AWARDS_DATA = [
  { year: "2026", title: "World's Best Luxury Resort", organization: "Condé Nast Traveler Gold List" },
  { year: "2025", title: "Five-Star Rating & Global Excellence", organization: "Forbes Travel Guide" },
  { year: "2025", title: "Best Dining Experience in Europe", organization: "The World's 50 Best Restaurants" },
  { year: "2024", title: "Outstanding Sustainability in Luxury Hospitality", organization: "Green Globe Platinum Award" }
];

export const INTERESTS_DATA = [
  { name: "Villa Ephrussi de Rothschild", distance: "4 mins drive / 15 mins walk", type: "Culture & Architecture", desc: "A majestic Renaissance-style palace constructed on the narrowest part of the Saint-Jean-Cap-Ferrat peninsula, featuring magnificent themed gardens." },
  { name: "Monaco Casino Square", distance: "20 mins drive / Private Yacht charter", type: "Entertainment", desc: "The legendary heart of Monaco, home to high-end boutiques, ultra-cars, historic casinos, and world-class opera houses." },
  { name: "Nice Promenade des Anglais", distance: "15 mins drive", type: "Leisure", desc: "A world-famous seaside avenue stretching along the azure waters of the Baie des Anges in Nice." },
  { name: "Eze Medieval Village", distance: "18 mins drive", type: "History & Views", desc: "A spectacular cliffside medieval fortress village offering panoramic 360-degree views of the entire French Riviera." }
];
