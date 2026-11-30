/* =========================================================
   Shared UI: header, menu drawer, footer, product card,
   fly-to-bag, toast, message helper,
   language.
   Each page sets LP.page = { id, render() }.
   ========================================================= */
window.LP = window.LP || {};

// "@usa_brands_jordan", kept left-to-right and as typed (inside Arabic text and uppercase buttons)
LP.handle = (h) => '<span class="handle" dir="ltr">@' + (h || LP.config.instagramHandle) + "</span>";

// The wordmark: her round logo, "USA Brands" and the small "by Walaa" under it
LP.wordmark = (tag, attrs) => "<" + tag + ' class="wordmark"' + (attrs || "") + ">" +
  '<img class="wordmark__logo" src="' + LP.config.brandImagePath + LP.config.logo + '" alt="" width="500" height="500">' +
  '<span class="wordmark__text">' + LP.config.brand + "<small>" + LP.t("tagline") + "</small></span></" + tag + ">";

LP.esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
// A product name, isolated so a Latin name keeps its own order inside Arabic text ("3-Piece …" stays as written)
LP.nameHtml = name => "<bdi>" + LP.esc(name) + "</bdi>";

LP.icons = {
  search: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
  bag: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  bagAdd: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/><path d="M12 11.5v5M9.5 14h5"/></svg>',
  home: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11 12 4l8 7v9H4z"/><path d="M10 20v-5h4v5"/></svg>',
  menu: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
  close: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  arrow: '<svg class="icon icon--flip" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  // Instagram's own glyph in its colours (an image file, so it keeps its gradient anywhere)
  instagram: '<img class="icon icon--logo" src="' + LP.config.brandImagePath + LP.config.instagramLogo + '" alt="" width="24" height="24">',
  whatsapp: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.3 2 2.5 4.2 4.5 4.5l1-1.2 2 .9c-.3 1.2-1.3 1.8-2.4 1.6C11 14.7 9.3 13 8.7 10.9c-.2-1.1.4-2.1 1.6-2.4l.9 2z"/></svg>',
  spark: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v6M12 15v6M3 12h6M15 12h6"/></svg>',
  check: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4 10-10"/></svg>',
  chevron: '<svg class="icon icon--flip" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>',
  info: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.5v.5"/></svg>',
  help: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.6a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.5v.6M12 16.8v.4"/></svg>',
  star: '<svg class="icon star" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z"/></svg>',
  gift: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13"/><path d="M12 7c-1-2.5-4.5-3.5-4.5-1.3C7.5 7 10 7 12 7zm0 0c1-2.5 4.5-3.5 4.5-1.3C16.5 7 14 7 12 7z"/></svg>',
  receipt: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/></svg>',
  plus: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  phone: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z"/></svg>',
  logout: '<svg class="icon icon--flip" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h10"/></svg>',
  filter: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>',
  snapchat: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5c-3 0-5 2.2-5 5v2.2l-1.6.6c-.4.2-.4.7 0 .9l1.4.6c-.5 1.5-1.6 2.8-3.1 3.4.6.9 1.7 1 2.6 1.1.2.6.3 1.2.9 1.2.7 0 1.4-.3 2.2.1.9.4 1.6 1.4 2.6 1.4s1.7-1 2.6-1.4c.8-.4 1.5-.1 2.2-.1.6 0 .7-.6.9-1.2.9-.1 2-.2 2.6-1.1-1.5-.6-2.6-1.9-3.1-3.4l1.4-.6c.4-.2.4-.7 0-.9l-1.6-.6V8.5c0-2.8-2-5-5-5z"/></svg>',
  facebook: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 21v-8h3l.5-3.5H14V7.6c0-1 .3-1.7 1.8-1.7h1.8V2.8A24 24 0 0 0 15 2.7c-2.6 0-4.4 1.6-4.4 4.5v2.3H7.7V13h2.9v8"/></svg>'
};

