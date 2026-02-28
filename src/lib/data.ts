// ─── Venue Types ──────────────────────────────────────────────────────────────

export interface Capacity {
  standing: number | null;
  sitting: number | null;
  classroom: number | null;
  theater: number | null;
  banquet: number | null;
  conference: number | null;
  uShape: number | null;
  floorArea: number | null; // square metres
}

export interface Pricing {
  currency: string;
  perHour: number | null;
  perDay: number | null;
  weekdayRate: number | null;
  fridaySaturdayRate: number | null;
  saturdaySundayRate: number | null;
  cleaningFee: number | null;
  deposit: number | null;
  additionalInfo: string;
  cancellationPolicy: string;
}

export interface FoodAndDrink {
  ownFoodAllowed: boolean;
  ownDrinksAllowed: boolean;
  cateringAvailable: boolean;
  inHouseKitchen: boolean;
  cateringPartners: string[];
  menuOptions: string[]; // e.g. "3-course dinner", "buffet", "cocktail menu"
}

export interface Technology {
  wifi: boolean;
  projector: boolean;
  screen: boolean;
  speakers: boolean;
  microphone: boolean;
  soundSystem: boolean;
  lightingSystem: boolean;
  livestreaming: boolean;
  videoConferencing: boolean;
}

export interface VenueFeatures {
  lateEventsAllowed: boolean;
  latestEndTime: string | null; // e.g. "02:00"
  musicEndTime: string | null; // e.g. "01:00"
  ownMusicAllowed: boolean;
  exclusiveAccess: boolean;
  outdoorArea: boolean;
  wheelchairAccessible: boolean;
  bandPossibilities: boolean;
  parking: boolean;
  parkingSpaces: number | null;
  valetParking: boolean;
  coatCheck: boolean;
  smokingArea: boolean;
  petFriendly: boolean;
  childFriendly: boolean;
}

export interface Equipment {
  furniture: boolean;
  tableware: boolean; // plates, cutlery, glasses
  kitchenForGuests: boolean;
  decorations: boolean;
  tablecloths: boolean;
  napkins: boolean;
  candles: boolean;
  danceFloor: boolean;
  stage: boolean;
  podium: boolean;
  flipchart: boolean;
  whiteboard: boolean;
}

export interface Venue {
  id: string;
  name: string;
  location: string;
  city: string;
  address: string;
  guests: number; // max total capacity
  pricePerHour: number;
  rating: number;
  reviewCount: number;
  image: string;
  images: string[];
  alt: string;
  type: string[]; // event types: "party","wedding","corporate","meeting", etc.
  venueType: string[]; // venue classification: "Banquet Hall","Manor / Villa","Party Venue", etc.
  amenities: string[]; // flat list kept for backward compatibility
  description: string;
  additionalDescription: string;
  hostName: string;
  hostImage: string;
  hostSince: string;
  responseTime: string;
  ownerId: string; // links to User.id

  // ─── Location coordinates ──────────────────────────────────────
  lat: number;
  lng: number;

  // ─── Rich features ─────────────────────────────────────────────
  capacity: Capacity;
  pricing: Pricing;
  foodAndDrink: FoodAndDrink;
  technology: Technology;
  features: VenueFeatures;
  equipment: Equipment;
}

export interface Review {
  id: string;
  venueId: string;
  author: string;
  avatar: string;
  rating: number;
  date: string;
  body: string;
}

export interface Booking {
  id: string;
  venueId: string;
  venueName: string;
  venueImage: string;
  customerId: string; // links to User.id
  guestName: string;
  guestEmail: string;
  date: string;
  startTime: string;
  endTime: string;
  guests: number;
  eventType: string;
  status: "pending" | "confirmed" | "cancelled" | "completed";
  totalPrice: number;
  createdAt: string;
  notes: string;
}

// ─── Shared image URLs ────────────────────────────────────────────────────────

