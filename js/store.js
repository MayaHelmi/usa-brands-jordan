/* =========================================================
   State: language + shopping bag (saved in localStorage)
   ========================================================= */
window.LP = window.LP || {};

LP.storage = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage unavailable */ }
  }
};

/* ---------- Language ---------- */
LP.langChosen = LP.storage.get(LP.config.storage.lang, null) !== null;
LP.lang = LP.storage.get(LP.config.storage.lang, LP.config.defaultLang);

LP.t = function (key, vars) {
  const dict = LP.strings[LP.lang] || LP.strings.ar;
  let s = dict[key] !== undefined ? dict[key] : (LP.strings.en[key] || key);
  if (vars) Object.keys(vars).forEach(k => { s = s.split("{" + k + "}").join(vars[k]); });
  return s;
};

// The main category a product category belongs to
LP.groupOf = cat => Object.keys(LP.config.categoryGroups).find(g => LP.config.categoryGroups[g].includes(cat)) || "";

LP.label = function (group, key) {
  const item = LP.labels[group] && LP.labels[group][key];
  return item ? item[LP.lang] : key;
};

/* ---------- Changes within a page ----------
   A change that would otherwise pop (another language, new shop results)
   cross-fades instead, where the browser can do it and the visitor hasn't asked for less motion. */
LP.swap = function (update) {
  if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { update(); return; }
  const root = document.documentElement;
  root.classList.add("is-swapping");
  const done = () => root.classList.remove("is-swapping");
  document.startViewTransition(update).finished.then(done, done);
};

LP.setLang = function (lang) {
  LP.langChosen = true;
  LP.lang = lang;
  LP.storage.set(LP.config.storage.lang, lang);
  LP.swap(() => document.dispatchEvent(new CustomEvent("lp:lang")));
};

/* ---------- Products ---------- */
LP.getProduct = id => LP.products.find(p => p.id === id);

// A shipped photo's entry in tones.js: [tone, hash of the file]
const photoEntry = name => String((LP.tones && LP.tones[name]) || "").split(".");
// A photo reference (see js/rules.js) as an address to show: a shipped file with its own hash (so a
// replaced photo is never served from an old cache, and the others stay cached), or an upload
LP.photoSrc = function (ref) {
  ref = String(ref || "");
  if (ref.startsWith("file:")) {
    const hash = photoEntry(ref.slice(5).replace(/\.\w+$/, ""))[1];
    return LP.config.productImagePath + ref.slice(5) + (hash ? "?v=" + hash : "");
  }
  if (ref.startsWith("upload:")) return LP.uploadSrc(ref.slice(7));
  return ref;
};
// A product's photos, to show
LP.imagesFor = product => (product.photos && product.photos.length ? product.photos : [""]).map(LP.photoSrc);
// Brand name (Latin letters in both languages); products added in the admin may name a new brand
LP.brandName = key => (LP.brands && LP.brands[key]) || key || "";
/* ---------- Options ----------
   The options and stock rules are in js/rules.js; here, their words and photos. */
// Words for the product's kind of option, filled into the {one}, {many}, {the}… of a string
LP.optionWords = p => LP.optionWordTable[LP.lang][(p && p.optionType) || "shade"];
LP.tOpt = (p, key, vars) => LP.t(key, Object.assign({}, LP.optionWords(p), vars || {}));

// An option's photo: shipped, uploaded in the admin panel, or the product's cover
LP.optionImage = (p, option) => (option && option.photo ? LP.photoSrc(option.photo) : LP.imagesFor(p)[0]);
// The photo for a bag line: its option's, or the product's cover
LP.lineImage = (p, item) => LP.optionImage(p, LP.hasChoices(p) ? LP.optionOf(p, item && item.option) : null);

// The fields the shop reads: stock ("ready" / "preorder") and soldOut, worked out from the options
LP.withShopState = function (p) {
  const a = LP.availability(p);
  p.soldOut = a.state === "soldout";
  p.stock = a.state === "ready" ? "ready" : "preorder";
  return p;
};
// "Huda Beauty · Strawberry Latte · Pre-order": the line under a product's name in the bag, drawer, order and admin.
// Order lines keep the option's name and kind as they were when ordered.
LP.itemMeta = function (item) {
  const p = LP.getProduct(item.id) || item;
  const option = item.optionName !== undefined ? { name: item.optionName } : LP.hasChoices(p) ? LP.optionOf(p, item.option) : null;
  const sized = (item.optionType || p.optionType) === "size";
  const stock = item.stock || LP.stockFor(LP.getProduct(item.id), item.option);
  // Brand and option names keep their own direction inside an Arabic line
  const bdi = v => "<bdi>" + LP.esc(v) + "</bdi>";
  return bdi(LP.brandName(item.brand || p.brand)) + (option && option.name ? " · " + (sized ? LP.t("sizeLine", { size: bdi(option.name) }) : bdi(option.name)) : "") +
    (stock === "preorder" ? " · " + LP.label("stock", "preorder") : "");
};

