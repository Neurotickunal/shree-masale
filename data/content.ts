import {
  BadgeCheck,
  Factory,
  Globe2,
  HeartHandshake,
  Leaf,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Star,
  Truck
} from "lucide-react";

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/bulk-orders", label: "Bulk Orders" },
  { href: "/contact", label: "Contact" }
];

export const features = [
  { title: "100% Organic", text: "Certified organic masale made without synthetic colors or fillers.", icon: Leaf },
  { title: "Farm Fresh Ingredients", text: "Sourced from trusted farms and processed in small, careful batches.", icon: Sparkles },
  { title: "Worldwide Delivery", text: "Reliable shipping support for domestic and international buyers.", icon: Globe2 },
  { title: "Bulk & Retail Orders", text: "Flexible pack sizes for homes, restaurants, hotels, and exporters.", icon: PackageCheck },
  { title: "Premium Quality Assurance", text: "Every batch is checked for aroma, purity, color, and consistency.", icon: ShieldCheck },
  { title: "Trusted by Customers", text: "Loved by households and food businesses for dependable flavor.", icon: HeartHandshake }
];

export const counters = [
  { value: 1000, suffix: "+", label: "Customers" },
  { value: 50, suffix: "+", label: "Products" },
  { value: 20, suffix: "+", label: "Countries Served" },
  { value: 10, suffix: "+", label: "Years Experience" }
];

export const b2bSegments = [
  "Restaurants",
  "Hotels",
  "Supermarkets",
  "Exporters",
  "Food Industries"
];

export const trustBadges = [
  { label: "International Shipping", icon: Truck },
  { label: "Quality Tested", icon: BadgeCheck },
  { label: "Safe Packaging", icon: PackageCheck }
];

export const testimonials = [
  {
    name: "Ananya Rao",
    role: "Home Chef, Bengaluru",
    quote: "The turmeric and garam masala taste fresh every time. My family noticed the difference immediately.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80",
    rating: 5
  },
  {
    name: "Rahul Mehta",
    role: "Restaurant Owner, Dubai",
    quote: "Shree Masale helped us standardize flavor across our kitchen. Bulk supply is consistent and neatly packed.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
    rating: 5
  },
  {
    name: "Priya Shah",
    role: "Retail Buyer, London",
    quote: "The export packaging and communication were excellent. Our customers love the authentic Indian profiles.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80",
    rating: 5
  },
  {
    name: "Karan Malhotra",
    role: "Hotel Procurement, Mumbai",
    quote: "Reliable pricing, quick samples, and clean masala blends. Exactly what we need for high-volume kitchens.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80",
    rating: 5
  },
  {
    name: "Maya Iyer",
    role: "Food Brand Founder, Singapore",
    quote: "Their private-label support made our launch smoother. The team understands export expectations well.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
    rating: 5
  },
  {
    name: "Omar Khan",
    role: "Distributor, Qatar",
    quote: "We receive clean, aromatic spices with dependable documentation and safe cartons for overseas delivery.",
    image: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=300&q=80",
    rating: 5
  }
];

export const faqs = [
  {
    question: "Do you supply both retail and bulk orders?",
    answer:
      "Yes. Shree Masale serves households, restaurants, hotels, supermarkets, exporters, and food industries with flexible pack sizes."
  },
  {
    question: "Can you ship spices internationally?",
    answer:
      "Yes. We support worldwide delivery with safe packaging and documentation guidance for international spice shipments."
  },
  {
    question: "Are private-label or custom packs available?",
    answer:
      "Bulk buyers can request custom packaging, wholesale cartons, and private-label formats based on quantity and destination."
  },
  {
    question: "How do I request wholesale pricing?",
    answer:
      "Use the Bulk Orders page to share your company details, product requirement, country, and estimated quantity."
  }
];

export const certifications = [
  "Organic Certified",
  "ISO Certified",
  "FSSAI Certified"
];

export const socialLinks = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Facebook", href: "https://facebook.com" },
  { label: "LinkedIn", href: "https://linkedin.com" }
];

export { Factory, Star };