const IMG = {
  a: "https://lh3.googleusercontent.com/aida-public/AB6AXuC__Ts8psjxzgQCtgYfGywWL6kDfikmc-50YaTEO64i5v8Xo-AFnZC0nC36YVYagQpipy5ffiD282h8Ir4RNaECo0mJ25h1pqw3caEwWRjcDdV03nxPnZgecl4tqNzLt5DXqolvBuKVDD1PO1fMl3jzz6M6seUKXVCayRFKEjuWi4yLxNkY6YB0daf0HwMIrmyPdRTw0YgYIyPyAHnBZJOf3w87h_PWfkPVqVpztsPykgslKmxvq3QWv7Sz3PVmPuRlXz1f0hQ68xw",
  b: "https://lh3.googleusercontent.com/aida-public/AB6AXuCNY7Owr79wA0lrBCm-jr1F9uP_jZOoAJHLH4szYKIgLaaNFoAJYeuoHkzo2zIlW77gh0bstyYio81k-gTIiC8lwFEMDiJwgzsdLXSOqbqbTItHh9yfOdUBTtEPYXy_bqIfLcVFyxtkh5kTLKQGfMtK14j4KaNFWr-AViMKBHSLhGlQHmw5KLWoqzMJElku1Ouw_I5cAUFqSztypxhuw2gPEHgkQVg7egfT0Tr-zBvLvKlD1b4x6rpHgQ9gBXpQHL9dpB9LhUQW-ng",
  c: "https://lh3.googleusercontent.com/aida-public/AB6AXuAMFl9k_n3beLcBLGaf8CxD3Re8nTnWzF7fRs-ioL4IoZnjYs-So3QLX3S8Mmn9DRQa4vmTfBtsqe41JJVGPkgxOV4kf0FPgoAe4znUt_PqFA066VtuemLXe4SMfGU9AdTw3TS3LJQ_3dp4pgeDyOalPsISqv5JAQ9BMv0qa4EJ1IVP8FATXE1fV1gQMJxyv6HLFwT8fYIb6jxbBwdNubhRBg7q_0qRDvi0A0yllen912Dyq349Tcrzt691fsf4Nhr65Z2dCHfgH9Q",
  d: "https://lh3.googleusercontent.com/aida-public/AB6AXuDZuCRGZ3Foj3zeEIQdRpJdyahjy8xXN1GTYfWiFadZkQm6kBp2J7gfTe_HUu4YrAGhordL7-h2M9bJIw3IgkCdyWK-_Irsq6OsFZb0VYt_lvDzxwuoiLYlI8_XXa-vwLW-F_mpgbfj0himFPGmlyMmt5jGF8ZThHpM6voilrTsoP6kXssYxEKTgO4mnmZiBa41fMg7UAz_xOFaTIG7blXSJHg6OxaKLbeg5QxXJdw-I2W4QOljh0-mXqBUare3iXkeL7-ieRzV0bI",
  avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuB9IZMaly5FVB7nBRvHyW168dCYQZ53kWXRADle5VIkqTtz2whP-1vItgmvf-5NF8zhn0bw2TRvrmJkmbpht6XOrFfJLdG2uw6cVxA41oO7CMPTgjbqcB709FiVgZTp0QGwk9Ci4xH9gCaUEJne9zD0Q5q2B82lHCku7J1mBp5m6tXk3fP70XRIOfztH2GT09LId_cZsLd3nVbMH8i8yHoHsY1lqAJFyIEhDE6RtB1lROnu2V6xZEFgIYLxUKZdAz0iGRR1I4iaiR0",
};

// ─── Default feature values ───────────────────────────────────────────────────

function defaultCapacity(overrides: Partial<Capacity> = {}): Capacity {
  return { standing: null, sitting: null, classroom: null, theater: null, banquet: null, conference: null, uShape: null, floorArea: null, ...overrides };
}
function defaultPricing(overrides: Partial<Pricing> = {}): Pricing {
  return { currency: "USD", perHour: null, perDay: null, weekdayRate: null, fridaySaturdayRate: null, saturdaySundayRate: null, cleaningFee: null, deposit: null, additionalInfo: "", cancellationPolicy: "", ...overrides };
}
function defaultFoodAndDrink(overrides: Partial<FoodAndDrink> = {}): FoodAndDrink {
  return { ownFoodAllowed: false, ownDrinksAllowed: false, cateringAvailable: false, inHouseKitchen: false, cateringPartners: [], menuOptions: [], ...overrides };
}
function defaultTechnology(overrides: Partial<Technology> = {}): Technology {
  return { wifi: false, projector: false, screen: false, speakers: false, microphone: false, soundSystem: false, lightingSystem: false, livestreaming: false, videoConferencing: false, ...overrides };
}
function defaultFeatures(overrides: Partial<VenueFeatures> = {}): VenueFeatures {
  return { lateEventsAllowed: false, latestEndTime: null, musicEndTime: null, ownMusicAllowed: false, exclusiveAccess: false, outdoorArea: false, wheelchairAccessible: false, bandPossibilities: false, parking: false, parkingSpaces: null, valetParking: false, coatCheck: false, smokingArea: false, petFriendly: false, childFriendly: false, ...overrides };
}
function defaultEquipment(overrides: Partial<Equipment> = {}): Equipment {
  return { furniture: false, tableware: false, kitchenForGuests: false, decorations: false, tablecloths: false, napkins: false, candles: false, danceFloor: false, stage: false, podium: false, flipchart: false, whiteboard: false, ...overrides };
}

// ─── Mock Venues ──────────────────────────────────────────────────────────────

