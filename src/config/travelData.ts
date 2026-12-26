/**
 * Centralized JSON-compatible configuration for TrueNorth Journeys.
 * Update city-to-city routes, cab rates, spiritual tour packages,
 * allowances, and contact details in this single file.
 *
 * NOTE: Do NOT import image assets here so both browser and server.ts can share this module.
 */

export type CabCategoryId = 'hatchback' | 'sedan' | 'suv' | 'tempo';

export type TripType = 'one-way' | 'round-trip';

export type RouteRegion = 'North' | 'West' | 'South' | 'East';

export interface BrandContact {
  brandName: string;
  tagline: string;
  phoneDisplay: string;
  whatsappDigits: string; // digits only with country code for wa.me
  phonePlain: string;
  email: string;
  upiId: string;
  supportHours: string;
  headOfficeCity: string;
  gstNote: string;
  defaultShareUrl: string;
  advancePercent: number;
}

export interface CabCategory {
  id: CabCategoryId;
  name: string;
  models: string;
  seats: string;
  luggage: string;
  perKmOneWay: number;
  perKmRoundTrip: number;
  minKmPerDay: number;
  driverAllowancePerDay: number;
  baseExtraHourRate: number;
  acIncluded: boolean;
  description: string;
}

export interface CityRoute {
  id: string;
  from: string;
  to: string;
  region: RouteRegion;
  distanceKm: number;
  durationLabel: string;
  highwayName: string;
  estimatedTollOneWay: number;
  allInclusive?: boolean;
  bestFor: string;
  isFeatured?: boolean;
  pickupNotes: string;
  sampleFares: Record<CabCategoryId, number>;
}

export interface SpiritualPackage {
  id: string;
  city: string;
  title: string;
  state: string;
  durationTag: string;
  darshanTimingNote: string;
  summary: string;
  highlights: string[];
  halfDayHours: string;
  halfDayKmLimit: number;
  fullDayHours: string;
  fullDayKmLimit: number;
  halfDayFares: Record<CabCategoryId, number>;
  fullDayFares: Record<CabCategoryId, number>;
  inclusions: string[];
  exclusions: string[];
  pickupPoints: string[];
  imageKey?: 'varanasi' | 'ayodhya' | 'haridwar' | 'amritsar';
  motifSubtitle?: string;
}

export interface CustomerReview {
  id: string;
  name: string;
  city: string;
  route: string;
  rating: number;
  date: string;
  quote: string;
}

export const BRAND_CONTACT: BrandContact = {
  brandName: 'TrueNorth Journeys',
  tagline: 'All-India Intercity Cabs & Sacred City Tours',
  phoneDisplay: '+91 63068 14331',
  whatsappDigits: '916306814331',
  phonePlain: '6306814331',
  email: 'Satyam.dubey.in@gmail.com',
  upiId: '6306814331@upi',
  supportHours: '24x7 Dispatch & Darshan Assistance',
  headOfficeCity: 'Kanpur & All-India Network',
  gstNote: 'GST-compliant e-invoice available on request (5% GST on cab services under applicable slab, or billed as pure road transport).',
  defaultShareUrl: 'https://ais-pre-gv6gqjnyh5hjo6hft3b6bn-429310210205.asia-east1.run.app',
  advancePercent: 20,
};

export const CAB_CATEGORIES: CabCategory[] = [
  {
    id: 'hatchback',
    name: 'Hatchback',
    models: 'WagonR / Celerio / Swift or similar',
    seats: '4 Passengers',
    luggage: '2 Medium Bags',
    perKmOneWay: 11,
    perKmRoundTrip: 10,
    minKmPerDay: 250,
    driverAllowancePerDay: 300,
    baseExtraHourRate: 150,
    acIncluded: true,
    description: 'Economical AC cab for solo travelers, couples, and short highway hops.',
  },
  {
    id: 'sedan',
    name: 'Sedan',
    models: 'Dzire / Etios / Amaze or similar',
    seats: '4 Passengers',
    luggage: '3 Medium Bags',
    perKmOneWay: 13,
    perKmRoundTrip: 11.5,
    minKmPerDay: 250,
    driverAllowancePerDay: 350,
    baseExtraHourRate: 180,
    acIncluded: true,
    description: 'Comfortable boot space and quiet highway ride for families and business trips.',
  },
  {
    id: 'suv',
    name: 'SUV',
    models: 'Ertiga / Innova Crysta or similar',
    seats: '6–7 Passengers',
    luggage: '4–5 Bags',
    perKmOneWay: 17,
    perKmRoundTrip: 15.5,
    minKmPerDay: 250,
    driverAllowancePerDay: 450,
    baseExtraHourRate: 250,
    acIncluded: true,
    description: 'Generous legroom for elder-friendly pilgrimage tours and multi-city family journeys.',
  },
  {
    id: 'tempo',
    name: 'Tempo Traveller',
    models: 'Force Urbania / 12–17 Seater AC',
    seats: '12–17 Passengers',
    luggage: '10+ Bags',
    perKmOneWay: 25,
    perKmRoundTrip: 23,
    minKmPerDay: 300,
    driverAllowancePerDay: 600,
    baseExtraHourRate: 400,
    acIncluded: true,
    description: 'Spacious pushback seating with dedicated luggage carrier for group yatras and weddings.',
  },
];

