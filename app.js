/**
 * Utility Web Application - Interactive Marketplace Core Engine
 * Indian Local Home & Everyday Utility Marketplace
 * Featuring 15 Categories: Plumber, Electrician, Carpenter, Painter, Tailor, Gardener,
 * AC & Appliance Repair, RO & Water Tank Care, Packers & Mini-Shift, Inverter & Solar,
 * Locksmith & Key Maker, Welder & Fabricator, Pest Control, Car & Bike Detailing, IT & Wi-Fi.
 */

const DEFAULT_PROFESSIONALS = [
  // --- PLUMBERS ---
  {
    id: "pro-plumber-1",
    name: "Vikram Hydro Fix",
    trade: "plumber",
    tradeLabel: "Plumber",
    avatarBg: "#0284c7",
    initials: "VH",
    rating: 4.9,
    ratingCount: 142,
    jobsCompleted: 380,
    distanceKm: 0.9,
    responseTime: "⚡ 10-15 min dispatch",
    basePrice: "₹149 Base Inspection",
    priceAmount: 149,
    locality: "Indiranagar 100ft Rd",
    verified: true,
    experienceYears: 9,
    specialties: ["Leakage Repair", "Taps & Mixer Installation", "Drainage Unblocking", "Water Purifier Fitting"],
    reviews: [
      { id: "rev-p1-1", author: "Karan Verma", rating: 5, date: "Yesterday", text: "Fixed severe bathroom pipe leakage in 20 minutes. Arrived on an electric scooter fully equipped. Super clean work!", serviceType: "Emergency Pipe Leak" },
      { id: "rev-p1-2", author: "Sneha Rao", rating: 5, date: "3 days ago", text: "Installed Jaguar kitchen mixer seamlessly. Transparent pricing, no extra demands.", serviceType: "Mixer Tap Fitting" }
    ]
  },
  {
    id: "pro-plumber-2",
    name: "Ramesh Kumar Plumbing",
    trade: "plumber",
    tradeLabel: "Plumber",
    avatarBg: "#0284c7",
    initials: "RK",
    rating: 4.6,
    ratingCount: 84,
    jobsCompleted: 175,
    distanceKm: 2.4,
    responseTime: "⚡ 20-30 min dispatch",
    basePrice: "₹149 Base Visit",
    priceAmount: 149,
    locality: "Murugeshpalya",
    verified: true,
    experienceYears: 6,
    specialties: ["Flush Tank Overhaul", "Geyser Connection", "Clogged Basin Clear", "Pressure Pump Check"],
    reviews: [
      { id: "rev-p2-1", author: "Vijay Sen", rating: 4, date: "1 week ago", text: "Good quick work replacing concealed flush valve.", serviceType: "Flush Valve Overhaul" }
    ]
  },

  // --- ELECTRICIANS ---
  {
    id: "pro-electrician-1",
    name: "Amit Sharma Electricals",
    trade: "electrician",
    tradeLabel: "Electrician",
    avatarBg: "#d97706",
    initials: "AS",
    rating: 4.8,
    ratingCount: 210,
    jobsCompleted: 520,
    distanceKm: 1.2,
    responseTime: "⚡ 15 min dispatch",
    basePrice: "₹179 Base Visit",
    priceAmount: 179,
    locality: "Defence Colony",
    verified: true,
    experienceYears: 11,
    specialties: ["MCB & Short Circuit", "Appliance Wiring", "Inverter Setup", "Smart Switch Installation"],
    reviews: [
      { id: "rev-e1-1", author: "Rahul Nair", rating: 5, date: "2 days ago", text: "Whole apartment tripping issue resolved. Found the grounded neutral in minutes.", serviceType: "Tripping MCB Repair" },
      { id: "rev-e1-2", author: "Pooja Hegde", rating: 4, date: "1 week ago", text: "Installed ceiling fan and chandelier. Very neat concealed wiring.", serviceType: "Chandelier & Fan Fitting" }
    ]
  },
  {
    id: "pro-electrician-2",
    name: "Deepa Spark Solutions",
    trade: "electrician",
    tradeLabel: "Electrician",
    avatarBg: "#d97706",
    initials: "DS",
    rating: 4.9,
    ratingCount: 178,
    jobsCompleted: 440,
    distanceKm: 2.1,
    responseTime: "⚡ 15 min dispatch",
    basePrice: "₹179 Base Visit",
    priceAmount: 179,
    locality: "Koramangala 4th Block",
    verified: true,
    experienceYears: 10,
    specialties: ["EV Charger Line Setup", "Switchboard Upgrade", "Power Line Earthing", "Geyser Thermostat"],
    reviews: [
      { id: "rev-e2-1", author: "Akash Singhal", rating: 5, date: "Yesterday", text: "Deepa installed dedicated 16A line for EV charger. Tested earthing voltage thoroughly.", serviceType: "EV Charger Line" }
    ]
  },

  // --- AC & APPLIANCE REPAIR ---
  {
    id: "pro-appliance-1",
    name: "CoolCare AC & Appliance Clinic",
    trade: "appliance",
    tradeLabel: "AC & Appliance",
    avatarBg: "#0891b2",
    initials: "CC",
    rating: 4.9,
    ratingCount: 195,
    jobsCompleted: 610,
    distanceKm: 1.1,
    responseTime: "⚡ Within 20 mins",
    basePrice: "₹199 Inspection & Diagnosis",
    priceAmount: 199,
    locality: "HAL 2nd Stage",
    verified: true,
    experienceYears: 12,
    specialties: ["AC Jet Foam Wash", "Gas Leak & Refill", "Washing Machine Drum", "Refrigerator Cooling"],
    reviews: [
      { id: "rev-ap1-1", author: "Tanvi Mathur", rating: 5, date: "Yesterday", text: "AC was leaking ice water. Technician pressure-jet cleaned the indoor coil and unblocked drain line in 40 mins. Super chill now!", serviceType: "Split AC Jet Service" },
      { id: "rev-ap1-2", author: "Vivek G.", rating: 5, date: "3 days ago", text: "Front-load IFB washing machine had heavy vibration. Replaced worn shock absorbers and leveled properly.", serviceType: "Washing Machine Fix" }
    ]
  },
  {
    id: "pro-appliance-2",
    name: "Sri Balaji Multi-Brand Service",
    trade: "appliance",
    tradeLabel: "AC & Appliance",
    avatarBg: "#0891b2",
    initials: "SB",
    rating: 4.7,
    ratingCount: 124,
    jobsCompleted: 350,
    distanceKm: 2.6,
    responseTime: "⚡ Within 35 mins",
    basePrice: "₹199 Base Visit",
    priceAmount: 199,
    locality: "Thippasandra",
    verified: true,
    experienceYears: 8,
    specialties: ["Microwave Magnetron", "Inverter AC PCB", "Top Load Gearbox", "Double Door Fridge"],
    reviews: [
      { id: "rev-ap2-1", author: "Mohan S.", rating: 5, date: "4 days ago", text: "LG double door fridge was not cooling in lower chamber. Replaced defrost sensor quickly.", serviceType: "Fridge Cooling Repair" }
    ]
  },

  // --- WATER TANK & RO PURIFIER ---
  {
    id: "pro-ro-tank-1",
    name: "AquaPure RO & Tank Sanitation",
    trade: "ro-tank",
    tradeLabel: "RO & Tank Care",
    avatarBg: "#0284c7",
    initials: "AP",
    rating: 4.9,
    ratingCount: 168,
    jobsCompleted: 430,
    distanceKm: 1.3,
    responseTime: "⚡ 25 min dispatch",
    basePrice: "₹199 Filter Audit & TDS Check",
    priceAmount: 199,
    locality: "Indiranagar 12th Main",
    verified: true,
    experienceYears: 9,
    specialties: ["Kent/Aquaguard Membrane", "TDS Calibration", "Overhead Tank UV Sterilization", "Sump High-Pressure Jet"],
    reviews: [
      { id: "rev-ro1-1", author: "Sangeetha N.", rating: 5, date: "2 days ago", text: "Replaced RO carbon + sediment filters and checked TDS (brought it down from 480 to 85). Excellent hygienic work.", serviceType: "RO Annual Service" },
      { id: "rev-ro1-2", author: "Pradeep Joshi", rating: 5, date: "1 week ago", text: "Deep cleaned our 1500L Sintex overhead tank with food-grade UV disinfectant. Water is crystal clear.", serviceType: "Overhead Tank Cleaning" }
    ]
  },
  {
    id: "pro-ro-tank-2",
    name: "Crystal Sump & Tank Cleaners",
    trade: "ro-tank",
    tradeLabel: "RO & Tank Care",
    avatarBg: "#0284c7",
    initials: "CS",
    rating: 4.8,
    ratingCount: 92,
    jobsCompleted: 240,
    distanceKm: 3.1,
    responseTime: "⚡ Within 45 mins",
    basePrice: "₹249 Tank Inspection",
    priceAmount: 249,
    locality: "Domlur",
    verified: true,
    experienceYears: 7,
    specialties: ["Sludge Vacuuming", "Anti-Bacterial Spray", "Booster Pump Servicing", "Sediment Cartridge"],
    reviews: [
      { id: "rev-ro2-1", author: "Kavita R.", rating: 5, date: "5 days ago", text: "Cleared 2 years of mud and silt from underground sump with industrial wet vacuum. Very punctual.", serviceType: "Sump Sludge Cleaning" }
    ]
  },

  // --- PACKERS & MOVERS / MINI-SHIFT ---
  {
    id: "pro-movers-1",
    name: "Chota Hathi Mini-Shift Express",
    trade: "movers",
    tradeLabel: "Packers & Mini-Shift",
    avatarBg: "#4338ca",
    initials: "CH",
    rating: 4.9,
    ratingCount: 220,
    jobsCompleted: 580,
    distanceKm: 1.0,
    responseTime: "⚡ 15-20 min dispatch",
    basePrice: "₹499 Local Mini-Shift Base",
    priceAmount: 499,
    locality: "Indiranagar BDA Complex",
    verified: true,
    experienceYears: 10,
    specialties: ["Tata Ace / Chota Hathi", "Single Room / 1BHK Shifting", "Sofa & Bed Dismantle", "Loading & Unloading Helpers"],
    reviews: [
      { id: "rev-m1-1", author: "Anand Raghavan", rating: 5, date: "Yesterday", text: "Shifted my bachelor 1BHK furniture across 3 kms in under 90 minutes. 2 energetic helpers, bubble wrapped my TV carefully. 10/10!", serviceType: "1BHK Mini-Shift" },
      { id: "rev-m1-2", author: "Divya Nair", rating: 5, date: "4 days ago", text: "Moved heavy double cot, mattress, and fridge. Transparent pricing without bargaining.", serviceType: "Furniture Quick Move" }
    ]
  },
  {
    id: "pro-movers-2",
    name: "SwiftCity Tempo & Movers",
    trade: "movers",
    tradeLabel: "Packers & Mini-Shift",
    avatarBg: "#4338ca",
    initials: "SC",
    rating: 4.7,
    ratingCount: 140,
    jobsCompleted: 390,
    distanceKm: 3.5,
    responseTime: "⚡ Within 30 mins",
    basePrice: "₹549 Base Booking",
    priceAmount: 549,
    locality: "Old Airport Road",
    verified: true,
    experienceYears: 8,
    specialties: ["Appliance Transport", "Drop at Storage", "Heavy Wardrobe Shift", "Packaging Corrugated Rolls"],
    reviews: [
      { id: "rev-m2-1", author: "Suresh P.", rating: 5, date: "1 week ago", text: "Helped move heavy gym equipment and dining table. Smooth loading.", serviceType: "Heavy Item Move" }
    ]
  },

  // --- INVERTER & SOLAR ---
  {
    id: "pro-inverter-1",
    name: "Luminous & Microtek Power Care",
    trade: "inverter",
    tradeLabel: "Inverter & Solar",
    avatarBg: "#ca8a04",
    initials: "LP",
    rating: 4.8,
    ratingCount: 135,
    jobsCompleted: 320,
    distanceKm: 1.6,
    responseTime: "⚡ 25 min dispatch",
    basePrice: "₹199 Battery Health & Backup Audit",
    priceAmount: 199,
    locality: "Ulsoor",
    verified: true,
    experienceYears: 11,
    specialties: ["Battery Distilled Water Topup", "Terminal Corrosion Clean", "Inverter Card Repair", "Solar Panel Efficiency Wash"],
    reviews: [
      { id: "rev-inv1-1", author: "Rajeshwar Rao", rating: 5, date: "3 days ago", text: "Inverter kept beeping continuous overload. Replaced faulty relay and filled distilled water. Problem gone!", serviceType: "Inverter Beeping Fix" }
    ]
  },
  {
    id: "pro-inverter-2",
    name: "SunVolt Rooftop & Backup Solutions",
    trade: "inverter",
    tradeLabel: "Inverter & Solar",
    avatarBg: "#ca8a04",
    initials: "SV",
    rating: 4.9,
    ratingCount: 88,
    jobsCompleted: 190,
    distanceKm: 4.0,
    responseTime: "⚡ Within 40 mins",
    basePrice: "₹249 System Checkup",
    priceAmount: 249,
    locality: "Koramangala 1st Block",
    verified: true,
    experienceYears: 9,
    specialties: ["Solar Inverter Setup", "Lithium Battery Upgrade", "Automatic Changeover Switch", "Lightning Surge Arrestor"],
    reviews: [
      { id: "rev-inv2-1", author: "Abhishek M.", rating: 5, date: "6 days ago", text: "Cleaned rooftop solar panels and adjusted net-metering junction box. Output boosted by 18%.", serviceType: "Solar Panel Maintenance" }
    ]
  },

  // --- LOCKSMITH & KEY MAKER ---
  {
    id: "pro-locksmith-1",
    name: "Om Sai 24/7 Locksmith & Keys",
    trade: "locksmith",
    tradeLabel: "Locksmith & Keys",
    avatarBg: "#475569",
    initials: "OS",
    rating: 4.9,
    ratingCount: 185,
    jobsCompleted: 490,
    distanceKm: 0.8,
    responseTime: "⚡ 10 min emergency dispatch",
    basePrice: "₹149 Doorstep Unlock Base",
    priceAmount: 149,
    locality: "Indiranagar CMH Road",
    verified: true,
    experienceYears: 14,
    specialties: ["Emergency Door Unlock (No Damage)", "Computer Laser Cut Keys", "Godrej / Yale Lock Install", "Bike & Car Key Duplicate"],
    reviews: [
      { id: "rev-lock1-1", author: "Priyanka Sen", rating: 5, date: "Yesterday", text: "Locked myself out of my apartment with stove on! Locksmith arrived on bike in 12 minutes and picked cylinder open non-destructively in 2 minutes. Lifesaver!", serviceType: "Emergency Door Unlock" },
      { id: "rev-lock1-2", author: "Naveen K.", rating: 5, date: "4 days ago", text: "Made 2 precision computer dimple keys on portable cutting machine right in my hallway.", serviceType: "Duplicate Laser Key" }
    ]
  },
  {
    id: "pro-locksmith-2",
    name: "Master Key & Smart Lock Tech",
    trade: "locksmith",
    tradeLabel: "Locksmith & Keys",
    avatarBg: "#475569",
    initials: "MK",
    rating: 4.7,
    ratingCount: 96,
    jobsCompleted: 210,
    distanceKm: 2.2,
    responseTime: "⚡ Within 20 mins",
    basePrice: "₹179 Base Visit",
    priceAmount: 179,
    locality: "HAL 3rd Stage",
    verified: true,
    experienceYears: 8,
    specialties: ["Digital Fingerprint Lock Fitting", "Padlock Cut Off", "Cupboard Locker Keys", "Main Gate Deadbolt"],
    reviews: [
      { id: "rev-lock2-1", author: "Vikramaditya", rating: 5, date: "1 week ago", text: "Installed Yale smart keypad lock with clean mortise drill work.", serviceType: "Smart Lock Installation" }
    ]
  },

  // --- WELDER & FABRICATOR ---
  {
    id: "pro-welder-1",
    name: "Bismillah Welding & Safety Grills",
    trade: "welder",
    tradeLabel: "Welder & Fabricator",
    avatarBg: "#ea580c",
    initials: "BW",
    rating: 4.8,
    ratingCount: 110,
    jobsCompleted: 280,
    distanceKm: 1.5,
    responseTime: "⚡ 30 min dispatch",
    basePrice: "₹199 Base Welding Visit",
    priceAmount: 199,
    locality: "Old Tippasandra",
    verified: true,
    experienceYears: 13,
    specialties: ["Balcony Child Safety Grill", "Broken Gate Hinge Arc Welding", "Window Shed Polycarbonate", "MS Iron Railing Repair"],
    reviews: [
      { id: "rev-weld1-1", author: "Ganesh Hegde", rating: 5, date: "2 days ago", text: "Main entrance iron gate broke off bottom pivot. Brought portable arc welder and reinforced with heavy gusset plate. Rock solid now.", serviceType: "Gate Pivot Arc Welding" }
    ]
  },
  {
    id: "pro-welder-2",
    name: "National Metal & Grill Works",
    trade: "welder",
    tradeLabel: "Welder & Fabricator",
    avatarBg: "#ea580c",
    initials: "NM",
    rating: 4.7,
    ratingCount: 75,
    jobsCompleted: 165,
    distanceKm: 3.8,
    responseTime: "⚡ Same-Day Slot",
    basePrice: "₹199 Inspection & Quote",
    priceAmount: 199,
    locality: "Murugeshpalya",
    verified: true,
    experienceYears: 10,
    specialties: ["Staircase SS Handrail", "Rooftop Clothesline Metal Frame", "Sliding Channel Realignment", "Rust Grinding & Primer"],
    reviews: [
      { id: "rev-weld2-1", author: "Shankar B.", rating: 5, date: "1 week ago", text: "Fixed rusted balcony flowerpot rack safely. Neat welding and red-oxide primer coat.", serviceType: "Balcony Rack Repair" }
    ]
  },

  // --- PEST CONTROL ---
  {
    id: "pro-pest-1",
    name: "HerbalSafe Pest Eradication",
    trade: "pest",
    tradeLabel: "Pest Control",
    avatarBg: "#65a30d",
    initials: "HP",
    rating: 4.9,
    ratingCount: 155,
    jobsCompleted: 410,
    distanceKm: 1.2,
    responseTime: "⚡ 20 min dispatch",
    basePrice: "₹249 Inspection / Herbal Gel",
    priceAmount: 249,
    locality: "Defence Colony",
    verified: true,
    experienceYears: 8,
    specialties: ["Odorless Cockroach Herbal Gel", "Termite Drill-Fill-Seal", "Bedbug Heat & Steam Treat", "Ant & Rodent Proofing"],
    reviews: [
      { id: "rev-pest1-1", author: "Sunaina Bajaj", rating: 5, date: "Yesterday", text: "Kitchen had persistent German cockroach infestation. They applied odorless herbal gel behind all cabinets. Zero mess, pet safe, and pests vanished in 48 hours!", serviceType: "Kitchen Cockroach Gel" },
      { id: "rev-pest1-2", author: "Rohit Chandra", rating: 5, date: "4 days ago", text: "Detected subterranean termites eating skirtings. Injected non-repellent chemical neatly. Very thorough.", serviceType: "Anti-Termite Treatment" }
    ]
  },

  // --- CAR & TWO-WHEELER WASH & DETAILING ---
  {
    id: "pro-carwash-1",
    name: "Doorstep Suds & Bike Detailing",
    trade: "carwash",
    tradeLabel: "Car & Bike Wash",
    avatarBg: "#7c3aed",
    initials: "DS",
    rating: 4.9,
    ratingCount: 240,
    jobsCompleted: 670,
    distanceKm: 0.7,
    responseTime: "⚡ 15 min dispatch",
    basePrice: "₹149 Bike Foam Wash / ₹299 Car",
    priceAmount: 149,
    locality: "Indiranagar 6th Main",
    verified: true,
    experienceYears: 6,
    specialties: ["High-Pressure Foam Wash", "Chain Cleaning & Motul Lube", "Interior Vacuum & Dashboard Wax", "Scratch Polish & Headlight Clear"],
    reviews: [
      { id: "rev-wash1-1", author: "Aditya Roy", rating: 5, date: "Today", text: "They carry their own water tank and generator on a custom side-car! High pressure snow foam wash on my Royal Enfield and deep chain lube in 35 mins.", serviceType: "Bike Deep Detailing" },
      { id: "rev-wash1-2", author: "Archana M.", rating: 5, date: "2 days ago", text: "Car vacuuming removed all pet hair from upholstery. Smells brand new.", serviceType: "Car Interior Spa" }
    ]
  },

  // --- IT, WI-FI & SMART HOME ---
  {
    id: "pro-it-1",
    name: "CyberNet Wi-Fi & Smart Home Tech",
    trade: "it",
    tradeLabel: "IT & Smart Home",
    avatarBg: "#2563eb",
    initials: "CN",
    rating: 4.8,
    ratingCount: 145,
    jobsCompleted: 360,
    distanceKm: 1.4,
    responseTime: "⚡ 20 min dispatch",
    basePrice: "₹199 Onsite Network & Device Audit",
    priceAmount: 199,
    locality: "HAL 2nd Stage",
    verified: true,
    experienceYears: 10,
    specialties: ["Wi-Fi Dead Zone Mesh Setup", "Airtel / Jio Fiber Realignment", "CCTV & Wi-Fi Cam Fitting", "Laptop SSD Upgrade & Virus Clean"],
    reviews: [
      { id: "rev-it1-1", author: "Karthik Swaminathan", rating: 5, date: "Yesterday", text: "Work from home was suffering from bedroom Wi-Fi drops. Configured TP-Link Deco Mesh node with Gigabit backhaul. Constant 300 Mbps everywhere now!", serviceType: "Mesh Wi-Fi Setup" },
      { id: "rev-it1-2", author: "Deepali Joshi", rating: 5, date: "3 days ago", text: "Installed Tapo smart cameras and video doorbell with phone live view. Extremely polite and knowledgeable.", serviceType: "Smart CCTV Install" }
    ]
  },

  // --- CARPENTERS ---
  {
    id: "pro-carpenter-1",
    name: "Gurpreet Wood Works",
    trade: "carpenter",
    tradeLabel: "Carpenter",
    avatarBg: "#b45309",
    initials: "GW",
    rating: 4.9,
    ratingCount: 96,
    jobsCompleted: 265,
    distanceKm: 1.8,
    responseTime: "⚡ Within 30 mins",
    basePrice: "₹199 Base Visit",
    priceAmount: 199,
    locality: "Domlur Stage 2",
    verified: true,
    experienceYears: 12,
    specialties: ["Door Lock & Hinges", "Wardrobe Realignment", "Custom Shelves", "Furniture Restoration"],
    reviews: [
      { id: "rev-c1-1", author: "Ananya Desai", rating: 5, date: "4 days ago", text: "Replaced heavy godrej safety lock and aligned sliding wardrobe doors effortlessly.", serviceType: "Door Lock & Hinges" }
    ]
  },

  // --- PAINTERS ---
  {
    id: "pro-painter-1",
    name: "Arun Color Craft & Wall Finishing",
    trade: "painter",
    tradeLabel: "Painter",
    avatarBg: "#e11d48",
    initials: "AC",
    rating: 4.8,
    ratingCount: 115,
    jobsCompleted: 310,
    distanceKm: 2.3,
    responseTime: "⚡ Same-Day Inspection",
    basePrice: "₹149 Wall Assessment",
    priceAmount: 149,
    locality: "Tippasandra",
    verified: true,
    experienceYears: 8,
    specialties: ["Damp Proofing", "Texture Accent Walls", "Single Room Repaint", "Touchup & Wood Polish"],
    reviews: [
      { id: "rev-pa1-1", author: "Gautam K.", rating: 5, date: "Last week", text: "Did single room repaint after tenant vacated. No splatters, finished in 4 hours with Asian Paints Royale.", serviceType: "Rental Touchup Paint" }
    ]
  },

  // --- TAILORS ---
  {
    id: "pro-tailor-1",
    name: "Master Rajesh Alterations",
    trade: "tailor",
    tradeLabel: "Tailor",
    avatarBg: "#7c3aed",
    initials: "MR",
    rating: 4.7,
    ratingCount: 88,
    jobsCompleted: 190,
    distanceKm: 1.4,
    responseTime: "⚡ Doorstep Pickup",
    basePrice: "₹129 Doorstep Measuring",
    priceAmount: 129,
    locality: "HAL 2nd Stage",
    verified: true,
    experienceYears: 15,
    specialties: ["Blouse & Dress Fitting", "Suit Resizing", "Curtain Hemming", "Zip & Lining Fix"],
    reviews: [
      { id: "rev-t1-1", author: "Meera Pillai", rating: 5, date: "5 days ago", text: "Took measurements right at my doorstep and returned altered kurtis in 24 hours. Perfect fitting!", serviceType: "Kurti Fitting" }
    ]
  },

  // --- GARDENERS ---
  {
    id: "pro-gardener-1",
    name: "Sunder Lal Greenthumb",
    trade: "gardener",
    tradeLabel: "Gardener",
    avatarBg: "#16a34a",
    initials: "SL",
    rating: 4.9,
    ratingCount: 130,
    jobsCompleted: 340,
    distanceKm: 1.5,
    responseTime: "⚡ Within 25 mins",
    basePrice: "₹199 Garden Audit / Prune",
    priceAmount: 199,
    locality: "Koramangala 1st Block",
    verified: true,
    experienceYears: 10,
    specialties: ["Balcony Garden Setup", "Tree & Hedge Trimming", "Soil Manuring & Potting", "Pest Control Organic"],
    reviews: [
      { id: "rev-g1-1", author: "Ritu Nambiar", rating: 5, date: "3 days ago", text: "Transformed my neglected balcony into a lush haven. Brought organic compost and revived my plants.", serviceType: "Balcony Revamp" }
    ]
  }
];

