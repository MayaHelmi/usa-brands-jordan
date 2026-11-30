/* =========================================================
   Data layer — DEMO BACKEND
   Products, stock, orders, banned numbers, brands, photos and settings
   are saved in this browser (localStorage), so checkout, the receipt
   page and the admin panel all work without a server.

   Every function is async and behaves the way the real API should:
   for launch, replace the bodies with fetch() calls (e.g. Cloudflare
   Functions + D1 + R2) and the pages keep working unchanged.
     • Rules (stock, prices, deposit, checks) come from js/rules.js, which a Worker can load too.
     • getStore: everything a shop page needs in one call (one JSON file the server publishes).
     • Products are checked (LP.productProblems) before they're saved; saveProduct refuses an
       out-of-date copy (version), and setOptionStock changes one option's stock only.
     • Photos are uploaded on their own (uploadPhoto) and products keep a reference to them.
     • An order keeps each line's price, stock state and option name, and the deposit % it was
       placed with; editing it re-prices only lines that are new or still had no price.
     • changedSince: has anything changed since a moment (the admin panel checks it every minute).

   Demo only: products.js is imported into the browser's catalog (new entries as they're added,
   see importSeeds). Orders only exist in the browser they were placed in, and the admin passcode
   lives in config.js.
   ========================================================= */
window.LP = window.LP || {};

