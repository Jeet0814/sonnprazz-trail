/* ============================================================
   SonnPrazz · product catalogue
   Edit prices, names, images and stock right here.
   ============================================================ */
const PRODUCTS = [
  {
    id: "aaria-necklace",
    name: "Aaria Pearl-Crystal Necklace",
    cat: "Necklaces",
    price: 1249, mrp: 1899,
    rating: 4.9, reviews: 212,
    badge: "Bestseller",
    img: "assets/p-necklace.jpg",
    desc: "A luminous strand of hand-strung pearls and faceted lavender crystals finished in warm rose gold. Sits gracefully on the collarbone — equally at home with a saree or a simple dress.",
    highlights: ["Anti-tarnish rose-gold plating", "Hand-set pearls & crystals", "Adjustable 16–18 inch chain", "Nickel-free & skin-friendly"],
    details: "Base: brass with 18K rose-gold plating · Stones: K2 crystal & imitation pearl · Clasp: lobster clasp. Care: store in the pouch provided; keep away from water, perfume and sunlight."
  },
  {
    id: "meher-drops",
    name: "Meher Crystal Drop Earrings",
    cat: "Earrings",
    price: 649, mrp: 999,
    rating: 4.8, reviews: 96,
    badge: "New",
    img: "assets/p-earrings.jpg",
    desc: "Faceted lavender crystals that catch the light with every turn of your head. Feather-light with secure push-backs — the easiest way to elevate an everyday look.",
    highlights: ["Featherlight — just 8g the pair", "Anti-tarnish finish", "Secure push-back fittings", "Arrives in a gift pouch"],
    details: "Base: brass with rose-gold plating · Stones: faceted K2 crystal. Care: put on last, take off first; wipe with a dry soft cloth after wear."
  },
  {
    id: "rajwadi-jhumkas",
    name: "Rajwadi Kundan Jhumkas",
    cat: "Jhumkas",
    price: 899, mrp: 1399,
    rating: 4.9, reviews: 341,
    badge: "Bestseller",
    img: "assets/p-jhumkas.jpg",
    desc: "Royal Mughal-inspired jhumkas with intricate kundan work and pearl tassels. The piece every ethnic outfit deserves — a favourite through the wedding season.",
    highlights: ["Intricate kundan setting", "Pearl tassel drops", "Lightweight for long events", "Anti-tarnish gold plating"],
    details: "Base: brass with 22K gold-tone plating · Stones: kundan & imitation pearl. Care: store separately to protect the tassels; avoid direct perfume spray."
  },
  {
    id: "serena-ring",
    name: "Serena Crystal Ring",
    cat: "Rings",
    price: 549, mrp: 799,
    rating: 4.7, reviews: 58,
    badge: "",
    img: "assets/p-ring.jpg",
    desc: "A statement lavender crystal held in a rose-gold bezel with a pearl accent. Adjustable band, so it always fits just right.",
    highlights: ["Adjustable open band", "Faceted amethyst-style crystal", "Rose-gold plating", "Gift-ready packaging"],
    details: "Base: brass with rose-gold plating · Stone: amethyst-style crystal. Care: remove while washing hands; polish gently with a dry cloth."
  },
  {
    id: "zoya-bangles",
    name: "Zoya Bangle Set of 4",
    cat: "Bangles",
    price: 1099, mrp: 1599,
    rating: 4.8, reviews: 124,
    badge: "New",
    img: "assets/p-bangles.jpg",
    desc: "Four slim rose-gold bangles with delicate crystal stations. Stack them together or mix with your existing set for everyday sparkle.",
    highlights: ["Set of 4 stackable bangles", "Crystal-station detailing", "Secure push-lock closures", "Mix & match with gold or silver"],
    details: "Base: brass with rose-gold plating · Stones: crystal stations. Care: fasten locks before wearing; store flat in the box provided."
  },
  {
    id: "raniya-bridal",
    name: "Raniya Bridal Choker Set",
    cat: "Bridal Sets",
    price: 2499, mrp: 3999,
    rating: 5.0, reviews: 67,
    badge: "Limited Edition",
    img: "assets/p-bridal.jpg",
    desc: "Our most-loved bridal trio — a regal kundan choker with matching maang tikka and earrings in ruby & emerald tones. Photographs beautifully and stays comfortable through the big day.",
    highlights: ["Choker + tikka + earrings", "Kundan setting with ruby & emerald tones", "Velvet cushion in the box", "Salon-grade anti-tarnish finish"],
    details: "Base: brass with gold plating · Stones: kundan, ruby & emerald tones. Includes velvet storage cushion. Care: professional cleaning only; store in the box."
  },
  {
    id: "noor-choker",
    name: "Noor Pearl Choker",
    cat: "Necklaces",
    price: 1499, mrp: 2199,
    rating: 4.8, reviews: 143,
    badge: "Bestseller",
    img: "assets/p-necklace2.jpg",
    desc: "A close-fit choker of graduated pearls with a crystal centre drop — vintage grace for engagements, receptions and festive dinners.",
    highlights: ["Graduated pearl strand", "Crystal centre drop", "Sits gracefully above the neckline", "Anti-tarnish plating"],
    details: "Base: brass with gold plating · Stones: imitation pearl & crystal · Clasp: safety clasp. Care: wipe pearls with a soft dry cloth after each wear."
  },
  {
    id: "anaya-chandbali",
    name: "Anaya Chandbali Earrings",
    cat: "Earrings",
    price: 749, mrp: 1099,
    rating: 4.9, reviews: 88,
    badge: "",
    img: "assets/p-earrings2.jpg",
    desc: "Crescent chandbalis studded with pearls and crystals — a graceful ethnic classic that pairs with everything from lehengas to kurta sets.",
    highlights: ["Pearl-studded crescent", "Lightweight for all-day wear", "Hook fittings with comfort tops", "Festive favourite"],
    details: "Base: brass with gold plating · Stones: imitation pearl & crystal. Care: avoid moisture; store in the pouch provided."
  },
  {
    id: "sayara-tikka",
    name: "Sayara Maang Tikka",
    cat: "Maang Tikkas",
    price: 599, mrp: 899,
    rating: 4.8, reviews: 74,
    badge: "New",
    img: "assets/p-maangtika.jpg",
    desc: "A delicate pearl-and-crystal maang tikka that finishes any festive or bridal look. Adjustable chain for the perfect fit.",
    highlights: ["Adjustable tikka chain", "Pearl & crystal work", "Stays in place all day", "Comes gift-boxed"],
    details: "Base: brass with gold plating · Stones: imitation pearl & crystal. Care: hold the chain while fastening; avoid pulling the tikka."
  },
  {
    id: "gungroo-payal",
    name: "Gungroo Silver-Tone Payal",
    cat: "Payal",
    price: 799, mrp: 1199,
    rating: 4.7, reviews: 52,
    badge: "",
    img: "assets/p-payal.jpg",
    desc: "Traditional silver-tone payal with fine ghungroo bells — the soul of Indian footwear, made for everyday grace.",
    highlights: ["Fine ghungroo work", "Anti-tarnish silver finish", "Secure chain with extender", "Gentle on ankles"],
    details: "Base: brass with silver plating. Care: dry-clean bells with a brush; keep away from water to protect the finish."
  },
  {
    id: "iris-pendant",
    name: "Iris Crystal Pendant",
    cat: "Pendants",
    price: 499, mrp: 749,
    rating: 4.6, reviews: 39,
    badge: "",
    img: "assets/p-pendant.jpg",
    desc: "A minimal crystal pendant on a fine rose-gold chain. Layer it with longer necklaces or wear it alone for quiet, everyday shine.",
    highlights: ["18-inch rose-gold chain", "Faceted crystal pendant", "Layering-friendly", "Anti-tarnish finish"],
    details: "Base: brass with rose-gold plating · Stone: K2 crystal. Care: remove before sleeping and swimming; store separately."
  },
  {
    id: "velvette-bracelet",
    name: "Velvette Rose Bracelet",
    cat: "Bracelets",
    price: 649, mrp: 949,
    rating: 4.8, reviews: 61,
    badge: "New",
    img: "assets/p-bracelet.jpg",
    desc: "A dainty crystal tennis bracelet in warm rose gold — the finishing touch for workwear, gowns and everything between.",
    highlights: ["Continuous crystal line", "Secure box clasp", "16+2 cm adjustable extender", "Arrives in a gift box"],
    details: "Base: brass with rose-gold plating · Stones: crystal line. Care: fasten the safety catch; polish with a dry cloth after wear."
  }
];

const CATEGORIES = ["All", "Necklaces", "Earrings", "Jhumkas", "Rings", "Bangles", "Bridal Sets", "Maang Tikkas", "Payal", "Pendants", "Bracelets"];