export const venues: Venue[] = [
  {
    id: "the-glass-loft",
    name: "The Glass Loft",
    location: "Stockholm, Sweden",
    city: "Stockholm",
    address: "Kungsgatan 44, 111 35 Stockholm",
    lat: 59.3345,
    lng: 18.0632,
    guests: 80,
    pricePerHour: 150,
    rating: 4.9,
    reviewCount: 127,
    image: IMG.a,
    images: [IMG.a, IMG.b, IMG.c],
    alt: "Modern minimalist rooftop lounge with glass walls",
    type: ["corporate", "party", "meeting"],
    venueType: ["Rooftop Lounge", "Event Space"],
    amenities: ["Wi-Fi", "Projector", "Sound System", "Catering Kitchen", "Rooftop Terrace", "Air Conditioning"],
    description: "A stunning glass-walled penthouse loft perched above Stockholm's skyline. Floor-to-ceiling windows flood the space with natural light by day and glittering city views by night. Perfect for intimate corporate gatherings, product launches, or stylish cocktail parties.",
    additionalDescription: "Tables, chairs, and basic AV equipment are included in the rental. A warming kitchen is available for catering preparation. The rooftop terrace adds 40 m² of outdoor space with panoramic views. Cleaning is included in the rental price.",
    hostName: "Anna Lindqvist",
    hostImage: IMG.avatar,
    hostSince: "2021",
    responseTime: "within 1 hour",
    ownerId: "u1",
    capacity: defaultCapacity({ standing: 80, sitting: 50, theater: 60, banquet: 40, conference: 30, uShape: 25, floorArea: 180 }),
    pricing: defaultPricing({ perHour: 150, perDay: 900, weekdayRate: 900, fridaySaturdayRate: 1400, saturdaySundayRate: 1600, cleaningFee: 0, deposit: 500, additionalInfo: "Cleaning is included in the rental. Deposit is refunded after inspection.", cancellationPolicy: "Free cancellation up to 14 days before the event. 50% refund for cancellations 7-14 days before." }),
    foodAndDrink: defaultFoodAndDrink({ ownFoodAllowed: true, ownDrinksAllowed: true, cateringAvailable: true, inHouseKitchen: true, cateringPartners: ["Nordic Bites Catering", "Stockholm Eats"], menuOptions: ["Cocktail menu", "Buffet", "3-course dinner"] }),
    technology: defaultTechnology({ wifi: true, projector: true, screen: true, speakers: true, microphone: true, soundSystem: true, livestreaming: true }),
    features: defaultFeatures({ lateEventsAllowed: true, latestEndTime: "01:00", musicEndTime: "00:00", ownMusicAllowed: true, exclusiveAccess: true, outdoorArea: true, wheelchairAccessible: true, parking: true, parkingSpaces: 10 }),
    equipment: defaultEquipment({ furniture: true, tableware: true, kitchenForGuests: true, danceFloor: false, stage: false, podium: true, flipchart: true, whiteboard: true }),
  },
  {
    id: "nordic-vault",
    name: "Nordic Vault",
    location: "Norrköping, Sweden",
    city: "Norrköping",
    address: "Drottninggatan 18, 602 24 Norrköping",
    lat: 58.5942,
    lng: 16.1826,
    guests: 150,
    pricePerHour: 320,
    rating: 4.8,
    reviewCount: 89,
    image: IMG.d,
    images: [IMG.d, IMG.a, IMG.b],
    alt: "Underground industrial style speakeasy club",
    type: ["party", "unique", "corporate"],
    venueType: ["Underground Venue", "Party Venue"],
    amenities: ["DJ Booth", "Dance Floor", "LED Lighting", "Full Bar", "VIP Area", "Coat Check"],
    description: "A converted underground bank vault turned into Copenhagen's most atmospheric event space. Exposed brick arches, moody lighting, and industrial charm create the perfect backdrop for unforgettable celebrations and exclusive parties.",
    additionalDescription: "The venue includes a professionally equipped DJ booth, full-spectrum LED lighting, a built-in bar with refrigeration, and a dedicated VIP area. Sound system rated for 200+ guests. Late night events allowed until 04:00 on weekends.",
    hostName: "Lars Eriksen",
    hostImage: IMG.avatar,
    hostSince: "2020",
    responseTime: "within 2 hours",
    ownerId: "u1",
    capacity: defaultCapacity({ standing: 150, sitting: 100, theater: null, banquet: 80, floorArea: 350 }),
    pricing: defaultPricing({ currency: "DKK", perHour: 320, perDay: 2200, weekdayRate: 1800, fridaySaturdayRate: 2800, saturdaySundayRate: 2200, cleaningFee: 250, deposit: 1000, additionalInfo: "Bar staff available at additional cost. DJ equipment included.", cancellationPolicy: "No refund within 7 days. 50% refund 7-30 days before event." }),
    foodAndDrink: defaultFoodAndDrink({ ownFoodAllowed: false, ownDrinksAllowed: false, cateringAvailable: true, inHouseKitchen: false, cateringPartners: ["CPH Kitchen", "Vault Bites"], menuOptions: ["Finger food platters", "Buffet", "Cocktail packages"] }),
    technology: defaultTechnology({ wifi: true, speakers: true, microphone: true, soundSystem: true, lightingSystem: true }),
    features: defaultFeatures({ lateEventsAllowed: true, latestEndTime: "04:00", musicEndTime: "03:30", ownMusicAllowed: true, exclusiveAccess: true, coatCheck: true, smokingArea: true }),
    equipment: defaultEquipment({ furniture: true, danceFloor: true, stage: true }),
  },
  {
    id: "aurora-garden",
    name: "Aurora Garden",
    location: "Uppsala, Sweden",
    city: "Uppsala",
    address: "Fyristorg 6, 753 10 Uppsala",
    lat: 59.8586,
    lng: 17.6389,
    guests: 200,
    pricePerHour: 200,
    rating: 5.0,
    reviewCount: 203,
    image: IMG.c,
    images: [IMG.c, IMG.d, IMG.a],
    alt: "Garden venue with hanging lights at dusk",
    type: ["wedding", "party", "dinner"],
    venueType: ["Garden Venue", "Party Venue", "Wedding Venue"],
    amenities: ["Outdoor Garden", "String Lights", "Bridal Suite", "Catering Kitchen", "Parking", "Wheelchair Access"],
    description: "A breathtaking botanical garden venue wrapped in fairy lights and lush Nordic greenery. With panoramic views of the Oslo fjord and capacity for 200 guests, Aurora Garden is the ultimate wedding and celebration destination.",
    additionalDescription: "Includes a private bridal suite, covered pavilion (seats 120), and open lawn area. Tables, chairs, linens, and tableware for up to 200 guests included. The warming kitchen has industrial ovens and refrigeration. String lights and garden decorations are permanently installed.",
    hostName: "Ingrid Solberg",
    hostImage: IMG.avatar,
    hostSince: "2019",
    responseTime: "within 30 minutes",
    ownerId: "u1",
    capacity: defaultCapacity({ standing: 200, sitting: 160, theater: 140, banquet: 120, classroom: 80, floorArea: 600 }),
    pricing: defaultPricing({ currency: "NOK", perHour: 200, perDay: 1500, weekdayRate: 1200, fridaySaturdayRate: 2000, saturdaySundayRate: 1800, cleaningFee: 300, deposit: 800, additionalInfo: "Tables, chairs, linens, and tableware included. Decorations included. Cleaning by tenant or purchasable.", cancellationPolicy: "Free cancellation 30+ days before. 50% refund 14-30 days. No refund under 14 days." }),
    foodAndDrink: defaultFoodAndDrink({ ownFoodAllowed: true, ownDrinksAllowed: true, cateringAvailable: true, inHouseKitchen: true, cateringPartners: ["Oslo Gourmet", "Nordic Garden Kitchen"], menuOptions: ["3-course dinner", "Buffet", "BBQ", "Cocktail reception"] }),
    technology: defaultTechnology({ wifi: true, speakers: true, microphone: true, soundSystem: true }),
    features: defaultFeatures({ lateEventsAllowed: true, latestEndTime: "02:00", musicEndTime: "01:00", ownMusicAllowed: true, exclusiveAccess: true, outdoorArea: true, wheelchairAccessible: true, bandPossibilities: true, parking: true, parkingSpaces: 40, petFriendly: true, childFriendly: true }),
    equipment: defaultEquipment({ furniture: true, tableware: true, kitchenForGuests: true, decorations: true, tablecloths: true, napkins: true, candles: true, danceFloor: true, stage: true }),
  },
  {
    id: "harbour-warehouse",
    name: "Harbour Warehouse",
    location: "Västerås, Sweden",
    city: "Västerås",
    address: "Stora Gatan 40, 722 12 Västerås",
    lat: 59.6099,
    lng: 16.5448,
    guests: 300,
    pricePerHour: 280,
    rating: 4.7,
    reviewCount: 64,
    image: IMG.b,
    images: [IMG.b, IMG.c, IMG.d],
    alt: "Large warehouse venue with exposed beams and waterfront view",
    type: ["corporate", "meeting", "party", "conference"],
    venueType: ["Warehouse", "Conference Venue", "Event Space"],
    amenities: ["Wi-Fi", "Stage", "Projector", "Full Bar", "Parking", "Waterfront View"],
    description: "A beautifully restored 19th-century harbour warehouse right on the Helsinki waterfront. Soaring ceilings, original timber beams, and industrial character provide a dramatic canvas for large corporate events, conferences, and gala dinners.",
    additionalDescription: "The venue offers 500 m² of open event space plus a mezzanine level seating 50. Full AV package with 4K projector, wireless mics, and conference-grade sound. In-house bar with professional bartenders. Loading dock access for large-scale setups.",
    hostName: "Mikko Virtanen",
    hostImage: IMG.avatar,
    hostSince: "2022",
    responseTime: "within 4 hours",
    ownerId: "u1",
    capacity: defaultCapacity({ standing: 300, sitting: 200, theater: 250, banquet: 180, conference: 60, classroom: 120, uShape: 40, floorArea: 500 }),
    pricing: defaultPricing({ currency: "EUR", perHour: 280, perDay: 1800, weekdayRate: 1500, fridaySaturdayRate: 2400, saturdaySundayRate: 2000, cleaningFee: 400, deposit: 1200, additionalInfo: "AV package included. Bar staff at additional cost. Loading dock access included.", cancellationPolicy: "75% refund 30+ days. 50% refund 14-30 days. No refund under 14 days." }),
    foodAndDrink: defaultFoodAndDrink({ ownFoodAllowed: false, ownDrinksAllowed: false, cateringAvailable: true, inHouseKitchen: true, cateringPartners: ["Helsinki Harbour Kitchen", "Finnish Feast Co."], menuOptions: ["Gala dinner", "Buffet", "Cocktail reception", "Conference lunch"] }),
    technology: defaultTechnology({ wifi: true, projector: true, screen: true, speakers: true, microphone: true, soundSystem: true, lightingSystem: true, livestreaming: true, videoConferencing: true }),
    features: defaultFeatures({ lateEventsAllowed: true, latestEndTime: "02:00", musicEndTime: "01:00", ownMusicAllowed: true, exclusiveAccess: true, wheelchairAccessible: true, parking: true, parkingSpaces: 50, coatCheck: true }),
    equipment: defaultEquipment({ furniture: true, tableware: true, kitchenForGuests: false, danceFloor: true, stage: true, podium: true, flipchart: true, whiteboard: true }),
  },
  {
    id: "crystal-manor",
    name: "Crystal Manor",
    location: "Gothenburg, Sweden",
    city: "Gothenburg",
    address: "Avenyn 32, 411 36 Gothenburg",
    lat: 57.6969,
    lng: 11.9863,
    guests: 120,
    pricePerHour: 250,
    rating: 4.9,
    reviewCount: 156,
    image: IMG.d,
    images: [IMG.d, IMG.a, IMG.c],
    alt: "Elegant ballroom with crystal chandeliers",
    type: ["wedding", "corporate", "dinner"],
    venueType: ["Manor / Villa", "Banquet Hall", "Wedding Venue"],
    amenities: ["Grand Ballroom", "Bridal Suite", "Valet Parking", "In-house Catering", "Garden Terrace", "Piano"],
    description: "An elegant 18th-century manor house with a grand ballroom featuring three crystal chandeliers. The manicured gardens and classic Scandinavian architecture make Crystal Manor the premier wedding and corporate gala venue in Gothenburg.",
    additionalDescription: "Tables, chairs, porcelain, cutlery, and glassware sufficient for a 3-course dinner are included. The bridal suite has a private bathroom and dressing area. The garden terrace accommodates up to 60 guests for cocktails. Grand piano available on request.",
    hostName: "Sofia Bergström",
    hostImage: IMG.avatar,
    hostSince: "2018",
    responseTime: "within 1 hour",
    ownerId: "u1",
    capacity: defaultCapacity({ standing: 120, sitting: 100, theater: 100, banquet: 80, conference: 30, floorArea: 280 }),
    pricing: defaultPricing({ perHour: 250, perDay: 1600, weekdayRate: 1200, fridaySaturdayRate: 2000, saturdaySundayRate: 2200, cleaningFee: 350, deposit: 800, additionalInfo: "Tableware, linens, and furniture included. Valet parking available weekends.", cancellationPolicy: "Full refund 30+ days. 50% refund 14-30 days. No refund under 14 days." }),
    foodAndDrink: defaultFoodAndDrink({ ownFoodAllowed: true, ownDrinksAllowed: true, cateringAvailable: true, inHouseKitchen: true, cateringPartners: ["Manor Kitchen", "Gothenburg Gastro"], menuOptions: ["3-course dinner", "5-course tasting menu", "Buffet", "Afternoon tea"] }),
    technology: defaultTechnology({ wifi: true, projector: true, screen: true, speakers: true, microphone: true, soundSystem: true }),
    features: defaultFeatures({ lateEventsAllowed: true, latestEndTime: "02:00", musicEndTime: "01:00", ownMusicAllowed: true, exclusiveAccess: true, outdoorArea: true, wheelchairAccessible: true, bandPossibilities: true, parking: true, parkingSpaces: 30, valetParking: true, childFriendly: true }),
    equipment: defaultEquipment({ furniture: true, tableware: true, kitchenForGuests: true, decorations: true, tablecloths: true, napkins: true, candles: true, danceFloor: true, stage: false, podium: true }),
  },
  {
    id: "skyline-studio",
    name: "Skyline Studio",
    location: "Malmö, Sweden",
    city: "Malmö",
    address: "Stortorget 8, 211 22 Malmö",
    lat: 55.6050,
    lng: 13.0038,
    guests: 60,
    pricePerHour: 120,
    rating: 4.6,
    reviewCount: 42,
    image: IMG.c,
    images: [IMG.c, IMG.b, IMG.d],
    alt: "Bright creative studio with city skyline view",
    type: ["meeting", "corporate", "unique"],
    venueType: ["Studio", "Meeting Room", "Creative Space"],
    amenities: ["Wi-Fi", "Whiteboard", "Projector", "Coffee Machine", "Standing Desks", "Balcony"],
    description: "A bright, modern creative studio with sweeping views of the Öresund Bridge. Ideal for team workshops, brainstorming sessions, and intimate corporate meetings. Fully equipped with modern tech and unlimited coffee.",
    additionalDescription: "Includes standing desks, ergonomic chairs, and modular furniture that can be rearranged. Nespresso machine with unlimited coffee and tea. Balcony has seating for 8. AV setup includes 65\" TV, Apple TV, and Bluetooth speakers.",
    hostName: "Erik Johansson",
    hostImage: IMG.avatar,
    hostSince: "2023",
    responseTime: "within 3 hours",
    ownerId: "u1",
    capacity: defaultCapacity({ standing: 60, sitting: 40, classroom: 30, theater: 45, conference: 20, uShape: 18, floorArea: 120 }),
    pricing: defaultPricing({ perHour: 120, perDay: 700, weekdayRate: 600, fridaySaturdayRate: 800, saturdaySundayRate: 700, cleaningFee: 0, deposit: 300, additionalInfo: "Coffee and tea included. Cleaning included. Half-day rates available.", cancellationPolicy: "Free cancellation up to 48 hours. No refund under 48 hours." }),
    foodAndDrink: defaultFoodAndDrink({ ownFoodAllowed: true, ownDrinksAllowed: true, cateringAvailable: true, inHouseKitchen: false, cateringPartners: ["Malmö Lunch Box"], menuOptions: ["Lunch box delivery", "Fika package"] }),
    technology: defaultTechnology({ wifi: true, projector: true, screen: true, speakers: true, videoConferencing: true }),
    features: defaultFeatures({ lateEventsAllowed: false, ownMusicAllowed: true, exclusiveAccess: true, outdoorArea: true, wheelchairAccessible: true, parking: false }),
    equipment: defaultEquipment({ furniture: true, kitchenForGuests: false, flipchart: true, whiteboard: true }),
  },
];