/* ---------- Responsive photos ---------- */
// The 400px copy in sm/ (product and About photos; photos uploaded in the admin have none)
LP.smallImage = function (src) {
  src = String(src || "");
  const c = LP.config;
  const dir = [c.productImagePath, c.brandImagePath].find(d => src.startsWith(d) && src.indexOf("/", d.length) < 0);
  // Brand photos: only the About photos have a small copy (the logo and icons are small already)
  if (!dir || (dir === c.brandImagePath && !/^about-/.test(src.slice(dir.length)))) return "";
  return dir + c.images.smallDir + src.slice(dir.length);
};
LP.srcsetFor = function (src) {
  const small = LP.smallImage(src);
  if (!small) return "";
  const w = LP.config.images;
  return small + " " + w.smallWidth + "w, " + src + " " + w.productWidth + "w";
};
// The photo's own two tones (tones.js), shown behind it while it loads
LP.toneOf = function (src) {
  if (String(src).startsWith("data:")) return LP.uploadTone(src);
  const m = /([^/?]+)\.\w+(?:\?[^/]*)?$/.exec(String(src || ""));
  const tone = m && photoEntry(m[1])[0];
  return tone ? "#" + tone : null;
};
// extra: one more style to carry on the same attribute (the photo's focus point on the home page)
LP.toneAttr = function (src, extra) {
  const tone = LP.toneOf(src);
  const styles = (tone ? ["--tone: " + tone] : []).concat(extra || []);
  return styles.length ? ' style="' + styles.join("; ") + '"' : "";
};
// src + srcset + sizes for an <img>; kind is a key of LP.config.images.sizes
LP.imgAttrs = function (src, kind, extra) {
  const set = LP.srcsetFor(src);
  return 'src="' + src + '"' + (set ? ' srcset="' + set + '" sizes="' + LP.config.images.sizes[kind] + '"' : "") + LP.toneAttr(src, extra);
};
// Swap the photo of an <img> that's already on the page
LP.setImage = function (img, src, kind) {
  const set = LP.srcsetFor(src);
  const tone = LP.toneOf(src);
  if (kind) img.sizes = LP.config.images.sizes[kind];
  if (set) img.srcset = set; else img.removeAttribute("srcset");
  if (tone) img.style.setProperty("--tone", tone);
  img.classList.remove("is-loaded");
  img.src = src;
};
// A photo that has arrived stops showing its skeleton (effects.css)
const markLoaded = img => { if (img.complete && img.naturalWidth) img.classList.add("is-loaded"); };
document.addEventListener("load", e => { if (e.target instanceof HTMLImageElement) e.target.classList.add("is-loaded"); }, true);
// Photos already in from the cache, or in the page's first HTML before this script ran
document.addEventListener("DOMContentLoaded", () => document.querySelectorAll("img").forEach(markLoaded));
// Thumbnails always use the small copy
LP.thumb = src => LP.smallImage(src) || src;
// Touch screens never show the hover photo on cards, so they don't load it
LP.canHover = !!(window.matchMedia && window.matchMedia("(hover: hover)").matches);

// A product has a price once she's given one; until then it shows "TBD" and she prices it on the order
LP.formatPrice = function (value) {
  const n = Number(value).toFixed(LP.config.priceDecimals);
  return LP.lang === "ar" ? n + " " + LP.config.currency.ar : LP.config.currency.en + " " + n;
};
// A line's price: unit price × qty, or "TBD" while the product has no price
LP.linePrice = (price, qty) => (Number(price) > 0 ? LP.formatPrice(price * qty) : LP.t("priceTbd"));
// A total that still has TBD lines in it: "87.00 JD + TBD" (just "TBD" when nothing is priced yet)
LP.totalText = (amount, tbd) => (!tbd ? LP.formatPrice(amount) : amount > 0 ? LP.formatPrice(amount) + " + " + LP.t("priceTbd") : LP.t("priceTbd"));

/* ---------- Orders: status names + dates ---------- */
// "out_for_delivery" → "statusOutForDelivery"
LP.statusLabel = status => LP.t("status" + status.split("_").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(""));
LP.formatDate = function (iso, withTime) {
  const opts = withTime === false ? { dateStyle: "medium" } : { dateStyle: "medium", timeStyle: "short" };
  return new Intl.DateTimeFormat(LP.lang === "ar" ? "ar-JO-u-nu-latn" : "en-GB", opts).format(new Date(iso));
};
// Delivery fees (replaced by the admin settings when the page starts — see LP.applyStore).
LP.setDeliveryFees = function (fees) {
  LP.deliveryFees = Object.assign({}, fees);
  const others = Object.keys(fees).filter(k => k !== "amman").map(k => LP.cityFee(fees, k)).filter(v => v !== null);
  LP.deliveryOthers = others.length ? Math.min.apply(null, others) : null;
};
// A fee as text: the price, or "confirmed by message" when it isn't set
LP.feeText = fee => (fee === null || fee === undefined ? LP.t("feeByMessage") : LP.formatPrice(fee));
LP.setDeliveryFees(LP.config.deliveryFees);