export const POPULAR_CITIES: string[] = [
  'Delhi',
  'Agra',
  'Jaipur',
  'Udaipur',
  'Mumbai',
  'Pune',
  'Bengaluru',
  'Mysuru',
  'Kanpur',
  'Lucknow',
  'Varanasi',
  'Ayodhya',
  'Prayagraj',
  'Mathura',
  'Vrindavan',
  'Haridwar',
  'Rishikesh',
  'Amritsar',
  'Tirupati',
  'Chennai',
  'Hyderabad',
  'Kolkata',
  'Ahmedabad',
  'Chandigarh',
  'Dehradun',
];

export const CITY_ROUTES: CityRoute[] = [
  {
    id: 'kanpur-lucknow',
    from: 'Kanpur',
    to: 'Lucknow',
    region: 'North',
    distanceKm: 90,
    durationLabel: '1 hr 45 min',
    highwayName: 'NH27 Kanpur–Lucknow Highway',
    estimatedTollOneWay: 0,
    allInclusive: true,
    bestFor: 'CCS Airport drop & business commutes',
    isFeatured: true,
    pickupNotes: 'Kanpur Central, Swaroop Nagar, Kakadeo, Civil Lines, Kidwai Nagar & Kalyanpur.',
    sampleFares: { hatchback: 2500, sedan: 3000, suv: 4000, tempo: 5800 },
  },
  {
    id: 'delhi-agra',
    from: 'Delhi',
    to: 'Agra',
    region: 'North',
    distanceKm: 235,
    durationLabel: '3 hr 45 min',
    highwayName: 'Yamuna Expressway',
    estimatedTollOneWay: 0,
    allInclusive: true,
    bestFor: 'Taj Mahal sunrise & same-day return',
    isFeatured: true,
    pickupNotes: 'IGI Airport T1/T2/T3, New Delhi Railway Station, Noida, Gurugram & hotels.',
    sampleFares: { hatchback: 3000, sedan: 3500, suv: 4500, tempo: 7500 },
  },
  {
    id: 'jaipur-udaipur',
    from: 'Jaipur',
    to: 'Udaipur',
    region: 'North',
    distanceKm: 395,
    durationLabel: '6 hr 30 min',
    highwayName: 'NH48 via Ajmer & Chittorgarh',
    estimatedTollOneWay: 0,
    allInclusive: true,
    bestFor: 'Rajasthan heritage circuit & wedding guests',
    isFeatured: true,
    pickupNotes: 'Jaipur Airport, Sindhi Camp, C-Scheme, Vaishali Nagar & heritage hotels.',
    sampleFares: { hatchback: 6000, sedan: 7000, suv: 9500, tempo: 13500 },
  },
  {
    id: 'mumbai-pune',
    from: 'Mumbai',
    to: 'Pune',
    region: 'West',
    distanceKm: 150,
    durationLabel: '3 hr 00 min',
    highwayName: 'Mumbai–Pune Expressway',
    estimatedTollOneWay: 0,
    allInclusive: true,
    bestFor: 'Airport transfers & corporate travel',
    isFeatured: true,
    pickupNotes: 'CSMIA T1/T2, Dadar, Thane, Navi Mumbai & South Mumbai doorstep pickup.',
    sampleFares: { hatchback: 2500, sedan: 3000, suv: 4000, tempo: 6200 },
  },
  {
    id: 'bengaluru-mysuru',
    from: 'Bengaluru',
    to: 'Mysuru',
    region: 'South',
    distanceKm: 145,
    durationLabel: '3 hr 10 min',
    highwayName: 'Bengaluru–Mysuru Expressway (NH275)',
    estimatedTollOneWay: 0,
    allInclusive: true,
    bestFor: 'Weekend palace visits & Coorg gateway',
    isFeatured: true,
    pickupNotes: 'KIA Airport, Indiranagar, Whitefield, Electronic City & Majestic.',
    sampleFares: { hatchback: 2100, sedan: 2500, suv: 3800, tempo: 5800 },
  },
  {
    id: 'kanpur-ayodhya',
    from: 'Kanpur',
    to: 'Ayodhya',
    region: 'North',
    distanceKm: 225,
    durationLabel: '4 hr 15 min',
    highwayName: 'NH27 via Lucknow–Ayodhya Highway',
    estimatedTollOneWay: 0,
    allInclusive: true,
    bestFor: 'Shri Ram Janmabhoomi darshan & family yatra',
    isFeatured: true,
    pickupNotes: 'Kanpur Central, Civil Lines, Swaroop Nagar, Kakadeo & Kalyanpur doorstep.',
    sampleFares: { hatchback: 4200, sedan: 5000, suv: 6500, tempo: 9500 },
  },
];