class UtilityApp {
  constructor() {
    this.storageKeyPros = "utility_pros_data_v2"; // v2 with expanded Indian utility services
    this.storageKeyRequests = "utility_requests_data_v2";
    this.storageKeyUser = "utility_current_user_v1";
    this.storageKeyWallets = "utility_wallets_v2";
    
    this.professionals = this.loadProfessionals();
    this.requests = this.loadRequests();
    this.currentUser = this.loadCurrentUser();
    this.wallets = this.loadWallets();
    
    this.currentCategory = "all";
    this.searchQuery = "";
    this.filterDistance = "all";
    this.filterRating = "all";
    this.filterJobs = "all";
    this.sortBy = "nearest";
    
    this.activeReviewTargetProId = null;
    this.activeReviewRating = 5;
    this.activeDirectRequestPro = null;

    this.stagedDirectMedia = [];
    this.stagedBroadcastMedia = [];
    this.stagedProData = null;
    this.currentAuthRole = "customer";
    this.pendingAction = null;

    this.initElements();
    this.bindEvents();
    this.bindMediaUploadEvents();
    this.bindAuthEvents();
    this.render();
    this.updateRequestsBadge();
    this.updateUserHeaderUI();
    this.updateWalletUI();
  }

  loadWallets() {
    try {
      const stored = localStorage.getItem(this.storageKeyWallets);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error("Failed to load wallets from localStorage", e);
    }
    return {};
  }

  saveWallets(wallets) {
    try {
      localStorage.setItem(this.storageKeyWallets, JSON.stringify(wallets));
      this.wallets = wallets;
    } catch (e) {
      console.error("Failed to save wallets to localStorage", e);
    }
  }

  getWallet(profileId, name = "User", role = "customer") {
    if (!profileId) profileId = "default-user";
    if (!this.wallets[profileId]) {
      this.wallets[profileId] = {
        id: profileId,
        name: name,
        role: role,
        balance: 50, // 50 Welcome Utility Credits
        completedBookings: 0,
        referralCode: "UTIL-" + Math.floor(100 + Math.random() * 900),
        transactions: [
          {
            id: "tx-init-" + Date.now(),
            amount: 50,
            type: "credit",
            title: "Welcome Platform Credits",
            date: "Account Created"
          }
        ]
      };
      this.saveWallets(this.wallets);
    }
    return this.wallets[profileId];
  }

