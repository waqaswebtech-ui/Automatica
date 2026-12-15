import { img, wide } from "./products";
import type { Category, CategorySlug } from "./types";

export const categories: Category[] = [
  {
    slug: "automatic-doors",
    name: "Automatic Doors",
    number: "01",
    h1: "Automatic Doors in Lahore",
    metaTitle: "Automatic Doors in Lahore | Sliding, Glass & Sensor Doors",
    metaDescription:
      "Automatic sliding, swing, sensor, glass and aluminium doors for shops, malls, offices and hospitals in Lahore and across Pakistan. Request a quotation on WhatsApp.",
    summary:
      "Sliding, swing, sensor, glass and aluminium doors that open hands-free for customers, staff and visitors.",
    intro: [
      "An automatic door opens as someone approaches and closes behind them. Entrances stay clear, people do not have to touch handles, and air-conditioned air stays inside for longer. It also gives the front of a building a clean, modern look.",
      "Our automatic door range covers sliding, swing, sensor, glass and aluminium doors for shops, malls, offices, hospitals, hotels and residential buildings in Lahore and across Pakistan.",
    ],
    image: img("automatic-sliding-doors"),
    banner: wide("automatic-sliding-doors"),
    imageAlt: "Automatic sliding glass doors at the entrance of a modern commercial building",
    applications: [
      { title: "Shopping malls & retail", text: "Busy entrances where customers walk in and out all day." },
      { title: "Hospitals & clinics", text: "Hands-free access for patients, staff, wheelchairs and trolleys." },
      { title: "Corporate offices", text: "Lobby and reception entrances that should feel welcoming." },
      { title: "Banks & showrooms", text: "Glass fronts that keep the space visible and inviting." },
      { title: "Hotels & restaurants", text: "Entrances that help hold in cooled air during the day." },
      { title: "Residential buildings", text: "Apartment lobbies and building entrances." },
    ],
    benefits: [
      { title: "Hands-free entry", text: "Visitors do not need to push, pull or touch the door." },
      { title: "Better traffic flow", text: "Entrances stay clear, even when people are carrying bags or files." },
      { title: "Easier access for everyone", text: "Helpful for elderly visitors, wheelchairs, prams and trolleys." },
      { title: "Cooler interiors", text: "The door closes after each opening, so conditioned air is not left escaping." },
    ],
    quoteChecklist: [
      "Width and height of the opening",
      "Type of building and how busy the entrance is",
      "Sliding or swing operation, if you have a preference",
      "Preferred glass and frame finish",
      "Power availability and backup at the site",
      "A few photos of the current entrance",
    ],
  },
  {
    slug: "roller-shutters",
    name: "Roller Shutters",
    number: "02",
    h1: "Roller Shutters in Lahore",
    metaTitle: "Roller Shutters in Lahore | Automatic & Manual Shutters",
    metaDescription:
      "Automatic and manual roller shutters in MS, aluminium, grill, polycarbonate, perforated and Plygarmet options for shops, garages and warehouses in Lahore and Pakistan.",
    summary:
      "Automatic and manual shutters in MS, aluminium, grill, polycarbonate, perforated and Plygarmet options.",
    intro: [
      "Roller shutters protect shopfronts, garages, warehouses and openings of almost any size. When open, the shutter rolls up neatly above the opening. When closed, it secures the space behind it.",
      "We offer automatic and manual roller shutters in MS, aluminium, grill, polycarbonate, perforated and Plygarmet options, so you can choose the right balance of security, visibility and budget for your property.",
    ],
    image: img("automatic-roller-shutters"),
    banner: wide("automatic-roller-shutters"),
    imageAlt: "Roller shutter rolled up above a wide opening on a commercial building",
    applications: [
      { title: "Shops & markets", text: "Securing shopfronts after business hours." },
      { title: "Shopping malls", text: "Store fronts that need visibility as well as security." },
      { title: "Garages & homes", text: "Car porches, garages and side entrances." },
      { title: "Warehouses", text: "Storage and loading openings that are used every day." },
      { title: "Restaurants & cafes", text: "Closing off counters, kitchens and street-facing fronts." },
      { title: "Showrooms", text: "Keeping displays visible at night with grill or polycarbonate options." },
    ],
    benefits: [
      { title: "Space-saving", text: "The shutter rolls up into the space above the opening." },
      { title: "Choice of materials", text: "MS, aluminium, grill, polycarbonate, perforated and Plygarmet options." },
      { title: "Manual or automatic", text: "Choose hand operation or motorised opening for daily convenience." },
      { title: "Security after hours", text: "A closed shutter adds a strong physical barrier to the opening." },
    ],
    quoteChecklist: [
      "Width and height of the opening",
      "Manual or automatic operation",
      "Material preference (MS, aluminium, grill, polycarbonate and so on)",
      "Property type and location",
      "Power availability and backup, for automatic shutters",
      "A few photos of the opening",
    ],
  },
  {
    slug: "automatic-barriers-parking-systems",
    name: "Automatic Barriers & Parking Systems",
    number: "03",
    h1: "Automatic Boom Barriers & Parking Systems",
    metaTitle: "Automatic Boom Barriers & Parking Barriers in Pakistan",
    metaDescription:
      "Automatic boom barriers, remote control and sensor barriers, car parking and wall-mounted barriers for plazas, offices, hospitals and housing societies in Lahore and Pakistan.",
    summary:
      "Boom, E-Tech, remote control, sensor, car parking and wall-mounted barriers for vehicle entry and exit.",
    intro: [
      "Automatic barriers control vehicle entry and exit at parking areas, plazas, offices, hospitals, housing societies and factories. The barrier arm lifts to let a vehicle through and lowers again behind it, giving guards and parking staff better control of the gate.",
      "Our range includes automatic boom barriers, E-Tech barriers, remote control barriers, sensor barriers, car parking barriers and wall-mounted barriers for different lane sizes and site layouts.",
    ],
    image: img("car-parking-barriers"),
    banner: wide("car-parking-barriers"),
    imageAlt: "Automatic car parking barrier at the entrance of a multi-storey parking building",
    applications: [
      { title: "Commercial parking", text: "Entry and exit lanes at plazas and shopping malls." },
      { title: "Housing societies", text: "Main gates and internal checkpoints." },
      { title: "Corporate offices", text: "Staff and visitor parking entrances." },
      { title: "Hospitals", text: "Managing busy patient and visitor parking." },
      { title: "Factories & warehouses", text: "Controlling delivery and staff vehicle access." },
      { title: "Hotels & restaurants", text: "Valet and guest parking entrances." },
    ],
    benefits: [
      { title: "Controlled access", text: "Only vehicles you allow through can pass the barrier." },
      { title: "Less manual work", text: "Guards no longer need to lift a gate by hand for each vehicle." },
      { title: "Orderly traffic", text: "Clear entry and exit lanes reduce confusion at the gate." },
      { title: "Options for every gate", text: "Remote, sensor and wall-mounted options for different layouts." },
    ],
    quoteChecklist: [
      "Width of each lane",
      "Number of entry and exit lanes",
      "How vehicles will be allowed in (guard, remote or sensor)",
      "Power availability at the gate",
      "Whether there is a wall or column next to the lane",
      "A few photos of the gate area",
    ],
  },
  {
    slug: "security-industrial-doors",
    name: "Security & Industrial Doors",
    number: "04",
    h1: "Security & Industrial Shutter Doors",
    metaTitle: "Industrial Shutter Doors & Security Shutters in Lahore",
    metaDescription:
      "MS, aluminium, industrial, commercial, security grill and high-security shutter doors for factories, warehouses and commercial buildings in Lahore and across Pakistan.",
    summary:
      "MS, aluminium, industrial, commercial, security grill and high-security shutter doors for demanding openings.",
    intro: [
      "For factories, warehouses, loading bays, commercial buildings and high-value stores, the door is often the first line of security. These openings are usually larger, used more often and need a stronger door.",
      "Our security and industrial door range covers MS shutter doors, aluminium shutter doors, industrial and commercial shutter doors, security grill shutters and high-security shutters.",
    ],
    image: img("industrial-shutter-doors"),
    banner: wide("industrial-shutter-doors"),
    imageAlt: "Industrial shutter door closed across a wide opening at a warehouse",
    applications: [
      { title: "Factories", text: "Production halls and wide equipment openings." },
      { title: "Warehouses", text: "Storage areas and loading bays." },
      { title: "Commercial buildings", text: "Rear entrances, service areas and frontages." },
      { title: "Retail stores", text: "Shops that need visibility with security grill shutters." },
      { title: "Banks & high-value stores", text: "Openings where security is the main concern." },
      { title: "Parking & service areas", text: "Basement and service entrances." },
    ],
    benefits: [
      { title: "Built for larger openings", text: "Shutter doors suit wide openings used throughout the day." },
      { title: "Security focus", text: "MS, grill and high-security options for after-hours protection." },
      { title: "Practical daily use", text: "Rolls up out of the way, keeping floor space free for movement." },
      { title: "Range of finishes", text: "Steel, aluminium and grill options for different buildings." },
    ],
    quoteChecklist: [
      "Width and height of the opening",
      "How often the door will be opened each day",
      "Security level you need",
      "Manual or automatic operation",
      "Power availability and backup at the site",
      "A few photos of the opening",
    ],
  },
];

export const categoryMap = Object.fromEntries(categories.map((c) => [c.slug, c])) as Record<
  CategorySlug,
  Category
>;

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function categoryHref(slug: CategorySlug): string {
  return `/products/${slug}/`;
}
