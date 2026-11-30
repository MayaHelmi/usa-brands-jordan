/* =========================================================
   Store settings — edit these, not the page code.
   ========================================================= */
window.LP = window.LP || {};

LP.config = {
  brand: "USA Brands",
  instagramHandle: "usa_brands_jordan",
  instagramUrl: "https://www.instagram.com/usa_brands_jordan/",
  instagramDm: "https://ig.me/m/usa_brands_jordan",
  // Her second page, for bags, clothes and shoes
  bagsHandle: "trendy.usa.closet",
  bagsUrl: "https://www.instagram.com/trendy.usa.closet/",
  facebookUrl: "https://www.facebook.com/100220219634868",
  snapchatHandle: "usa_brands",
  snapchatUrl: "https://www.snapchat.com/add/usa_brands",

  // Main categories, in the order they're shown, and the product categories each one holds
  categoryGroups: {
    makeup: ["face", "cheeks", "eyes", "lips", "tools"],
    skincare: ["skincare"],
    "hair-body": ["hair", "body"],
    perfumes: ["fragrance"],
    supplements: ["wellness"],
    bags: ["bags"],
    accessories: ["wallets", "accessories", "men"],
    shoes: ["shoes", "clothing"],
    cups: ["home"]
  },
  // WhatsApp number in international format without "+" or spaces, e.g. "9627XXXXXXXX".
  // Leave empty to hide the WhatsApp option on the contact page. She can change it in the admin settings.
  whatsapp: "962799200823",

  currency: { ar: "د.أ", en: "JOD" },
  priceDecimals: 2,
  defaultLang: "ar",
  pageSize: 12,          // products per page in the shop

  // Image folders
  productImagePath: "assets/products/",
  brandImagePath: "assets/brand/",
  logo: "logo.webp",                // her Instagram profile picture (in brandImagePath)
  instagramLogo: "instagram.svg",   // Instagram's glyph in its brand gradient (in brandImagePath)
  // Product photos (and the About photos in assets/brand/) are 800px squares with a 400px copy in sm/.
  // "sizes" tells the browser how wide each kind of photo shows, so phones load the small copy.
  images: {
    smallDir: "sm/",
    smallWidth: 400,
    productWidth: 800,
    sizes: {
      card: "(min-width: 1400px) 25vw, (min-width: 768px) 33vw, 50vw",
      instagram: "(min-width: 900px) 20vw, 33vw",
      gallery: "(min-width: 1100px) 55vw, 100vw",
      strip: "(min-width: 768px) 25vw, 50vw"
    }
  },

  // ---------- Orders ----------
  // Payment: on delivery, to the delivery company, in cash or by CliQ. Pre-order pieces need a
  // deposit of this share of their price before they're ordered from the US (her page policy);
  // the deposit is arranged by message, not on the site.
  payment: "cod",
  depositPercent: 50,
  // Delivery fee per governorate, in JD. Amman is her price (next-day). She hasn't given the others yet:
  // null means the fee is confirmed with the customer by message. She sets them in the admin panel.
  deliveryFees: {
    amman: 3, zarqa: null, irbid: null, balqa: null, madaba: null, mafraq: null,
    jerash: null, ajloun: null, karak: null, tafilah: null, maan: null, aqaba: null
  },
  // How long pre-orders take to arrive from the US (shown on the product page and in the bag). Editable in the admin panel.
  preorderWeeks: { min: 2, max: 3 },
  // Order statuses: the steps in order, then "held" (a banned number's order, waiting for her) and "cancelled"
  orderSteps: ["new", "confirmed", "ready", "out_for_delivery", "delivered"],
  orderStatuses: ["new", "held", "confirmed", "ready", "out_for_delivery", "delivered", "cancelled"],
  orderNumberStart: 1001,
  maxQty: 10,

  // ---------- Admin (DEMO) ----------
  // Demo-only passcode for admin.html. The live version puts the admin panel behind a real
  // login on the server (e.g. Cloudflare Access) — a passcode in front-end code is not secure.
  adminDemoPasscode: "usabrands",
  // Admin-uploaded product photos are shrunk to this size before saving
  uploadImage: { width: 800, height: 800, quality: 0.8, maxPerProduct: 8 },
  adminPageSize: 25,     // products per page in the admin panel
  adminCheckEvery: 60000, // how often the admin panel checks for new orders (ms)

  // Storage keys
  storage: {
    bag: "ub_bag",
    lang: "ub_lang",
    seasonPreview: "ub_season_preview",
    // Demo backend (see js/api.js). New names for the Basic plan's data, so data an older mock-up
    // left in a browser is never read.
    orders: "ub_basic_orders",
    catalog: "ub_basic_catalog",
    settings: "ub_settings",
    banned: "ub_banned",
    lastOrder: "ub_last_order",
    photos: "ub_photos",         // photos uploaded in the admin panel
    brands: "ub_brands",         // brands she adds in the admin panel
    changed: "ub_changed",       // when anything was last saved (the admin panel checks it)
    adminSession: "ub_admin_session"
  },

  // Effects (times in ms)
  effects: {
    flyDuration: 450,
    revealStagger: 90,
    toastDuration: 4000,   // long enough to tap Undo
    swipeStart: 10,        // px a finger moves before a sheet starts following it
    swipeClose: 0.3,       // drag past this share of a sheet's size to close it…
    swipeFlick: 0.5        // …or flick faster than this (px per ms)
  },

  // Seasonal decor: "auto" uses the dates below, or force "ramadan", "eid" or "none".
  // Preview any time by adding ?season=ramadan or ?season=eid to the address.
  // Dates are approximate — adjust each year to the announced dates.
  season: "auto",
  seasons: [
    { name: "ramadan", from: "2027-02-07", to: "2027-03-08" },
    { name: "eid",     from: "2027-03-09", to: "2027-03-12" },
    { name: "eid",     from: "2027-05-15", to: "2027-05-19" }
  ],

  cities: ["amman", "zarqa", "irbid", "balqa", "madaba", "mafraq", "jerash", "ajloun", "karak", "tafilah", "maan", "aqaba"]
};