// ─── Mock Reviews ─────────────────────────────────────────────────────────────

export const reviews: Review[] = [
  {
    id: "r1", venueId: "the-glass-loft", author: "Elena Rodriguez", avatar: IMG.avatar,
    rating: 5, date: "January 2026",
    body: "Absolutely stunning venue! The views from the glass loft were breathtaking. Our team retreat was a huge success thanks to the amazing space and Anna's incredible hospitality.",
  },
  {
    id: "r2", venueId: "the-glass-loft", author: "Marcus Chen", avatar: IMG.avatar,
    rating: 5, date: "December 2025",
    body: "We held our product launch here and it was perfect. The natural light during the day and city skyline at night made for incredible photos. Highly recommend!",
  },
  {
    id: "r3", venueId: "the-glass-loft", author: "Julia Andersson", avatar: IMG.avatar,
    rating: 4, date: "November 2025",
    body: "Beautiful space with great amenities. The only minor issue was parking, but the venue itself more than made up for it. Would book again for our annual gala.",
  },
  {
    id: "r4", venueId: "aurora-garden", author: "Lina Svensson", avatar: IMG.avatar,
    rating: 5, date: "February 2026",
    body: "We had our wedding here and it was absolutely magical! The garden lights at dusk created a fairytale atmosphere. Ingrid was so helpful with every detail.",
  },
  {
    id: "r5", venueId: "crystal-manor", author: "Ulrika Mildenstam", avatar: IMG.avatar,
    rating: 5, date: "December 2025",
    body: "Perfect venue for our corporate gala. The ballroom was spectacular and the service impeccable. The bridal suite was also great as a VIP green room.",
  },
];