// The pre-order deposit % (admin settings; see LP.depositFor in js/rules.js)
LP.depositPercent = LP.config.depositPercent;
// Settings she changes in the admin panel: delivery fees, WhatsApp number, deposit %, pre-order weeks
LP.applySettings = function (s) {
  LP.setDeliveryFees(s.deliveryFees);
  LP.config.whatsapp = s.whatsapp;
  LP.depositPercent = s.depositPercent;
  LP.config.preorderWeeks = s.preorderWeeks;
};
// What a shop page loads before it draws (LP.api.getStore): products on sale, settings, brands
LP.applyStore = function (store) {
  LP.products = store.products;
  LP.brands = store.brands.names;
  LP.brandAliases = store.brands.aliases;
  LP.applySettings(store.settings);
};
// Fills content text with the current settings: {amman} and {others} (delivery fees),
// {min}–{max} (weeks a pre-order takes) and {pct} (the pre-order deposit)
LP.fillText = text => text
  .replace("{amman}", LP.feeText(LP.cityFee(LP.deliveryFees, "amman")))
  .replace("{others}", LP.feeText(LP.deliveryOthers))
  .replace(/\{min\}/g, LP.config.preorderWeeks.min)
  .replace(/\{max\}/g, LP.config.preorderWeeks.max)
  .replace(/\{pct\}/g, LP.depositPercent);
// "{n} products", with the singular for one
LP.piecesLabel = n => (n === 1 ? LP.t("resultsCountOne") : LP.t("resultsCount", { n }));

/* ---------- Forgiving input ---------- */
// Search text: lower case, Arabic letter variants folded (أ إ آ → ا, ة → ه, ى → ي), no tashkeel or tatweel
LP.searchText = s => LP.latinDigits(s).toLowerCase()
  .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
  .replace(/[أإآ]/g, "ا")
  .replace(/ة/g, "ه")
  .replace(/ى/g, "ي");

/* ---------- Product search ----------
   Every word typed has to match the start of a word somewhere in the product:
   its brand (and the brand's Arabic and short names), name, description, category,
   main category, and other words for that category ("روج", "perfume", "mk").
   Arabic "ال"/"و"/"ب" in front of a word is ignored, so "الشنطة" finds "شنطة".
   Matches in the brand or name count most, then the description, then the category.
   Only the best kind of match is shown: when some products have "concealer" in their name,
   products that only mention it in their description or category are left out. */
LP.searchWordsOf = function (text) {
  const out = [];
  LP.searchText(text || "").split(/[^\p{L}\p{N}]+/u).forEach(w => {
    if (!w) return;
    out.push(w);
    const bare = w.replace(/^(وال|بال|لل|ال|و|ب)(?=\p{L}{2})/u, "");
    if (bare !== w) out.push(bare);
  });
  return out;
};
// Categories that hold one kind of product, so their other words ("perfume", "شنطة") mean every product in them
LP.searchWholeCategories = ["fragrance", "wellness", "bags", "wallets", "shoes", "home"];
LP.searchIndex = function (p) {
  if (p._search) return p._search;
  const both = (group, key) => { const l = LP.labels[group] && LP.labels[group][key]; return l ? l.ar + " " + l.en : ""; };
  const g = LP.groupOf(p.category);
  p._search = {
    main: LP.searchWordsOf([LP.brandName(p.brand), p.brand.replace(/-/g, " "), (LP.brandAliases || {})[p.brand], p.name.ar, p.name.en].join(" ")),
    desc: LP.searchWordsOf(p.desc.ar + " " + p.desc.en),
    // Words for the whole category ("makeup", "bags", "perfume"): every product in it is a full match
    whole: LP.searchWordsOf([both("categories", p.category), both("groups", g), LP.searchWholeCategories.includes(p.category) ? (LP.searchWords || {})[p.category] : ""].join(" ")),
    // Words for one kind of product in a mixed category ("concealer" in face): the weakest match
    kind: LP.searchWordsOf(LP.searchWholeCategories.includes(p.category) ? "" : (LP.searchWords || {})[p.category])
  };
  return p._search;
};
// A typed word and the English words it means (LP.searchTerms, keyed by their folded spelling)
LP.searchAlts = function (w) {
  if (!LP._terms) {
    LP._terms = {};
    Object.keys(LP.searchTerms || {}).forEach(k => { LP._terms[LP.searchText(k)] = LP.searchTerms[k].split(" "); });
  }
  return [w].concat(LP._terms[w] || []);
};
// 0 = no match; higher = better match. The hundreds are the weakest place a word matched
// (3 = every word in the brand or name, 2 = some only in the description, 1 = some only in the category)
LP.searchScore = function (p, query) {
  // One word per word typed, without "ال" and the like in front
  const words = LP.searchText(query || "").split(/[^\p{L}\p{N}]+/u).filter(Boolean)
    .map(w => w.replace(/^(وال|بال|لل|ال|و|ب)(?=\p{L}{2})/u, ""))
    .filter((w, i, all) => all.indexOf(w) === i);
  if (!words.length) return 1;
  const idx = LP.searchIndex(p);
  // An Arabic word also matches the English words it means (LP.searchTerms)
  const hit = (list, w) => LP.searchAlts(w).some(a => list.some(x => x.startsWith(a)));
  let score = 0;
  let tier = 3;
  for (const w of words) {
    const level = hit(idx.main, w) || hit(idx.whole, w) ? 3   // brand, name, or the whole category
      : hit(idx.desc, w) ? 2                // description
      : hit(idx.kind, w) ? 1                // its category, or another word for it
      : 0;
    if (!level) return 0;
    score += level;
    tier = Math.min(tier, level);
  }
  return tier * 100 + score;
};
// The lowest score to keep among these products: only those matched as well as the best one
LP.searchCut = (list, query) => Math.floor(Math.max(0, ...list.map(p => LP.searchScore(p, query))) / 100) * 100 || 1;

