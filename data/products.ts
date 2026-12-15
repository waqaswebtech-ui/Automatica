import type { CategorySlug, Product } from "./types";

/** Photos supplied as PNG; all others are JPG. */
const PNG = new Set([
  "perforated-shutters", "plygarmet-shutters",
  "automatic-boom-barriers", "e-tech-barriers", "remote-control-barriers", "sensor-barriers", "car-parking-barriers", "wall-mounted-barriers",
  "ms-shutter-doors", "aluminium-shutter-doors", "industrial-shutter-doors", "commercial-shutter-doors", "security-grill-shutters", "high-security-shutters",
]);
export const img = (slug: string) => `/images/products/${slug}.${PNG.has(slug) ? "png" : "jpg"}`;
export const wide = (slug: string) => `/images/products-wide/${slug}.jpg`;

export const products: Product[] = [
  // ───────────────────────── 01 · AUTOMATIC DOORS ─────────────────────────
  {
    slug: "automatic-sliding-doors",
    name: "Automatic Sliding Doors",
    category: "automatic-doors",
    image: img("automatic-sliding-doors"),
    wideImage: wide("automatic-sliding-doors"),
    imageAlt: "Automatic sliding glass doors open at the entrance of a bright office lobby",
    short: "Panels slide open sideways as people approach. A strong choice for busy entrances.",
    metaTitle: "Automatic Sliding Doors in Pakistan | Automatica Lahore",
    metaDescription:
      "Automatic sliding doors for malls, supermarkets, hospitals, banks and office lobbies in Lahore and across Pakistan. Share your opening size and request a quotation.",
    overview: [
      "An automatic sliding door opens by moving its panels sideways along a track instead of swinging outwards. Because nothing swings into the walkway, it suits entrances where people come and go all day and where space in front of the door is limited.",
      "Sliding doors are a common sight at shopping malls, supermarkets, hospitals, banks and office lobbies. They keep foot traffic moving, remove the need to touch a handle and help keep cooled air inside when nobody is passing through.",
      "Share your opening size and a few photos of the entrance with our team. We will help you decide whether a sliding door is the right fit and prepare a quotation.",
    ],
    highlights: [
      "Panels open sideways, so no door swings into the walkway",
      "Hands-free entry for customers, visitors and staff",
      "Well suited to high-traffic entrances",
      "Closes after each opening to help hold in conditioned air",
      "A clean, modern look for the front of a building",
    ],
    applications: ["Shopping malls", "Supermarkets", "Hospitals & clinics", "Banks", "Office lobbies", "Hotels"],
    featured: true,
  },
  {
    slug: "automatic-swing-doors",
    name: "Automatic Swing Doors",
    category: "automatic-doors",
    image: img("automatic-swing-doors"),
    wideImage: wide("automatic-swing-doors"),
    imageAlt: "Automatic swing door with glass panel at a modern building entrance",
    short: "Hinged doors that open and close on their own, for openings where sliding panels will not fit.",
    metaTitle: "Automatic Swing Doors in Lahore | Automatica",
    metaDescription:
      "Automatic swing doors for offices, clinics, corridors and accessible entrances in Lahore and Pakistan. Talk to Automatica about your opening and get a quotation.",
    overview: [
      "An automatic swing door works like a normal hinged door, except that an operator opens and closes it for you. It is a practical choice where a sliding door will not fit, such as narrow openings, internal corridors or entrances that already use hinged doors.",
      "Swing door operators are often used in offices, clinics, meeting rooms and accessible entrances, where people may be carrying files, pushing trolleys or using wheelchairs.",
      "Tell us about the door you have now, or the opening you are planning, and we will help you work out a suitable automatic swing door option.",
    ],
    highlights: [
      "Keeps the familiar hinged door layout",
      "Useful where there is no side space for sliding panels",
      "Hands-free opening for easier access",
      "Suitable for internal doors as well as main entrances",
    ],
    applications: ["Corporate offices", "Hospitals & clinics", "Accessible entrances", "Internal corridors", "Meeting rooms", "Residential buildings"],
  },
  {
    slug: "sensor-doors",
    name: "Sensor Doors",
    category: "automatic-doors",
    image: img("sensor-doors"),
    wideImage: wide("sensor-doors"),
    imageAlt: "Sensor-operated glass doors opening for a person walking into a building",
    short: "Doors that open when a sensor detects someone approaching and close when the area is clear.",
    metaTitle: "Sensor Doors in Lahore | Touch-Free Automatic Doors",
    metaDescription:
      "Sensor doors that open hands-free for hospitals, pharmacies, restaurants, retail stores and offices in Lahore and across Pakistan. Request a quotation from Automatica.",
    overview: [
      "A sensor door uses a motion or presence sensor to detect a person approaching and open the door automatically. Once the area is clear, the door closes again. This simple, touch-free operation is why sensor doors are so popular wherever hygiene and convenience matter.",
      "You will find sensor-operated doors in hospitals, pharmacies, restaurants, retail stores and offices. They are particularly helpful at entrances used by people carrying shopping, food or medical supplies.",
      "Let us know where the door will be installed and how busy the entrance is, so we can suggest a suitable sensor door setup for your space.",
    ],
    highlights: [
      "Touch-free entry for visitors and staff",
      "Opens on approach and closes when the area is clear",
      "Supports hygiene in healthcare and food spaces",
      "Commonly paired with sliding or swing door layouts",
    ],
    applications: ["Hospitals", "Pharmacies", "Restaurants & cafes", "Retail stores", "Offices", "Banks"],
    featured: true,
  },
  {
    slug: "automatic-glass-doors",
    name: "Automatic Glass Doors",
    category: "automatic-doors",
    image: img("automatic-glass-doors"),
    wideImage: wide("automatic-glass-doors"),
    imageAlt: "Automatic glass doors at a glazed building entrance with warm lobby lighting",
    short: "Glass doors with automatic opening that keep an entrance bright, open and inviting.",
    metaTitle: "Automatic Glass Doors in Lahore & Pakistan | Automatica",
    metaDescription:
      "Automatic glass doors for showrooms, malls, banks, hotels and corporate buildings in Lahore and Pakistan. Bright, inviting entrances with hands-free opening.",
    overview: [
      "Automatic glass doors combine glass panels with an automatic opening system. They let natural light into the space, keep the shop or lobby visible from outside and give the entrance a clean, premium look.",
      "They are a natural choice for showrooms, malls, banks, hotels and corporate buildings that want an inviting front without giving up the convenience of automatic opening.",
      "Send us the size of your opening and the look you want, and our team will guide you on suitable automatic glass door options.",
    ],
    highlights: [
      "Keeps the entrance and interior visible from outside",
      "Lets natural light into the lobby or shop",
      "A premium look for building fronts",
      "Hands-free opening for visitors",
    ],
    applications: ["Showrooms", "Shopping malls", "Banks", "Hotels", "Corporate buildings", "Restaurants"],
  },
  {
    slug: "automatic-aluminium-doors",
    name: "Automatic Aluminium Doors",
    category: "automatic-doors",
    image: img("automatic-aluminium-doors"),
    wideImage: wide("automatic-aluminium-doors"),
    imageAlt: "Automatic doors with aluminium frames and glass panels at a commercial entrance",
    short: "Aluminium-framed automatic doors that pair well with modern shopfronts and facades.",
    metaTitle: "Automatic Aluminium Doors in Lahore | Automatica",
    metaDescription:
      "Automatic aluminium doors for shopfronts, offices and commercial buildings in Lahore and Pakistan. Aluminium-framed entrances with automatic opening.",
    overview: [
      "Automatic aluminium doors use aluminium frames with glass panels and an automatic opening system. Aluminium framing gives the door a neat, architectural look and matches well with aluminium shopfronts and glazed facades.",
      "Aluminium is a common material for door frames because it is lightweight and does not rust, which makes it a practical choice for entrances that face the street.",
      "Share your opening details and preferred finish with us, and we will help you choose a suitable automatic aluminium door.",
    ],
    highlights: [
      "Aluminium frames with glass panels",
      "Matches aluminium shopfronts and glazed facades",
      "Aluminium is lightweight and does not rust",
      "Hands-free automatic opening",
    ],
    applications: ["Shopfronts", "Corporate offices", "Commercial plazas", "Showrooms", "Clinics", "Residential lobbies"],
  },

  // ───────────────────────── 02 · ROLLER SHUTTERS ─────────────────────────
  {
    slug: "automatic-roller-shutters",
    name: "Automatic Roller Shutters",
    category: "roller-shutters",
    image: img("automatic-roller-shutters"),
    wideImage: wide("automatic-roller-shutters"),
    imageAlt: "Automatic roller shutter partly open with the motor and roller visible above the opening",
    short: "Motorised shutters that open and close without lifting, for openings used every day.",
    metaTitle: "Automatic Roller Shutters in Pakistan | Automatica Lahore",
    metaDescription:
      "Automatic roller shutters for shops, garages, warehouses and commercial openings in Lahore and across Pakistan. Ask Automatica for options and a quotation.",
    overview: [
      "An automatic roller shutter uses a motor to roll the shutter up and down, so nobody has to lift or pull it by hand. It is usually operated with a switch or a remote, which makes opening and closing quick and less tiring.",
      "Automatic shutters suit shops, garages, warehouses and commercial buildings where the shutter is opened and closed every day, and where the shutter is large or heavy.",
      "Tell us the size of the opening and the material you prefer, and our team will recommend a suitable automatic roller shutter.",
    ],
    highlights: [
      "Motorised opening and closing",
      "No lifting or pulling by hand",
      "Practical for large or frequently used openings",
      "Rolls up neatly above the opening",
    ],
    applications: ["Shops", "Garages", "Warehouses", "Commercial buildings", "Showrooms", "Restaurants"],
    featured: true,
  },
  {
    slug: "manual-roller-shutters",
    name: "Manual Roller Shutters",
    category: "roller-shutters",
    image: img("manual-roller-shutters"),
    wideImage: wide("manual-roller-shutters"),
    imageAlt: "Manual roller shutter partly raised on a shopfront with brick walls",
    short: "Hand-operated shutters that are simple to use and do not depend on electricity.",
    metaTitle: "Manual Roller Shutters in Lahore | Automatica",
    metaDescription:
      "Manual roller shutters for shops, homes and small commercial openings in Lahore and Pakistan. Simple hand operation with no dependence on electricity.",
    overview: [
      "A manual roller shutter is opened and closed by hand. It is a straightforward, budget-friendly option for shops, homes and smaller openings that do not need motorised operation.",
      "Because a manual shutter does not rely on electricity, it can still be opened and closed during load-shedding or power outages.",
      "Share your opening size with us and we will help you choose a suitable manual roller shutter and material.",
    ],
    highlights: [
      "Simple hand operation",
      "Does not depend on electricity",
      "A budget-friendly option for smaller openings",
      "Rolls up neatly above the opening",
    ],
    applications: ["Shops", "Homes", "Small warehouses", "Kiosks", "Storage rooms", "Market stalls"],
  },
  {
    slug: "ms-shutters",
    name: "MS Shutters",
    category: "roller-shutters",
    image: img("ms-shutters"),
    wideImage: wide("ms-shutters"),
    imageAlt: "MS (mild steel) roller shutter closed across a commercial opening",
    short: "Mild steel shutters, a widely used choice for strong, everyday shop and warehouse security.",
    metaTitle: "MS Shutters in Lahore | Mild Steel Roller Shutters",
    metaDescription:
      "MS (mild steel) roller shutters for shops, markets, warehouses and garages in Lahore and Pakistan. Request a quotation from Automatica.",
    overview: [
      "MS shutters are roller shutters made from mild steel. Steel shutters are one of the most widely used options in markets and commercial areas across Pakistan, because they provide a solid physical barrier across the opening.",
      "They are commonly used on shopfronts, warehouses, garages and storage areas, and can be planned for manual or automatic operation.",
      "Send us your opening size and site details, and our team will help you with a suitable MS shutter option.",
    ],
    highlights: [
      "Made from mild steel",
      "A solid barrier across the opening",
      "A familiar choice for shops and markets",
      "Can be planned as manual or automatic",
    ],
    applications: ["Shops & markets", "Warehouses", "Garages", "Storage areas", "Commercial plazas", "Workshops"],
  },
  {
    slug: "aluminium-shutters",
    name: "Aluminium Shutters",
    category: "roller-shutters",
    image: img("aluminium-shutters"),
    wideImage: wide("aluminium-shutters"),
    imageAlt: "Aluminium roller shutter closed on a modern building with dark stone cladding",
    short: "Lightweight aluminium shutters with a neat, modern finish for shops and homes.",
    metaTitle: "Aluminium Shutters in Lahore | Aluminium Roller Shutters",
    metaDescription:
      "Aluminium roller shutters for shops, homes, showrooms and offices in Lahore and Pakistan. A neat, modern shutter option. Request a quotation from Automatica.",
    overview: [
      "Aluminium shutters are roller shutters made from aluminium slats. Aluminium is lighter than steel and does not rust, and it gives the shutter a neat, modern appearance.",
      "They are a popular choice for shopfronts, homes, showrooms and offices, where the shutter is visible from the street and appearance matters as much as security.",
      "Share your opening size and preferences, and we will help you choose a suitable aluminium shutter.",
    ],
    highlights: [
      "Aluminium slats with a neat finish",
      "Lighter than steel and does not rust",
      "Suits modern building fronts",
      "Can be planned as manual or automatic",
    ],
    applications: ["Shopfronts", "Homes", "Showrooms", "Offices", "Garages", "Clinics"],
    featured: true,
  },
  {
    slug: "grill-shutters",
    name: "Grill Shutters",
    category: "roller-shutters",
    image: img("grill-shutters"),
    wideImage: wide("grill-shutters"),
    imageAlt: "Grill roller shutter closed in front of a clothing store with the interior visible",
    short: "Open grill shutters that secure the store while keeping displays visible.",
    metaTitle: "Grill Shutters in Lahore | Roller Grill Shutters",
    metaDescription:
      "Grill roller shutters for retail stores, malls and showrooms in Lahore and Pakistan. Secure the opening while keeping displays visible. Request a quotation.",
    overview: [
      "Grill shutters use an open grill pattern instead of solid slats. When closed, they secure the opening while still letting people see the display behind them and allowing air to pass through.",
      "They are widely used in shopping malls, retail stores and showrooms that want their products visible after hours.",
      "Tell us about your store front and opening size, and we will help you choose a suitable grill shutter.",
    ],
    highlights: [
      "Open grill pattern keeps displays visible",
      "Allows airflow when closed",
      "Popular for malls and retail store fronts",
      "Rolls up neatly above the opening",
    ],
    applications: ["Shopping malls", "Retail stores", "Showrooms", "Pharmacies", "Mobile phone shops", "Food courts"],
  },
  {
    slug: "polycarbonate-shutters",
    name: "Polycarbonate Shutters",
    category: "roller-shutters",
    image: img("polycarbonate-shutters"),
    wideImage: wide("polycarbonate-shutters"),
    imageAlt: "Polycarbonate roller shutter with clear panels in front of a boutique interior",
    short: "Shutters with clear polycarbonate panels for stores that want to stay on display.",
    metaTitle: "Polycarbonate Shutters in Lahore | Clear Roller Shutters",
    metaDescription:
      "Polycarbonate roller shutters for boutiques, showrooms and mall stores in Lahore and Pakistan. Keep your store visible after hours. Request a quotation.",
    overview: [
      "Polycarbonate shutters use clear polycarbonate panels within the shutter. When the shutter is down, people can still see into the store, so the window display keeps working after business hours.",
      "They suit boutiques, showrooms and mall stores where presentation matters and a solid shutter would hide the store front.",
      "Share your opening size with us and we will help you plan a suitable polycarbonate shutter.",
    ],
    highlights: [
      "Clear panels keep the store visible",
      "Window displays keep working after hours",
      "A clean look for premium store fronts",
      "Rolls up neatly above the opening",
    ],
    applications: ["Boutiques", "Showrooms", "Mall stores", "Jewellery stores", "Cafes", "Bakeries"],
  },
  {
    slug: "perforated-shutters",
    name: "Perforated Shutters",
    category: "roller-shutters",
    image: img("perforated-shutters"),
    wideImage: wide("perforated-shutters"),
    imageAlt: "Perforated roller shutter closed across a shop opening",
    short: "Shutters with small perforations that let some light and visibility through.",
    metaTitle: "Perforated Shutters in Lahore | Perforated Roller Shutters",
    metaDescription:
      "Perforated roller shutters for shops, malls and commercial openings in Lahore and Pakistan. A balance of security and visibility. Request a quotation.",
    overview: [
      "Perforated shutters have small holes punched into the slats. When the shutter is closed, some light and a partial view pass through, while the opening stays secured.",
      "They offer a middle ground between a solid shutter and a grill shutter, and are often used on shopfronts and mall stores.",
      "Contact us with your opening size and we will help you decide if a perforated shutter suits your space.",
    ],
    highlights: [
      "Small perforations let light and some visibility through",
      "A balance between solid and grill shutters",
      "Suited to shopfronts and mall stores",
      "Rolls up neatly above the opening",
    ],
    applications: ["Shopfronts", "Mall stores", "Showrooms", "Commercial plazas", "Restaurants", "Pharmacies"],
  },
  {
    slug: "plygarmet-shutters",
    name: "Plygarmet Shutters",
    category: "roller-shutters",
    image: img("plygarmet-shutters"),
    wideImage: wide("plygarmet-shutters"),
    imageAlt: "Plygarmet roller shutter closed across a commercial opening",
    short: "A roller shutter option in our range for commercial and industrial openings.",
    metaTitle: "Plygarmet Shutters in Lahore | Automatica",
    metaDescription:
      "Plygarmet roller shutters from Automatica for commercial and industrial openings in Lahore and Pakistan. Contact us for details and a quotation.",
    overview: [
      "Plygarmet shutters are part of the Automatica roller shutter range for commercial and industrial openings.",
      "Every site is different, so the best way to find out if a Plygarmet shutter suits your opening is to talk to our team. Share your opening size, location and a few photos, and we will explain the available options.",
    ],
    highlights: [
      "Part of our roller shutter range",
      "For commercial and industrial openings",
      "Rolls up neatly above the opening",
      "Ask our team for full product details",
    ],
    applications: ["Commercial buildings", "Warehouses", "Shops", "Workshops", "Garages", "Storage areas"],
  },

  // ─────────────────── 03 · AUTOMATIC BARRIERS & PARKING SYSTEMS ───────────────────
  {
    slug: "automatic-boom-barriers",
    name: "Automatic Boom Barriers",
    category: "automatic-barriers-parking-systems",
    image: img("automatic-boom-barriers"),
    wideImage: wide("automatic-boom-barriers"),
    imageAlt: "Automatic boom barrier with a red and white arm at a building's parking entrance",
    short: "Motorised barrier arms that lift and lower to control vehicle entry and exit.",
    metaTitle: "Automatic Boom Barriers in Pakistan | Automatica Lahore",
    metaDescription:
      "Automatic boom barriers for parking entrances, offices, plazas, hospitals and housing societies in Lahore and across Pakistan. Request a quotation from Automatica.",
    overview: [
      "An automatic boom barrier has a motorised arm that lifts to let a vehicle pass and lowers again behind it. It is the standard way to control vehicle access at parking entrances and gates.",
      "Boom barriers are used at plazas, offices, hospitals, housing societies, factories and hotels, wherever vehicle entry and exit needs to be controlled.",
      "Share the width of your lane and how you want vehicles to be allowed in, and our team will suggest a suitable boom barrier.",
    ],
    highlights: [
      "Motorised arm lifts and lowers automatically",
      "Controls vehicle entry and exit",
      "Reduces manual work for guards",
      "Suitable for a wide range of gates and parking areas",
    ],
    applications: ["Parking entrances", "Corporate offices", "Commercial plazas", "Hospitals", "Housing societies", "Factories"],
    featured: true,
  },
  {
    slug: "e-tech-barriers",
    name: "E-Tech Barriers",
    category: "automatic-barriers-parking-systems",
    image: img("e-tech-barriers"),
    wideImage: wide("e-tech-barriers"),
    imageAlt: "E-Tech barrier with an orange cabinet and red and white arm beside a road",
    short: "A barrier option in our range for controlled vehicle entry at gates and parking areas.",
    metaTitle: "E-Tech Barriers in Lahore | Automatica",
    metaDescription:
      "E-Tech barriers from Automatica for parking areas, gates and commercial entrances in Lahore and Pakistan. Contact us for details and a quotation.",
    overview: [
      "E-Tech barriers are part of the Automatica barrier range for controlling vehicle entry and exit at gates and parking areas.",
      "Tell us about your gate, the number of lanes and how busy it is. Our team will explain the E-Tech barrier options and help you decide if they are the right fit for your site.",
    ],
    highlights: [
      "Part of our automatic barrier range",
      "For gates and parking entrances",
      "Helps control vehicle entry and exit",
      "Ask our team for full product details",
    ],
    applications: ["Parking areas", "Office entrances", "Commercial plazas", "Housing societies", "Factories", "Hotels"],
  },
  {
    slug: "remote-control-barriers",
    name: "Remote Control Barriers",
    category: "automatic-barriers-parking-systems",
    image: img("remote-control-barriers"),
    wideImage: wide("remote-control-barriers"),
    imageAlt: "Remote control barrier with an orange cabinet lifting for a car at a gate",
    short: "Barriers that guards or residents open with a remote, without leaving the cabin or car.",
    metaTitle: "Remote Control Barriers in Lahore | Automatica",
    metaDescription:
      "Remote control barriers for housing societies, private parking, offices and guard posts in Lahore and Pakistan. Request a quotation from Automatica.",
    overview: [
      "A remote control barrier is opened with a handheld remote. A guard can lift the arm from the cabin, or a regular user can open it from their vehicle, without anyone needing to step out.",
      "Remote control barriers are a practical choice for housing societies, private parking areas, offices and gates where a known group of people uses the entrance.",
      "Let us know how many users will need access and what your gate looks like, and our team will recommend a suitable setup.",
    ],
    highlights: [
      "Opened with a handheld remote",
      "No need to leave the cabin or the vehicle",
      "Practical for regular, known users",
      "Helps keep the gate controlled",
    ],
    applications: ["Housing societies", "Private parking", "Corporate offices", "Guard posts", "Residential buildings", "Farmhouses"],
  },
  {
    slug: "sensor-barriers",
    name: "Sensor Barriers",
    category: "automatic-barriers-parking-systems",
    image: img("sensor-barriers"),
    wideImage: wide("sensor-barriers"),
    imageAlt: "Sensor barrier with a stainless steel cabinet lifting for an approaching car",
    short: "Barriers that work with sensors to detect vehicles in the lane.",
    metaTitle: "Sensor Barriers in Lahore | Automatic Vehicle Barriers",
    metaDescription:
      "Sensor barriers for parking lots, plazas, offices and hospitals in Lahore and Pakistan. Vehicle-detecting barrier options from Automatica. Request a quotation.",
    overview: [
      "A sensor barrier works together with sensors that detect a vehicle in the lane. Sensors are commonly used to help the barrier respond to traffic and to detect a vehicle near or under the arm.",
      "Sensor barriers suit busy parking entrances at plazas, offices and hospitals, where vehicles arrive one after another throughout the day.",
      "Share your lane layout and traffic details with our team, and we will help you plan a suitable sensor barrier setup.",
    ],
    highlights: [
      "Works with vehicle-detecting sensors",
      "Helps the barrier respond to traffic in the lane",
      "Suited to busy parking entrances",
      "Reduces manual work at the gate",
    ],
    applications: ["Parking lots", "Commercial plazas", "Corporate offices", "Hospitals", "Shopping malls", "Hotels"],
  },
  {
    slug: "car-parking-barriers",
    name: "Car Parking Barriers",
    category: "automatic-barriers-parking-systems",
    image: img("car-parking-barriers"),
    wideImage: wide("car-parking-barriers"),
    imageAlt: "Car parking barrier at the entrance of a multi-storey parking building",
    short: "Barriers for parking entry and exit lanes at malls, plazas, hospitals and offices.",
    metaTitle: "Car Parking Barriers in Pakistan | Automatica Lahore",
    metaDescription:
      "Car parking barriers for malls, plazas, hospitals and office parking in Lahore and across Pakistan. Organise parking entry and exit. Request a quotation.",
    overview: [
      "Car parking barriers control the entry and exit lanes of a parking area. They keep traffic organised, make it clear where vehicles should stop, and give parking staff control over who enters.",
      "They are used at shopping malls, plazas, hospitals, offices and multi-storey parking buildings.",
      "Tell us about your parking layout, the number of lanes and how vehicles will be allowed in. Our team will help you plan a suitable parking barrier setup.",
    ],
    highlights: [
      "Controls parking entry and exit lanes",
      "Keeps traffic organised at the gate",
      "Gives parking staff more control",
      "Suitable for single or multiple lanes",
    ],
    applications: ["Shopping malls", "Commercial plazas", "Hospitals", "Office parking", "Multi-storey parking", "Hotels"],
    featured: true,
  },
  {
    slug: "wall-mounted-barriers",
    name: "Wall-Mounted Barriers",
    category: "automatic-barriers-parking-systems",
    image: img("wall-mounted-barriers"),
    wideImage: wide("wall-mounted-barriers"),
    imageAlt: "Wall-mounted barrier fixed to a concrete column at a parking entrance",
    short: "Barriers mounted on a wall or column, for entrances where floor space is limited.",
    metaTitle: "Wall-Mounted Barriers in Lahore | Automatica",
    metaDescription:
      "Wall-mounted barriers for basement parking, narrow entrances and columns in Lahore and Pakistan. Request a quotation from Automatica.",
    overview: [
      "A wall-mounted barrier is fixed to a wall or column instead of standing on its own base. It is useful where floor space beside the lane is limited, such as basement parking ramps and narrow entrances.",
      "Because it uses an existing wall or column, it keeps the area around the lane clear for vehicles and pedestrians.",
      "Send us photos of the entrance and the wall or column next to the lane, and our team will check whether a wall-mounted barrier suits your site.",
    ],
    highlights: [
      "Mounts on a wall or column",
      "Saves floor space beside the lane",
      "Useful for basements and narrow entrances",
      "Controls vehicle entry and exit",
    ],
    applications: ["Basement parking", "Narrow entrances", "Commercial buildings", "Apartment buildings", "Hospitals", "Offices"],
  },

  // ───────────────────── 04 · SECURITY & INDUSTRIAL DOORS ─────────────────────
  {
    slug: "ms-shutter-doors",
    name: "MS Shutter Doors",
    category: "security-industrial-doors",
    image: img("ms-shutter-doors"),
    wideImage: wide("ms-shutter-doors"),
    imageAlt: "MS shutter door closed across a wide warehouse opening with safety bollards",
    short: "Mild steel shutter doors for warehouses, factories and larger commercial openings.",
    metaTitle: "MS Shutter Doors in Lahore | Steel Shutter Doors",
    metaDescription:
      "MS (mild steel) shutter doors for warehouses, factories and commercial buildings in Lahore and Pakistan. Request a quotation from Automatica.",
    overview: [
      "MS shutter doors are made from mild steel and are used on larger openings such as warehouses, factories, loading bays and commercial buildings.",
      "Steel shutter doors provide a solid physical barrier and are a common choice where the opening needs to stay secure when the building is closed.",
      "Share your opening size and how often the door is used, and our team will suggest a suitable MS shutter door.",
    ],
    highlights: [
      "Made from mild steel",
      "Suited to larger openings",
      "A solid barrier when closed",
      "Can be planned as manual or automatic",
    ],
    applications: ["Warehouses", "Factories", "Loading bays", "Commercial buildings", "Workshops", "Storage facilities"],
    featured: true,
  },
  {
    slug: "aluminium-shutter-doors",
    name: "Aluminium Shutter Doors",
    category: "security-industrial-doors",
    image: img("aluminium-shutter-doors"),
    wideImage: wide("aluminium-shutter-doors"),
    imageAlt: "Aluminium shutter door closed on a modern commercial building",
    short: "Aluminium shutter doors with a clean finish for commercial and residential buildings.",
    metaTitle: "Aluminium Shutter Doors in Lahore | Automatica",
    metaDescription:
      "Aluminium shutter doors for commercial buildings, showrooms and homes in Lahore and Pakistan. Lightweight, rust-free shutter doors. Request a quotation.",
    overview: [
      "Aluminium shutter doors use aluminium slats, which are lighter than steel and do not rust. They give a building front a clean, modern finish.",
      "They are well suited to commercial buildings, showrooms, offices and homes where appearance matters along with security.",
      "Tell us about your opening and preferred finish, and we will help you choose a suitable aluminium shutter door.",
    ],
    highlights: [
      "Aluminium slats with a clean finish",
      "Lighter than steel and does not rust",
      "Suits modern commercial frontages",
      "Can be planned as manual or automatic",
    ],
    applications: ["Commercial buildings", "Showrooms", "Offices", "Homes", "Garages", "Clinics"],
  },
  {
    slug: "industrial-shutter-doors",
    name: "Industrial Shutter Doors",
    category: "security-industrial-doors",
    image: img("industrial-shutter-doors"),
    wideImage: wide("industrial-shutter-doors"),
    imageAlt: "Industrial shutter door at a warehouse loading area with yellow safety barriers",
    short: "Shutter doors for factories, warehouses and loading bays with wide openings.",
    metaTitle: "Industrial Shutter Doors in Pakistan | Automatica Lahore",
    metaDescription:
      "Industrial shutter doors for factories, warehouses and loading bays in Lahore and across Pakistan. Request a quotation from Automatica.",
    overview: [
      "Industrial shutter doors are designed for the wide openings found in factories, warehouses and loading bays. They roll up out of the way, leaving the full opening clear for goods, forklifts and vehicles.",
      "For openings this size, automatic operation is often preferred, because the door is opened and closed many times a day.",
      "Share your opening size, usage and site details, and our team will help you plan a suitable industrial shutter door.",
    ],
    highlights: [
      "Suited to wide industrial openings",
      "Rolls up to keep the opening clear",
      "Practical for loading and goods movement",
      "Manual or automatic operation",
    ],
    applications: ["Factories", "Warehouses", "Loading bays", "Industrial units", "Cold storage", "Logistics facilities"],
    featured: true,
  },
  {
    slug: "commercial-shutter-doors",
    name: "Commercial Shutter Doors",
    category: "security-industrial-doors",
    image: img("commercial-shutter-doors"),
    wideImage: wide("commercial-shutter-doors"),
    imageAlt: "Commercial shutter door partly raised above a retail store entrance",
    short: "Shutter doors for shops, plazas, restaurants and commercial frontages.",
    metaTitle: "Commercial Shutter Doors in Lahore | Automatica",
    metaDescription:
      "Commercial shutter doors for shops, plazas, restaurants and offices in Lahore and Pakistan. Secure your frontage after hours. Request a quotation.",
    overview: [
      "Commercial shutter doors secure shops, plazas, restaurants and other commercial frontages after business hours. During the day, the shutter rolls up out of sight above the opening.",
      "They can be planned in different materials and with manual or automatic operation, depending on how the opening is used.",
      "Tell us about your frontage and opening size, and our team will help you choose a suitable commercial shutter door.",
    ],
    highlights: [
      "Secures commercial frontages after hours",
      "Rolls up out of sight during the day",
      "Different material options",
      "Manual or automatic operation",
    ],
    applications: ["Shops", "Commercial plazas", "Restaurants", "Offices", "Banks", "Showrooms"],
  },
  {
    slug: "security-grill-shutters",
    name: "Security Grill Shutters",
    category: "security-industrial-doors",
    image: img("security-grill-shutters"),
    wideImage: wide("security-grill-shutters"),
    imageAlt: "Security grill shutter closed in front of a store entrance with the interior visible",
    short: "Security-focused grill shutters that protect the opening while keeping it visible.",
    metaTitle: "Security Grill Shutters in Lahore | Automatica",
    metaDescription:
      "Security grill shutters for retail stores, banks, malls and showrooms in Lahore and Pakistan. Protect the opening and keep it visible. Request a quotation.",
    overview: [
      "Security grill shutters protect an opening with a strong grill pattern. The interior stays visible and air can pass through, while the store or lobby is secured.",
      "They are used in retail stores, malls, showrooms, banks and building lobbies that need visibility as well as protection after hours.",
      "Share your opening size and location, and our team will help you choose a suitable security grill shutter.",
    ],
    highlights: [
      "Strong grill pattern for security",
      "Interior remains visible",
      "Allows airflow when closed",
      "Suits stores, malls and lobbies",
    ],
    applications: ["Retail stores", "Shopping malls", "Banks", "Showrooms", "Building lobbies", "Pharmacies"],
  },
  {
    slug: "high-security-shutters",
    name: "High-Security Shutters",
    category: "security-industrial-doors",
    image: img("high-security-shutters"),
    wideImage: wide("high-security-shutters"),
    imageAlt: "High-security shutter closed across a large opening with yellow safety bollards",
    short: "Shutters for openings where security is the main priority.",
    metaTitle: "High-Security Shutters in Lahore | Automatica",
    metaDescription:
      "High-security shutters for warehouses, banks, high-value stores and commercial buildings in Lahore and Pakistan. Request a quotation from Automatica.",
    overview: [
      "High-security shutters are intended for openings where security is the main priority, such as warehouses holding valuable stock, high-value stores and commercial buildings.",
      "Every site has different security needs. Talk to our team about the opening, what is being protected and how the door will be used, and we will help you choose a suitable high-security shutter.",
    ],
    highlights: [
      "For openings where security comes first",
      "Suited to warehouses and high-value stores",
      "Rolls up out of the way when open",
      "Manual or automatic operation",
    ],
    applications: ["Warehouses", "High-value stores", "Banks", "Commercial buildings", "Factories", "Storage facilities"],
  },
];

export function getProduct(categorySlug: string, productSlug: string): Product | undefined {
  return products.find((p) => p.category === categorySlug && p.slug === productSlug);
}

export function productsByCategory(slug: CategorySlug): Product[] {
  return products.filter((p) => p.category === slug);
}

export function productHref(p: Pick<Product, "category" | "slug">): string {
  return `/products/${p.category}/${p.slug}/`;
}

export const featuredProducts = products.filter((p) => p.featured);

/** Related products from other categories, chosen deterministically. */
export function relatedAcross(product: Product, count = 3): Product[] {
  const others = products.filter((p) => p.category !== product.category);
  const start = products.indexOf(product) % others.length;
  return Array.from({ length: count }, (_, i) => others[(start + i * 5) % others.length]);
}