// Main category icons (home "Shop by category"), drawn in the same line style as the icons above
LP.categoryIcons = {
  "makeup": '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 9V4.5L14 3v6"/><path d="M9 9h6v3H9z"/><path d="M8 12h8v9H8z"/></svg>',
  "skincare": '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 5h11v4h-11z"/><path d="M5 9h14v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z"/><path d="M9 14h6"/></svg>',
  "hair-body": '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 3h5M12 3v3"/><path d="M9.5 6h5v3h-5z"/><path d="M7.5 9h9v11a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2z"/></svg>',
  "perfumes": '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 3h4v3h-4z"/><path d="M11 6v2M13 6v2"/><path d="M6 10a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z"/><circle cx="12" cy="14.5" r="2"/></svg>',
  "supplements": '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M10.5 3.5a4.95 4.95 0 0 1 7 7l-7 7a4.95 4.95 0 0 1-7-7z"/><path d="M7 7l7 7"/></svg>',
  "bags": '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 9V7a3 3 0 0 1 6 0v2"/><path d="M4 9h16l-1.5 11h-13z"/></svg>',
  "accessories": '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 7.5a2 2 0 0 1 2-2H17v3"/><path d="M3.5 7.5v10.5a2 2 0 0 0 2 2h15v-11.5h-15a2 2 0 0 1-2-1z"/><path d="M16 14.25h2"/></svg>',
  "shoes": '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17.5V11l4-1 3 3h2l7.5 2.3a2 2 0 0 1 1.5 1.9v.3z"/><path d="M3 20h18"/><path d="M8 12.2l1.3-1M10.2 13.6l1.3-1"/></svg>',
  "cups": '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 6h10v2.5H7z"/><path d="M7.5 8.5 8.7 21h6.6l1.2-12.5"/><path d="M13 6l1.5-3.5H17"/></svg>',
};

LP.page = LP.page || { id: "", render() {} };
LP.reducedMotion = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Shell ----------
   A floating glass bar: logo at the start, the pages in the middle, language, search and bag at the end.
   Phones: menu button + logo, search + bag; the pages and the language switch are in the menu. */
LP.renderShell = function () {
  const t = LP.t;
  const pageId = LP.page.id;
  const current = id => (pageId === id ? ' aria-current="page"' : "");
  const nav = [["index.html", "home", t("home")], ["shop.html", "shop", t("shop")], ["index.html#about-brand", "about", t("navAbout")],
    ["help.html", "help", t("navHelp")], ["contact.html", "contact", t("navContact")]]
    .map(([href, id, label]) => '<li><a class="nav__link" href="' + href + '"' + current(id) + ">" + label + "</a></li>").join("");

  const head = document.getElementById("site-header");
  head.className = "site-head" + (LP.page.overlayHeader ? " site-head--overlay" : "");
  head.innerHTML =
    '<a class="skip-link" href="#main">' + t("skip") + "</a>" +
    '<header class="header"><div class="header__bar">' +
      '<div class="header__start">' +
        '<button class="icon-btn only-mobile" type="button" data-open-menu aria-label="' + t("menu") + '" aria-controls="menu-drawer">' + LP.icons.menu + "</button>" +
        LP.wordmark("a", ' href="index.html" aria-label="' + LP.config.brand + " " + t("tagline") + '"') +
      "</div>" +
      '<nav class="nav" aria-label="' + t("menu") + '"><ul class="nav__list">' + nav + "</ul></nav>" +
      '<div class="header__end">' +
        '<button class="lang-btn only-desktop" type="button" data-lang-toggle aria-label="' + t("langToggleLabel") + '">' + t("langToggle") + "</button>" +
        '<a class="icon-btn" href="shop.html?focus=search" aria-label="' + t("search") + '">' + LP.icons.search + "</a>" +
        '<a class="icon-btn" href="bag.html" aria-label="' + t("bag") + '" data-bag-target data-open-bag aria-haspopup="dialog">' + LP.icons.bag + '<span class="count-badge" data-bag-count hidden></span></a>' +
      "</div>" +
    "</div></header>" +
    LP.renderDrawer();

  const groups = Object.keys(LP.config.categoryGroups);
  const col = (title, links) => '<div><p class="footer__title">' + title + '</p><ul class="footer__links">' + links + "</ul></div>";
  const link = (href, label) => '<li><a href="' + href + '">' + label + "</a></li>";
  const wa = LP.config.whatsapp;
  document.getElementById("site-footer").innerHTML =
    '<footer class="footer"><div class="container">' +
      '<div class="footer__grid">' +
        '<div class="footer__brand">' + LP.wordmark("a", ' href="index.html"') +
          "<p>" + t("footerAbout") + "</p>" +
          '<ul class="footer__social">' +
            '<li><a href="' + LP.config.instagramUrl + '" target="_blank" rel="noopener">' + LP.icons.instagram + LP.handle() + "</a></li>" +
            // Her second Instagram page (bags, clothes, shoes) sits with her main one
            '<li><a href="' + LP.config.bagsUrl + '" target="_blank" rel="noopener">' + LP.icons.instagram + LP.handle(LP.config.bagsHandle) + "</a></li>" +
            (wa ? '<li><a href="https://wa.me/' + wa + '" target="_blank" rel="noopener">' + LP.icons.whatsapp + '<span dir="ltr">+' + wa + "</span></a></li>" : "") +
          "</ul>" +
        "</div>" +
        col(t("footerShop"), groups.map(g => link("shop.html?group=" + g, LP.label("groups", g))).join("") + link("shop.html", t("shopAll"))) +
        col(t("footerHelp"), link("help.html", t("footerFaq")) + link("contact.html", t("navSpecial"))) +
        col(t("footerBrand"), link("index.html#about-brand", t("navAbout")) + link("contact.html", t("navContact"))) +
      "</div>" +
      '<div class="footer__bottom"><p>' + t("footerRights", { year: new Date().getFullYear() }) + "</p></div>" +
    "</div></footer>";

  LP.toastEl();   // in the page before its first message, so screen readers announce it

  LP.updateBagCount(false);
};