  creditCoins(profileId, amount, title, name = "User", role = "customer") {
    if (!profileId) return;
    const wallet = this.getWallet(profileId, name, role);
    wallet.balance += amount;
    wallet.transactions.unshift({
      id: "tx-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
      amount: amount,
      type: "credit",
      title: title,
      date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
    this.saveWallets(this.wallets);
    this.updateWalletUI();
  }

  deductCoins(profileId, amount, title) {
    if (!profileId) return;
    const wallet = this.getWallet(profileId);
    wallet.balance = Math.max(0, wallet.balance - amount);
    wallet.transactions.unshift({
      id: "tx-debit-" + Date.now(),
      amount: amount,
      type: "debit",
      title: title,
      date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
    this.saveWallets(this.wallets);
    this.updateWalletUI();
  }

  updateWalletUI() {
    const btnWallet = document.getElementById("btnWalletHeader");
    const dropdownCoins = document.getElementById("dropdownWalletCoins");

    if (this.currentUser) {
      const wallet = this.getWallet(this.currentUser.id, this.currentUser.name, this.currentUser.role);
      if (btnWallet) btnWallet.style.display = "inline-flex";
      // Header button shows label "Credits" without directly exposing the amount
      if (dropdownCoins) dropdownCoins.textContent = `₹${wallet.balance} Credits`;
    } else {
      if (btnWallet) btnWallet.style.display = "none";
    }
  }

  switchWalletPerksTab(role) {
    const tabCust = document.getElementById("tabWalletCust");
    const tabPro = document.getElementById("tabWalletPro");
    const perksCust = document.getElementById("walletBenefitsCust");
    const perksPro = document.getElementById("walletBenefitsPro");

    if (role === "pro") {
      if (tabCust) {
        tabCust.classList.remove("btn-primary");
        tabCust.classList.add("btn-secondary");
      }
      if (tabPro) {
        tabPro.classList.remove("btn-secondary");
        tabPro.classList.add("btn-primary");
      }
      if (perksCust) perksCust.style.display = "none";
      if (perksPro) perksPro.style.display = "grid";
    } else {
      if (tabCust) {
        tabCust.classList.remove("btn-secondary");
        tabCust.classList.add("btn-primary");
      }
      if (tabPro) {
        tabPro.classList.remove("btn-primary");
        tabPro.classList.add("btn-secondary");
      }
      if (perksCust) perksCust.style.display = "grid";
      if (perksPro) perksPro.style.display = "none";
    }
  }

  openWalletModal() {
    if (!this.currentUser) {
      this.showToast("Please sign in to access your Utility Wallet.", "info");
      this.openAuthModal("customer");
      return;
    }

    const wallet = this.getWallet(this.currentUser.id, this.currentUser.name, this.currentUser.role);
    const balanceElem = document.getElementById("modalWalletBalance");
    const ownerElem = document.getElementById("modalWalletOwner");
    const listElem = document.getElementById("walletLedgerList");
    const refCodeElem = document.getElementById("referralCodeText");

    if (balanceElem) balanceElem.textContent = `₹${wallet.balance} Credits`;
    if (ownerElem) ownerElem.textContent = `${this.currentUser.name} (${this.currentUser.role === 'pro' ? 'Service Provider' : 'Customer'})`;
    if (refCodeElem) refCodeElem.textContent = wallet.referralCode || "UTIL20";

    // Switch perks tab to match user role
    this.switchWalletPerksTab(this.currentUser.role === "pro" ? "pro" : "customer");

    if (listElem) {
      if (!wallet.transactions || wallet.transactions.length === 0) {
        listElem.innerHTML = `<p style="color: #64748b; font-size: 0.82rem; padding: 12px 0;">No transactions yet.</p>`;
      } else {
        listElem.innerHTML = wallet.transactions.map(tx => `
          <div class="wallet-ledger-item">
            <div>
              <div style="font-weight: 700; color: #0f172a;">${tx.title}</div>
              <div style="font-size: 0.72rem; color: #64748b;">${tx.date}</div>
            </div>
            <span class="${tx.type === 'debit' ? 'wallet-coin-debit' : 'wallet-coin-credit'}">
              ${tx.type === 'debit' ? '-' : '+'}₹${tx.amount} Credits
            </span>
          </div>
        `).join("");
      }
    }

    const modal = document.getElementById("walletModal");
    if (modal) modal.classList.add("open");
  }

  copyReferralCode() {
    const wallet = this.currentUser ? this.getWallet(this.currentUser.id) : null;
    const code = wallet ? (wallet.referralCode || "UTIL20") : "UTIL20";
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    this.showToast(`Referral code ${code} copied! Share with friends to earn ₹20.`, "success");
  }

  simulateReferralReward() {
    if (!this.currentUser) {
      this.showToast("Please sign in first.", "info");
      this.openAuthModal("customer");
      return;
    }
    const wallet = this.getWallet(this.currentUser.id, this.currentUser.name, this.currentUser.role);
    this.creditCoins(this.currentUser.id, 20, `Referral Reward: Friend completed booking (${wallet.referralCode || 'UTIL20'})`, this.currentUser.name, this.currentUser.role);
    this.openWalletModal();
    this.showToast("🎉 Referral Verified! +₹20 Utility Credits added to your wallet.", "success");
  }

  toggleApplyCredits(mode) {
    if (!this.currentUser) return;
    const wallet = this.getWallet(this.currentUser.id);
    const hasEnough = wallet.balance >= 49;

    if (mode === "direct") {
      const chk = document.getElementById("chkApplyCreditsDirect");
      const msg = document.getElementById("directCreditDiscountMsg");
      const btn = document.getElementById("btnSubmitDirectBooking");

      if (chk && chk.checked) {
        if (!hasEnough && wallet.balance < 10) {
          alert("Insufficient Utility Credits. You have ₹" + wallet.balance + " credits.");
          chk.checked = false;
          return;
        }
        this.appliedCreditsDirect = true;
        if (msg) msg.style.display = "block";
        if (btn) btn.textContent = "Confirm & Dispatch Pro (₹49 Fee Waived)";
      } else {
        this.appliedCreditsDirect = false;
        if (msg) msg.style.display = "none";
        if (btn) btn.textContent = "Pay ₹49 Fee & Dispatch Pro";
      }
    } else if (mode === "broadcast") {
      const chk = document.getElementById("chkApplyCreditsBroadcast");
      const msg = document.getElementById("broadcastCreditDiscountMsg");
      const btn = document.getElementById("btnSubmitBroadcastBooking");

      if (chk && chk.checked) {
        if (!hasEnough && wallet.balance < 10) {
          alert("Insufficient Utility Credits. You have ₹" + wallet.balance + " credits.");
          chk.checked = false;
          return;
        }
        this.appliedCreditsBroadcast = true;
        if (msg) msg.style.display = "block";
        if (btn) btn.textContent = "Confirm & Broadcast Alert (₹49 Fee Waived)";
      } else {
        this.appliedCreditsBroadcast = false;
        if (msg) msg.style.display = "none";
        if (btn) btn.textContent = "Pay ₹49 Fee & Broadcast Alert";
      }
    }
  }

  loadCurrentUser() {
    try {
      const stored = localStorage.getItem(this.storageKeyUser);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error("Failed to load user from localStorage", e);
    }
    return null;
  }

  saveCurrentUser(user) {
    try {
      if (user) {
        localStorage.setItem(this.storageKeyUser, JSON.stringify(user));
      } else {
        localStorage.removeItem(this.storageKeyUser);
      }
      this.currentUser = user;
    } catch (e) {
      console.error("Failed to save user to localStorage", e);
    }
  }

  loadProfessionals() {
    try {
      const stored = localStorage.getItem(this.storageKeyPros);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error("Failed to read pros from localStorage", e);
    }
    this.saveProfessionals(DEFAULT_PROFESSIONALS);
    return JSON.parse(JSON.stringify(DEFAULT_PROFESSIONALS));
  }

  saveProfessionals(pros) {
    try {
      localStorage.setItem(this.storageKeyPros, JSON.stringify(pros));
    } catch (e) {
      console.error("Failed to save pros to localStorage", e);
    }
  }

  loadRequests() {
    try {
      const stored = localStorage.getItem(this.storageKeyRequests);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error("Failed to read requests from localStorage", e);
    }
    return [];
  }

  saveRequests(reqs) {
    try {
      localStorage.setItem(this.storageKeyRequests, JSON.stringify(reqs));
    } catch (e) {
      console.error("Failed to save requests to localStorage", e);
    }
  }

  resetDemoData() {
    if (confirm("Reset demo data? This will restore default professionals and clear request history.")) {
      localStorage.removeItem(this.storageKeyPros);
      localStorage.removeItem(this.storageKeyRequests);
      localStorage.removeItem(this.storageKeyWallets);
      this.professionals = JSON.parse(JSON.stringify(DEFAULT_PROFESSIONALS));
      this.requests = [];
      this.wallets = {};
      this.currentCategory = "all";
      this.searchQuery = "";
      this.filterDistance = "all";
      this.filterRating = "all";
      this.filterJobs = "all";
      this.sortBy = "nearest";
      
      const searchInput = document.getElementById("searchInput");
      if (searchInput) searchInput.value = "";
      
      this.render();
      this.updateRequestsBadge();
      this.showToast("Demo data reset to clean defaults!", "info");
    }
  }

  initElements() {
    this.directoryGrid = document.getElementById("directoryGrid");
    this.resultsCount = document.getElementById("resultsCount");
    this.searchInput = document.getElementById("searchInput");
    this.searchClearBtn = document.getElementById("searchClearBtn");
    this.categoryChips = document.querySelectorAll(".category-chip");
    
    this.distanceFilter = document.getElementById("distanceFilter");
    this.ratingFilter = document.getElementById("ratingFilter");
    this.jobsFilter = document.getElementById("jobsFilter");
    this.sortFilter = document.getElementById("sortFilter");
    this.resetFiltersBtn = document.getElementById("resetFiltersBtn");
    
    this.directRequestModal = document.getElementById("directRequestModal");
    this.broadcastRequestModal = document.getElementById("broadcastRequestModal");
    this.reviewsModal = document.getElementById("reviewsModal");
    this.requestsDrawer = document.getElementById("requestsDrawer");
    this.authModal = document.getElementById("authModal");
    
    this.starPicker = document.getElementById("starPicker");
    this.reviewStarsCountInput = document.getElementById("reviewRatingValue");

    // Header Auth Slot
    this.btnAuthHeader = document.getElementById("btnAuthHeader");
    this.userProfileHeader = document.getElementById("userProfileHeader");
    this.userProfileBtn = document.getElementById("userProfileBtn");
    this.userNameHeader = document.getElementById("userNameHeader");
    this.userRoleBadge = document.getElementById("userRoleBadge");
    this.userAvatar = document.getElementById("userAvatar");
    this.userDropdownMenu = document.getElementById("userDropdownMenu");
    this.userDropdownInfo = document.getElementById("userDropdownInfo");
    this.btnLogout = document.getElementById("btnLogout");

    // Customer Auth Elements
    this.customerAuthSection = document.getElementById("customerAuthSection");
    this.customerPhoneForm = document.getElementById("customerPhoneForm");
    this.customerNameInput = document.getElementById("customerName");
    this.customerMobileInput = document.getElementById("customerMobile");
    this.customerOtpForm = document.getElementById("customerOtpForm");
    this.customerOtpTargetPhone = document.getElementById("customerOtpTargetPhone");
    this.customerOtpInput = document.getElementById("customerOtpInput");
    this.btnBackToCustomerPhone = document.getElementById("btnBackToCustomerPhone");

    // Pro Auth Elements
    this.proAuthSection = document.getElementById("proAuthSection");
    this.proDetailsForm = document.getElementById("proDetailsForm");
    this.proFullNameInput = document.getElementById("proFullName");
    this.proBusinessNameInput = document.getElementById("proBusinessName");
    this.proTradeSelect = document.getElementById("proTradeSelect");
    this.proBasePriceInput = document.getElementById("proBasePrice");
    this.proLocalityInput = document.getElementById("proLocality");
    this.proPhoneInput = document.getElementById("proPhone");
    this.proSpecialtiesInput = document.getElementById("proSpecialties");
    
    this.proAadhaarForm = document.getElementById("proAadhaarForm");
    this.proAadhaarNumberInput = document.getElementById("proAadhaarNumber");
    this.btnRequestAadhaarOtp = document.getElementById("btnRequestAadhaarOtp");
    this.aadhaarOtpInputGroup = document.getElementById("aadhaarOtpInputGroup");
    this.proAadhaarOtpInput = document.getElementById("proAadhaarOtpInput");
    this.btnBackToProDetails = document.getElementById("btnBackToProDetails");
  }

  bindEvents() {
    if (this.searchInput) {
      this.searchInput.addEventListener("input", (e) => {
        this.searchQuery = e.target.value.trim().toLowerCase();
        if (this.searchClearBtn) {
          this.searchClearBtn.style.display = this.searchQuery ? "flex" : "none";
        }
        this.render();
      });
    }

    if (this.searchClearBtn) {
      this.searchClearBtn.addEventListener("click", () => {
        this.searchInput.value = "";
        this.searchQuery = "";
        this.searchClearBtn.style.display = "none";
        this.searchInput.focus();
        this.render();
      });
    }

    this.categoryChips.forEach(chip => {
      chip.addEventListener("click", () => {
        const cat = chip.dataset.category;
        this.setCategory(cat);
      });
    });

    if (this.distanceFilter) {
      this.distanceFilter.addEventListener("change", (e) => {
        this.filterDistance = e.target.value;
        this.render();
      });
    }
    if (this.ratingFilter) {
      this.ratingFilter.addEventListener("change", (e) => {
        this.filterRating = e.target.value;
        this.render();
      });
    }
    if (this.jobsFilter) {
      this.jobsFilter.addEventListener("change", (e) => {
        this.filterJobs = e.target.value;
        this.render();
      });
    }
    if (this.sortFilter) {
      this.sortFilter.addEventListener("change", (e) => {
        this.sortBy = e.target.value;
        this.render();
      });
    }

    if (this.resetFiltersBtn) {
      this.resetFiltersBtn.addEventListener("click", () => {
        this.clearAllFilters();
      });
    }

    const btnBroadcastHeader = document.getElementById("btnBroadcastHeader");
    if (btnBroadcastHeader) {
      btnBroadcastHeader.addEventListener("click", () => this.openBroadcastModal());
    }

    const btnViewRequests = document.getElementById("btnViewRequests");
    if (btnViewRequests) {
      btnViewRequests.addEventListener("click", () => this.openRequestsDrawer());
    }

    const btnWalletHeader = document.getElementById("btnWalletHeader");
    if (btnWalletHeader) {
      btnWalletHeader.addEventListener("click", () => this.openWalletModal());
    }

    const btnOpenWalletFromDropdown = document.getElementById("btnOpenWalletFromDropdown");
    if (btnOpenWalletFromDropdown) {
      btnOpenWalletFromDropdown.addEventListener("click", () => {
        if (this.userDropdownMenu) this.userDropdownMenu.style.display = "none";
        this.openWalletModal();
      });
    }

    const btnResetDemo = document.getElementById("btnResetDemo");
    if (btnResetDemo) {
      btnResetDemo.addEventListener("click", () => this.resetDemoData());
    }

    document.querySelectorAll("[data-close-modal]").forEach(btn => {
      btn.addEventListener("click", () => {
        this.closeAllModals();
      });
    });

    document.querySelectorAll(".modal-backdrop").forEach(backdrop => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) {
          this.closeAllModals();
        }
      });
    });

    const directRequestForm = document.getElementById("directRequestForm");
    if (directRequestForm) {
      directRequestForm.addEventListener("submit", (e) => this.handleDirectRequestSubmit(e));
    }

    const broadcastRequestForm = document.getElementById("broadcastRequestForm");
    if (broadcastRequestForm) {
      broadcastRequestForm.addEventListener("submit", (e) => this.handleBroadcastRequestSubmit(e));
    }

    const addReviewForm = document.getElementById("addReviewForm");
    if (addReviewForm) {
      addReviewForm.addEventListener("submit", (e) => this.handleAddReviewSubmit(e));
    }

    if (this.starPicker) {
      const stars = this.starPicker.querySelectorAll(".star");
      stars.forEach(star => {
        star.addEventListener("click", () => {
          const val = parseInt(star.dataset.val, 10);
          this.activeReviewRating = val;
          this.updateStarPickerUI(val);
        });
        star.addEventListener("mouseenter", () => {
          const val = parseInt(star.dataset.val, 10);
          this.highlightStars(val);
        });
      });
      this.starPicker.addEventListener("mouseleave", () => {
        this.updateStarPickerUI(this.activeReviewRating);
      });
    }
  }