// ─── Mock Bookings ────────────────────────────────────────────────────────────

export const bookings: Booking[] = [
  {
    id: "b1", venueId: "the-glass-loft", venueName: "The Glass Loft", venueImage: IMG.a,
    customerId: "u2", guestName: "Sarah", guestEmail: "sarah@gmail.com",
    date: "2026-03-15", startTime: "14:00", endTime: "22:00", guests: 45,
    eventType: "corporate", status: "confirmed", totalPrice: 1200, createdAt: "2026-02-20",
    notes: "Corporate retreat for 45 people. Need projector and sound system setup.",
  },
  {
    id: "b2", venueId: "aurora-garden", venueName: "Aurora Garden", venueImage: IMG.c,
    customerId: "u2", guestName: "Sarah", guestEmail: "sarah@gmail.com",
    date: "2026-06-21", startTime: "12:00", endTime: "23:00", guests: 150,
    eventType: "wedding", status: "pending", totalPrice: 2200, createdAt: "2026-02-25",
    notes: "Summer solstice wedding. Need bridal suite access from 10:00. Own catering.",
  },
  {
    id: "b3", venueId: "nordic-vault", venueName: "Nordic Vault", venueImage: IMG.d,
    customerId: "u3", guestName: "Sara Lindgren", guestEmail: "sara@eventco.dk",
    date: "2026-04-05", startTime: "20:00", endTime: "03:00", guests: 120,
    eventType: "party", status: "confirmed", totalPrice: 2800, createdAt: "2026-02-18",
    notes: "Birthday party with DJ. Need full bar service and coat check.",
  },
  {
    id: "b4", venueId: "harbour-warehouse", venueName: "Harbour Warehouse", venueImage: IMG.b,
    customerId: "u4", guestName: "Jukka Mäkinen", guestEmail: "jukka@fintech.fi",
    date: "2026-03-28", startTime: "09:00", endTime: "17:00", guests: 200,
    eventType: "conference", status: "confirmed", totalPrice: 1800, createdAt: "2026-02-15",
    notes: "Annual tech conference. Need full AV setup, livestreaming, and conference lunch.",
  },
  {
    id: "b5", venueId: "crystal-manor", venueName: "Crystal Manor", venueImage: IMG.d,
    customerId: "u2", guestName: "Sarah", guestEmail: "sarah@gmail.com",
    date: "2026-05-10", startTime: "17:00", endTime: "01:00", guests: 80,
    eventType: "wedding", status: "pending", totalPrice: 2000, createdAt: "2026-02-27",
    notes: "Wedding reception. 3-course dinner for 80. Need band setup on stage.",
  },
  {
    id: "b6", venueId: "the-glass-loft", venueName: "The Glass Loft", venueImage: IMG.a,
    customerId: "u2", guestName: "Sarah", guestEmail: "sarah@gmail.com",
    date: "2026-02-10", startTime: "10:00", endTime: "16:00", guests: 30,
    eventType: "meeting", status: "completed", totalPrice: 900, createdAt: "2026-01-28",
    notes: "Team workshop. Everything was great!",
  },
  {
    id: "b7", venueId: "skyline-studio", venueName: "Skyline Studio", venueImage: IMG.c,
    customerId: "u5", guestName: "Oskar Dahl", guestEmail: "oskar@design.se",
    date: "2026-01-20", startTime: "09:00", endTime: "17:00", guests: 15,
    eventType: "meeting", status: "cancelled", totalPrice: 700, createdAt: "2026-01-10",
    notes: "Cancelled due to scheduling conflict.",
  },
  // ── Additional bookings for Sarah (richer calendar demo) ──
  {
    id: "b8", venueId: "aurora-garden", venueName: "Aurora Garden", venueImage: IMG.c,
    customerId: "u2", guestName: "Sarah", guestEmail: "sarah@gmail.com",
    date: "2026-02-28", startTime: "18:00", endTime: "23:00", guests: 60,
    eventType: "Birthday Party", status: "confirmed", totalPrice: 1500, createdAt: "2026-02-10",
    notes: "Surprise birthday gala, need floral decorations.",
  },
  {
    id: "b9", venueId: "nordic-vault", venueName: "Nordic Vault", venueImage: IMG.d,
    customerId: "u2", guestName: "Sarah", guestEmail: "sarah@gmail.com",
    date: "2026-03-05", startTime: "09:00", endTime: "13:00", guests: 20,
    eventType: "Workshop", status: "confirmed", totalPrice: 650, createdAt: "2026-02-12",
    notes: "Creative writing workshop, need whiteboard and projector.",
  },
  {
    id: "b10", venueId: "harbour-warehouse", venueName: "Harbour Warehouse", venueImage: IMG.b,
    customerId: "u2", guestName: "Sarah", guestEmail: "sarah@gmail.com",
    date: "2026-03-15", startTime: "19:00", endTime: "23:30", guests: 100,
    eventType: "Private Dinner", status: "pending", totalPrice: 3200, createdAt: "2026-02-14",
    notes: "Charity dinner – 5 course meal with live jazz.",
  },
  {
    id: "b11", venueId: "crystal-manor", venueName: "Crystal Manor", venueImage: IMG.d,
    customerId: "u2", guestName: "Sarah", guestEmail: "sarah@gmail.com",
    date: "2026-03-22", startTime: "10:00", endTime: "18:00", guests: 40,
    eventType: "Corporate Event", status: "confirmed", totalPrice: 1800, createdAt: "2026-02-18",
    notes: "Annual company offsite. Lunch catering needed.",
  },
  {
    id: "b12", venueId: "the-glass-loft", venueName: "The Glass Loft", venueImage: IMG.a,
    customerId: "u2", guestName: "Sarah", guestEmail: "sarah@gmail.com",
    date: "2026-04-12", startTime: "15:00", endTime: "21:00", guests: 35,
    eventType: "Team Building", status: "pending", totalPrice: 1100, createdAt: "2026-02-22",
    notes: "Team building day with cooking class.",
  },
  {
    id: "b13", venueId: "skyline-studio", venueName: "Skyline Studio", venueImage: IMG.c,
    customerId: "u2", guestName: "Sarah", guestEmail: "sarah@gmail.com",
    date: "2026-02-14", startTime: "19:00", endTime: "23:00", guests: 2,
    eventType: "Private Dinner", status: "completed", totalPrice: 450, createdAt: "2026-01-30",
    notes: "Valentine's dinner for two.",
  },
  {
    id: "b14", venueId: "aurora-garden", venueName: "Aurora Garden", venueImage: IMG.c,
    customerId: "u2", guestName: "Sarah", guestEmail: "sarah@gmail.com",
    date: "2026-03-01", startTime: "11:00", endTime: "15:00", guests: 25,
    eventType: "Meeting", status: "confirmed", totalPrice: 800, createdAt: "2026-02-20",
    notes: "Board meeting with lunch. Need conference setup.",
  },
  {
    id: "b15", venueId: "nordic-vault", venueName: "Nordic Vault", venueImage: IMG.d,
    customerId: "u2", guestName: "Sarah", guestEmail: "sarah@gmail.com",
    date: "2026-03-28", startTime: "20:00", endTime: "02:00", guests: 90,
    eventType: "Party", status: "pending", totalPrice: 2600, createdAt: "2026-02-25",
    notes: "End of Q1 celebration party. Full DJ + bar service.",
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function getVenueById(id: string): Venue | undefined {
  return venues.find((v) => v.id === id);
}

export function getVenueReviews(venueId: string): Review[] {
  return reviews.filter((r) => r.venueId === venueId);
}

export function getVenueBookings(venueId: string): Booking[] {
  return bookings.filter((b) => b.venueId === venueId);
}

export function getOwnerVenues(ownerId: string): Venue[] {
  return venues.filter((v) => v.ownerId === ownerId);
}

export function getOwnerBookings(ownerId: string): Booking[] {
  const ownerVenueIds = getOwnerVenues(ownerId).map((v) => v.id);
  return bookings.filter((b) => ownerVenueIds.includes(b.venueId));
}

export function getCustomerBookings(customerId: string): Booking[] {
  return bookings.filter((b) => b.customerId === customerId);
}

export function getCustomerUpcomingBookings(customerId: string): Booking[] {
  const today = new Date().toISOString().split("T")[0];
  return getCustomerBookings(customerId).filter((b) => b.date >= today && (b.status === "confirmed" || b.status === "pending"));
}

export function getCustomerPastBookings(customerId: string): Booking[] {
  const today = new Date().toISOString().split("T")[0];
  return getCustomerBookings(customerId).filter((b) => b.date < today || b.status === "completed" || b.status === "cancelled");
}

export function createBooking(data: Omit<Booking, "id" | "createdAt">): Booking {
  const newBooking: Booking = {
    ...data,
    id: `b${Date.now()}`,
    createdAt: new Date().toISOString().split("T")[0],
  };
  bookings.push(newBooking);
  return newBooking;
}

export function updateBookingStatus(bookingId: string, status: Booking["status"]): boolean {
  const booking = bookings.find((b) => b.id === bookingId);
  if (!booking) return false;
  booking.status = status;
  return true;
}

export function filterVenues(filters: {
  type?: string;
  city?: string;
  query?: string;
  minGuests?: number;
  maxPrice?: number;
}): Venue[] {
  return venues.filter((v) => {
    if (filters.type && !v.type.includes(filters.type)) return false;
    if (filters.city && v.city.toLowerCase() !== filters.city.toLowerCase()) return false;
    if (filters.query) {
      const q = filters.query.toLowerCase();
      if (!v.name.toLowerCase().includes(q) && !v.location.toLowerCase().includes(q) && !v.description.toLowerCase().includes(q)) return false;
    }
    if (filters.minGuests && v.guests < filters.minGuests) return false;
    if (filters.maxPrice && v.pricePerHour > filters.maxPrice) return false;
    return true;
  });
}
