import { img, wide } from "./products";
import type { CategorySlug } from "./types";

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about/" },
  { label: "Products", href: "/products/", hasMenu: true },
  { label: "Gallery", href: "/projects/" },
  { label: "Contact Us", href: "/contact/" },
] as const;

export const whyChoose = [
  {
    icon: "layers",
    title: "Comprehensive Product Range",
    text: "Automatic doors, roller shutters, parking barriers and security shutters from one team, so every entrance of a building can be planned together.",
  },
  {
    icon: "scan",
    title: "Modern Access Solutions",
    text: "Sensor, remote and motorised options that make entrances easier to use for customers, staff and vehicles.",
  },
  {
    icon: "building",
    title: "Commercial and Industrial Applications",
    text: "Products suited to shops, malls, offices, hospitals, factories and warehouses, as well as homes.",
  },
  {
    icon: "shield",
    title: "Security-Focused Products",
    text: "MS, grill and high-security shutter options for openings that need to stay protected after hours.",
  },
  {
    icon: "message",
    title: "Professional Customer Assistance",
    text: "Talk to us on WhatsApp or phone, share your site details, and we will help you shortlist suitable options.",
  },
  {
    icon: "ruler",
    title: "Solutions for Different Spaces",
    text: "From a single shopfront to a full parking entrance, we help match the product to the opening and how it is used.",
  },
] as const;

export interface Industry {
  title: string;
  text: string;
  /** Landscape photo for the desktop panel. */
  image: string;
  /** Portrait photo for mobile cards. */
  portrait: string;
  alt: string;
  category: CategorySlug;
}

export const industries: Industry[] = [
  {
    title: "Shopping Malls",
    text: "Automatic sliding and glass doors for main entrances, grill and polycarbonate shutters for store fronts, and barriers for the parking.",
    image: wide("automatic-glass-doors"),
    portrait: img("automatic-glass-doors"),
    alt: "Automatic glass doors at a mall-style entrance",
    category: "automatic-doors",
  },
  {
    title: "Retail Stores",
    text: "Shutters that secure the store after hours, with grill or clear options that keep your display visible to passers-by.",
    image: wide("grill-shutters"),
    portrait: img("grill-shutters"),
    alt: "Grill shutter in front of a retail clothing store",
    category: "roller-shutters",
  },
  {
    title: "Hospitals",
    text: "Touch-free sensor doors for patients, staff and trolleys, and barriers to keep visitor parking organised.",
    image: wide("sensor-doors"),
    portrait: img("sensor-doors"),
    alt: "Sensor doors opening at a bright building entrance",
    category: "automatic-doors",
  },
  {
    title: "Corporate Offices",
    text: "Welcoming automatic entrances for the lobby and controlled vehicle access for staff and visitor parking.",
    image: wide("automatic-swing-doors"),
    portrait: img("automatic-swing-doors"),
    alt: "Automatic swing door at an office building entrance",
    category: "automatic-doors",
  },
  {
    title: "Factories and Warehouses",
    text: "Industrial and MS shutter doors for wide openings and loading bays, plus barriers at the vehicle gate.",
    image: wide("industrial-shutter-doors"),
    portrait: img("industrial-shutter-doors"),
    alt: "Industrial shutter door at a warehouse",
    category: "security-industrial-doors",
  },
  {
    title: "Residential Buildings",
    text: "Roller shutters for garages and porches, automatic doors for apartment lobbies and remote barriers for society gates.",
    image: wide("aluminium-shutters"),
    portrait: img("aluminium-shutters"),
    alt: "Aluminium roller shutter on a modern building",
    category: "roller-shutters",
  },
  {
    title: "Parking Facilities",
    text: "Boom, sensor, remote control and wall-mounted barriers for orderly entry and exit at every lane.",
    image: wide("car-parking-barriers"),
    portrait: img("car-parking-barriers"),
    alt: "Car parking barrier at a parking building entrance",
    category: "automatic-barriers-parking-systems",
  },
  {
    title: "Restaurants and Commercial Spaces",
    text: "Automatic doors that keep cooled air inside, and commercial shutters that close the frontage at night.",
    image: wide("commercial-shutter-doors"),
    portrait: img("commercial-shutter-doors"),
    alt: "Commercial shutter door above a store entrance",
    category: "security-industrial-doors",
  },
];