// Phone/tablet menu. The page she's on is marked (aria-current="page"); on a product page,
// that product's main category is marked as the section she's in (aria-current="true").
LP.renderDrawer = function () {
  const t = LP.t;
  const pageId = LP.page.id;
  const params = new URLSearchParams(location.search);
  const groups = Object.keys(LP.config.categoryGroups);
  const shopGroup = params.get("group") || LP.groupOf(params.get("cat"));
  const product = pageId === "product" && LP.getProduct ? LP.getProduct(params.get("id")) : null;
  const mark = (isPage, isSection) => (isPage ? ' aria-current="page"' : isSection ? ' aria-current="true"' : "");

  const shopLink = (href, label, isPage, isSection) =>
    '<a class="drawer__link" href="' + href + '"' + mark(isPage, isSection) + "><span>" + label + "</span>" + LP.icons.chevron + "</a>";
  const infoLink = (href, icon, label, ids) =>
    '<a class="drawer__link drawer__link--small" href="' + href + '"' + mark(ids.includes(pageId)) + ">" + LP.icons[icon] + "<span>" + label + "</span></a>";

  return '<dialog class="drawer" id="menu-drawer" aria-label="' + t("menu") + '">' +
    '<div class="drawer__head">' + LP.wordmark("a", ' href="index.html"') +
      '<div class="drawer__tools"><button class="lang-btn" type="button" data-lang-toggle aria-label="' + t("langToggleLabel") + '">' + t("langToggle") + "</button>" +
      '<button class="icon-btn" type="button" data-close-menu aria-label="' + t("close") + '">' + LP.icons.close + "</button></div></div>" +
    '<nav class="drawer__body" aria-label="' + t("menu") + '">' +
      '<div class="drawer__group"><p class="eyebrow">' + t("menuShop") + "</p>" +
        shopLink("shop.html", t("shopAll"), pageId === "shop" && !shopGroup) +
        groups.map(g => shopLink("shop.html?group=" + g, LP.label("groups", g), pageId === "shop" && shopGroup === g, product && LP.groupOf(product.category) === g)).join("") +
      "</div>" +
      '<div class="drawer__group"><p class="eyebrow">' + t("menuInfo") + "</p>" +
        infoLink("index.html", "home", t("home"), ["home"]) +
        infoLink("help.html", "help", t("navHelp"), ["help"]) +
        infoLink("index.html#about-brand", "info", t("navAbout"), []) +
        infoLink("contact.html", "instagram", t("navContact"), ["contact"]) +
      "</div>" +
    "</nav>" +
  "</dialog>";
};

LP.updateBagCount = function (bump) {
  const n = LP.bag.count();
  document.querySelectorAll("[data-bag-count]").forEach(el => {
    el.textContent = n;
    el.hidden = n === 0;
    if (bump) LP.bump(el);
  });
};

LP.bump = function (el) {
  el.classList.remove("is-bumping");
  void el.offsetWidth;
  el.classList.add("is-bumping");
};