export const SPIRITUAL_PACKAGES: SpiritualPackage[] = [
  {
    id: 'varanasi',
    city: 'Varanasi',
    title: 'Kashi Vishwanath & Ganga Aarti',
    state: 'Uttar Pradesh',
    durationTag: 'Half-Day / Full-Day Darshan Cab',
    darshanTimingNote:
      'Mangala Aarti starts 3:00 AM; evening Dashashwamedh Ganga Aarti begins ~6:00 PM (summer) / 5:30 PM (winter). Drivers drop at Godowlia/Maidagin barrier as cars cannot enter narrow ghat lanes.',
    summary:
      'Unrushed Kashi darshan covering Shri Kashi Vishwanath Corridor, Kaal Bhairav, Sankat Mochan, Tulsi Manas, BHU Vishwanath Temple, and optional Sarnath extension.',
    highlights: [
      'Kashi Vishwanath Corridor & Kaal Bhairav',
      'Sankat Mochan & Durga Kund Temple',
      'Evening Dashashwamedh Ghat Aarti drop & pickup',
      'Sarnath Buddhist circuit (full-day option)',
    ],
    halfDayHours: '5 hrs',
    halfDayKmLimit: 45,
    fullDayHours: '10 hrs',
    fullDayKmLimit: 80,
    halfDayFares: { hatchback: 1450, sedan: 1750, suv: 2450, tempo: 4400 },
    fullDayFares: { hatchback: 2250, sedan: 2650, suv: 3650, tempo: 6400 },
    inclusions: [
      'Clean AC vehicle with experienced local Kashi driver',
      'Fuel & city parking guidance near Godowlia / Namo Ghat',
      'Complimentary drinking water bottles (on request)',
      'Flexible buffer for queue waits inside temple corridor',
    ],
    exclusions: [
      'Boat ride charges, VIP/Sugam darshan tickets & panda fees',
      'State border toll/parking receipts (charged at actuals)',
      'Meals and personal offerings/prasad',
    ],
    pickupPoints: ['LBS Airport (Babatpur)', 'Varanasi Junction (Cantt)', 'DDU / Mughalsarai Station', 'Any hotel or ghat access point'],
    imageKey: 'varanasi',
  },
  {
    id: 'ayodhya',
    city: 'Ayodhya',
    title: 'Shri Ram Janmabhoomi & Saryu Aarti',
    state: 'Uttar Pradesh',
    durationTag: 'Half-Day / Full-Day Darshan Cab',
    darshanTimingNote:
      'Temple darshan typically runs 7:00 AM – 9:30 PM with afternoon bhog breaks. Recommend 6:30 AM start for calmer queues and sunset Saryu Aarti at Ram Ki Paidi.',
    summary:
      'Dedicated family-friendly Ayodhya cab circuit connecting Shri Ram Janmabhoomi, Hanuman Garhi, Kanak Bhawan, Dashrath Mahal, Nageshwarnath, and Ram Ki Paidi ghats.',
    highlights: [
      'Shri Ram Janmabhoomi & Hanuman Garhi',
      'Kanak Bhawan & Dashrath Mahal',
      'Guptar Ghat & Suraj Kund (full-day option)',
      'Evening Saryu Aarti at Ram Ki Paidi',
    ],
    halfDayHours: '5 hrs',
    halfDayKmLimit: 40,
    fullDayHours: '10 hrs',
    fullDayKmLimit: 80,
    halfDayFares: { hatchback: 1400, sedan: 1700, suv: 2400, tempo: 4300 },
    fullDayFares: { hatchback: 2200, sedan: 2600, suv: 3550, tempo: 6200 },
    inclusions: [
      'Dedicated AC cab & verified driver familiar with Ram Path parking zones',
      'Senior-citizen-friendly drop points near e-rickshaw shuttles',
      '24x7 phone & WhatsApp coordination for slot changes',
    ],
    exclusions: [
      'Local e-rickshaw shuttle charges on pedestrian-only Ram Path stretches',
      'Parking fees, expressway tolls (if coming from Lucknow/Prayagraj)',
      'Special aarti/darshan passes & prasad',
    ],
    pickupPoints: ['Maharishi Valmiki Airport (AYJ)', 'Ayodhya Dham Junction', 'Ayodhya Cantt Station', 'Lucknow Airport transfer option'],
    imageKey: 'ayodhya',
  },
  {
    id: 'mathura-vrindavan',
    city: 'Mathura–Vrindavan',
    title: 'Braj Bhoomi & Banke Bihari Circuit',
    state: 'Uttar Pradesh',
    durationTag: 'Half-Day / Full-Day Darshan Cab',
    darshanTimingNote:
      'Banke Bihari closes strictly between ~12:00 PM – 4:00 PM (summer) / 1:00 PM – 4:30 PM (winter). Our itinerary plans morning Mathura + Banke Bihari, afternoon rest, and Prem Mandir evening lighting.',
    summary:
      'Curated Braj pilgrimage covering Shri Krishna Janmabhoomi, Dwarkadhish Temple, Banke Bihari, ISKCON Vrindavan, Nidhivan, and illuminated evening darshan at Prem Mandir.',
    highlights: [
      'Shri Krishna Janmabhoomi & Vishram Ghat',
      'Banke Bihari & ISKCON Vrindavan',
      'Nidhivan & Govind Dev Temple',
      'Evening light show at Prem Mandir (optional Govardhan/Barsana)',
    ],
    halfDayHours: '6 hrs',
    halfDayKmLimit: 55,
    fullDayHours: '12 hrs',
    fullDayKmLimit: 110,
    halfDayFares: { hatchback: 1650, sedan: 1950, suv: 2700, tempo: 4800 },
    fullDayFares: { hatchback: 2550, sedan: 2950, suv: 3950, tempo: 6900 },
    inclusions: [
      'AC cab with patient driver who tracks temple afternoon closing hours',
      'Safe parking near Vrindavan inner barricades',
      'Optional child/elder rest breaks between temples',
    ],
    exclusions: [
      'Yamuna Expressway toll (for Delhi–Mathura transfers)',
      'Local cycle/battery rickshaws inside Vrindavan lanes',
      'Driver allowance if extended past 10:00 PM (₹300 night charge)',
    ],
    pickupPoints: ['Mathura Junction', 'Vrindavan Hotels/Ashrams', 'Agra or Delhi NCR pickup available'],
    motifSubtitle: 'Braj Bhoomi · Yamuna Bank',
  },
  {
    id: 'haridwar-rishikesh',
    city: 'Haridwar–Rishikesh',
    title: 'Har Ki Pauri & Himalayan Ashram Tour',
    state: 'Uttarakhand',
    durationTag: 'Half-Day / Full-Day Darshan Cab',
    darshanTimingNote:
      'Attend morning Mansa Devi/Chandi Devi ropeway before midday crowds; reach Har Ki Pauri by 5:15 PM (winter) or 6:00 PM (summer) for Ganga Aarti, or Parmarth Niketan Aarti in Rishikesh.',
    summary:
      'Smooth twin-town spiritual ride connecting Har Ki Pauri, Mansa Devi, Daksha Mahadev, Triveni Ghat, Ram Jhula, Janaki Setu, and Parmarth Niketan.',
    highlights: [
      'Har Ki Pauri & Daksha Mahadev Temple',
      'Mansa Devi / Chandi Devi ropeway point drops',
      'Triveni Ghat, Ram Jhula & Janaki Setu',
      'Parmarth Niketan evening Ganga Aarti',
    ],
    halfDayHours: '6 hrs',
    halfDayKmLimit: 55,
    fullDayHours: '11 hrs',
    fullDayKmLimit: 100,
    halfDayFares: { hatchback: 1700, sedan: 2050, suv: 2800, tempo: 5000 },
    fullDayFares: { hatchback: 2650, sedan: 3100, suv: 4150, tempo: 7200 },
    inclusions: [
      'Hill-trained AC cab driver with Uttarakhand permit guidance',
      'Waiting time during ropeway & temple visits',
      'Clean interiors & luggage assistance',
    ],
    exclusions: [
      'Uttarakhand green tax / state entry permit if arriving from Delhi/UP',
      'Ropeway tickets, rafting, or ashram donations',
      'Parking fees at Har Ki Pauri / Rishikesh municipal lots',
    ],
    pickupPoints: ['Haridwar Railway Station', 'Dehradun Jolly Grant Airport', 'Rishikesh Hotels / Tapovan'],
    imageKey: 'haridwar',
  },
  {
    id: 'tirupati',
    city: 'Tirupati',
    title: 'Tirumala Balaji & Padmavathi Temple',
    state: 'Andhra Pradesh',
    durationTag: 'Half-Day / Full-Day Darshan Cab',
    darshanTimingNote:
      'Ghat road ascent takes ~45 mins and follows strict speed checks. We align pickup with your TTD Sarva/Special Entry Darshan slot so you reach Vaikuntam Queue Complex comfortably early.',
    summary:
      'Reliable Tirupati-to-Tirumala uphill cab service plus Sri Padmavathi Ammavari Temple, Sri Govindaraja Swamy, Kapila Theertham, and optional Sri Kalahasti excursion.',
    highlights: [
      'Tirupati to Tirumala ghat road ascent & wait',
      'Padmavathi Ammavari Temple (Tiruchanur)',
      'Kapila Theertham & ISKCON Tirupati',
      'Optional Sri Kalahasti Rahu-Ketu temple (full-day)',
    ],
    halfDayHours: '6 hrs',
    halfDayKmLimit: 60,
    fullDayHours: '12 hrs',
    fullDayKmLimit: 130,
    halfDayFares: { hatchback: 1850, sedan: 2250, suv: 3100, tempo: 5400 },
    fullDayFares: { hatchback: 2950, sedan: 3450, suv: 4650, tempo: 7900 },
    inclusions: [
      'TTD ghat-road experienced driver & AC vehicle',
      'Safe baggage holding inside cab during darshan hours',
      'Pickup coordination from Renigunta or Tirupati Airport',
    ],
    exclusions: [
      'Tirumala ghat toll & Alipiri security charges (actuals)',
      'TTD Special Entry / Laddu tokens',
      'Extra waiting beyond package hours (billed hourly)',
    ],
    pickupPoints: ['Tirupati Airport (TIR)', 'Tirupati & Renigunta Railway Stations', 'Chennai / Bengaluru pickup available'],
    motifSubtitle: 'Saptagiri Hills · TTD Darshan',
  },
  {
    id: 'amritsar',
    city: 'Amritsar',
    title: 'Golden Temple & Heritage Trail',
    state: 'Punjab',
    durationTag: 'Half-Day / Full-Day Darshan Cab',
    darshanTimingNote:
      'Sri Harmandir Sahib is open 24 hours; peaceful Palki Sahib ceremony takes place pre-dawn and late evening. For Attari–Wagah Border retreat ceremony, leave city by 3:15 PM (winter) / 4:15 PM (summer).',
    summary:
      'Thoughtfully paced Amritsar itinerary uniting Sri Harmandir Sahib (Golden Temple), Durgiana Temple, Jallianwala Bagh, Partition Museum, and the Attari–Wagah Border ceremony.',
    highlights: [
      'Golden Temple & Jallianwala Bagh drop/pickup',
      'Durgiana Temple & Ram Tirath Temple',
      'Partition Museum & Hall Bazaar heritage loop',
      'Attari–Wagah Border Beating Retreat (full-day)',
    ],
    halfDayHours: '5 hrs',
    halfDayKmLimit: 40,
    fullDayHours: '10 hrs',
    fullDayKmLimit: 100,
    halfDayFares: { hatchback: 1350, sedan: 1650, suv: 2300, tempo: 4100 },
    fullDayFares: { hatchback: 2250, sedan: 2700, suv: 3650, tempo: 6300 },
    inclusions: [
      'Punctual AC vehicle & courteous Punjabi/Hindi/English-speaking driver',
      'Waiting time during Langar & Wagah Border ceremony',
      'Clean boot space for airport/railway transfers',
    ],
    exclusions: [
      'Border parking charges & museum entry tickets',
      'Meals/kulcha stops & personal shopping',
      'Late-night extension beyond 10:00 PM',
    ],
    pickupPoints: ['Sri Guru Ram Dass Jee Airport (ATQ)', 'Amritsar Junction', 'Heritage Street Hotels'],
    imageKey: 'amritsar',
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    name: 'Rajeshwar Mishra',
    city: 'Kanpur',
    route: 'Kanpur – Ayodhya – Varanasi (3-Day Yatra)',
    rating: 5,
    date: 'February 2026',
    quote:
      'Booked an Innova Crysta for my parents (ages 72 and 68). Driver Amit knew exactly where to drop near Hanuman Garhi e-rickshaws and waited patiently through Kashi Vishwanath darshan. Billing matched the initial quote to the rupee.',
  },
  {
    id: 'rev-2',
    name: 'Ananya Kulkarni',
    city: 'Pune',
    route: 'Mumbai Airport – Pune Express Drop',
    rating: 5,
    date: 'January 2026',
    quote:
      'Landed at midnight after a flight delay. TrueNorth kept tracking my arrival over WhatsApp with no surprise waiting fee, sent a spotless Dzire, and handed a proper GST-ready receipt for reimbursement.',
  },
  {
    id: 'rev-3',
    name: 'Harpreet Singh Gill',
    city: 'Chandigarh',
    route: 'Amritsar Golden Temple & Wagah Tour',
    rating: 5,
    date: 'December 2025',
    quote:
      'We received driver details four hours ahead. Everything from morning Golden Temple drop to Wagah Border seating timing was smooth and unhurried—great value for a family of five.',
  },
];