(function () {
  const S = LP.config.storage;
  const read = (key, fallback) => LP.storage.get(key, fallback);
  const clone = obj => JSON.parse(JSON.stringify(obj));
  const now = () => new Date().toISOString();
  const STATUSES = LP.config.orderStatuses;
  const text = (v, max) => String(v === undefined || v === null ? "" : v).trim().slice(0, max);
  const money = LP.money;

  // Saving can fail when the browser's storage is full (large photos) — report it instead of failing silently.
  // Every save also notes when something last changed (see changedSince).
  function write(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      if (key !== S.adminSession) localStorage.setItem(S.changed, JSON.stringify(Date.now()));
    } catch (e) { throw Object.assign(new Error("storage-full"), { code: "storage-full" }); }
  }
  function fail(code, extra) { throw Object.assign(new Error(code), { code }, extra || {}); }

  /* ---------- Photos uploaded in the admin panel: { id: { data, tone } } ---------- */
  let uploads = read(S.photos, {});
  let toneByData = null;
  LP.uploadSrc = id => (uploads[id] ? uploads[id].data : "");
  // The placeholder colour of an uploaded photo, by its address (see LP.toneOf)
  LP.uploadTone = src => {
    if (!toneByData) toneByData = new Map(Object.values(uploads).map(u => [u.data, u.tone]));
    return toneByData.get(src) || null;
  };
  function saveUpload(data, tone) {
    const id = LP.uid().slice(0, 12);
    uploads[id] = { data, tone: /^#[0-9a-f]{6}$/i.test(tone || "") ? tone : null };
    write(S.photos, uploads);
    toneByData = null;
    return "upload:" + id;
  }
  // Uploaded photos nothing uses any more (removed from every product and order) are deleted
  function dropUnusedUploads(catalog, list) {
    const used = JSON.stringify([catalog.map(p => [p.photos, p.options]), list.map(o => o.items.map(l => l.image))]);
    const keep = {};
    Object.keys(uploads).forEach(id => { if (used.includes("upload:" + id)) keep[id] = uploads[id]; });
    if (Object.keys(keep).length !== Object.keys(uploads).length) { uploads = keep; write(S.photos, uploads); toneByData = null; }
  }

  /* ---------- Brands: products.js + the ones she adds ---------- */
  const seedBrands = { names: Object.assign({}, LP.brands), aliases: Object.assign({}, LP.brandAliases) };
  function brands() {
    const added = read(S.brands, {});
    const out = { names: Object.assign({}, seedBrands.names), aliases: Object.assign({}, seedBrands.aliases) };
    Object.keys(added).forEach(k => { out.names[k] = added[k].name; if (added[k].aliases) out.aliases[k] = added[k].aliases; });
    return out;
  }

  /* ---------- Catalog: { v, products: [whole products], imported: { id: hash of its products.js entry } } ----------
     The demo's stand-in for a products table. products.js is only where products come from: each
     entry is imported once (a server runs the same import). A product she hasn't changed yet follows
     later edits to its products.js entry; once she (or an order) changes it, it's hers. One she
     deletes stays gone. */
  const seeds = LP.products.map(clone);                                  // products.js as written
  // A short hash of a products.js entry, to see when it changes
  const seedHash = seed => {
    const s = JSON.stringify(seed);
    let h = 5381;
    for (let i = 0; i < s.length; i++) h = (h * 33 + s.charCodeAt(i)) >>> 0;
    return h.toString(36);
  };
  const imported = seed => Object.assign(LP.fromSeed(clone(seed), seed), { version: 0, seed: seedHash(seed) });

  // New products.js entries are added (in products.js order); unchanged ones follow their entry.
  // Returns whether anything changed.
  function importSeeds(st) {
    let changed = false;
    seeds.forEach((seed, n) => {
      const h = seedHash(seed);
      const was = st.imported[seed.id];
      if (was === h) return;
      st.imported[seed.id] = h;
      changed = true;
      const i = st.products.findIndex(p => p.id === seed.id);
      if (was === undefined && i < 0) {
        // Before the next products.js entry that's already in the catalog
        const later = new Set(seeds.slice(n + 1).map(s => s.id));
        const at = st.products.findIndex(p => later.has(p.id));
        st.products.splice(at < 0 ? st.products.length : at, 0, imported(seed));
      } else if (i >= 0 && st.products[i].seed === was) {
        st.products[i] = Object.assign(imported(seed), { version: st.products[i].version + 1 });
      }
    });
    return changed;
  }

  let checkedSeeds = false;
  function catalogState() {
    const saved = read(S.catalog, null);
    const st = saved ? migrate(saved) : { v: 4, products: [], imported: {} };
    // products.js is checked for new entries once per page load
    if (!checkedSeeds) {
      checkedSeeds = true;
      if (importSeeds(st)) write(S.catalog, st);
    }
    return st;
  }
  // Whole products as callers see them (where a product came from stays inside the data layer)
  const catalogFrom = st => st.products.map(p => { const c = clone(p); delete c.seed; return c; });
  const liveCatalog = catalogFrom;

  // Saves one product as she (or an order) changed it: it's hers now, one version newer
  function saveProductRecord(st, product) {
    const i = st.products.findIndex(x => x.id === product.id);
    if (i < 0) fail("not-found");
    const p = clone(product);
    ["stock", "soldOut", "_search", "seed"].forEach(k => delete p[k]);
    p.version = (st.products[i].version || 0) + 1;
    st.products[i] = p;
  }

  /* Data saved by older versions of the demo, brought up to date once:
     v1–2: shades named by text with count/preorder → options with ids; photos saved inside products →
     uploaded photos; shipped photo addresses → references; orders get the deposit % of the time.
     v3: products.js with her changes kept as patches on top → whole products. */
  function migrate(st) {
    if (st.v === 4) return st;
    if (st.v !== 3) st = toV3(st);
    st = toV4(st);
    write(S.catalog, st);
    return st;
  }

  // v3: { patches: { id: changed fields }, added: [products], versions: { id: n } }
  const patchFields = ["name", "desc", "price", "wasPrice", "brand", "category", "badges", "hidden", "deleted",
    "optionType", "options", "includes", "photos", "post", "size"];
  function patchedCatalog(st) {
    const version = p => ({ version: (st.versions || {})[p.id] || 0 });
    return st.added.map(p => Object.assign(clone(p), version(p)))
      .concat(seeds.map(s => Object.assign(LP.fromSeed(clone(s), s), st.patches[s.id] || {}, version(s))));
  }
  function toV4(st) {
    const products = patchedCatalog(st).filter(p => !p.deleted).map(p => {
      const seed = seeds.find(s => s.id === p.id);
      if (seed && !st.patches[p.id] && !(st.versions || {})[p.id]) p.seed = seedHash(seed);
      delete p.deleted;
      return p;
    });
    const out = { v: 4, products, imported: {} };
    seeds.forEach(s => { out.imported[s.id] = seedHash(s); });
    return out;
  }

  function toV3(st) {
    st.patches = st.patches || {};
    st.added = st.added || [];
    const pathRef = v => {
      const m = /^assets\/products\/([^/?]+\.webp)/.exec(v || "");
      return m ? "file:" + m[1] : v;
    };
    const fixPhoto = v => (String(v || "").startsWith("data:") ? saveUpload(v, null) : pathRef(v));
    const upgrade = (p, seed) => {
      p = LP.fromSeed(p, seed);
      p.photos = p.photos.map(fixPhoto);
      p.options.forEach(o => { if (o.photo) o.photo = fixPhoto(o.photo); });
      return p;
    };
    // Her changes to a shipped product, kept only where they differ from products.js
    const empty = v => v === undefined || v === null || v === false || v === "" || (Array.isArray(v) && !v.length);
    const same = (a, b) => (empty(a) && empty(b)) || JSON.stringify(a) === JSON.stringify(b);
    Object.keys(st.patches).forEach(id => {
      const seed = seeds.find(s => s.id === id);
      if (!seed) { delete st.patches[id]; return; }
      const merged = upgrade(Object.assign(clone(seed), st.patches[id]), seed);
      const shipped = LP.fromSeed(clone(seed), seed);
      const patch = {};
      patchFields.forEach(k => { if (!same(merged[k], shipped[k])) patch[k] = merged[k] === undefined ? null : merged[k]; });
      if (Object.keys(patch).length) st.patches[id] = patch; else delete st.patches[id];
    });
    st.added = st.added.map(p => upgrade(p, null));
    st.versions = st.versions || {};
    st.v = 3;
    // Set pieces and order lines that named a shade now point to the option's id
    const catalog = patchedCatalog(st);
    const optionId = (id, name) => { const o = (catalog.find(x => x.id === id) || { options: [] }).options.find(x => x.name === name); return o ? o.id : ""; };
    const fixPieces = list => (list || []).map(x => (x.shade === undefined ? x : Object.assign({ id: x.id }, optionId(x.id, x.shade) ? { option: optionId(x.id, x.shade) } : {})));
    st.added.forEach(p => { if (p.includes) p.includes = fixPieces(p.includes); });
    Object.values(st.patches).forEach(patch => { if (patch.includes) patch.includes = fixPieces(patch.includes); });
    const list = read(S.orders, []);
    list.forEach(o => {
      if (o.depositPercent === undefined) o.depositPercent = settings().depositPercent;
      o.items.forEach(l => {
        l.image = fixPhoto(l.image);
        if (l.shade === undefined) return;
        const p = catalog.find(x => x.id === l.id);
        if (optionId(l.id, l.shade)) l.option = optionId(l.id, l.shade);
        l.optionName = l.shade;
        l.optionType = p ? p.optionType : "shade";
        delete l.shade;
      });
    });
    write(S.orders, list);
    return st;
  }

  // A product as she sends it, with only the fields a product has, cleaned; fails with what's wrong
  const fields = ["id", "name", "desc", "price", "wasPrice", "brand", "category", "badges", "hidden", "optionType", "options", "includes", "photos", "post", "size", "added", "version"];
  function cleanProduct(input) {
    const p = {};
    fields.forEach(k => { if (input[k] !== undefined) p[k] = clone(input[k]); });
    p.name = { ar: text(p.name && p.name.ar, 80), en: text(p.name && p.name.en, 80) };
    if (!p.name.ar) p.name.ar = p.name.en;   // the Arabic site shows the English name until she adds one
    p.desc = { ar: text(p.desc && p.desc.ar, 1500), en: text(p.desc && p.desc.en, 1500) };
    ["price", "wasPrice"].forEach(k => { if (p[k] === "" || p[k] === null || p[k] === undefined) delete p[k]; else p[k] = money(p[k]); });
    // An Instagram post: its link or just its code
    const post = /instagram\.com\/(?:p|reel)\/([\w-]+)/.exec(p.post || "");
    p.post = post ? post[1] : text(p.post, 40).replace(/[^\w-]/g, "");
    p.size = text(p.size, 20);
    if (!p.optionType) p.optionType = "";
    p.options = (p.options || []).map(o => {
      const out = { id: text(o.id, 40), name: text(o.name, 60), trackStock: !!o.trackStock, stock: Number(o.stock), preorder: o.preorder !== false };
      if (!out.trackStock) out.stock = 0;
      if (o.price !== undefined && o.price !== "" && o.price !== null) out.price = money(o.price);
      if (o.color && (p.optionType === "shade" || p.optionType === "colour")) out.color = text(o.color, 9);
      if (o.photo && p.optionType && p.optionType !== "size") out.photo = text(o.photo, 80);
      return out;
    });
    if (!(p.badges || []).includes("set") || !(p.includes || []).length) delete p.includes;
    const problems = LP.productProblems(p);
    if (p.options.some(o => !o.id) || new Set(p.options.map(o => o.id)).size !== p.options.length) problems.options = "invalid";
    if (Object.keys(problems).length) fail("invalid", { fields: problems });
    return p;
  }

  // An order line's pieces go back on the stock when the order is cancelled, deleted or edited
  // (they come off it in takeLines, when the order is placed)
  function returnStock(st, line) {
    if (!line.reserved) return;
    const p = catalogFrom(st).find(x => x.id === line.id);
    if (!p) return;
    const o = LP.optionOf(p, line.option);
    if (!o || !o.trackStock) return;
    o.stock = Number(o.stock) + line.reserved;
    saveProductRecord(st, p);
  }

  /* ---------- Settings ---------- */
  function settings() {
    const saved = read(S.settings, {});
    const c = LP.config;
    return {
      deliveryFees: Object.assign({}, c.deliveryFees, saved.deliveryFees || {}),
      whatsapp: saved.whatsapp !== undefined ? saved.whatsapp : c.whatsapp,
      depositPercent: saved.depositPercent !== undefined ? saved.depositPercent : c.depositPercent,
      preorderWeeks: Object.assign({}, c.preorderWeeks, saved.preorderWeeks || {})
    };
  }

  const banned = () => read(S.banned, []);
  const isBanned = phone => banned().some(b => b.phone === phone);
  const orders = () => read(S.orders, []);

  function publicView(order) {
    const o = clone(order);
    delete o.adminNote;
    delete o.banned;
    delete o.key;
    return o;
  }

  // Checks a customer's details; returns them cleaned, or fails with the fields that are wrong
  function cleanCustomer(c, needConfirm) {
    c = c || {};
    const bad = [];
    const name = text(c.name, 60);
    const area = text(c.area, 60);
    const address = text(c.address, 200);
    if (name.length < 2) bad.push("name");
    if (!LP.validPhone(c.phone)) bad.push("phone");
    if (needConfirm && LP.normPhone(c.phone) !== LP.normPhone(c.phoneConfirm)) bad.push("phoneConfirm");
    if (!LP.config.cities.includes(c.city)) bad.push("city");
    if (area.length < 2) bad.push("area");
    if (address.length < 5) bad.push("address");
    if (bad.length) fail("customer", { fields: bad });
    return { name, phone: LP.normPhone(c.phone), city: c.city, area, address, notes: text(c.notes, 300), inspection: !!c.inspection };
  }

  /* Turns [{ id, qty, option }] into order lines with the catalog's prices (null while she hasn't
     priced it) and takes the pieces off the stock. kept: the order's lines before an edit — a line
     that was already there keeps its price (unless it had none yet), its name and its stock state.
     seen: [{ id, option, price }], the prices the customer saw; a line priced differently is refused.
     Fails with the lines that can't be ordered as asked. */
  function takeLines(st, items, { allowHidden, kept, seen } = {}) {
    const catalog = liveCatalog(st);
    const key = l => l.id + "|" + (l.option || "");
    const before = new Map((kept || []).map(l => [key(l), l]));
    const shown = new Map((seen || []).map(l => [key(l), l]));
    const problems = [];
    const lines = [];
    (items || []).forEach(item => {
      const p = catalog.find(x => x.id === item.id);
      if (!p || (p.hidden && !allowHidden)) { problems.push({ id: item.id, option: item.option, reason: "unavailable" }); return; }
      const o = LP.optionOf(p, item.option);
      if (!o) { problems.push({ id: p.id, option: item.option, reason: "option" }); return; }
      const choice = LP.hasChoices(p);
      const qty = Math.max(1, Math.min(LP.config.maxQty, Math.floor(Number(item.qty) || 1)));
      const old = before.get(key({ id: p.id, option: choice ? o.id : "" }));
      const a = old && old.stock === "preorder" ? { state: "preorder" } : LP.unitAvailability(o);
      if (a.state === "soldout") { problems.push({ id: p.id, option: item.option || "", reason: "soldOut" }); return; }
      if (a.state === "ready" && o.trackStock && qty > o.stock) { problems.push({ id: p.id, option: item.option || "", reason: "stock", left: Number(o.stock) }); return; }
      const today = LP.priceFor(p, o.id);
      const price = old && Number(old.price) > 0 ? old.price : LP.hasPrice(today) ? Number(today.price) : null;
      const saw = shown.get(key({ id: p.id, option: choice ? o.id : "" }));
      if (saw && (Number(saw.price) || null) !== price) { problems.push({ id: p.id, option: item.option || "", reason: "price", price }); return; }
      // The line keeps the option's name and kind as they are now, so a later rename doesn't change the order
      const line = Object.assign({ id: p.id, name: old ? old.name : clone(p.name), brand: p.brand, qty, price, stock: a.state,
        image: (choice && o.photo) || p.photos[0] || "" },
        choice ? { option: o.id, optionName: old ? old.optionName : o.name, optionType: old ? old.optionType : p.optionType } : {});
      if (a.state === "ready" && o.trackStock) {
        line.reserved = qty;
        o.stock = Number(o.stock) - qty;
        saveProductRecord(st, p);
      }
      lines.push(line);
    });
    if (problems.length) fail("items", { problems });
    if (!lines.length) fail("empty");
    return lines;
  }

  // Everything both checkout and the owner's manual orders share
  function placeOrder({ items, customer, lang, key, source, deliveryFee, depositPaid, seen }) {
    const list = orders();
    const placed = key && list.find(o => o.key === key);
    if (placed) return placed;
    const c = cleanCustomer(customer, source === "website");
    const st = catalogState();
    const lines = takeLines(st, items, { allowHidden: source === "manual", seen });
    const s = settings();
    const fee = deliveryFee !== undefined ? (deliveryFee === "" || deliveryFee === null ? null : money(deliveryFee)) : LP.cityFee(s.deliveryFees, c.city);
    const flagged = isBanned(c.phone);
    const status = flagged ? "held" : "new";
    let token = LP.receiptToken();
    while (list.some(o => o.token === token)) token = LP.receiptToken();
    const order = LP.orderTotals({
      number: list.reduce((max, o) => Math.max(max, o.number), LP.config.orderNumberStart - 1) + 1,
      token,
      key: key ? String(key).slice(0, 64) : "",
      source,
      createdAt: now(),
      status,
      history: [{ status, at: now() }],
      items: lines,
      deliveryFee: fee,
      depositPercent: s.depositPercent,
      depositPaid: Number(depositPaid) || 0,
      payment: LP.config.payment,
      customer: c,
      lang: lang === "en" ? "en" : "ar",
      banned: flagged,
      adminNote: ""
    });
    // Numbers are never reused, even after an order is deleted
    order.number = Math.max(order.number, read(S.lastOrder, 0) + 1);
    list.unshift(order);
    write(S.orders, list);
    write(S.catalog, st);
    write(S.lastOrder, order.number);
    return order;
  }

  function findOrder(list, number) {
    const o = list.find(x => x.number === number);
    if (!o) fail("not-found");
    return o;
  }

  // An order line's photo: the one it was ordered with, or the product's cover now
  LP.orderItemImage = function (item) {
    if (item.image) return LP.photoSrc(item.image);
    const p = liveCatalog(catalogState()).find(x => x.id === item.id);
    return p ? LP.imagesFor(p)[0] : "";
  };

  /* ---------- Lists for the admin panel ---------- */
  // One page of a list (page counts from 1 and is kept within the pages there are)
  function pageOf(list, page, pageSize) {
    const size = Math.max(1, Math.floor(Number(pageSize) || 25));
    const pages = Math.max(1, Math.ceil(list.length / size));
    const at = Math.min(Math.max(1, Math.floor(Number(page) || 1)), pages);
    return { items: list.slice((at - 1) * size, at * size), total: list.length, page: at, pages };
  }
  function countByStatus(list) {
    const counts = { all: list.length };
    STATUSES.forEach(s => { counts[s] = list.filter(o => o.status === s).length; });
    return counts;
  }
  function orderMatches(o, f) {
    if (f.status && o.status !== f.status) return false;
    if (f.source && o.source !== f.source) return false;
    if (f.preorder && !o.preorder) return false;
    if (f.depositDue && !LP.depositDue(o)) return false;
    const day = o.createdAt.slice(0, 10);
    if (f.from && day < f.from) return false;
    if (f.to && day > f.to) return false;
    const q = String(f.q || "").trim().toLowerCase();
    if (!q) return true;
    const digits = LP.latinDigits(q).replace(/[^\d]/g, "");
    return String(o.number).includes(q.replace("#", "")) ||
      o.customer.name.toLowerCase().includes(q) ||
      (digits.length > 2 && o.customer.phone.includes(LP.normPhone(digits).replace(/^0/, "")));
  }
  // cut: the best kind of search match there is (LP.searchCut); only products that good are kept
  function productMatches(p, f, cut) {
    if (f.category && p.category !== f.category) return false;
    if (f.brand && p.brand !== f.brand) return false;
    const show = f.show;
    if (show === "noprice" && LP.hasPrice(p)) return false;
    if (show === "hidden" && !p.hidden) return false;
    if (["ready", "preorder", "soldout"].includes(show) && LP.stockFor(p) !== show) return false;
    const q = String(f.q || "").trim();
    return !q || LP.searchScore(p, q) >= cut || p.id.includes(q.toLowerCase());
  }

  /* ---------- Public API (shop + customers) ---------- */
  // Product list orders (Array.sort is stable, so ties keep catalog order)
  const byName = (a, b) => String(a.name.en).localeCompare(String(b.name.en));
  const priceOf = p => (LP.hasPrice(p) ? Number(p.price) : null);
  const byPrice = dir => (a, b) => (priceOf(a) === null) - (priceOf(b) === null) || dir * ((priceOf(a) || 0) - (priceOf(b) || 0)) || byName(a, b);
  const PRODUCT_SORTS = {
    newest: (a, b) => String(b.added || "").localeCompare(String(a.added || "")),
    oldest: (a, b) => String(a.added || "").localeCompare(String(b.added || "")),
    name: byName,
    brand: (a, b) => String(brands().names[a.brand] || a.brand).localeCompare(String(brands().names[b.brand] || b.brand)) || byName(a, b),
    "price-low": byPrice(1),
    "price-high": byPrice(-1)
  };

  LP.api = {
    // Everything a shop page needs before it draws: the products on sale, settings and brands
    async getStore() {
      return { products: liveCatalog(catalogState()).filter(p => !p.hidden).map(LP.withShopState), settings: settings(), brands: brands() };
    },

    /* items: [{ id, qty, option }], customer: { name, phone, phoneConfirm, city, area, address, notes, inspection }
       seen: [{ id, option, price }], the prices shown in the bag: a price changed since is refused (reason "price").
       key: one id per checkout attempt. Sending the same key again (a double tap, or a retry after
       the connection dropped) returns the order already placed instead of placing a second one.
       A banned number's order is saved as "held"; the customer sees the usual thank-you page. */
    async createOrder({ items, customer, lang, key, seen }) {
      return publicView(placeOrder({ items, customer, lang, key, seen: seen || [], source: "website" }));
    },

    // The receipt page: the token in the link is the only key
    async getOrder(token) {
      const o = orders().find(x => x.token === token);
      return o ? publicView(o) : null;
    }
  };

  /* ---------- Admin API ---------- */
  LP.api.admin = {
    async login(passcode) {
      if (String(passcode || "").trim() !== LP.config.adminDemoPasscode) return false;
      write(S.adminSession, { until: Date.now() + 30 * 86400000 });
      return true;
    },
    isLoggedIn() {
      const s = read(S.adminSession, null);
      return !!(s && s.until > Date.now());
    },
    async logout() { write(S.adminSession, null); },

    // Has anything (orders, products, settings…) changed since this moment (ms)?
    async changedSince(ms) { return read(S.changed, 0) > ms; },

    // What the home page and the tab counters show: orders by status, deposits still due,
    // products on sale with no price, and the latest orders
    async summary() {
      const list = orders();
      const due = list.filter(LP.depositDue);
      return {
        counts: countByStatus(list),
        depositsDue: { count: due.length, amount: money(due.reduce((n, o) => n + o.depositRequired - o.depositPaid, 0)) },
        noPrice: liveCatalog(catalogState()).filter(p => !p.hidden && !LP.hasPrice(p)).length,
        recent: list.slice(0, 5)
      };
    },

    /* Orders, newest first, a page at a time (counts: how many of each status, for the filter chips).
       Filters: status, source ("website" / "manual"), preorder, depositDue, from / to (dates), q (number, name or phone) */
    async listOrders({ page = 1, pageSize = 25, ...filters } = {}) {
      const list = orders();
      return Object.assign(pageOf(list.filter(o => orderMatches(o, filters)), page, pageSize), { counts: countByStatus(list) });
    },
    async getOrder(number) { return findOrder(orders(), Number(number)); },

    // A manual order, for customers who order by DM or WhatsApp: same rules as the site, and a receipt link
    async createOrder({ items, customer, deliveryFee, depositPaid, lang }) {
      return placeOrder({ items, customer, lang, source: "manual", deliveryFee, depositPaid });
    },

    // Customer details, pieces, delivery fee and deposit. Lines already on the order keep their price
    // and stock state; new lines (or ones with no price yet) take today's. The stock follows the change.
    async updateOrder(number, { items, customer, deliveryFee, depositPaid }) {
      const list = orders();
      const o = findOrder(list, number);
      const st = catalogState();
      const live = o.status !== "cancelled";
      const c = cleanCustomer(Object.assign({}, o.customer, customer), false);
      if (items && live) {
        o.items.forEach(l => returnStock(st, l));
        o.items = takeLines(st, items, { allowHidden: true, kept: o.items });
      }
      o.customer = c;
      if (deliveryFee !== undefined) o.deliveryFee = deliveryFee === "" || deliveryFee === null ? null : money(deliveryFee);
      if (depositPaid !== undefined) o.depositPaid = Number(depositPaid) || 0;
      o.banned = isBanned(c.phone);
      o.updatedAt = now();
      LP.orderTotals(o);
      write(S.orders, list);
      write(S.catalog, st);
      return o;
    },

    // new → confirmed → ready → out_for_delivery → delivered, or cancelled from any step (the stock goes back).
    // Held orders (banned numbers) can be released to new or cancelled.
    async setStatus(number, status) {
      if (!STATUSES.includes(status)) fail("status");
      const list = orders();
      const o = findOrder(list, number);
      if (o.status === status) return o;
      if (o.status === "cancelled") fail("cancelled");
      if (status === "held" && o.status !== "held") fail("status");
      if (status === "cancelled") {
        const st = catalogState();
        o.items.forEach(l => returnStock(st, l));
        o.items.forEach(l => { l.reserved = 0; });
        write(S.catalog, st);
      }
      o.status = status;
      o.history.push({ status, at: now() });
      write(S.orders, list);
      return o;
    },

    async setDeposit(number, amount) {
      const list = orders();
      const o = findOrder(list, number);
      const v = Number(amount);
      if (!isFinite(v) || v < 0) fail("amount");
      o.depositPaid = v;
      LP.orderTotals(o);
      write(S.orders, list);
      return o;
    },

    async setNote(number, note) {
      const list = orders();
      const o = findOrder(list, number);
      o.adminNote = text(note, 1000);
      write(S.orders, list);
      return o;
    },

    // Deleting returns the stock; the number is not reused
    async deleteOrder(number) {
      const list = orders();
      const o = findOrder(list, number);
      const st = catalogState();
      if (o.status !== "cancelled") o.items.forEach(l => returnStock(st, l));
      const rest = list.filter(x => x !== o);
      write(S.catalog, st);
      write(S.orders, rest);
      dropUnusedUploads(liveCatalog(st), rest);
    },

    /* Products (hidden ones too, each with its version), a page at a time. sort: "newest" (the default),
       "oldest", "name", "brand", "price-low", "price-high" (no price last), or "match" (best match first). Filters: q, category, brand, show ("ready", "preorder", "soldout",
       "noprice", "hidden"), exclude (ids). brands: the brands that have products, for the filter. */
    async listProducts({ page = 1, pageSize = 25, sort = "", exclude = [], ...filters } = {}) {
      const all = liveCatalog(catalogState()).map(LP.withShopState);
      const q = String(filters.q || "").trim();
      const cut = q ? LP.searchCut(all, q) : 0;
      let list = all.filter(p => !exclude.includes(p.id) && productMatches(p, filters, cut));
      if (q && sort === "match") list = list.sort((a, b) => LP.searchScore(b, q) - LP.searchScore(a, q));
      else if (PRODUCT_SORTS[sort]) list = list.sort(PRODUCT_SORTS[sort]);
      const brandKeys = Array.from(new Set(all.map(p => p.brand)));
      return Object.assign(pageOf(list, page, pageSize), { brands: brandKeys });
    },
    // Products by id (the pieces of an order or a set), in the order asked; ones that are gone are left out
    async getProducts(ids) {
      const all = liveCatalog(catalogState());
      return (ids || []).map(id => all.find(p => p.id === id)).filter(Boolean).map(LP.withShopState);
    },

    // A photo (an image as a data address, and its placeholder colour); returns its reference
    async uploadPhoto({ data, tone }) {
      if (!/^data:image\/(webp|jpeg|png);base64,/.test(data || "")) fail("photo");
      return saveUpload(data, tone);
    },

    // Fails with "invalid" (fields: what's wrong, see LP.productProblems) or "conflict" when the product
    // was saved (or an order changed its stock) since she opened it
    async saveProduct(input) {
      const p = cleanProduct(input);
      const st = catalogState();
      const current = liveCatalog(st).find(x => x.id === p.id);
      if (!current) fail("not-found");
      if (p.version !== current.version) fail("conflict");
      p.added = current.added;
      saveProductRecord(st, p);
      write(S.catalog, st);
      dropUnusedUploads(liveCatalog(st), orders());
    },

    // One option's stock, straight from the product list: only these fields change, so it never overwrites anything else
    async setOptionStock(productId, optionId, { trackStock, stock, preorder }) {
      const st = catalogState();
      const p = liveCatalog(st).find(x => x.id === productId);
      const o = p && LP.optionOf(p, optionId);
      if (!o) fail("not-found");
      if (trackStock !== undefined) o.trackStock = !!trackStock;
      if (stock !== undefined) o.stock = Math.max(0, Math.floor(Number(stock) || 0));
      if (preorder !== undefined) o.preorder = !!preorder;
      saveProductRecord(st, p);
      write(S.catalog, st);
    },

    // A new product; its id is made from its brand and English name
    async createProduct(input) {
      const p = cleanProduct(Object.assign({}, input, { id: "new" }));
      const st = catalogState();
      const taken = new Set(st.products.map(x => x.id).concat(Object.keys(st.imported)));
      const baseId = LP.slug(brands().names[p.brand] + " " + p.name.en) || "product";
      let id = baseId;
      for (let n = 2; taken.has(id); n++) id = baseId + "-" + n;
      p.id = id;
      p.version = 0;
      p.added = now().slice(0, 10);
      st.products.unshift(p);
      write(S.catalog, st);
      return id;
    },

    // A product in past orders is hidden instead, so its receipts still show it
    async deleteProduct(id) {
      const st = catalogState();
      const p = liveCatalog(st).find(x => x.id === id);
      if (!p) fail("not-found");
      const inOrders = orders().some(o => o.items.some(l => l.id === id));
      if (inOrders) { p.hidden = true; saveProductRecord(st, p); write(S.catalog, st); return "hidden"; }
      st.products = st.products.filter(x => x.id !== id);
      write(S.catalog, st);
      dropUnusedUploads(liveCatalog(st), orders());
      return "deleted";
    },

    /* Brands: { names: { key: name }, aliases: { key: "Arabic words customers type" } } */
    async listBrands() { return brands(); },
    // A new brand; returns its key. Fails with "exists" (key) when a brand already has that name
    async addBrand({ name, aliases }) {
      name = text(name, 40);
      if (!name) fail("invalid");
      const all = brands();
      const same = Object.keys(all.names).find(k => all.names[k].toLowerCase() === name.toLowerCase());
      if (same) fail("exists", { key: same });
      let key = LP.slug(name) || "brand";
      for (let n = 2; all.names[key]; n++) key = LP.slug(name) + "-" + n;
      const added = read(S.brands, {});
      added[key] = { name, aliases: text(aliases, 200) };
      write(S.brands, added);
      return key;
    },

    /* Banned numbers: their new orders arrive as held */
    async listBanned() { return banned(); },
    async ban(phone, reason) {
      if (!LP.validPhone(phone)) fail("phone");
      const p = LP.normPhone(phone);
      const list = banned().filter(b => b.phone !== p);
      list.unshift({ phone: p, reason: text(reason, 200), at: now() });
      write(S.banned, list);
    },
    async setBanReason(phone, reason) {
      const list = banned();
      const b = list.find(x => x.phone === phone);
      if (!b) fail("not-found");
      b.reason = text(reason, 200);
      write(S.banned, list);
    },
    async unban(phone) { write(S.banned, banned().filter(b => b.phone !== phone)); },

    /* Delivery fees and settings */
    async getSettings() { return settings(); },
    async saveSettings(next) {
      const current = settings();
      const fee = (v, fallback) => (v === "" || v === null ? null : isFinite(Number(v)) && Number(v) >= 0 ? money(v) : fallback);
      const fees = {};
      // An empty fee means she hasn't set it: it's confirmed with the customer by message
      LP.config.cities.forEach(c => { fees[c] = fee(next.deliveryFees[c], current.deliveryFees[c]); });
      const pct = Number(next.depositPercent);
      const weeks = n => Math.max(1, Math.min(12, Math.round(Number(n)) || 1));
      const saved = {
        deliveryFees: fees,
        whatsapp: LP.latinDigits(next.whatsapp).replace(/[^\d]/g, ""),
        depositPercent: isFinite(pct) && pct >= 0 && pct <= 100 ? Math.round(pct) : current.depositPercent,
        preorderWeeks: { min: weeks(next.preorderWeeks.min), max: Math.max(weeks(next.preorderWeeks.min), weeks(next.preorderWeeks.max)) }
      };
      write(S.settings, saved);
      return settings();
    }
  };
})();