/* ---------- Static text in the page HTML ---------- */
LP.applyStaticText = function () {
  document.documentElement.lang = LP.lang;
  document.documentElement.dir = LP.lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = LP.t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => { el.placeholder = LP.t(el.dataset.i18nPlaceholder); });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => { el.setAttribute("aria-label", LP.t(el.dataset.i18nAria)); });
  document.querySelectorAll("[data-i18n-content]").forEach(el => { el.content = LP.t(el.dataset.i18nContent); });
  const title = document.querySelector("[data-page-title]");
  if (title) document.title = LP.t(title.dataset.pageTitle) + " · " + LP.config.brand;
};

/* ---------- For search engines ---------- */
LP.setDescription = function (text) {
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.content = text;
};
// The one address a page is indexed under (no filter or sort parameters); returns it in full
LP.setCanonical = function (path) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.rel = "canonical";
    document.head.appendChild(link);
  }
  link.href = new URL(path, location.href).href;
  return link.href;
};
// Structured data (schema.org): lets Google show the price, stock and rating in its results
LP.setSchema = function (data) {
  let el = document.getElementById("schema");
  if (!el) {
    el = document.createElement("script");
    el.type = "application/ld+json";
    el.id = "schema";
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(Object.assign({ "@context": "https://schema.org" }, data));
};

/* Pick the current language from a { ar, en } object */
LP.tx = obj => (obj ? obj[LP.lang] || obj.ar : "");

/* ---------- Product card ---------- */
// Badges on a product photo: sold out, pre-order, then her own (new, limited edition, set)
// Sold out: a message to her (WhatsApp with the product named, or Instagram) asking to pre-order it
// A WhatsApp chat with her, with the message already written (Instagram DMs when there's no number)
LP.messageUrl = text => LP.config.whatsapp
  ? "https://wa.me/" + LP.config.whatsapp + "?text=" + encodeURIComponent(text)
  : LP.config.instagramDm;
LP.preorderMessageUrl = function (p) {
  const page = new URL("product.html?id=" + encodeURIComponent(p.id), location.href).href;
  return LP.messageUrl(LP.t("soldOutMessageText", { name: LP.brandName(p.brand) + " " + p.name[LP.lang], url: page }));
};
// The message button that takes the place of "Add to bag" when it's sold out (ask if it's coming back)
LP.messageLink = (p, cls) =>
  '<a class="btn ' + (cls || "btn--primary btn--block") + '" href="' + LP.esc(LP.preorderMessageUrl(p)) + '" target="_blank" rel="noopener">' +
    LP.icons[LP.config.whatsapp ? "whatsapp" : "instagram"] + "<span>" + LP.t("soldOutMessage") + "</span></a>";

// On sale: wasPrice is the price before the sale, above today's price
LP.onSale = p => LP.hasPrice(p) && Number(p.wasPrice) > Number(p.price);
LP.salePercent = p => Math.round((1 - p.price / p.wasPrice) * 100);
// Today's price, with the price before the sale crossed out beside it ("TBD" before she sets one)
LP.priceHtml = p => (!LP.hasPrice(p) ? LP.t("priceTbd")
  : LP.onSale(p)
  ? '<span class="price price--sale"><span class="price__now">' + LP.formatPrice(p.price) + '</span><del class="price__was"><span class="sr-only">' + LP.t("wasPrice") + " </span>" + LP.formatPrice(p.wasPrice) + "</del></span>"
  : LP.formatPrice(p.price));

// At most two badges, so they never crowd the photo: sold out, sale and pre-order come first
LP.badgesHtml = function (p) {
  const map = { new: ["badgeNew", ""], limited: ["badgeLimited", " badge--accent"], set: ["badgeSet", ""] };
  return [
    p.soldOut ? '<span class="badge badge--soldout">' + LP.t("soldOut") + "</span>" : "",
    LP.onSale(p) && !p.soldOut ? '<span class="badge badge--sale">' + LP.t("badgeSale", { n: LP.salePercent(p) }) + "</span>" : "",
    p.stock === "preorder" && !p.soldOut ? '<span class="badge badge--preorder">' + LP.t("badgePreorder") + "</span>" : "",
    ...(p.badges || []).filter(b => map[b]).map(b => '<span class="badge' + map[b][1] + '">' + LP.t(map[b][0]) + "</span>")
  ].filter(Boolean).slice(0, 2).join("");
};

// A card's photos. With a mouse: the first, and the second on hover. On a phone: a row of up to
// CARD_SWIPE_MAX photos to swipe through, with dots; a tap on one opens the product.
const CARD_SWIPE_MAX = 5;
LP.cardPhotos = function (p, imgs, alt, eager) {
  const first = '<img class="card__img" ' + LP.imgAttrs(imgs[0], "card") + ' alt="' + alt + '"' + (eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async" width="800" height="800">';
  const more = src => '<img class="card__img" ' + LP.imgAttrs(src, "card") + ' alt="" loading="lazy" decoding="async" width="800" height="800">';
  if (LP.canHover) return first + (imgs[1] ? more(imgs[1]).replace("<img ", '<img aria-hidden="true" ') : "");
  const list = imgs.slice(0, CARD_SWIPE_MAX);
  if (list.length < 2) return first;
  return '<a class="card__track" href="product.html?id=' + p.id + '" tabindex="-1" aria-hidden="true">' + first + list.slice(1).map(more).join("") + "</a>" +
    '<span class="card__dots" aria-hidden="true">' + list.map((_, i) => "<span" + (i ? "" : ' class="is-active"') + "></span>").join("") + "</span>";
};
// Which photo a swiped card shows (scrollLeft runs negative right-to-left, so use its size)
const trackIndex = t => Math.round(Math.abs(t.scrollLeft) / (t.clientWidth || 1));
document.addEventListener("scroll", e => {
  const t = e.target;
  if (!(t instanceof Element) || !t.classList.contains("card__track")) return;
  const i = trackIndex(t);
  t.parentElement.querySelectorAll(".card__dots span").forEach((d, k) => d.classList.toggle("is-active", k === i));
}, true);

// level: "h2" where the cards sit straight under the page title (shop); "h3" inside a titled section.
// eager: the cards in the first row, whose photos load straight away instead of when scrolled to
LP.card = function (p, level, eager) {
  const h = level === "h2" ? "h2" : "h3";
  const imgs = LP.imagesFor(p);
  const name = LP.esc(p.name[LP.lang]);
  const brand = LP.esc(LP.brandName(p.brand));
  const nameHtml = LP.nameHtml(p.name[LP.lang]);
  const badges = LP.badgesHtml(p);
  return '<article class="card' + (p.soldOut ? " is-sold-out" : "") + '" data-id="' + p.id + '">' +
    '<div class="card__media">' +
      (badges ? '<div class="card__badges">' + badges + "</div>" : "") +
      LP.cardPhotos(p, imgs, brand + " " + name, eager) +
    "</div>" +
    '<div class="card__body">' +
      '<p class="card__top"><span class="card__brand">' + brand + "</span>" +
        (LP.hasChoices(p) && p.options.length > 1 ? '<span class="card__shades">' + LP.tOpt(p, "optionsCount", { n: p.options.length }) + "</span>" : "") + "</p>" +
      "<" + h + ' class="card__name"><a href="product.html?id=' + p.id + '">' + nameHtml + "</a></" + h + ">" +
      '<div class="card__meta"><span class="card__price">' + LP.priceHtml(p) + "</span>" + LP.cardAction(p) + "</div>" +
    "</div>" +
  "</article>";
};

// The card's bag-with-a-plus button beside the price: add to bag (or pre-order), or, with several options,
// to the product page to choose one. Sold out: no button (the badge says so).
LP.cardAction = function (p) {
  const t = LP.t;
  const label = text => ' aria-label="' + LP.esc(text + " · " + LP.brandName(p.brand) + " " + p.name[LP.lang]) + '" title="' + LP.esc(text) + '"';
  if (p.soldOut) return "";
  if (LP.hasChoices(p) && p.options.length > 1) return '<a class="card__action" href="product.html?id=' + p.id + '"' + label(LP.tOpt(p, "chooseOption")) + ">" + LP.icons.bagAdd + "</a>";
  const option = LP.hasChoices(p) ? p.options[0].id : "";
  return '<button class="card__action" type="button" data-card-add="' + p.id + '"' + (option ? ' data-option="' + LP.esc(option) + '"' : "") +
    label(t(LP.stockFor(p, option) === "preorder" ? "preorderNow" : "addToBag")) + ">" + LP.icons.bagAdd + "</button>";
};

/* ---------- Fly a product photo into the bag icon ---------- */
// then: runs when the photo lands (used to open the bag drawer)
LP.flyToBag = function (src, rect, then) {
  const target = [...document.querySelectorAll("[data-bag-target]")].find(el => el.getBoundingClientRect().width > 0);
  const done = () => { LP.updateBagCount(true); if (then) then(); };
  if (!target || !rect || !rect.width || LP.reducedMotion() || !Element.prototype.animate) { done(); return; }
  const t = target.getBoundingClientRect();
  const img = document.createElement("img");
  img.src = src;
  img.alt = "";
  img.className = "fly";
  Object.assign(img.style, { left: rect.left + "px", top: rect.top + "px", width: rect.width + "px", height: rect.height + "px" });
  document.body.appendChild(img);
  const dx = t.left + t.width / 2 - (rect.left + rect.width / 2);
  const dy = t.top + t.height / 2 - (rect.top + rect.height / 2);
  const scale = Math.max(0.06, t.width / rect.width);
  const anim = img.animate([
    { transform: "translate(0, 0) scale(1)", opacity: 1 },
    { transform: "translate(" + dx * 0.4 + "px, " + (dy * 0.4 - 40) + "px) scale(0.45)", opacity: 0.95, offset: 0.45 },
    { transform: "translate(" + dx + "px, " + dy + "px) scale(" + scale + ")", opacity: 0.2 }
  ], { duration: LP.config.effects.flyDuration, easing: "cubic-bezier(0.5, 0, 0.3, 1)" });
  anim.onfinish = () => { img.remove(); done(); };
};

/* ---------- Toast ---------- */
LP.toastEl = function () {
  let el = document.getElementById("toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "toast";
    el.className = "toast";
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    document.body.appendChild(el);
  }
  return el;
};
LP.toast = function (html) {
  const el = LP.toastEl();
  el.innerHTML = html;
  el.classList.add("is-visible");
  clearTimeout(LP._toastTimer);
  LP._toastTimer = setTimeout(LP.hideToast, LP.config.effects.toastDuration);
};
LP.hideToast = () => LP.toastEl().classList.remove("is-visible");

/* ---------- Copy text (used by checkout and contact) ---------- */
LP.copyText = async function (text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (e) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
    ta.remove();
    return ok;
  }
};

/* ---------- Dialog helpers ---------- */
LP.openDialog = el => {
  LP.swipeToClose(el);
  if (typeof el.showModal === "function") el.showModal(); else el.setAttribute("open", "");
  // Focus the dialog itself, not its close button: Tab then moves to the first control
  if (!el.hasAttribute("tabindex")) el.tabIndex = -1;
  el.focus();
};
LP.closeDialog = el => { if (typeof el.close === "function") el.close(); else el.removeAttribute("open"); };

/* ---------- Swipe a sheet closed (touch screens) ----------
   Sheets say in CSS which way they slide out (--sheet-x / --sheet-y). Dragging that way follows
   the finger; past LP.config.effects.swipeClose of the sheet, or with a quick flick, it closes
   (like Escape, so pages hear "cancel"), otherwise it springs back. Sliders, fields and sideways
   scrollers keep their own drags, and a sheet that slides down only follows once its content is
   scrolled to the top. */
LP.swipeToClose = function (sheet) {
  if (sheet._swipe) return;
  sheet._swipe = true;
  const fx = LP.config.effects;
  let drag = null;

  // Is something between the finger and the sheet already using this direction?
  const busy = (el, axis) => {
    for (; el && el !== sheet; el = el.parentElement) {
      const cs = getComputedStyle(el);
      if (axis === "x" && /auto|scroll/.test(cs.overflowX) && el.scrollWidth > el.clientWidth) return true;
      if (axis === "y" && /auto|scroll/.test(cs.overflowY) && el.scrollTop > 0) return true;
    }
    return false;
  };
  const move = px => {
    sheet.style.transform = drag.axis === "x" ? "translateX(" + px + "px)" : "translateY(" + px + "px)";
  };

  sheet.addEventListener("touchstart", e => {
    drag = null;
    if (e.touches.length !== 1 || e.target.closest("input, select, textarea")) return;
    const cs = getComputedStyle(sheet);
    const x = parseFloat(cs.getPropertyValue("--sheet-x")) || 0;
    const y = parseFloat(cs.getPropertyValue("--sheet-y")) || 0;
    if (!x && !y) return;
    const axis = x ? "x" : "y";
    if (busy(e.target, axis)) return;
    const t = e.touches[0];
    drag = { axis, dir: x || y, x: t.clientX, y: t.clientY, at: e.timeStamp, on: false, offset: 0, speed: 0 };
  }, { passive: true });

  sheet.addEventListener("touchmove", e => {
    if (!drag) return;
    const t = e.touches[0];
    const dx = t.clientX - drag.x;
    const dy = t.clientY - drag.y;
    const along = (drag.axis === "x" ? dx : dy) * drag.dir;
    const across = Math.abs(drag.axis === "x" ? dy : dx);
    if (!drag.on) {
      if (Math.hypot(dx, dy) < fx.swipeStart) return;
      // Scrolling, or pulling the other way: leave it to the page
      if (along <= across || !e.cancelable) { drag = null; return; }
      drag.on = true;
      sheet.style.transition = "none";
    }
    e.preventDefault();
    const offset = Math.max(0, along);
    drag.speed = (offset - drag.offset) / Math.max(1, e.timeStamp - drag.at);
    drag.offset = offset;
    drag.at = e.timeStamp;
    move(offset * drag.dir);
  }, { passive: false });

  const end = () => {
    const d = drag;
    drag = null;
    if (!d || !d.on) return;
    const size = d.axis === "x" ? sheet.offsetWidth : sheet.offsetHeight;
    const close = d.offset > size * fx.swipeClose || d.speed > fx.swipeFlick;
    // Hand back to the CSS transition: it carries on from where the finger let go
    sheet.style.transition = "";
    sheet.style.transform = "";
    if (close && sheet.dispatchEvent(new Event("cancel", { cancelable: true }))) LP.closeDialog(sheet);
  };
  sheet.addEventListener("touchend", end);
  sheet.addEventListener("touchcancel", () => { if (drag) drag.offset = drag.speed = 0; end(); });
};

/* ---------- First-visit language popup ---------- */
LP.langPicker = function () {
  if (LP.langChosen || LP.page.noLangPicker || document.getElementById("lang-picker")) return;
  const ar = LP.strings.ar;
  const en = LP.strings.en;
  const dlg = document.createElement("dialog");
  dlg.id = "lang-picker";
  dlg.className = "lang-pick";
  dlg.setAttribute("aria-labelledby", "lang-pick-title");
  dlg.innerHTML =
    '<div class="lang-pick__logo"><img src="' + LP.config.brandImagePath + LP.config.logo + '" alt="' + LP.config.brand + " " + LP.t("tagline") + '" width="500" height="500"></div>' +
    '<div class="lang-pick__body">' +
      '<h2 class="lang-pick__title" id="lang-pick-title">' +
        '<span lang="ar" dir="rtl">' + ar.langPickTitle + "</span>" +
        '<span lang="en" dir="ltr">' + en.langPickTitle + "</span>" +
      "</h2>" +
      '<div class="lang-pick__options">' +
        '<button class="btn btn--primary" type="button" data-pick-lang="ar" lang="ar" dir="rtl">' + ar.langPickArabic + "</button>" +
        '<button class="btn btn--secondary" type="button" data-pick-lang="en" lang="en" dir="ltr">' + en.langPickEnglish + "</button>" +
      "</div>" +
    "</div>";
  document.body.appendChild(dlg);

  const choose = lang => {
    LP.closeDialog(dlg);
    dlg.remove();
    if (lang === LP.lang) {
      LP.langChosen = true;
      LP.storage.set(LP.config.storage.lang, lang);
    } else {
      LP.setLang(lang);
    }
  };
  dlg.addEventListener("click", e => {
    const btn = e.target.closest("[data-pick-lang]");
    if (btn) choose(btn.dataset.pickLang);
  });
  // Escape keeps the current language (Arabic by default)
  dlg.addEventListener("cancel", e => { e.preventDefault(); choose(LP.lang); });
  LP.openDialog(dlg);
};

/* ---------- Header on scroll ----------
   is-scrolled once the page has moved: the glass bar gets a little more solid. */
LP.headerScroll = function () {
  const head = document.getElementById("site-header");
  LP._headUpdate = () => head.classList.toggle("is-scrolled", window.scrollY > 8);
  if (!LP._headBound) {
    LP._headBound = true;
    window.addEventListener("scroll", () => LP._headUpdate(), { passive: true });
  }
  LP._headUpdate();
};

/* ---------- Page to page ----------
   With cross-page view transitions on (effects.css), the tapped card's photo carries the
   "product-photo" name, so it grows into the product page's first photo. Arriving from a
   product page, that piece's card (when it's on screen) takes the name so the photo shrinks back into it. */
LP.markPhoto = function (img) {
  document.querySelectorAll(".card__img").forEach(i => { i.style.viewTransitionName = ""; });
  if (img) img.style.viewTransitionName = "product-photo";
};
// The photo showing on a card (the second one while hovered)
const cardPhoto = card => {
  const track = card.querySelector(".card__track");
  if (track) return track.querySelectorAll(".card__img")[trackIndex(track)];
  return [...card.querySelectorAll(".card__img")].reverse().find(i => !i.hidden && Number(getComputedStyle(i).opacity) > 0.5);
};

document.addEventListener("click", e => {
  const link = e.target.closest(".card a[href^='product.html']");
  if (link && !e.metaKey && !e.ctrlKey && !e.shiftKey) LP.markPhoto(cardPhoto(link.closest(".card")));
});
window.addEventListener("pagereveal", e => {
  if (!e.viewTransition) return;
  // The browser may skip a transition (e.g. a slow page); that's fine, so don't report it as an error
  [e.viewTransition.ready, e.viewTransition.finished, e.viewTransition.updateCallbackDone].forEach(pr => pr && pr.catch(() => {}));
  const from = window.navigation && navigation.activation && navigation.activation.from;
  const id = from && /product\.html/.test(from.url) ? new URL(from.url).searchParams.get("id") : "";
  const card = id && document.querySelector('.card[data-id="' + CSS.escape(id) + '"]');
  const r = card && card.getBoundingClientRect();
  LP.markPhoto(r && r.bottom > 0 && r.top < innerHeight ? cardPhoto(card) : null);
});

/* ---------- Open the next page instantly ----------
   Chrome builds a page in the background once a link to it is hovered or pressed, so the tap
   shows it straight away. Not for links that open the bag drawer, jump within a page, focus the
   search box, open the admin or leave the site. */
if (HTMLScriptElement.supports && HTMLScriptElement.supports("speculationrules")) {
  const rules = document.createElement("script");
  rules.type = "speculationrules";
  rules.textContent = JSON.stringify({
    prerender: [{
      where: { and: [
        { selector_matches: "a[href*='.html']" },
        { not: { selector_matches: "[target], [download], [data-open-bag], [href*='#'], [href*='focus='], [href*='admin']" } }
      ] },
      eagerness: "moderate"
    }]
  });
  document.head.appendChild(rules);
}
// A page built ahead of the tap may be behind (language or bag changed since): refresh it as it appears
document.addEventListener("prerenderingchange", async () => {
  LP.lang = LP.storage.get(LP.config.storage.lang, LP.config.defaultLang);
  LP.langChosen = LP.storage.get(LP.config.storage.lang, null) !== null;
  const picker = document.getElementById("lang-picker");
  if (picker && LP.langChosen) { LP.closeDialog(picker); picker.remove(); }
  await LP.boot();
  LP.renderAll();
});

/* ---------- Boot ----------
   Every page first loads the products, settings and brands (one call, LP.api.getStore), then draws.
   Nothing reads them before that. */
LP.boot = () => LP.api.getStore().then(LP.applyStore);
LP.renderAll = function () {
  LP.applyStaticText();
  // The admin panel has its own layout: no store header, footer or language popup
  if (LP.page.standalone) { LP.page.render(); return; }
  LP.renderShell();
  // Pages index under their own address (the home page as the folder); product and shop set theirs
  LP.setCanonical(location.pathname.replace(/index\.html$/, ""));
  LP.headerScroll();
  LP.page.render();
  if (LP.effects) LP.effects.init();
  LP.langPicker();
};

document.addEventListener("click", e => {
  const add = e.target.closest("[data-card-add]");
  if (add) {
    LP.bag.add(add.dataset.cardAdd, 1, add.dataset.option || "");
    const img = add.closest(".card").querySelector(".card__img");
    LP.flyToBag(img.currentSrc || img.src, img.getBoundingClientRect(), LP.cart && LP.cart.open);
    return;
  }
  if (e.target.closest("[data-lang-toggle]")) {
    LP.setLang(LP.lang === "ar" ? "en" : "ar");
    return;
  }
  if (e.target.closest("[data-open-menu]")) {
    LP.openDialog(document.getElementById("menu-drawer"));
    return;
  }
  const drawer = document.getElementById("menu-drawer");
  if (drawer && (e.target.closest("[data-close-menu]") || e.target === drawer)) {
    LP.closeDialog(drawer);
    return;
  }
});

document.addEventListener("lp:lang", LP.renderAll);
document.addEventListener("lp:bag", () => LP.updateBagCount(false));
document.addEventListener("DOMContentLoaded", () => LP.boot().then(LP.renderAll));