  bindMediaUploadEvents() {
    const directInput = document.getElementById("directMediaInput");
    const broadcastInput = document.getElementById("broadcastMediaInput");
    const directZone = document.getElementById("directMediaZone");
    const broadcastZone = document.getElementById("broadcastMediaZone");

    if (directInput) {
      directInput.addEventListener("change", (e) => {
        if (e.target.files && e.target.files.length > 0) {
          this.processUploadedFiles(e.target.files, this.stagedDirectMedia, "directMediaPreviewList");
        }
      });
    }

    if (broadcastInput) {
      broadcastInput.addEventListener("change", (e) => {
        if (e.target.files && e.target.files.length > 0) {
          this.processUploadedFiles(e.target.files, this.stagedBroadcastMedia, "broadcastMediaPreviewList");
        }
      });
    }

    [
      { zone: directZone, arr: () => this.stagedDirectMedia, listId: "directMediaPreviewList" },
      { zone: broadcastZone, arr: () => this.stagedBroadcastMedia, listId: "broadcastMediaPreviewList" }
    ].forEach(({ zone, arr, listId }) => {
      if (!zone) return;
      ['dragenter', 'dragover'].forEach(name => {
        zone.addEventListener(name, (e) => {
          e.preventDefault();
          e.stopPropagation();
          zone.classList.add('dragover');
        });
      });
      ['dragleave', 'drop'].forEach(name => {
        zone.addEventListener(name, (e) => {
          e.preventDefault();
          e.stopPropagation();
          zone.classList.remove('dragover');
        });
      });
      zone.addEventListener('drop', (e) => {
        if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
          this.processUploadedFiles(e.dataTransfer.files, arr(), listId);
        }
      });
    });
  }

  processUploadedFiles(files, targetArray, previewContainerId) {
    Array.from(files).forEach(file => {
      const isVideo = file.type.startsWith("video/");
      const isImage = file.type.startsWith("image/");
      if (!isImage && !isVideo) return;

      const fileId = "m-" + Date.now() + "-" + Math.random().toString(36).substr(2, 4);

      if (isImage) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const img = new Image();
          img.onload = () => {
            const canvas = document.createElement("canvas");
            let width = img.width;
            let height = img.height;
            const maxDim = 800;
            if (width > height && width > maxDim) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else if (height > maxDim) {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext("2d");
            ctx.drawImage(img, 0, 0, width, height);
            const compressed = canvas.toDataURL("image/jpeg", 0.75);

            targetArray.push({
              id: fileId,
              name: file.name,
              type: "image",
              url: compressed
            });
            this.renderMediaPreviews(targetArray, previewContainerId);
          };
          img.src = e.target.result;
        };
        reader.readAsDataURL(file);
      } else if (isVideo) {
        const reader = new FileReader();
        reader.onload = (e) => {
          targetArray.push({
            id: fileId,
            name: file.name,
            type: "video",
            url: e.target.result
          });
          this.renderMediaPreviews(targetArray, previewContainerId);
        };
        if (file.size <= 8 * 1024 * 1024) {
          reader.readAsDataURL(file);
        } else {
          targetArray.push({
            id: fileId,
            name: file.name,
            type: "video",
            url: URL.createObjectURL(file)
          });
          this.renderMediaPreviews(targetArray, previewContainerId);
        }
      }
    });
  }

  bindAuthEvents() {
    if (this.btnAuthHeader) {
      this.btnAuthHeader.addEventListener("click", () => this.openAuthModal());
    }

    if (this.userProfileBtn) {
      this.userProfileBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (this.userDropdownMenu) {
          const isShown = this.userDropdownMenu.style.display === "block";
          this.userDropdownMenu.style.display = isShown ? "none" : "block";
        }
      });
    }

    document.addEventListener("click", (e) => {
      if (this.userDropdownMenu && !e.target.closest("#userProfileHeader")) {
        this.userDropdownMenu.style.display = "none";
      }
    });

    if (this.btnLogout) {
      this.btnLogout.addEventListener("click", () => this.signOut());
    }

    const btnToggleProDashboardDropdown = document.getElementById("btnToggleProDashboardDropdown");
    if (btnToggleProDashboardDropdown) {
      btnToggleProDashboardDropdown.addEventListener("click", () => {
        if (this.userDropdownMenu) this.userDropdownMenu.style.display = "none";
        this.switchDashboardView(this.activeDashboardView === "pro" ? "customer" : "pro");
      });
    }

    // Customer flow events
    if (this.customerPhoneForm) {
      this.customerPhoneForm.addEventListener("submit", (e) => this.handleCustomerPhoneSubmit(e));
    }
    if (this.customerOtpForm) {
      this.customerOtpForm.addEventListener("submit", (e) => this.handleCustomerOtpSubmit(e));
    }
    if (this.btnBackToCustomerPhone) {
      this.btnBackToCustomerPhone.addEventListener("click", () => {
        this.customerOtpForm.style.display = "none";
        this.customerPhoneForm.style.display = "block";
      });
    }

    // Pro flow events
    if (this.proDetailsForm) {
      this.proDetailsForm.addEventListener("submit", (e) => this.handleProDetailsSubmit(e));
    }
    if (this.btnRequestAadhaarOtp) {
      this.btnRequestAadhaarOtp.addEventListener("click", () => this.requestAadhaarOtp());
    }
    if (this.proAadhaarForm) {
      this.proAadhaarForm.addEventListener("submit", (e) => this.handleAadhaarOtpSubmit(e));
    }
    if (this.btnBackToProDetails) {
      this.btnBackToProDetails.addEventListener("click", () => {
        this.proAadhaarForm.style.display = "none";
        this.proDetailsForm.style.display = "block";
      });
    }

    // Aadhaar number input auto-spacing
    if (this.proAadhaarNumberInput) {
      this.proAadhaarNumberInput.addEventListener("input", (e) => {
        let val = e.target.value.replace(/\D/g, "").substring(0, 12);
        let formatted = val.match(/.{1,4}/g)?.join(" ") || val;
        e.target.value = formatted;
      });
    }
  }

  openAuthModal(defaultRole = "customer", intentMessage = null) {
    this.closeAllModals();
    this.switchAuthRole(defaultRole);

    const banner = document.getElementById("authIntentBanner");
    const bannerText = document.getElementById("authIntentText");
    if (banner && bannerText) {
      if (intentMessage) {
        bannerText.textContent = intentMessage;
        banner.style.display = "flex";
      } else {
        banner.style.display = "none";
      }
    }

    if (this.authModal) {
      this.authModal.classList.add("open");
    }
  }

  switchAuthRole(role) {
    this.currentAuthRole = role;
    const tabCustomer = document.getElementById("tabCustomerRole");
    const tabPro = document.getElementById("tabProRole");
    if (tabCustomer && tabPro) {
      tabCustomer.classList.toggle("active", role === "customer");
      tabPro.classList.toggle("active", role === "pro");
    }

    if (this.customerAuthSection) {
      this.customerAuthSection.style.display = role === "customer" ? "block" : "none";
    }
    if (this.proAuthSection) {
      this.proAuthSection.style.display = role === "pro" ? "block" : "none";
    }

    // Reset forms
    if (this.customerPhoneForm) this.customerPhoneForm.style.display = "block";
    if (this.customerOtpForm) this.customerOtpForm.style.display = "none";
    if (this.proDetailsForm) this.proDetailsForm.style.display = "block";
    if (this.proAadhaarForm) this.proAadhaarForm.style.display = "none";
    if (this.aadhaarOtpInputGroup) this.aadhaarOtpInputGroup.style.display = "none";
    if (this.btnRequestAadhaarOtp) this.btnRequestAadhaarOtp.style.display = "flex";
  }

  handleCustomerPhoneSubmit(e) {
    e.preventDefault();
    const name = this.customerNameInput.value.trim();
    const phone = this.customerMobileInput.value.trim();

    if (!name || phone.length !== 10) {
      this.showToast("Please enter your name and a valid 10-digit mobile number.", "error");
      return;
    }

    if (this.customerOtpTargetPhone) {
      this.customerOtpTargetPhone.textContent = phone;
    }
    this.customerPhoneForm.style.display = "none";
    this.customerOtpForm.style.display = "block";
    if (this.customerOtpInput) {
      this.customerOtpInput.value = "";
      this.customerOtpInput.focus();
    }
    this.showToast(`OTP 4826 sent to +91 ${phone}`, "success");
  }

  handleCustomerOtpSubmit(e) {
    e.preventDefault();
    const otp = this.customerOtpInput.value.trim();
    if (otp !== "4826" && otp.length !== 4) {
      this.showToast("Invalid OTP. For demo verification, please use 4826.", "error");
      return;
    }

    const name = this.customerNameInput.value.trim();
    const mobile = this.customerMobileInput.value.trim();

    const user = {
      id: "cust-" + Date.now(),
      name: name,
      mobile: mobile,
      role: "customer"
    };

    this.saveCurrentUser(user);
    this.updateUserHeaderUI();
    this.closeAllModals();
    this.showToast(`Welcome back, ${name}! Signed in as Customer.`, "success");

    // Resume pending action if user was redirected before requesting
    if (this.pendingAction) {
      const pending = this.pendingAction;
      this.pendingAction = null;
      setTimeout(() => {
        if (pending.type === "direct") {
          this.openDirectRequestModal(pending.proId);
        } else if (pending.type === "broadcast") {
          this.openBroadcastModal();
        }
      }, 250);
    }
  }

  handleProDetailsSubmit(e) {
    e.preventDefault();
    const fullName = this.proFullNameInput.value.trim();
    const bizName = this.proBusinessNameInput.value.trim() || fullName;
    const trade = this.proTradeSelect.value;
    const basePrice = parseInt(this.proBasePriceInput.value, 10);
    const locality = this.proLocalityInput.value.trim();
    const phone = this.proPhoneInput.value.trim();
    const specialties = this.proSpecialtiesInput.value.trim();

    if (!fullName || !trade || !basePrice || !locality || phone.length !== 10) {
      this.showToast("Please fill in all mandatory provider fields correctly.", "error");
      return;
    }

    this.stagedProData = {
      fullName,
      bizName,
      trade,
      basePrice,
      locality,
      phone,
      specialties: specialties ? specialties.split(",").map(s => s.trim()).filter(Boolean) : ["General " + trade]
    };

    this.proDetailsForm.style.display = "none";
    this.proAadhaarForm.style.display = "block";
    if (this.aadhaarOtpInputGroup) this.aadhaarOtpInputGroup.style.display = "none";
    if (this.btnRequestAadhaarOtp) this.btnRequestAadhaarOtp.style.display = "flex";
    if (this.proAadhaarNumberInput) {
      this.proAadhaarNumberInput.value = "";
      this.proAadhaarNumberInput.focus();
    }
  }

  requestAadhaarOtp() {
    const rawAadhaar = this.proAadhaarNumberInput.value.replace(/\s+/g, "");
    if (rawAadhaar.length !== 12 || !/^\d{12}$/.test(rawAadhaar)) {
      this.showToast("Please enter a valid 12-digit Aadhaar number.", "error");
      return;
    }

    if (this.btnRequestAadhaarOtp) this.btnRequestAadhaarOtp.style.display = "none";
    if (this.aadhaarOtpInputGroup) {
      this.aadhaarOtpInputGroup.style.display = "block";
      if (this.proAadhaarOtpInput) {
        this.proAadhaarOtpInput.value = "";
        this.proAadhaarOtpInput.focus();
      }
    }
    this.showToast("UIDAI verification OTP 8921 sent to Aadhaar-linked mobile.", "success");
  }

  handleAadhaarOtpSubmit(e) {
    e.preventDefault();
    const otp = this.proAadhaarOtpInput.value.trim();
    if (otp !== "8921" && otp.length !== 4) {
      this.showToast("Invalid Aadhaar OTP. Please use demo OTP 8921.", "error");
      return;
    }

    if (!this.stagedProData) {
      this.showToast("Session expired, please refill registration details.", "error");
      this.switchAuthRole("pro");
      return;
    }

    const { fullName, bizName, trade, basePrice, locality, phone, specialties } = this.stagedProData;
    const rawAadhaar = this.proAadhaarNumberInput.value.replace(/\s+/g, "");
    const maskedAadhaar = "XXXX-XXXX-" + rawAadhaar.slice(-4);

    const tradeOption = this.proTradeSelect.querySelector(`option[value="${trade}"]`);
    const tradeLabel = tradeOption ? tradeOption.textContent : trade;

    const initials = fullName.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2) || "PR";
    const colors = ["#0284c7", "#d97706", "#059669", "#7c3aed", "#e11d48", "#2563eb", "#ea580c"];
    const avatarBg = colors[Math.floor(Math.random() * colors.length)];

    const newPro = {
      id: "pro-reg-" + Date.now(),
      name: bizName || fullName,
      trade: trade,
      tradeLabel: tradeLabel,
      avatarBg: avatarBg,
      initials: initials,
      rating: 5.0,
      ratingCount: 1,
      jobsCompleted: 0,
      distanceKm: 0.8,
      responseTime: "⚡ 10-15 min dispatch",
      basePrice: `₹${basePrice} Base Visit`,
      priceAmount: basePrice,
      locality: locality,
      verified: true,
      aadhaarVerified: true,
      aadhaarMasked: maskedAadhaar,
      experienceYears: 1,
      specialties: specialties,
      reviews: [
        {
          id: "rev-init-" + Date.now(),
          author: "Utility Identity Verification",
          rating: 5,
          date: "Just now",
          text: `Aadhaar ID verified (${maskedAadhaar}). Certified neighborhood service professional.`,
          serviceType: "Identity & Police Verification"
        }
      ]
    };

    // Prepend to professionals directory and persist
    this.professionals.unshift(newPro);
    this.saveProfessionals(this.professionals);

    // Save current user as pro
    const user = {
      id: newPro.id,
      name: fullName,
      bizName: bizName,
      trade: trade,
      tradeLabel: tradeLabel,
      mobile: phone,
      role: "pro",
      aadhaarVerified: true,
      aadhaarMasked: maskedAadhaar
    };
    this.saveCurrentUser(user);

    this.updateUserHeaderUI();
    this.currentCategory = trade; // Switch to the pro's trade to view their listing!
    this.setCategory(trade);
    this.render();
    this.closeAllModals();

    this.showToast(`🛡️ Aadhaar Verified! Welcome, ${fullName}. Your profile is now live on Utility!`, "success");
    this.stagedProData = null;
    this.switchDashboardView("pro");

    // Resume pending action if any
    if (this.pendingAction) {
      const pending = this.pendingAction;
      this.pendingAction = null;
      setTimeout(() => {
        if (pending.type === "direct") {
          this.openDirectRequestModal(pending.proId);
        } else if (pending.type === "broadcast") {
          this.openBroadcastModal();
        }
      }, 250);
    }
  }

  quickSignInAsDemoPro(proId = "p1") {
    const pro = this.professionals.find(p => p.id === proId) || this.professionals[0];
    const user = {
      id: pro.id,
      name: pro.name,
      bizName: pro.bizName,
      trade: pro.trade,
      tradeLabel: pro.tradeLabel,
      mobile: "9876543210",
      role: "pro",
      aadhaarVerified: true,
      aadhaarMasked: "XXXX-XXXX-8921"
    };
    this.saveCurrentUser(user);
    this.updateUserHeaderUI();
    this.switchDashboardView("pro");
    this.closeAllModals();
    this.showToast(`Logged in as Service Professional: ${pro.name}! Professional Dashboard active.`, "success");
  }

  updateUserHeaderUI() {
    if (this.currentUser) {
      if (this.btnAuthHeader) this.btnAuthHeader.style.display = "none";
      if (this.userProfileHeader) this.userProfileHeader.style.display = "block";

      const initials = (this.currentUser.name || "U").split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);
      if (this.userAvatar) this.userAvatar.textContent = initials;
      if (this.userNameHeader) this.userNameHeader.textContent = this.currentUser.name || "User";
      
      if (this.userRoleBadge) {
        if (this.currentUser.role === "pro") {
          this.userRoleBadge.className = "user-role-badge pro";
          this.userRoleBadge.textContent = "🛡️ Pro";
        } else {
          this.userRoleBadge.className = "user-role-badge";
          this.userRoleBadge.textContent = "Customer";
        }
      }

      if (this.userDropdownInfo) {
        if (this.currentUser.role === "pro") {
          this.userDropdownInfo.innerHTML = `<strong>${this.currentUser.name}</strong><br><span style="color: #059669; font-weight: 600;">🛡️ Aadhaar Verified Pro</span><br>${this.currentUser.tradeLabel || ''}`;
        } else {
          this.userDropdownInfo.innerHTML = `<strong>${this.currentUser.name}</strong><br>+91 ${this.currentUser.mobile || ''}<br><span style="color: #2563eb;">Customer</span>`;
        }
      }

      // Pro dashboard menu item
      const toggleDropdownItem = document.getElementById("btnToggleProDashboardDropdown");
      if (toggleDropdownItem) {
        toggleDropdownItem.style.display = this.currentUser.role === "pro" ? "flex" : "none";
      }

      // If user is a pro, show Pro Console view by default
      if (this.currentUser.role === "pro" && !this.activeDashboardView) {
        this.switchDashboardView("pro");
      }
    } else {
      if (this.btnAuthHeader) this.btnAuthHeader.style.display = "inline-flex";
      if (this.userProfileHeader) this.userProfileHeader.style.display = "none";
      if (this.userDropdownMenu) this.userDropdownMenu.style.display = "none";
      const toggleDropdownItem = document.getElementById("btnToggleProDashboardDropdown");
      if (toggleDropdownItem) toggleDropdownItem.style.display = "none";
      this.switchDashboardView("customer");
    }
    this.updateWalletUI();
  }

  signOut() {
    this.saveCurrentUser(null);
    this.activeDashboardView = "customer";
    this.switchDashboardView("customer");
    this.updateUserHeaderUI();
    this.updateWalletUI();
    if (this.userDropdownMenu) this.userDropdownMenu.style.display = "none";
    this.showToast("Signed out successfully.", "info");
  }

  switchDashboardView(viewMode) {
    this.activeDashboardView = viewMode;
    const hero = document.getElementById("heroSection");
    const custView = document.getElementById("customerMarketplaceView");
    const proView = document.getElementById("proDashboardSection");
    const toggleLabel = document.getElementById("txtToggleDashboardLabel");

    if (this.currentUser && this.currentUser.role === "pro") {
      if (viewMode === "pro") {
        if (hero) hero.style.display = "none";
        if (custView) custView.style.display = "none";
        if (proView) {
          proView.style.display = "block";
          proView.classList.add("active");
        }
        if (toggleLabel) toggleLabel.textContent = "Switch to Customer Marketplace";
        this.renderProDashboard();
      } else {
        if (hero) hero.style.display = "block";
        if (custView) custView.style.display = "block";
        if (proView) {
          proView.style.display = "none";
          proView.classList.remove("active");
        }
        if (toggleLabel) toggleLabel.textContent = "Switch to Pro Console";
        this.render();
      }
    } else {
      if (hero) hero.style.display = "block";
      if (custView) custView.style.display = "block";
      if (proView) {
        proView.style.display = "none";
        proView.classList.remove("active");
      }
    }
  }

  getProProfileForCurrentPro() {
    if (!this.currentUser || this.currentUser.role !== "pro") return null;
    let pro = this.professionals.find(p => p.id === this.currentUser.id);
    if (!pro) {
      pro = this.professionals.find(p => p.trade === this.currentUser.trade) || this.professionals[0];
    }
    return pro;
  }

  renderProDashboard() {
    const pro = this.getProProfileForCurrentPro();
    if (!pro) return;

    // 1. Fill Pro Banner
    const avatar = document.getElementById("proConsoleAvatar");
    const nameElem = document.getElementById("proConsoleName");
    const tradeElem = document.getElementById("proConsoleTrade");
    const ratingElem = document.getElementById("proConsoleRating");

    const initials = (this.currentUser.name || pro.name).split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);
    if (avatar) avatar.textContent = initials;
    if (nameElem) nameElem.textContent = this.currentUser.bizName || this.currentUser.name || pro.name;
    if (tradeElem) tradeElem.textContent = this.currentUser.tradeLabel || pro.tradeLabel;
    if (ratingElem) ratingElem.textContent = `★ ${pro.rating.toFixed(1)} (${pro.reviews ? pro.reviews.length : pro.ratingCount} reviews)`;

    // 2. Fill Reputation Stats
    const repRating = document.getElementById("proRepRating");
    const repJobs = document.getElementById("proRepJobs");
    const repSpeed = document.getElementById("proRepSpeed");
    const repReviewsCount = document.getElementById("proRepReviewsCount");

    if (repRating) repRating.textContent = `★ ${pro.rating.toFixed(1)}`;
    if (repJobs) repJobs.textContent = `${pro.jobsCompleted}+`;
    if (repSpeed) repSpeed.textContent = `${pro.responseMinutes}m`;
    if (repReviewsCount) repReviewsCount.textContent = `${pro.reviews ? pro.reviews.length : pro.ratingCount}`;

    // 3. Render Reviews List in Pro Profile
    const reviewsContainer = document.getElementById("proConsoleReviewsList");
    if (reviewsContainer) {
      if (!pro.reviews || pro.reviews.length === 0) {
        reviewsContainer.innerHTML = `<p style="color: #64748b; font-size: 0.82rem; padding: 12px 0;">No reviews yet. Completed bookings will accumulate verified reviews here.</p>`;
      } else {
        reviewsContainer.innerHTML = pro.reviews.map(r => `
          <div class="pro-review-item">
            <div class="pro-review-author-row">
              <div>
                <strong style="font-size: 0.85rem; color: #0f172a;">${r.author}</strong>
                <span style="font-size: 0.72rem; color: #16a34a; background: #ecfdf5; padding: 1px 6px; border-radius: 3px; font-weight: 600; margin-left: 4px;">Verified</span>
              </div>
              <span style="font-size: 0.72rem; color: #64748b;">${r.date}</span>
            </div>
            <div style="display: flex; align-items: center; gap: 6px; margin: 3px 0 5px;">
              <span class="pro-review-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</span>
              <span style="font-size: 0.72rem; color: #64748b;">(${r.serviceType || (pro.tradeLabel + ' Service')})</span>
            </div>
            <p class="pro-review-text">${r.text}</p>
          </div>
        `).join("");
      }
    }

    // 4. Render Live Broadcast Stream
    this.renderProBroadcastStream(pro);
  }

  renderProBroadcastStream(pro) {
    const container = document.getElementById("proBroadcastStreamList");
    const badge = document.getElementById("proBroadcastCountBadge");
    if (!container) return;

    // Filter requests that are active
    const activeBroadcasts = this.requests.filter(r => r.status !== "Cancelled");
    if (badge) badge.textContent = `${activeBroadcasts.length} Active`;

    if (activeBroadcasts.length === 0) {
      container.innerHTML = `
        <div class="pro-empty-stream">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="1.5" style="margin: 0 auto 10px;">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
          </svg>
          <h4 style="font-weight: 700; color: #0f172a; margin-bottom: 4px;">No Active Broadcast Requests Right Now</h4>
          <p style="font-size: 0.82rem; margin-bottom: 12px;">As soon as nearby customers in ${pro.tradeLabel} raise broadcast alerts, they will appear here with live dispatch alerts.</p>
          <button class="btn btn-primary btn-sm" onclick="window.app.simulateNewIncomingBroadcast()">
            ⚡ Simulate New Broadcast Alert (Demo)
          </button>
        </div>
      `;
      return;
    }

    container.innerHTML = activeBroadcasts.map(req => {
      const isClaimedByMe = (req.assignedProId === (pro.id || this.currentUser.id));
      const isCompleted = req.status === "Completed & Verified";
      let cardClass = "pro-broadcast-card";
      if (isClaimedByMe) cardClass += " claimed";
      if (isCompleted) cardClass += " completed";

      return `
        <div class="${cardClass}">
          <div class="pro-broadcast-header">
            <div>
              <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
                <span class="booking-id-tag">#${req.bookingId || ('BK-' + req.id.slice(-6))}</span>
                <span style="font-size: 0.74rem; font-weight: 700; color: var(--primary); text-transform: uppercase;">
                  ${req.type === 'broadcast' ? '⚡ Broadcast Dispatch' : 'Direct Request'}
                </span>
                <span style="font-size: 0.74rem; font-weight: 600; color: #64748b;">&bull; Requested at ${req.createdAt}</span>
              </div>
              <div class="pro-broadcast-title">${req.tradeLabel} Issue &bull; Slot: ${req.slot}</div>
            </div>
            <span class="request-status-pill status-${(req.status || '').toLowerCase().replace(/[^a-z]/g, '-')}">
              ${req.status}
            </span>
          </div>

          <div class="pro-broadcast-meta-row" style="margin-bottom: 8px;">
            <span>📍 <strong>Location:</strong> ${req.address}</span>
            <span>📞 <strong>Contact:</strong> +91 ${req.phone}</span>
          </div>

          <div class="pro-broadcast-desc">
            <strong>Customer Description:</strong> ${req.description}
          </div>

          ${req.mediaAttachments && req.mediaAttachments.length > 0 ? `
            <div style="margin-bottom: 10px;">
              <span style="font-size: 0.75rem; font-weight: 700; color: #475569;">Attached Photos / Media (${req.mediaAttachments.length}):</span>
              <div class="request-media-thumbs-row" style="margin-top: 4px;">
                ${req.mediaAttachments.map(m => `
                  <div class="request-media-thumb-box" onclick="window.app.openLightbox('${req.id}', '${m.id}')" title="Click to view full size">
                    ${m.type === 'video' ? `<video src="${m.url}" muted></video><span class="media-badge-tag">VIDEO</span>` : `<img src="${m.url}" alt="${m.name}"><span class="media-badge-tag">IMG</span>`}
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <div class="pro-broadcast-pricing-row">
            <div>
              <span style="color: #64748b;">Booking Fee:</span> 
              <strong style="color: #16a34a;">${req.creditsUsed > 0 ? '₹49 Credits Applied (Waived)' : '₹49 Paid Online by Customer'}</strong>
            </div>
            <div>
              <span style="color: #64748b;">Estimated Labor/Service Due After Task:</span> 
              <strong style="color: #4338ca;">${req.serviceRange || '₹199 – ₹449'}</strong>
            </div>
          </div>

          <div class="pro-broadcast-actions">
            <div>
              ${req.status.includes("Awaiting") ? `
                <span style="font-size: 0.78rem; font-weight: 700; color: #b45309;">
                  🔐 Awaiting customer completion OTP verification.
                </span>
              ` : ''}
              ${isCompleted ? `
                <span style="font-size: 0.78rem; font-weight: 700; color: #16a34a;">
                  ✅ Order verified &amp; completed! +₹50 Credits credited to your wallet.
                </span>
              ` : ''}
            </div>
            <div style="display: flex; gap: 8px;">
              ${(!req.assignedProId || req.status === "Notified" || req.status === "Broadcast Dispatched") ? `
                <button class="btn btn-primary btn-sm" onclick="window.app.acceptBroadcastByPro('${req.id}')" style="background: #16a34a; border-color: #16a34a;">
                  ⚡ Accept &amp; Dispatch En Route
                </button>
              ` : ''}
              ${(req.status === "Confirmed & En Route" || req.status === "Provider Responded" || req.status === "Accepted") ? `
                <button class="btn btn-primary btn-sm" onclick="window.app.markJobCompletedByPro('${req.id}')" style="background: #15803d; border-color: #15803d;">
                  🛠️ Mark Service Completed
                </button>
              ` : ''}
              <button class="btn btn-secondary btn-sm" onclick="window.app.openRequestsDrawer()">
                View in Dispatch Drawer
              </button>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  acceptBroadcastByPro(reqId) {
    const req = this.requests.find(r => r.id === reqId);
    if (!req) return;
    const pro = this.getProProfileForCurrentPro();
    const proId = pro ? pro.id : (this.currentUser ? this.currentUser.id : "pro-default");
    const proName = pro ? pro.name : (this.currentUser ? this.currentUser.name : "Professional");

    req.assignedProId = proId;
    req.assignedProName = proName;
    req.status = "Confirmed & En Route";
    req.notifiedPros.unshift({
      id: proId,
      name: proName,
      status: "Accepted",
      statusMsg: "Accepted broadcast! En route with tool kit.",
      distanceKm: (pro && pro.distanceKm) ? pro.distanceKm : 0.8
    });

    this.saveRequests(this.requests);
    this.renderRequestsList();
    this.renderProDashboard();
    this.showToast(`⚡ Broadcast #${req.bookingId || ''} Accepted! You are now en route.`, "success");
  }

  simulateNewIncomingBroadcast() {
    const pro = this.getProProfileForCurrentPro();
    const trade = pro ? pro.trade : "plumber";
    const tradeLabel = pro ? pro.tradeLabel : "Plumber";
    const bookingId = "BK-" + Math.floor(100000 + Math.random() * 900000);
    const completionOtp = Math.floor(1000 + Math.random() * 9000).toString();

    const sampleProblems = [
      "Urgent emergency: Pipe burst under the kitchen sink, water flooding cabinets.",
      "Need inspection for main drain blockage and tap mixer replacement.",
      "Concealed flush tank stuck running continuously in master bathroom."
    ];
    const desc = sampleProblems[Math.floor(Math.random() * sampleProblems.length)];

    const newReq = {
      id: "req-bc-" + Date.now(),
      bookingId: bookingId,
      trade: trade,
      tradeLabel: tradeLabel,
      type: "broadcast",
      description: desc,
      address: "Flat 402, Greenfield Apts, Indiranagar 12th Main",
      slot: "Immediate (Under 30 mins)",
      phone: "9845012345",
      bookingFeePaid: 49,
      creditsUsed: 0,
      serviceRange: "₹199 – ₹449",
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: "Broadcast Dispatched",
      mediaAttachments: [],
      completionOtp: completionOtp,
      notifiedPros: [
        {
          id: pro ? pro.id : "p1",
          name: pro ? pro.name : "Vikram Hydro Fix",
          status: "Notified",
          statusMsg: "Alerted nearby technician on dispatch channel",
          distanceKm: 0.7
        }
      ]
    };

    this.requests.unshift(newReq);
    this.saveRequests(this.requests);
    this.renderRequestsList();
    this.updateRequestsBadge();
    this.renderProDashboard();
    this.showToast(`🚨 New Broadcast Alert! Customer raised urgent ${tradeLabel} request #${bookingId}`, "info");
  }

  toggleProOnlineStatus() {
    this.proIsOnline = !(this.proIsOnline !== false);
    const btn = document.getElementById("btnProStatusToggle");
    const txt = document.getElementById("proStatusText");
    if (btn && txt) {
      if (this.proIsOnline) {
        btn.className = "pro-status-toggle online";
        txt.innerHTML = "Online &bull; Accepting Jobs";
        this.showToast("🟢 Status updated: You are Online and visible for dispatch.", "success");
      } else {
        btn.className = "pro-status-toggle offline";
        txt.innerHTML = "Offline &bull; Dispatch Paused";
        this.showToast("⚪ Status updated: You are Offline. Dispatch alerts paused.", "info");
      }
    }
  }

  renderMediaPreviews(mediaArray, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    if (mediaArray.length === 0) {
      container.style.display = "none";
      container.innerHTML = "";
      return;
    }

    container.style.display = "flex";
    container.innerHTML = mediaArray.map(item => `
      <div class="media-preview-item" data-media-id="${item.id}">
        ${item.type === 'video' ? `
          <video src="${item.url}" class="media-preview-thumb" muted></video>
          <div class="media-preview-video-icon">▶</div>
          <span class="media-badge-tag">VIDEO</span>
        ` : `
          <img src="${item.url}" alt="${item.name}" class="media-preview-thumb">
          <span class="media-badge-tag">IMG</span>
        `}
        <button type="button" class="media-remove-btn" onclick="window.app.removeStagedMedia('${containerId}', '${item.id}')" title="Remove">&times;</button>
      </div>
    `).join("");
  }

  removeStagedMedia(containerId, mediaId) {
    if (containerId === "directMediaPreviewList") {
      this.stagedDirectMedia = this.stagedDirectMedia.filter(m => m.id !== mediaId);
      this.renderMediaPreviews(this.stagedDirectMedia, containerId);
    } else if (containerId === "broadcastMediaPreviewList") {
      this.stagedBroadcastMedia = this.stagedBroadcastMedia.filter(m => m.id !== mediaId);
      this.renderMediaPreviews(this.stagedBroadcastMedia, containerId);
    }
  }

  openLightbox(reqId, mediaId) {
    const req = this.requests.find(r => r.id === reqId);
    if (!req || !req.mediaAttachments) return;
    const item = req.mediaAttachments.find(m => m.id === mediaId);
    if (!item) return;

    const content = document.getElementById("mediaLightboxContent");
    const modal = document.getElementById("mediaLightboxModal");
    if (!content || !modal) return;

    if (item.type === "video") {
      content.innerHTML = `<video src="${item.url}" controls autoplay style="max-width: 100%; max-height: 70vh; border-radius: 8px;"></video>`;
    } else {
      content.innerHTML = `<img src="${item.url}" alt="${item.name}" style="max-width: 100%; max-height: 70vh; object-fit: contain; border-radius: 8px;">`;
    }
    modal.classList.add("open");
  }

  setCategory(cat) {
    this.currentCategory = cat;
    this.categoryChips.forEach(c => {
      c.classList.toggle("active", c.dataset.category === cat);
    });
    this.render();
  }

  clearAllFilters() {
    this.searchQuery = "";
    if (this.searchInput) this.searchInput.value = "";
    if (this.searchClearBtn) this.searchClearBtn.style.display = "none";
    this.currentCategory = "all";
    this.filterDistance = "all";
    this.filterRating = "all";
    this.filterJobs = "all";
    this.sortBy = "nearest";

    if (this.distanceFilter) this.distanceFilter.value = "all";
    if (this.ratingFilter) this.ratingFilter.value = "all";
    if (this.jobsFilter) this.jobsFilter.value = "all";
    if (this.sortFilter) this.sortFilter.value = "nearest";

    this.categoryChips.forEach(c => {
      c.classList.toggle("active", c.dataset.category === "all");
    });

    this.render();
  }

  getFilteredProfessionals() {
    return this.professionals.filter(pro => {
      if (this.currentCategory !== "all" && pro.trade !== this.currentCategory) {
        return false;
      }

      if (this.searchQuery) {
        const query = this.searchQuery;
        const matchesTrade = pro.trade.toLowerCase().includes(query) || pro.tradeLabel.toLowerCase().includes(query);
        const matchesName = pro.name.toLowerCase().includes(query);
        const matchesLocality = pro.locality.toLowerCase().includes(query);
        const matchesSpecialty = pro.specialties.some(s => s.toLowerCase().includes(query));
        if (!matchesTrade && !matchesName && !matchesLocality && !matchesSpecialty) {
          return false;
        }
      }

      if (this.filterDistance !== "all") {
        const maxDist = parseFloat(this.filterDistance);
        if (pro.distanceKm > maxDist) return false;
      }

      if (this.filterRating !== "all") {
        const minRating = parseFloat(this.filterRating);
        if (pro.rating < minRating) return false;
      }

      if (this.filterJobs !== "all") {
        const minJobs = parseInt(this.filterJobs, 10);
        if (pro.jobsCompleted < minJobs) return false;
      }

      return true;
    }).sort((a, b) => {
      if (this.sortBy === "nearest") {
        return a.distanceKm - b.distanceKm;
      } else if (this.sortBy === "rating") {
        return b.rating - a.rating;
      } else if (this.sortBy === "jobs") {
        return b.jobsCompleted - a.jobsCompleted;
      } else if (this.sortBy === "price_asc") {
        return a.priceAmount - b.priceAmount;
      }
      return 0;
    });
  }

  render() {
    const list = this.getFilteredProfessionals();

    if (this.resultsCount) {
      const catObj = Array.from(this.categoryChips).find(c => c.dataset.category === this.currentCategory);
      const catLabel = catObj ? catObj.querySelector("span:nth-child(2)").textContent : "Everyday Utility";
      this.resultsCount.innerHTML = `Showing <span>${list.length}</span> Verified ${catLabel} Professionals`;
    }

    this.updateCategoryChipCounts();

    if (!this.directoryGrid) return;

    if (list.length === 0) {
      this.directoryGrid.innerHTML = `
        <div class="empty-directory">
          <svg class="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.3-4.3"></path>
            <path d="M8 11h6"></path>
          </svg>
          <h3 class="empty-title">No professionals found matching your filters</h3>
          <p class="empty-desc">Try resetting your filters or widening your distance and rating criteria.</p>
          <button class="btn btn-primary btn-sm" onclick="window.app.clearAllFilters()">
            Reset All Filters
          </button>
        </div>
      `;
      return;
    }

    this.directoryGrid.innerHTML = list.map(pro => this.renderProCard(pro)).join("");

    this.directoryGrid.querySelectorAll("[data-action='view-reviews']").forEach(btn => {
      btn.addEventListener("click", () => {
        const proId = btn.dataset.proId;
        this.openReviewsModal(proId);
      });
    });

    this.directoryGrid.querySelectorAll("[data-action='request-pro']").forEach(btn => {
      btn.addEventListener("click", () => {
        const proId = btn.dataset.proId;
        this.openDirectRequestModal(proId);
      });
    });
  }

  updateCategoryChipCounts() {
    const counts = { all: this.professionals.length };
    this.professionals.forEach(p => {
      counts[p.trade] = (counts[p.trade] || 0) + 1;
    });

    this.categoryChips.forEach(chip => {
      const cat = chip.dataset.category;
      const countSpan = chip.querySelector(".chip-count");
      if (countSpan) {
        countSpan.textContent = counts[cat] !== undefined ? counts[cat] : 0;
      }
    });
  }

  renderProCard(pro) {
    const specialtiesHtml = pro.specialties.slice(0, 3).map(s => 
      `<span class="specialty-pill">${s}</span>`
    ).join("");

    return `
      <div class="pro-card" data-pro-id="${pro.id}">
        <div class="pro-card-header">
          <div class="pro-avatar" style="background-color: ${pro.avatarBg}">
            ${pro.initials}
            <span class="pro-avatar-online" title="Ready to dispatch"></span>
          </div>
          <div class="pro-info">
            <div class="pro-name-row">
              <h3 class="pro-name" title="${pro.name}">${pro.name}</h3>
              ${pro.aadhaarVerified ? `
                <span class="badge-verified" title="🛡️ UIDAI Aadhaar Verified" style="background: #ecfdf5; color: #059669; border: 1px solid #a7f3d0; padding: 2px 7px; border-radius: 9999px; font-size: 0.68rem; font-weight: 700; display: inline-flex; align-items: center; gap: 3px;">
                  🛡️ Aadhaar Verified
                </span>
              ` : `
                <span class="badge-verified" title="Identity & Skill Verified">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="m9 12 2 2 4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0z"/>
                  </svg>
                </span>
              `}
            </div>
            <span class="pro-trade-tag trade-${pro.trade}">${pro.tradeLabel}</span>
            <div class="pro-locality">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              ${pro.locality} • <strong>${pro.distanceKm} km away</strong>
            </div>
          </div>
        </div>

        <div class="pro-metrics-bar">
          <div class="metric-item">
            <span class="metric-value rating">★ ${pro.rating.toFixed(1)}</span>
            <span class="metric-label">${pro.ratingCount} reviews</span>
          </div>
          <div class="metric-item">
            <span class="metric-value">${pro.jobsCompleted}+</span>
            <span class="metric-label">Jobs Done</span>
          </div>
          <div class="metric-item">
            <span class="metric-value" style="font-size: 0.8rem; font-weight: 700; color: #16a34a;">
              ${pro.responseTime.replace('⚡ ', '')}
            </span>
            <span class="metric-label">Speed</span>
          </div>
        </div>

        <div class="specialties-list">
          ${specialtiesHtml}
        </div>

        <div class="pro-card-footer">
          <div class="pricing-preview">
            <span class="price-indicator">${pro.basePrice}</span>
            <span class="price-sub">Transparent billing</span>
          </div>
          <div class="card-actions">
            <button class="btn btn-secondary btn-sm" data-action="view-reviews" data-pro-id="${pro.id}">
              Reviews (${pro.reviews.length})
            </button>
            <button class="btn btn-primary btn-sm" data-action="request-pro" data-pro-id="${pro.id}">
              Request Pro
            </button>
          </div>
        </div>
      </div>
    `;
  }

  openDirectRequestModal(proId) {
    const pro = this.professionals.find(p => p.id === proId);
    if (!pro) return;

    // Authentication Guard: Redirect to Sign In / Sign Up if not authenticated
    if (!this.currentUser) {
      this.pendingAction = { type: "direct", proId: proId, proName: pro.name };
      this.showToast(`Please sign in or register to request ${pro.name}.`, "info");
      this.openAuthModal("customer", `Sign in or register to request ${pro.name}.`);
      return;
    }

    this.activeDirectRequestPro = pro;
    this.stagedDirectMedia = [];
    this.renderMediaPreviews(this.stagedDirectMedia, "directMediaPreviewList");

    const modalProName = document.getElementById("directProName");
    const modalProTrade = document.getElementById("directProTrade");
    const modalProRate = document.getElementById("directProRate");
    const modalProDistance = document.getElementById("directProDistance");

    if (modalProName) modalProName.textContent = pro.name;
    if (modalProTrade) modalProTrade.textContent = pro.tradeLabel;
    if (modalProRate) modalProRate.textContent = pro.basePrice;
    if (modalProDistance) modalProDistance.textContent = `${pro.distanceKm} km away (${pro.locality})`;

    // Set estimated service range (payable after task completion)
    const minRange = pro.priceAmount;
    const maxRange = Math.round(pro.priceAmount * 2.2);
    const rangeDisplay = document.getElementById("directServiceRangeDisplay");
    if (rangeDisplay) rangeDisplay.textContent = `₹${minRange} – ₹${maxRange}`;

    // Reset credits redemption state
    this.appliedCreditsDirect = false;
    const chk = document.getElementById("chkApplyCreditsDirect");
    if (chk) chk.checked = false;
    const msg = document.getElementById("directCreditDiscountMsg");
    if (msg) msg.style.display = "none";
    const btn = document.getElementById("btnSubmitDirectBooking");
    if (btn) btn.textContent = "Pay ₹49 Fee & Dispatch Pro";

    const badge = document.getElementById("directAvailableCreditsBadge");
    if (badge && this.currentUser) {
      const wallet = this.getWallet(this.currentUser.id);
      badge.textContent = `₹${wallet.balance} Credits`;
    }

    // Auto-fill user contact phone if available
    const directPhoneInput = document.getElementById("directReqPhone");
    if (directPhoneInput && this.currentUser && this.currentUser.mobile) {
      directPhoneInput.value = this.currentUser.mobile;
    }

    if (this.directRequestModal) {
      this.directRequestModal.classList.add("open");
    }
  }

  handleDirectRequestSubmit(e) {
    e.preventDefault();
    if (!this.activeDirectRequestPro) return;

    const pro = this.activeDirectRequestPro;
    const desc = document.getElementById("directReqDescription").value.trim();
    const address = document.getElementById("directReqAddress").value.trim();
    const slot = document.getElementById("directReqSlot").value;
    const phone = document.getElementById("directReqPhone").value.trim();

    if (!desc || !address) {
      alert("Please enter problem description and service address.");
      return;
    }

    const hasMedia = this.stagedDirectMedia.length > 0;
    const bookingId = "BK-" + Math.floor(100000 + Math.random() * 900000);
    const completionOtp = Math.floor(1000 + Math.random() * 9000).toString();
    const minRange = pro.priceAmount;
    const maxRange = Math.round(pro.priceAmount * 2.2);
    const serviceRangeText = `₹${minRange} – ₹${maxRange}`;

    const bookingFee = this.appliedCreditsDirect ? 0 : 49;
    const creditsUsed = this.appliedCreditsDirect ? 49 : 0;

    if (this.appliedCreditsDirect && this.currentUser) {
      this.deductCoins(this.currentUser.id, 49, `Used ₹49 Utility Credits for Booking #${bookingId}`);
    }

    const newRequest = {
      id: "req-" + Date.now(),
      bookingId: bookingId,
      completionOtp: completionOtp,
      type: "direct",
      targetProId: pro.id,
      assignedProId: pro.id,
      assignedProName: pro.name,
      assignedProTrade: pro.tradeLabel,
      trade: pro.trade,
      tradeLabel: pro.tradeLabel,
      description: desc,
      address: address,
      slot: slot,
      phone: phone || "9876543210",
      bookingFeePaid: bookingFee,
      creditsUsed: creditsUsed,
      serviceRange: serviceRangeText,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: "Notified",
      mediaAttachments: [...this.stagedDirectMedia],
      notifiedPros: [
        {
          id: pro.id,
          name: pro.name,
          trade: pro.tradeLabel,
          distanceKm: pro.distanceKm,
          status: "Notified",
          statusMsg: hasMedia ? "Alert sent with attached problem photos/video" : "Alert sent to provider app"
        }
      ]
    };

    this.requests.unshift(newRequest);
    this.saveRequests(this.requests);
    this.updateRequestsBadge();

    this.stagedDirectMedia = [];
    this.renderMediaPreviews(this.stagedDirectMedia, "directMediaPreviewList");

    this.closeAllModals();
    e.target.reset();

    const feeMsg = creditsUsed > 0 ? "Booking fee ₹49 waived with Utility Credits!" : "Booking fee ₹49 confirmed.";
    this.showToast(`Request sent to ${pro.name}! ${feeMsg}`, "success");
    this.openRequestsDrawer();

    this.simulateProviderLifecycle(newRequest.id, [pro.id]);
  }

  openBroadcastModal() {
    // Authentication Guard: Redirect to Sign In / Sign Up if not authenticated
    if (!this.currentUser) {
      this.pendingAction = { type: "broadcast" };
      this.showToast("Please sign in or register to raise a broadcast request.", "info");
      this.openAuthModal("customer", "Sign in or register to broadcast your service requirement.");
      return;
    }

    this.stagedBroadcastMedia = [];
    this.renderMediaPreviews(this.stagedBroadcastMedia, "broadcastMediaPreviewList");

    // Reset credits redemption state
    this.appliedCreditsBroadcast = false;
    const chk = document.getElementById("chkApplyCreditsBroadcast");
    if (chk) chk.checked = false;
    const msg = document.getElementById("broadcastCreditDiscountMsg");
    if (msg) msg.style.display = "none";
    const btn = document.getElementById("btnSubmitBroadcastBooking");
    if (btn) btn.textContent = "Pay ₹49 Fee & Broadcast Alert";

    const badge = document.getElementById("broadcastAvailableCreditsBadge");
    if (badge && this.currentUser) {
      const wallet = this.getWallet(this.currentUser.id);
      badge.textContent = `₹${wallet.balance} Credits`;
    }

    // Auto-fill user contact phone if available
    const broadcastPhone = document.getElementById("broadcastPhone");
    if (broadcastPhone && this.currentUser && this.currentUser.mobile) {
      broadcastPhone.value = this.currentUser.mobile;
    }

    if (this.broadcastRequestModal) {
      this.broadcastRequestModal.classList.add("open");
    }
  }

  handleBroadcastRequestSubmit(e) {
    e.preventDefault();
    const trade = document.getElementById("broadcastTrade").value;
    const desc = document.getElementById("broadcastDesc").value.trim();
    const address = document.getElementById("broadcastAddress").value.trim();
    const slot = document.getElementById("broadcastSlot").value;
    const maxRadius = parseFloat(document.getElementById("broadcastRadius").value);

    if (!desc || !address) {
      alert("Please provide the requirement details and address.");
      return;
    }

    const matchingPros = this.professionals.filter(p => p.trade === trade && p.distanceKm <= maxRadius);

    if (matchingPros.length === 0) {
      alert(`No registered pros for this trade within ${maxRadius} km. Please select a wider radius.`);
      return;
    }

    const tradeObj = this.professionals.find(p => p.trade === trade);
    const tradeLabel = tradeObj ? tradeObj.tradeLabel : trade;
    const hasMedia = this.stagedBroadcastMedia.length > 0;
    const phoneInput = document.getElementById("broadcastPhone");
    const phone = phoneInput ? phoneInput.value.trim() : (this.currentUser ? this.currentUser.mobile : "9876543210");
    const bookingId = "BK-" + Math.floor(100000 + Math.random() * 900000);
    const completionOtp = Math.floor(1000 + Math.random() * 9000).toString();

    const bookingFee = this.appliedCreditsBroadcast ? 0 : 49;
    const creditsUsed = this.appliedCreditsBroadcast ? 49 : 0;

    if (this.appliedCreditsBroadcast && this.currentUser) {
      this.deductCoins(this.currentUser.id, 49, `Used ₹49 Utility Credits for Broadcast Booking #${bookingId}`);
    }

    const newRequest = {
      id: "req-bc-" + Date.now(),
      bookingId: bookingId,
      completionOtp: completionOtp,
      type: "broadcast",
      trade: trade,
      tradeLabel: tradeLabel,
      description: desc,
      address: address,
      slot: slot,
      phone: phone,
      bookingFeePaid: bookingFee,
      creditsUsed: creditsUsed,
      serviceRange: "₹199 – ₹449",
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: "Broadcast Dispatched",
      mediaAttachments: [...this.stagedBroadcastMedia],
      notifiedPros: matchingPros.map(p => ({
        id: p.id,
        name: p.name,
        trade: p.tradeLabel,
        distanceKm: p.distanceKm,
        status: "Notified",
        statusMsg: hasMedia ? `Alert beamed with photos (${p.distanceKm} km away)` : `Alert beamed (${p.distanceKm} km away)`
      }))
    };

    this.requests.unshift(newRequest);
    this.saveRequests(this.requests);
    this.updateRequestsBadge();

    this.stagedBroadcastMedia = [];
    this.renderMediaPreviews(this.stagedBroadcastMedia, "broadcastMediaPreviewList");

    this.closeAllModals();
    e.target.reset();

    const feeMsg = creditsUsed > 0 ? "Booking fee ₹49 waived with Utility Credits!" : "Booking fee ₹49 confirmed.";
    this.showToast(`⚡ Broadcasted to ${matchingPros.length} nearby ${tradeLabel}s! ${feeMsg}`, "success");
    this.openRequestsDrawer();

    this.simulateProviderLifecycle(newRequest.id, matchingPros.map(p => p.id));
  }

  simulateProviderLifecycle(requestId, proIds) {
    setTimeout(() => {
      const req = this.requests.find(r => r.id === requestId);
      if (!req || req.status === "Cancelled") return;

      if (req.notifiedPros.length > 0) {
        req.notifiedPros[0].status = "Viewing";
        req.notifiedPros[0].statusMsg = "Opened alert & inspecting job details";
        req.status = "Provider Viewing";
        this.saveRequests(this.requests);
        this.renderRequestsList();
        this.showToast(`${req.notifiedPros[0].name} is viewing your service request.`, "info");
      }
    }, 2500);

    setTimeout(() => {
      const req = this.requests.find(r => r.id === requestId);
      if (!req || req.status === "Cancelled") return;

      if (req.notifiedPros.length > 0) {
        const respondingPro = req.notifiedPros[0];
        respondingPro.status = "Responded";
        respondingPro.statusMsg = `Responded: "Available! Can reach in 15 mins with standard toolkit."`;
        req.status = "Provider Responded";
        this.saveRequests(this.requests);
        this.renderRequestsList();
        this.showToast(`⚡ ${respondingPro.name} responded: Ready to visit!`, "success");
      }
    }, 5500);

    setTimeout(() => {
      const req = this.requests.find(r => r.id === requestId);
      if (!req || req.status === "Cancelled") return;

      if (req.notifiedPros.length > 0) {
        const pro = req.notifiedPros[0];
        pro.status = "Accepted";
        pro.statusMsg = "Confirmed visit • En route to your location";
        req.status = "Confirmed & En Route";
        req.assignedProId = pro.id;
        req.assignedProName = pro.name;
        req.assignedProTrade = pro.trade;
        this.saveRequests(this.requests);
        this.renderRequestsList();
        this.showToast(`🎉 Job #${req.bookingId || ''} Confirmed! ${pro.name} is on the way.`, "success");
      }
    }, 9000);
  }

  openReviewsModal(proId) {
    const pro = this.professionals.find(p => p.id === proId);
    if (!pro) return;

    this.activeReviewTargetProId = proId;
    this.activeReviewRating = 5;
    this.updateStarPickerUI(5);

    const proNameElem = document.getElementById("reviewModalProName");
    const proRatingElem = document.getElementById("reviewModalProRating");
    const proCountElem = document.getElementById("reviewModalProCount");

    if (proNameElem) proNameElem.textContent = pro.name;
    if (proRatingElem) proRatingElem.textContent = `★ ${pro.rating.toFixed(1)}`;
    if (proCountElem) proCountElem.textContent = `Based on ${pro.reviews.length} customer reviews`;

    // Pre-fill reviewer name if logged in
    const authorInput = document.getElementById("reviewAuthorName");
    if (authorInput && this.currentUser && this.currentUser.name) {
      authorInput.value = this.currentUser.name;
    }

    this.renderReviewsList(pro);

    if (this.reviewsModal) {
      this.reviewsModal.classList.add("open");
    }
  }

  renderReviewsList(pro) {
    const listContainer = document.getElementById("reviewsModalList");
    if (!listContainer) return;

    if (!pro.reviews || pro.reviews.length === 0) {
      listContainer.innerHTML = `<p style="color: #64748b; font-size: 0.9rem; padding: 12px 0;">No reviews yet. Be the first to share your experience!</p>`;
      return;
    }

    listContainer.innerHTML = pro.reviews.map(r => `
      <div class="review-item">
        <div class="review-header">
          <span class="review-author">${r.author}</span>
          <span class="review-date">${r.date}</span>
        </div>
        <div class="review-stars">${"★".repeat(r.rating)}${"☆".repeat(5 - r.rating)} • <small style="color: #64748b; font-weight: 600;">${r.serviceType || 'General Service'}</small></div>
        <p class="review-text">${r.text}</p>
      </div>
    `).join("");
  }

  highlightStars(val) {
    if (!this.starPicker) return;
    const stars = this.starPicker.querySelectorAll(".star");
    stars.forEach(s => {
      const sVal = parseInt(s.dataset.val, 10);
      s.classList.toggle("hover", sVal <= val);
    });
  }

  updateStarPickerUI(val) {
    if (!this.starPicker) return;
    const stars = this.starPicker.querySelectorAll(".star");
    stars.forEach(s => {
      const sVal = parseInt(s.dataset.val, 10);
      s.classList.toggle("active", sVal <= val);
      s.classList.remove("hover");
    });
    if (this.reviewStarsCountInput) {
      this.reviewStarsCountInput.value = val;
    }
  }

  handleAddReviewSubmit(e) {
    e.preventDefault();
    if (!this.activeReviewTargetProId) return;

    const pro = this.professionals.find(p => p.id === this.activeReviewTargetProId);
    if (!pro) return;

    const name = document.getElementById("reviewAuthorName").value.trim() || "Verified Resident";
    const serviceType = document.getElementById("reviewServiceType").value.trim() || pro.tradeLabel + " Service";
    const text = document.getElementById("reviewComment").value.trim();

    if (!text) {
      alert("Please write a few words about your experience.");
      return;
    }

    const newReview = {
      id: "rev-" + Date.now(),
      author: name,
      rating: this.activeReviewRating,
      date: "Just now",
      text: text,
      serviceType: serviceType
    };

    pro.reviews.unshift(newReview);
    pro.ratingCount += 1;
    pro.jobsCompleted += 1;

    const totalStars = pro.reviews.reduce((sum, r) => sum + r.rating, 0);
    pro.rating = parseFloat((totalStars / pro.reviews.length).toFixed(1));

    this.saveProfessionals(this.professionals);

    this.renderReviewsList(pro);
    const proRatingElem = document.getElementById("reviewModalProRating");
    const proCountElem = document.getElementById("reviewModalProCount");
    if (proRatingElem) proRatingElem.textContent = `★ ${pro.rating.toFixed(1)}`;
    if (proCountElem) proCountElem.textContent = `Based on ${pro.reviews.length} customer reviews`;

    this.render();
    e.target.reset();
    this.updateStarPickerUI(5);

    // Reward customer +₹2 Utility Credits for submitting a review
    const reviewerId = this.currentUser ? this.currentUser.id : "default-customer";
    const reviewerName = this.currentUser ? this.currentUser.name : name;
    this.creditCoins(reviewerId, 2, `Review Reward (${pro.name})`, reviewerName, "customer");

    this.showToast(`⭐ Review published! +₹2 Utility Credits added to your wallet. Updated ${pro.name}'s rating to ★ ${pro.rating}`, "success");
  }

  openRequestsDrawer() {
    this.renderRequestsList();
    if (this.requestsDrawer) {
      this.requestsDrawer.classList.add("open");
    }
  }

  renderRequestsList() {
    const container = document.getElementById("requestsListContainer");
    if (!container) return;

    if (this.requests.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 36px 12px; color: #64748b;">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin: 0 auto 12px; color: #94a3b8;">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="16" y1="13" x2="8" y2="13"></line>
            <line x1="16" y1="17" x2="8" y2="17"></line>
            <polyline points="10 9 9 9 8 9"></polyline>
          </svg>
          <h4 style="font-weight: 700; color: #0f172a; margin-bottom: 4px;">No Service Requests Yet</h4>
          <p style="font-size: 0.85rem;">Click "Request Pro" on any card or use "⚡ Quick Broadcast Request" to raise a job requirement.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = this.requests.map(req => {
      let statusClass = "status-notified";
      if (req.status.includes("Viewing")) statusClass = "status-viewing";
      if (req.status.includes("Responded")) statusClass = "status-responded";
      if (req.status.includes("Confirmed") || req.status.includes("Accepted")) statusClass = "status-accepted";
      if (req.status.includes("Awaiting") || req.status.includes("OTP")) statusClass = "status-otp";
      if (req.status.includes("Completed")) statusClass = "status-completed";
      if (req.status === "Cancelled") statusClass = "status-cancelled";

      const bookingId = req.bookingId || ("BK-" + req.id.slice(-6));
      const targetProId = req.assignedProId || req.targetProId || (req.notifiedPros[0] ? req.notifiedPros[0].id : null);
      const targetProName = req.assignedProName || (req.notifiedPros[0] ? req.notifiedPros[0].name : "Professional");

      const notifiedRows = req.notifiedPros.map(p => {
        let pStatusBadge = "background: #fef3c7; color: #d97706;";
        if (p.status === "Viewing") pStatusBadge = "background: #e0f2fe; color: #0284c7;";
        if (p.status === "Responded") pStatusBadge = "background: #f3e8ff; color: #7c3aed;";
        if (p.status === "Accepted") pStatusBadge = "background: #dcfce7; color: #16a34a;";
        if (p.status === "Completed") pStatusBadge = "background: #dcfce7; color: #15803d;";

        return `
          <div class="pro-notification-row">
            <div>
              <span class="pro-notification-name">${p.name}</span>
              <span style="font-size: 0.72rem; color: #64748b;"> • ${p.distanceKm} km away</span>
              <div style="font-size: 0.75rem; color: #475569; margin-top: 2px;">${p.statusMsg}</div>
            </div>
            <span class="pro-notification-state" style="${pStatusBadge} padding: 2px 8px; border-radius: 9999px; font-size: 0.72rem;">
              ● ${p.status}
            </span>
          </div>
        `;
      }).join("");

      return `
        <div class="request-card">
          <div class="request-card-header">
            <div>
              <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
                <span class="booking-id-tag">#${bookingId}</span>
                <span style="font-size: 0.74rem; font-weight: 700; text-transform: uppercase; color: var(--primary);">
                  ${req.type === 'broadcast' ? '⚡ Broadcast Dispatch' : 'Direct Request'}
                </span>
              </div>
              <h4 style="font-size: 1rem; font-weight: 700; color: #0f172a;">${req.tradeLabel} Service</h4>
              <span style="font-size: 0.78rem; color: #64748b;">Requested at ${req.createdAt} • Slot: ${req.slot}</span>
            </div>
            <span class="request-status-pill ${statusClass}">${req.status}</span>
          </div>
          <p style="font-size: 0.85rem; color: #334155; margin-bottom: 6px;"><strong>Issue:</strong> ${req.description}</p>
          <p style="font-size: 0.8rem; color: #64748b; margin-bottom: 8px;"><strong>Address:</strong> ${req.address}</p>

          <!-- Transparent Pricing & Booking Fee Breakdown -->
          <div style="background: #f8fafc; border: 1px dashed #cbd5e1; border-radius: var(--radius-sm); padding: 8px 12px; margin-bottom: 10px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 6px; font-size: 0.78rem;">
            <div>
              <span style="color: #64748b;">Booking Fee:</span> 
              <strong style="color: ${req.creditsUsed > 0 ? '#16a34a' : '#0f172a'};">
                ${req.creditsUsed > 0 ? '₹0 (₹49 Credits Applied)' : '₹49 Paid Online'}
              </strong>
            </div>
            <div>
              <span style="color: #64748b;">Estimated Service Due After Work:</span> 
              <strong style="color: #4338ca;">${req.serviceRange || '₹149 – ₹399'}</strong>
            </div>
          </div>

          ${req.mediaAttachments && req.mediaAttachments.length > 0 ? `
            <div class="request-card-media-gallery" style="margin-bottom: 10px;">
              <div style="font-size: 0.76rem; font-weight: 700; color: #475569; display: flex; align-items: center; gap: 5px;">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                  <circle cx="12" cy="13" r="4"/>
                </svg>
                <span>Attached Problem Photos/Video (${req.mediaAttachments.length}):</span>
              </div>
              <div class="request-media-thumbs-row">
                ${req.mediaAttachments.map(m => `
                  <div class="request-media-thumb-box" onclick="window.app.openLightbox('${req.id}', '${m.id}')" title="Click to view full size">
                    ${m.type === 'video' ? `
                      <video src="${m.url}" muted></video>
                      <div class="media-preview-video-icon" style="font-size: 0.7rem;">▶</div>
                      <span class="media-badge-tag">VIDEO</span>
                    ` : `
                      <img src="${m.url}" alt="${m.name}">
                      <span class="media-badge-tag">IMG</span>
                    `}
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <!-- Live Notifications Feed -->
          <div class="pro-notification-status-list">
            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.78rem; font-weight: 700; color: #475569;">
              <span>Providers Notified (${req.notifiedPros.length})</span>
              <span style="color: #16a34a;">● Live Dispatch Feed</span>
            </div>
            ${notifiedRows}
          </div>

          <!-- PRO ACTION: When service is active/en route, pro can mark completed -->
          ${(req.status === "Confirmed & En Route" || req.status === "Provider Responded" || req.status === "Accepted") ? `
            <div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: var(--radius-md); padding: 12px; margin-top: 12px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px;">
              <div>
                <div style="font-size: 0.82rem; font-weight: 700; color: #166534;">🛠️ Assigned Pro: ${targetProName}</div>
                <div style="font-size: 0.75rem; color: #15803d;">En route & performing repair. Mark done when finished to trigger OTP verification.</div>
              </div>
              <button class="btn btn-primary btn-sm" onclick="window.app.markJobCompletedByPro('${req.id}')" style="background: #15803d; border-color: #15803d; font-size: 0.78rem;">
                🛠️ Mark Service Completed (Pro)
              </button>
            </div>
          ` : ''}

          <!-- CUSTOMER COMPLETION OTP VERIFICATION BOX -->
          ${req.status === "Awaiting Customer OTP Verification" ? `
            <div class="completion-box">
              <div style="display: flex; align-items: center; gap: 6px; font-weight: 700; font-size: 0.86rem; color: #92400e;">
                <span>🔐</span> Customer Service Completion Verification
              </div>
              <p style="font-size: 0.78rem; color: #78350f; margin: 4px 0 8px;">
                ${targetProName} has marked this service job as completed. Please inspect the work and confirm completion using your security OTP:
              </p>
              <div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap;">
                <div>
                  <span style="font-size: 0.72rem; color: #92400e; font-weight: 700; display: block;">YOUR COMPLETION OTP:</span>
                  <span class="completion-otp-display">${req.completionOtp}</span>
                </div>
                <div style="display: flex; align-items: center; gap: 6px;">
                  <input type="text" id="otp-input-${req.id}" class="form-input" placeholder="${req.completionOtp}" maxlength="4" style="width: 100px; text-align: center; font-size: 1.15rem; font-weight: 700; letter-spacing: 3px; padding: 6px;">
                  <button class="btn btn-primary btn-sm" onclick="window.app.verifyCompletionOtp('${req.id}')" style="font-size: 0.78rem;">Verify &amp; Confirm</button>
                  <button class="btn btn-secondary btn-sm" onclick="window.app.quickConfirmCompletion('${req.id}')" style="font-size: 0.75rem;" title="Auto-fill and confirm immediately">Auto-Confirm</button>
                </div>
              </div>
              <div style="font-size: 0.74rem; color: #b45309; margin-top: 6px; line-height: 1.4;">
                🎁 <strong>Platform Rewards:</strong> <strong>₹50 Utility Credits</strong> to Provider &amp; <strong>₹10 Utility Credits</strong> to Customer upon OTP verification.
              </div>
            </div>
          ` : ''}

          <!-- COMPLETED AND VERIFIED BOX WITH REBOOK THIS PRO -->
          ${req.status === "Completed & Verified" ? `
            <div class="completed-badge-box">
              <div>
                <div style="font-weight: 700; color: #065f46; font-size: 0.85rem; display: flex; align-items: center; gap: 5px;">
                  <span>✅</span> Job Completed &amp; Verified
                </div>
                <div style="font-size: 0.76rem; color: #047857; margin-top: 2px;">
                  🎁 <strong>₹50 Credits</strong> credited to ${targetProName} &middot; <strong>₹10 Credits</strong> earned in your wallet
                </div>
              </div>
              <div style="display: flex; align-items: center; gap: 8px;">
                <button class="btn-rebook" onclick="window.app.rebookPro('${targetProId}')" title="Rebook the same trusted professional">
                  🔄 Rebook This Pro
                </button>
                <button class="btn btn-secondary btn-sm" onclick="window.app.openReviewsModal('${targetProId}')" style="font-size: 0.75rem;">
                  ⭐ Review Pro
                </button>
              </div>
            </div>
          ` : ''}

          ${req.status !== "Cancelled" && !req.status.includes("Confirmed") && !req.status.includes("Completed") && !req.status.includes("Awaiting") ? `
            <div style="margin-top: 12px; display: flex; justify-content: flex-end;">
              <button class="btn btn-secondary btn-sm" onclick="window.app.cancelRequest('${req.id}')" style="color: #e11d48; font-size: 0.75rem;">
                Cancel Request
              </button>
            </div>
          ` : ''}
        </div>
      `;
    }).join("");
  }

  markJobCompletedByPro(requestId) {
    const req = this.requests.find(r => r.id === requestId);
    if (!req) return;

    if (!req.completionOtp) {
      req.completionOtp = Math.floor(1000 + Math.random() * 9000).toString();
    }
    req.status = "Awaiting Customer OTP Verification";
    if (req.notifiedPros && req.notifiedPros.length > 0) {
      req.notifiedPros[0].status = "Service Finished";
      req.notifiedPros[0].statusMsg = "Finished repair work • Requested completion OTP from customer";
    }
    this.saveRequests(this.requests);
    this.renderRequestsList();
    if (this.activeDashboardView === "pro") this.renderProDashboard();
    this.showToast(`🛠️ Service marked complete! Customer Completion OTP: ${req.completionOtp}`, "info");
  }

  verifyCompletionOtp(requestId) {
    const req = this.requests.find(r => r.id === requestId);
    if (!req) return;

    const input = document.getElementById(`otp-input-${req.id}`);
    const entered = input ? input.value.trim() : "";

    if (entered !== req.completionOtp) {
      this.showToast(`Invalid OTP. Please enter the 4-digit code (${req.completionOtp}) displayed on your card.`, "error");
      return;
    }

    this.finalizeJobCompletion(req);
  }

  quickConfirmCompletion(requestId) {
    const req = this.requests.find(r => r.id === requestId);
    if (!req) return;
    this.finalizeJobCompletion(req);
  }

  finalizeJobCompletion(req) {
    req.status = "Completed & Verified";
    req.completedAt = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    req.customerConfirmed = true;
    req.proCompleted = true;

    if (req.notifiedPros && req.notifiedPros.length > 0) {
      req.notifiedPros[0].status = "Completed";
      req.notifiedPros[0].statusMsg = "Work verified & accepted by customer";
    }

    // Determine target pro
    const proId = req.assignedProId || req.targetProId || (req.notifiedPros[0] ? req.notifiedPros[0].id : null);
    const proName = req.assignedProName || (req.notifiedPros[0] ? req.notifiedPros[0].name : "Professional");

    // Credit 50 Utility Credits to service provider's wallet
    if (proId) {
      this.creditCoins(proId, 50, `Completed Order #${req.bookingId || req.id.slice(-6)} (${req.tradeLabel})`, proName, "pro");
      
      // Update jobs completed count for this pro in directory
      const directoryPro = this.professionals.find(p => p.id === proId);
      if (directoryPro) {
        directoryPro.jobsCompleted = (directoryPro.jobsCompleted || 0) + 1;
        this.saveProfessionals(this.professionals);
      }
    }

    // Customer rewards:
    // 1. ₹10 after a verified booking
    // 2. ₹20 milestone bonus after 3 completed bookings
    const customerId = this.currentUser ? this.currentUser.id : "default-customer";
    const customerName = this.currentUser ? this.currentUser.name : "Customer";
    const custWallet = this.getWallet(customerId, customerName, "customer");
    custWallet.completedBookings = (custWallet.completedBookings || 0) + 1;

    this.creditCoins(customerId, 10, `Verified Booking #${req.bookingId || req.id.slice(-6)} (${proName})`, customerName, "customer");

    if (custWallet.completedBookings === 3) {
      this.creditCoins(customerId, 20, `🎯 Milestone: 3 Completed Bookings Bonus`, customerName, "customer");
      this.showToast(`🎯 Milestone Achieved! +₹20 Utility Credits added for completing 3 bookings!`, "success");
    }

    this.saveRequests(this.requests);
    this.renderRequestsList();
    this.render(); // Re-render directory so pro's completed job count updates live!
    if (this.activeDashboardView === "pro") this.renderProDashboard();
    this.updateWalletUI();

    this.showToast(`🎉 Job #${req.bookingId || ''} Verified! ₹50 Credits transferred to Pro & ₹10 Credits earned in your wallet.`, "success");
  }

  rebookPro(proId) {
    if (!proId) return;
    const pro = this.professionals.find(p => p.id === proId);
    if (!pro) {
      this.showToast("Professional profile not found in directory.", "error");
      return;
    }

    this.closeAllModals();
    this.openDirectRequestModal(proId);
    this.showToast(`Rebooking ${pro.name} - verified repeat request.`, "info");
  }

  cancelRequest(id) {
    const req = this.requests.find(r => r.id === id);
    if (!req) return;
    req.status = "Cancelled";
    req.notifiedPros.forEach(p => {
      p.status = "Cancelled";
      p.statusMsg = "Cancelled by user";
    });
    this.saveRequests(this.requests);
    this.renderRequestsList();
    this.updateRequestsBadge();
    this.showToast("Service request cancelled.", "info");
  }

  updateRequestsBadge() {
    const badge = document.getElementById("requestCountBadge");
    if (badge) {
      const activeCount = this.requests.filter(r => r.status !== "Cancelled").length;
      badge.textContent = activeCount;
      badge.style.display = activeCount > 0 ? "flex" : "none";
    }
  }

  closeAllModals() {
    document.querySelectorAll(".modal-backdrop").forEach(m => m.classList.remove("open"));
  }

  showToast(message, type = "info") {
    const container = document.getElementById("toastContainer");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        ${type === 'success' ? '<polyline points="20 6 9 17 4 12"></polyline>' : '<circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line>'}
      </svg>
      <span>${message}</span>
    `;

    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(100%)";
      toast.style.transition = "all 0.3s ease";
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }
}

window.addEventListener("DOMContentLoaded", () => {
  window.app = new UtilityApp();
});
