/* =========================================================
   Store rules — no page code, no text, no storage.
   Options and stock, prices, deposits, delivery fees, phone numbers,
   product checks and order totals. The pages use them to show the
   bag and the admin panel; the data layer (js/api.js) uses them to
   check and save. A server (e.g. a Cloudflare Worker) can load this
   same file with config.js, so every rule is written once.
   ========================================================= */
var LP = globalThis.LP = globalThis.LP || {};

/* ---------- Photos ----------
   A photo is saved as a reference: "file:<name>.webp" for a photo shipped in assets/products/,
   "upload:<id>" for one uploaded in the admin panel (stored by the data layer). LP.photoSrc
   (js/store.js) turns a reference into an address the page can show. */
LP.shippedPhoto = (id, name) => "file:" + id + "-" + name + ".webp";
LP.shippedPhotos = p => Array.from({ length: p.images || 1 }, (_, i) => LP.shippedPhoto(p.id, i + 1));

/* ---------- Options (shades, colours, sizes, scents) and stock ----------
   Every product has a list of options, and stock always lives on an option:
     p.optionType: "shade" | "colour" | "size" | "scent", or "" for a product without choices
     p.options: [{ id, name, color?, photo?, price?, trackStock, stock, preorder }]
   A product without choices has one hidden option (id "default") that holds its stock.
     trackStock false → she doesn't count it: it shows as in stock
     trackStock true  → stock = pieces she has in Jordan; at 0 it's pre-order if preorder is on, else sold out
   An option's id never changes (renaming it keeps orders and bag lines linked). Shipped options get
   s1, s2… in products.js order, which is also their photo's name (<id>-s1.webp).
   products.js keeps its short format (images, shades, shadesReady, stock); LP.fromSeed turns a product
   into this shape (and reads what an older version of the demo saved). */
LP.optionTypes = ["shade", "colour", "size", "scent"];
// The kind of option a shipped product has, from its category (she can change it in the admin panel)
LP.defaultOptionType = function (category) {
  if (["shoes", "clothing"].includes(category)) return "size";
  if (category === "fragrance") return "scent";
  if (["lips", "eyes", "cheeks", "face", "skincare", "body"].includes(category)) return "shade";
  return "colour";
};
LP.hasChoices = p => Boolean(p && p.optionType && p.options && p.options.length);
LP.isSized = p => Boolean(p) && p.optionType === "size";
// The option a bag line, order line or picker means (a product without choices: its only option)
LP.optionOf = function (p, optionId) {
  if (!p || !p.options || !p.options.length) return null;
  if (!LP.hasChoices(p)) return p.options[0];
  return p.options.find(o => o.id === optionId) || null;
};
LP.newOptionId = () => "o" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

// A product from products.js (or saved by an older demo) in the shape above, with its photos as references
LP.fromSeed = function (p, seed) {
  if (!p.photos) {
    // Older demo: uploaded photos in imageUrls; shipped ones by count
    p.photos = p.imageUrls && p.imageUrls.length ? p.imageUrls.slice() : LP.shippedPhotos(p);
  }
  delete p.imageUrls;
  delete p.images;
  if (p.options) return p;
  const shipped = (seed && seed.shades) || [];
  const idOf = name => { const i = shipped.findIndex(s => s.name === name); return i >= 0 ? "s" + (i + 1) : LP.newOptionId(); };
  const pre = p.stock === "preorder";
  // Older demo: count (empty = not counted) and preorder on the product or its shades
  const fromOld = u => ({ trackStock: u.count !== undefined && u.count !== null, stock: Math.max(0, Number(u.count) || 0), preorder: u.preorder !== false });
  const old = u => u.count !== undefined || u.preorder !== undefined;
  if (p.shades && p.shades.length) {
    p.optionType = p.optionType || LP.defaultOptionType(p.category);
    p.options = p.shades.map(s => {
      const id = idOf(s.name);
      const o = Object.assign({ id, name: s.name }, s.color ? { color: s.color } : {},
        old(s) ? fromOld(s) : { trackStock: pre || (p.shadesReady ? !p.shadesReady.includes(s.name) : false), stock: 0, preorder: true });
      if (Number(s.price) > 0) o.price = Number(s.price);
      // A shipped option's photo is its file; an uploaded one is kept as it was saved
      const photo = /^s\d+$/.test(id) && p.optionType !== "size" && !(s.photo || "").startsWith("data:") ? LP.shippedPhoto(p.id, id) : s.photo || "";
      if (photo) o.photo = photo;
      return o;
    });
  } else {
    p.optionType = "";
    p.options = [Object.assign({ id: "default", name: "" }, old(p) ? fromOld(p) : { trackStock: pre, stock: 0, preorder: true })];
  }
  ["shades", "shadesReady", "stock", "count", "preorder"].forEach(k => delete p[k]);
  return p;
};

/* ---------- Prices and stock ---------- */
LP.hasPrice = p => Number(p.price) > 0;
LP.money = v => Math.round(Number(v) * 100) / 100;
// An option can have its own price; without one it costs the product's price
LP.priceFor = function (p, optionId) {
  const o = LP.hasChoices(p) ? LP.optionOf(p, optionId) : null;
  return o && Number(o.price) > 0 ? Object.assign({}, p, { price: Number(o.price), wasPrice: null }) : p;
};
// What one option can be ordered as: { state: "ready" | "preorder" | "soldout", max: how many fit in one order }
LP.unitAvailability = function (o) {
  const max = LP.config.maxQty;
  if (!o) return { state: "soldout", max: 0 };
  if (!o.trackStock) return { state: "ready", max };
  if (o.stock > 0) return { state: "ready", max: Math.min(max, o.stock) };
  return o.preorder ? { state: "preorder", max } : { state: "soldout", max: 0 };
};
LP.availability = function (p, optionId) {
  if (!p || !p.options) return { state: "soldout", max: 0 };
  if (!LP.hasChoices(p) || optionId) return LP.unitAvailability(LP.optionOf(p, optionId));
  // The product as a whole: in stock if any option is, else pre-order if any can be, else sold out
  const states = p.options.map(LP.unitAvailability);
  return states.find(a => a.state === "ready") || states.find(a => a.state === "preorder") || { state: "soldout", max: 0 };
};
LP.stockFor = (p, optionId) => LP.availability(p, optionId).state;
// How she set an option's stock, as one choice: "open" (not counted), "counted", "preorder" or "soldout"
LP.stockMode = o => (!o.trackStock ? "open" : o.stock > 0 ? "counted" : o.preorder ? "preorder" : "soldout");

