/* =========================================================
   Mariam's Modest Wear: script.js
   Milestone 6: Prepare for JavaScript
   - Check that script.js is connected (console message)
   - Store the shop's information and products as JavaScript data
   (Milestone 7 will use this data to build the page and add interaction)
   ========================================================= */


// ---------- 1. CONNECTION CHECK ----------
// If you see this message in the Console, script.js is linked correctly.
console.log("script.js is connected. Welcome to Mariam's Modest Wear!");


// ---------- 2. VARIABLES: basic shop information ----------
// const = a value that will not change
const businessName = "Mariam's Modest Wear";
const tagline = "Modest in every detail. Elegant at every moment.";
const currency = "NLe";

// An OBJECT groups related information together using key: value pairs
const contactInfo = {
  phone: "072 320 584",
  whatsapp: "23272320584",          // used to build WhatsApp links (232 = Sierra Leone)
  email: "mariamdollymanskhanu@gmail.com",
  location: "Mongegba Garage, off Grafton, Freetown",
  payment: ["Orange Money", "Afrimoney", "Cash"]
};


// ---------- 3. ARRAY OF OBJECTS: all products ----------
// An ARRAY is a list. Each item in this list is an OBJECT describing one product.
// Keeping products here (instead of typing them into HTML) means one list
// can build the whole Collection, power the filters and fill the cart.
const products = [
  {
    id: 1,
    name: "Safiya Gold-Trim Abaya",
    category: "Abayas",
    occasions: ["Eid", "Weddings"],
    price: 1250,
    image: "images/safiya-abaya.jpg",
    alt: "Olive green open abaya with gold heart-shaped trim on the front and sleeves",
    description: "Olive open abaya with hand-finished gold trim. Perfect for Eid and weddings.",
    featured: true
  },
  {
    id: 2,
    name: "Amira Embroidered Blush Abaya",
    category: "Abayas",
    occasions: ["Weddings", "Eid"],
    price: 1150,
    image: "images/amira-abaya.jpg",
    alt: "Blush pink belted abaya with delicate embroidery and a flowing skirt",
    description: "Soft blush chiffon with floral embroidery and a tie belt. Made for special days.",
    featured: true
  },
  {
    id: 3,
    name: "Khadija Paisley Abaya",
    category: "Abayas",
    occasions: ["Iftar", "Eid"],
    price: 950,
    image: "images/khadija-kaftan.jpg",
    alt: "Mauve paisley open abaya worn over a white dress, with a cream clutch bag",
    description: "Soft mauve paisley woven fabric over a white inner dress, graceful for Iftar and Eid.",
    featured: true
  },
  {
    id: 4,
    name: "Sumayyah Work Set",
    category: "Tops & Sets",
    occasions: ["Work"],
    price: 850,
    image: "images/sumayyah-set.jpg",
    alt: "Brown peplum blouse with a gold brooch worn with beige wide-leg trousers",
    description: "Brown peplum blouse with a gold brooch and beige wide-leg trousers.",
    featured: true
  },
  {
    id: 5,
    name: "Noor Scalloped Black Abaya",
    category: "Abayas",
    occasions: ["Everyday", "Work"],
    price: 700,
    image: "images/noor-abaya.jpg",
    alt: "Black abaya with white scalloped trim down the front and on the sleeves",
    description: "A timeless black abaya with delicate white scalloped trim.",
    featured: false
  },
  {
    id: 6,
    name: "Yasmin Mint Satin Abaya",
    category: "Abayas",
    occasions: ["Eid", "Weddings"],
    price: 1100,
    image: "images/yasmin-abaya.jpg",
    alt: "Mint satin open abaya with sparkling silver trim and ruffled cuffs",
    description: "Mint satin with sparkling silver trim and ruffled cuffs.",
    featured: false
  },
  {
    id: 7,
    name: "Zainab Satin Blouse",
    category: "Tops & Sets",
    occasions: ["Work"],
    price: 380,
    image: "images/zainab-blouse.jpg",
    alt: "Champagne satin blouse with long sleeves and a pleated neckline",
    description: "Champagne satin blouse with full sleeves, polished for the office.",
    featured: false
  },
  {
    id: 8,
    name: "Iman Pinstripe Linen Set",
    category: "Tops & Sets",
    occasions: ["College", "Everyday"],
    price: 450,
    image: "images/iman-shirt.jpg",
    alt: "Cream pinstripe linen top and matching wide-leg trousers with a beige hijab",
    description: "Breathable linen top and wide trousers for easy, modest days.",
    featured: false
  },
  {
    id: 9,
    name: "Premium Jersey Hijab",
    category: "Hijabs",
    occasions: ["Everyday", "College", "Work"],
    price: 120,
    image: "images/jersey-hijab.jpg",
    alt: "Jersey hijabs in navy, maroon, mauve and beige",
    description: "Soft, stretchy jersey that stays in place all day.",
    featured: false
  },
  {
    id: 10,
    name: "Soft Chiffon Hijab",
    category: "Hijabs",
    occasions: ["Weddings", "Eid"],
    price: 100,
    image: "images/chiffon-hijab.jpg",
    alt: "Folded hijabs in many colours arranged in baskets",
    description: "Light chiffon in many colours, elegant for special occasions.",
    featured: false
  },
  {
    id: 11,
    name: "Hijab Essentials Kit",
    category: "Accessories",
    occasions: ["Everyday"],
    price: 75,
    image: "images/hijab-kit.jpg",
    alt: "Hijab essentials: satin scrunchie, undercap, loop pin, hijab magnets and pins",
    description: "Satin scrunchie, undercap, loop pin, magnets and pins.",
    featured: false
  },
  {
    id: 12,
    name: "Hafsa Tiered Skirt Set",
    category: "Tops & Sets",
    occasions: ["Everyday", "College"],
    price: 550,
    image: "images/hafsa-set.jpg",
    alt: "Chocolate brown button-up shirt with a matching tiered maxi skirt and brown hijab",
    description: "Chocolate brown shirt with a matching tiered maxi skirt.",
    featured: false
  }
];


// ---------- 4. CONSOLE PRACTICE: using the data ----------

// Task 1: show the shop name and tagline
console.log(businessName + " | " + tagline);

// Task 2: count the products (.length tells us how many items are in an array)
console.log("Number of products:", products.length);

// Task 3: show all products as a neat table in the Console
console.table(products, ["name", "category", "price"]);

// Task 4: find only the featured products (.filter keeps items that match a rule)
const featuredProducts = products.filter(function (product) {
  return product.featured === true;
});
console.log("Signature Edit pieces:", featuredProducts.map(function (p) { return p.name; }));

// Bonus: a reusable FUNCTION that formats a price, e.g. 1250 -> "NLe 1,250"
function formatPrice(amount) {
  return currency + " " + amount.toLocaleString("en-US");
}
console.log("Example price:", formatPrice(products[0].price));