export const BILLING_TRANSPARENCY_POINTS = [
  {
    title: 'Clear Base Fare',
    detail: 'All intercity fares are calculated on published per-km rates or route packages—shown upfront before you pay a rupee.',
  },
  {
    title: 'All-Inclusive Route Pricing',
    detail: 'Published one-way city-to-city fares already include toll, parking, and driver allowance—what you see is what you pay.',
  },
  {
    title: 'Zero Hidden Commissions',
    detail: 'For custom multi-day round trips, tolls, FASTag, state entry taxes, and parking are billed strictly at actual receipts.',
  },
  {
    title: 'Fixed Driver Allowance',
    detail: 'Standard ₹300–₹600/day driver allowance (bhatta) covers driver meals and night halt clearly itemized in your estimate.',
  },
  {
    title: 'GST & Official Invoice',
    detail: 'Proper digital booking confirmation immediately on advance payment and GST-compliant invoice on trip completion.',
  },
];

export const TRUST_CREDENTIALS = [
  {
    title: 'Police-Verified Chauffeurs',
    detail: 'Background-checked commercial licence holders trained in highway safety and polite senior-citizen assistance.',
  },
  {
    title: 'Clean, Permit-Ready Fleet',
    detail: 'All-India tourist permit AC cabs serviced every 10,000 km with GPS tracking and first-aid kits.',
  },
  {
    title: '20% Advance Lock-In',
    detail: 'Reserve your cab date and rate with a small refundable token; pay the remaining 80% directly after ride completion.',
  },
  {
    title: 'Direct Human Support',
    detail: 'Real dispatch desk reachable 24x7 on +91 63068 14331 (Call/WhatsApp) and Satyam.dubey.in@gmail.com.',
  },
];