/* ---------- Bag ---------- */
LP.bag = {
  // Each line: { id, qty, option? } — the same product in two shades is two lines (option is the option's id)
  // A product without a price yet can be ordered too; she sets its price when she confirms
  items() {
    return LP.storage.get(LP.config.storage.bag, []).filter(i => i && i.id).map(i => {
      // A line saved by an older demo names its shade: link it to the option's id
      if (i.shade !== undefined) {
        const o = (LP.getProduct(i.id) || { options: [] }).options.find(x => x.name === i.shade);
        if (o) i.option = o.id;
        delete i.shade;
      }
      return i;
    });
  },
  save(items) {
    LP.storage.set(LP.config.storage.bag, items);
    document.dispatchEvent(new CustomEvent("lp:bag"));
  },
  add(id, qty, option) {
    const p = LP.getProduct(id);
    const max = LP.availability(p, option).max;
    if (!max) return;
    const items = this.items();
    const found = items.find(i => i.id === id && (i.option || "") === (option || ""));
    if (found) found.qty = Math.min(max, found.qty + qty);
    else items.push(Object.assign({ id, qty: Math.min(max, qty) }, option ? { option } : {}));
    this.save(items);
  },
  setQty(index, qty) {
    const items = this.items();
    if (!items[index]) return;
    if (qty <= 0) return this.remove(index);
    const max = LP.availability(LP.getProduct(items[index].id), items[index].option).max || LP.config.maxQty;
    items[index].qty = Math.min(max, qty);
    this.save(items);
    return null;
  },
  // Returns what was removed, so it can be put back (undo)
  remove(index) {
    const items = this.items();
    const gone = items.splice(index, 1)[0];
    this.save(items);
    return gone ? { item: gone, index } : null;
  },
  restore(removed) {
    if (!removed) return;
    const items = this.items();
    const found = items.find(i => i.id === removed.item.id && (i.option || "") === (removed.item.option || ""));
    if (found) found.qty = Math.min(LP.config.maxQty, found.qty + removed.item.qty);
    else items.splice(Math.min(removed.index, items.length), 0, removed.item);
    this.save(items);
  },
  clear() { this.save([]); },
  count() { return this.items().reduce((a, i) => a + i.qty, 0); },
  subtotal() {
    return this.items().reduce((a, i) => {
      const p = LP.priceFor(LP.getProduct(i.id), i.option);
      return a + (p && LP.hasPrice(p) ? p.price * i.qty : 0);
    }, 0);
  },
  // Lines whose price she hasn't set yet (the total grows by their price once she does)
  hasTbd() { return this.items().some(i => LP.getProduct(i.id) && !LP.hasPrice(LP.priceFor(LP.getProduct(i.id), i.option))); },
  // Pre-order lines in the bag (they need a deposit)
  hasPreorder() { return this.items().some(i => LP.getProduct(i.id) && LP.stockFor(LP.getProduct(i.id), i.option) === "preorder"); },
  // The bag's lines with stock and price, for LP.depositFor
  lines() {
    return this.items().map(i => { const p = LP.getProduct(i.id); return p ? { stock: LP.stockFor(p, i.option), price: LP.priceFor(p, i.option).price, qty: i.qty } : null; }).filter(Boolean);
  }
};