/* ---------- Product checks ----------
   What's wrong with a product before it's saved, as { field: problem }:
     name: "required" · price: "invalid" · wasPrice: "invalid" · photos: "required" · brand: "required"
     optionType: "invalid" · options: "required" (a kind of option with none)
     option-<i>-name: "required" | "duplicate" · option-<i>-stock: "invalid" */
LP.productProblems = function (p) {
  const e = {};
  if (!p.name || !String(p.name.en || "").trim()) e.name = "required";
  if (!p.brand) e.brand = "required";
  // No price is fine (the shop shows "TBD" and it can still be ordered); a price must be above 0
  const price = p.price === undefined || p.price === null || p.price === "" ? null : Number(p.price);
  if (price !== null && !(price > 0)) e.price = "invalid";
  if (p.wasPrice !== undefined && p.wasPrice !== null && p.wasPrice !== "" && !(price > 0 && Number(p.wasPrice) > price)) e.wasPrice = "invalid";
  if (!p.photos || !p.photos.length) e.photos = "required";
  if (p.optionType && !LP.optionTypes.includes(p.optionType)) e.optionType = "invalid";
  const options = p.options || [];
  if (p.optionType && !options.length) e.options = "required";
  if (!p.optionType && options.length !== 1) e.options = "invalid";
  const names = options.map(o => String(o.name || "").trim().toLowerCase());
  options.forEach((o, i) => {
    if (p.optionType && !names[i]) e["option-" + i + "-name"] = "required";
    else if (p.optionType && names.indexOf(names[i]) !== i) e["option-" + i + "-name"] = "duplicate";
    if (o.trackStock && !(Number.isInteger(o.stock) && o.stock >= 0)) e["option-" + i + "-stock"] = "invalid";
    if (o.price !== undefined && !(Number(o.price) > 0)) e["option-" + i + "-price"] = "invalid";
  });
  return e;
};

/* ---------- Delivery, deposit, order totals ---------- */
// A governorate's fee, or null when she hasn't set one (it's confirmed with the customer by message)
LP.cityFee = (fees, city) => (fees[city] === null || fees[city] === undefined || fees[city] === "" || !isFinite(Number(fees[city])) ? null : Number(fees[city]));
// Deposit for the pre-order lines of a bag or order: pct % of their price
LP.depositFor = (lines, pct) => Math.round(lines.filter(l => l.stock === "preorder")
  .reduce((sum, l) => sum + (Number(l.price) || 0) * l.qty, 0) * pct) / 100;
// An order's totals, from its lines, delivery fee, the deposit % it was placed with and what's been paid
LP.orderTotals = function (o) {
  o.preorder = o.items.some(l => l.stock === "preorder");
  o.tbd = o.items.some(l => !(Number(l.price) > 0));
  o.subtotal = LP.money(o.items.reduce((sum, l) => sum + (Number(l.price) || 0) * l.qty, 0));
  o.total = LP.money(o.subtotal + (o.deliveryFee || 0));
  o.depositRequired = LP.depositFor(o.items, o.depositPercent);
  o.depositPaid = Math.min(LP.money(o.depositPaid || 0), o.total);
  o.balance = LP.money(o.total - o.depositPaid);
  return o;
};
// Still waiting for part of its deposit (cancelled orders aren't)
LP.depositDue = o => o.status !== "cancelled" && o.depositRequired > o.depositPaid;

/* ---------- Phone numbers, ids ---------- */
// "٠٧٩١٢٣٤٥٦٧" → "0791234567" (Arabic and Persian digits typed on an Arabic keyboard)
LP.latinDigits = s => String(s || "")
  .replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x660))
  .replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 0x6F0));
// Arabic or Persian digits, spaces, dashes, +962 / 00962 / 962 → 07XXXXXXXX
LP.normPhone = phone => {
  let d = LP.latinDigits(phone).replace(/[^\d]/g, "");
  if (d.startsWith("00962")) d = d.slice(5);
  else if (d.startsWith("962")) d = d.slice(3);
  if (d.startsWith("7")) d = "0" + d;
  return d;
};
LP.validPhone = phone => /^07[789]\d{7}$/.test(LP.normPhone(phone));
// 079••••4567, for the receipt (a link anyone with it can open)
LP.maskPhone = phone => String(phone).slice(0, 3) + "••••" + String(phone).slice(-4);

// A random id (checkout attempt keys, uploaded photos)
LP.uid = function () {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, b => b.toString(16).padStart(2, "0")).join("");
};
// A receipt token: 10 characters from A–Z and 2–9 without look-alikes (no 0/O, 1/I/L), so it can be read out
LP.receiptToken = function () {
  const abc = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(10);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, b => abc[b % abc.length]).join("");
};
// A key made from a name: "Sol de Janeiro" → "sol-de-janeiro"
LP.slug = value => String(value || "").toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_]+/g, "-").replace(/-+/g, "-").slice(0, 60);