/**
 * Deterministic fare estimator shared by Quick Booking Widget,
 * Route Cards, and Quick Calculator mode inside the Assistant.
 */
export function estimateTripFare(params: {
  from: string;
  to: string;
  cabId: CabCategoryId;
  tripType: TripType;
  days?: number;
}): {
  matchedRoute: CityRoute | null;
  distanceKm: number;
  baseFare: number;
  driverAllowance: number;
  estimatedToll: number;
  totalEstimated: number;
  advanceAmount: number;
  balanceAmount: number;
  perKmRate: number;
  billableKm: number;
  isExactRouteMatch: boolean;
  allInclusive: boolean;
  note: string;
} {
  const fromClean = params.from.trim().toLowerCase();
  const toClean = params.to.trim().toLowerCase();
  const cab = CAB_CATEGORIES.find((c) => c.id === params.cabId) ?? CAB_CATEGORIES[1];
  const tripDays = Math.max(1, params.days ?? (params.tripType === 'round-trip' ? 2 : 1));

  const matchedRoute =
    CITY_ROUTES.find(
      (r) =>
        (r.from.toLowerCase() === fromClean && r.to.toLowerCase() === toClean) ||
        (r.from.toLowerCase() === toClean && r.to.toLowerCase() === fromClean)
    ) ?? null;

  if (matchedRoute) {
    if (params.tripType === 'one-way') {
      const baseFare = matchedRoute.sampleFares[cab.id];
      const isAllIncl = Boolean(matchedRoute.allInclusive);
      const estimatedToll = isAllIncl ? 0 : matchedRoute.estimatedTollOneWay;
      const driverAllowance = 0; // included in one-way route fare
      const totalEstimated = baseFare + estimatedToll;
      const advanceAmount = Math.round((totalEstimated * BRAND_CONTACT.advancePercent) / 100);
      return {
        matchedRoute,
        distanceKm: matchedRoute.distanceKm,
        baseFare,
        driverAllowance,
        estimatedToll,
        totalEstimated,
        advanceAmount,
        balanceAmount: totalEstimated - advanceAmount,
        perKmRate: cab.perKmOneWay,
        billableKm: matchedRoute.distanceKm,
        isExactRouteMatch: true,
        allInclusive: isAllIncl,
        note: isAllIncl
          ? `All-inclusive one-way fare via ${matchedRoute.highwayName} (toll, parking & driver allowance included).`
          : `Sample/Indicative one-way fare via ${matchedRoute.highwayName}. Driver allowance included in base; toll at actuals.`,
      };
    }

    const roundDistance = matchedRoute.distanceKm * 2;
    const minBillable = cab.minKmPerDay * tripDays;
    const billableKm = Math.max(roundDistance, minBillable);
    const baseFare = Math.round(billableKm * cab.perKmRoundTrip);
    const driverAllowance = cab.driverAllowancePerDay * tripDays;
    const estimatedToll = matchedRoute.estimatedTollOneWay * 2;
    const totalEstimated = baseFare + driverAllowance + estimatedToll;
    const advanceAmount = Math.round((totalEstimated * BRAND_CONTACT.advancePercent) / 100);

    return {
      matchedRoute,
      distanceKm: roundDistance,
      baseFare,
      driverAllowance,
      estimatedToll,
      totalEstimated,
      advanceAmount,
      balanceAmount: totalEstimated - advanceAmount,
      perKmRate: cab.perKmRoundTrip,
      billableKm,
      isExactRouteMatch: true,
      allInclusive: false,
      note: `Round-trip estimate (${tripDays} day${tripDays > 1 ? 's' : ''}, min ${cab.minKmPerDay} km/day rule). Tolls & parking at actuals unless confirmed otherwise.`,
    };
  }

  // Fallback rough estimate for custom All-India city pair not in preset list
  const estDistance = params.tripType === 'round-trip' ? 450 : 250;
  const billableKm =
    params.tripType === 'round-trip' ? Math.max(estDistance, cab.minKmPerDay * tripDays) : estDistance;
  const perKmRate = params.tripType === 'round-trip' ? cab.perKmRoundTrip : cab.perKmOneWay;
  const baseFare = Math.round(billableKm * perKmRate);
  const driverAllowance = params.tripType === 'round-trip' ? cab.driverAllowancePerDay * tripDays : cab.driverAllowancePerDay;
  const estimatedToll = params.tripType === 'round-trip' ? 650 : 350;
  const totalEstimated = baseFare + driverAllowance + estimatedToll;
  const advanceAmount = Math.round((totalEstimated * BRAND_CONTACT.advancePercent) / 100);

  return {
    matchedRoute: null,
    distanceKm: estDistance,
    baseFare,
    driverAllowance,
    estimatedToll,
    totalEstimated,
    advanceAmount,
    balanceAmount: totalEstimated - advanceAmount,
    perKmRate,
    billableKm,
    isExactRouteMatch: false,
    allInclusive: false,
    note: `Indicative rough estimate assuming ~${estDistance} km. Final distance & quote confirmed on WhatsApp (+91 63068 14331).`,
  };
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND_CONTACT.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${BRAND_CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
