export type ProductCategory =
  | "Whole Spices"
  | "Powdered Spices"
  | "Blended Masalas"
  | "Export Products"
  | "Bulk Packaging";

export type Product = {
  name: string;
  category: ProductCategory;
  description: string;
  image: string;
  badge: string;
};

export const categories: ProductCategory[] = [
  "Whole Spices",
  "Powdered Spices",
  "Blended Masalas",
  "Export Products",
  "Bulk Packaging"
];

export const products: Product[] = [
  {
    name: "Turmeric Powder",
    category: "Powdered Spices",
    description: "Golden organic haldi with high curcumin aroma and vibrant natural color.",
    image: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=900&q=85",
    badge: "Best Seller"
  },
  {
    name: "Red Chilli Powder",
    category: "Powdered Spices",
    description: "Sun-dried chillies ground for bold heat, deep color, and clean flavor.",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=85",
    badge: "Hot"
  },
  {
    name: "Coriander Powder",
    category: "Powdered Spices",
    description: "Fresh dhania powder with warm citrus notes for everyday Indian cooking.",
    image: "https://images.unsplash.com/photo-1625944228741-cf30983ecb73?auto=format&fit=crop&w=900&q=85",
    badge: "Aromatic"
  },
  {
    name: "Garam Masala",
    category: "Blended Masalas",
    description: "Balanced premium blend crafted for curries, gravies, marinades, and snacks.",
    image: "https://images.unsplash.com/photo-1606914469633-bd39206ea739?auto=format&fit=crop&w=900&q=85",
    badge: "Signature"
  },
  {
    name: "Cumin Powder",
    category: "Powdered Spices",
    description: "Earthy organic jeera roasted and milled for consistent restaurant-grade taste.",
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=900&q=85",
    badge: "Organic"
  },
  {
    name: "Black Pepper",
    category: "Whole Spices",
    description: "Bold whole peppercorns with sharp aroma and export-ready grading.",
    image: "https://images.unsplash.com/photo-1599909533730-674cc2f3070a?auto=format&fit=crop&w=900&q=85",
    badge: "Whole"
  },
  {
    name: "Kitchen King Masala",
    category: "Blended Masalas",
    description: "A versatile house blend for vegetables, paneer, lentils, and rich gravies.",
    image: "https://images.unsplash.com/photo-1517646458010-ea6bd9f4a75f?auto=format&fit=crop&w=900&q=85",
    badge: "Family Pack"
  },
  {
    name: "Custom Bulk Packaging",
    category: "Bulk Packaging",
    description: "Private-label and wholesale packs for hotels, exporters, and supermarkets.",
    image: "https://images.unsplash.com/photo-1590682680695-43b964a3ae17?auto=format&fit=crop&w=900&q=85",
    badge: "B2B"
  },
  {
    name: "Export Masala Range",
    category: "Export Products",
    description: "Quality-tested spice range prepared for global distribution requirements.",
    image: "https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&w=900&q=85",
    badge: "Global"
  }
];
