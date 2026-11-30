/* =========================================================
   Admin panel (DEMO): home counters, orders (including manual orders
   from DMs), products with stock per option (shade, colour, size, scent), sets,
   banned numbers, delivery fees and settings.
   Talks only to LP.api.admin (js/api.js), so it keeps working
   when the demo storage is swapped for a real backend.
   ========================================================= */
(function () {
  const A = LP.api.admin;
  const STEPS = LP.config.orderSteps;
  const STATUSES = LP.config.orderStatuses;
  const TABS = ["home", "orders", "products", "banned", "settings"];
  const PAGE = LP.config.adminPageSize;

  const state = {
    tab: TABS.includes(location.hash.slice(1)) ? location.hash.slice(1) : "home",
    // Orders list
    status: "all", source: "", from: "", to: "", preorder: false, depositDue: false, q: "", orderPage: 1,
    // Products list
    productQ: "", productCat: "", productBrand: "", productShow: "", productSort: "newest", productPage: 1,
    sheet: null,         // { type: "order", number } | { type: "orderForm", number | null } | { type: "product", id | null }
    draft: null,         // product being edited
    orderDraft: null,    // order being created or edited
    pick: "",            // search text in a product picker (order lines, set pieces)
    pickResults: [],     // the products it found
    confirm: "",         // two-step buttons: which one is armed
    openOptions: new Set(), // products whose options are opened in the list
    counting: new Set(),    // "productId|optionId" set to "counted" in the list, waiting for the number
    dirty: false,          // the open sheet has changes that aren't saved
    settingsDirty: false,  // the settings form has changes that aren't saved
    banReason: "",         // the reason typed on an order, kept while "Ban" asks twice
    errors: {}
  };
  // Only what's on screen is loaded: the counters, the current page of the open list, the open order
  let summary = null;     // order counts, deposits due, products with no price, latest orders (A.summary)
  let orders = { items: [], total: 0, page: 1, pages: 1, counts: {} };          // the orders list's page
  let products = { items: [], total: 0, page: 1, pages: 1, brands: [] };        // the products list's page
  let sheetOrder = null;  // the order open in the sheet
  const productCache = new Map();   // products already loaded, for the sheets (order lines, set pieces)
  let banned = [];
  let settings = null;
  let bound = false;
  let confirmTimer = 0;

  const t = (k, v) => LP.t(k, v);
  const esc = LP.esc;
  const sheet = () => document.getElementById("admin-sheet");
  const product = id => productCache.get(id);
  const depositDue = LP.depositDue;
  const isBanned = phone => banned.some(b => b.phone === phone);

  // Products loaded go in the cache the sheets read from
  function keep(list) {
    list.forEach(p => productCache.set(p.id, p));
    LP.products = Array.from(productCache.values());
    return list;
  }
  // Loads the products with these ids that aren't loaded yet
  async function need(ids) {
    const missing = ids.filter(id => !productCache.has(id));
    if (missing.length) keep(await A.getProducts(missing));
  }

  const orderQuery = () => ({ status: state.status === "all" ? "" : state.status, source: state.source, preorder: state.preorder,
    depositDue: state.depositDue, from: state.from, to: state.to, q: state.q, page: state.orderPage, pageSize: PAGE });
  const productQuery = () => ({ q: state.productQ, category: state.productCat, brand: state.productBrand, show: state.productShow,
    sort: state.productSort, page: state.productPage, pageSize: PAGE });

  let loadedAt = 0;
  async function load() {
    let brands;
    [summary, banned, settings, brands] = await Promise.all([A.summary(), A.listBanned(), A.getSettings(), A.listBrands()]);
    LP.brands = brands.names;
    LP.brandAliases = brands.aliases;
    if (state.tab === "orders") {
      orders = await A.listOrders(orderQuery());
      state.orderPage = orders.page;
    }
    if (state.tab === "products") {
      products = await A.listProducts(productQuery());
      state.productPage = products.page;
      keep(products.items);
    }
    if (state.sheet && state.sheet.type === "order") sheetOrder = await A.getOrder(state.sheet.number).catch(() => null);
    loadedAt = Date.now();
  }

  /* ---------- Small pieces ---------- */
  const statusTag = s => '<span class="status status--' + s + '">' + LP.statusLabel(s) + "</span>";
  const tag = (label, mod) => '<span class="admin-tag' + (mod ? " admin-tag--" + mod : "") + '">' + label + "</span>";
  const errorHtml = k => '<p class="field__error" role="alert">' + (state.errors[k] || "") + "</p>";
  const fieldHtml = (id, label, control, hint) => '<div class="field"><label class="field__label" for="' + id + '">' + label + "</label>" + control +
    (hint ? '<p class="field__hint">' + hint + "</p>" : "") + errorHtml(id) + "</div>";
  const input = (id, value, attrs) => '<input class="input" id="' + id + '" value="' + esc(value === undefined || value === null ? "" : value) + '" ' + (attrs || "") + ">";
  const select = (id, values, labelFn, current, attrs) => '<select class="select" id="' + id + '" ' + (attrs || "") + ">" +
    values.map(v => '<option value="' + esc(v) + '"' + (String(current) === String(v) ? " selected" : "") + ">" + labelFn(v) + "</option>").join("") + "</select>";
  const sw = (attrs, checked, label, hint, mod) => '<label class="switch' + (hint ? " switch--wide" : "") + (mod ? " switch--" + mod : "") + '"><input type="checkbox" ' + attrs + (checked ? " checked" : "") + '><span class="switch__track" aria-hidden="true"></span>' +
    (hint ? "<span><strong>" + label + "</strong><small>" + hint + "</small></span>" : "<span>" + label + "</span>") + "</label>";
  const sheetHead = (title, extra) => '<div class="admin-sheet__head"><div><h2 class="h3">' + title + "</h2>" + (extra || "") + "</div>" +
    '<button class="icon-btn" type="button" data-close-sheet aria-label="' + t("close") + '">' + LP.icons.close + "</button></div>";
  // A number box with its unit after it (JOD, %, weeks)
  const unitInput = (control, unit) => '<span class="admin-fee__input">' + control + "<span>" + unit + "</span></span>";
  const armedLabel = (key, idle, armed) => t(state.confirm === key ? armed : idle);
  const fee = v => (v === null || v === undefined ? "" : v);
  // A brand or shade name inside a line of mixed Arabic and English keeps its own direction
  const bdi = s => "<bdi>" + esc(s) + "</bdi>";

  /* ---------- Login ---------- */
  function loginHtml() {
    return '<main class="admin-login">' +
      '<form class="admin-login__card" id="login-form" novalidate>' +
        LP.wordmark("p") +
        '<h1 class="h3">' + t("adminLoginTitle") + "</h1>" +
        '<div class="field"><label class="field__label" for="a-code">' + t("adminPasscode") + "</label>" +
          '<input class="input" id="a-code" type="password" autocomplete="current-password" required dir="ltr">' +
          '<p class="field__error" id="a-code-error" role="alert"></p></div>' +
        '<button class="btn btn--primary btn--block" type="submit">' + t("adminLogin") + "</button>" +
        '<p class="admin-demo">' + t("adminDemoNote", { code: LP.config.adminDemoPasscode }) + "</p>" +
        '<button class="lang-btn" type="button" data-lang-toggle aria-label="' + t("langToggleLabel") + '">' + t("langToggle") + "</button>" +
      "</form>" +
    "</main>";
  }

  /* ---------- Shell ---------- */
  function shellHtml(content) {
    const count = (n, mod) => (n ? '<span class="admin-tab__count' + (mod ? " admin-tab__count--" + mod : "") + '">' + n + "</span>" : "");
    const newCount = summary.counts.new;
    const held = summary.counts.held;
    const tab = (id, label, extra) =>
      '<button class="admin-tab" type="button" role="tab" data-tab="' + id + '" aria-selected="' + (state.tab === id) + '">' + label + (extra || "") + "</button>";
    return '<header class="admin-bar"><div class="container admin-bar__inner">' +
        '<a class="wordmark" href="admin.html"><img class="wordmark__logo" src="' + LP.config.brandImagePath + LP.config.logo + '" alt="" width="500" height="500"><span class="wordmark__text">' + LP.config.brand + "<small>" + t("adminTitle") + "</small></span></a>" +
        '<div class="admin-bar__end">' +
          '<a class="icon-btn" href="index.html" target="_blank" rel="noopener" aria-label="' + t("adminViewStore") + '" title="' + t("adminViewStore") + '">' + LP.icons.home + "</a>" +
          '<button class="lang-btn" type="button" data-lang-toggle aria-label="' + t("langToggleLabel") + '">' + t("langToggle") + "</button>" +
          '<button class="icon-btn" type="button" data-logout aria-label="' + t("adminLogout") + '" title="' + t("adminLogout") + '">' + LP.icons.logout + "</button>" +
        "</div>" +
        '<nav class="admin-tabs" role="tablist" aria-label="' + t("adminTitle") + '">' +
          tab("home", t("adminHome")) +
          tab("orders", t("adminOrders"), count(newCount) + count(held, "held")) +
          tab("products", t("adminProducts")) +
          tab("banned", t("adminBanned")) +
          tab("settings", t("adminSettings")) +
        "</nav>" +
      "</div></header>" +
      '<main class="container admin-main" id="main">' + content + "</main>";
  }

  /* ---------- Home: what's waiting for her ---------- */
  function orderRow(o) {
    const c = o.customer;
    const qty = o.items.reduce((n, i) => n + i.qty, 0);
    const tags = (o.status === "held" || o.banned ? tag(t("adminBannedNumber"), "danger") : "") +
      (o.preorder ? tag(t("badgePreorder"), "preorder") : "") +
      (depositDue(o) ? tag(t("adminDepositDueTag"), "preorder") : "") +
      (o.source === "manual" ? tag(t("adminManual"), "muted") : "");
    return '<li><button class="order-line" type="button" data-open-order="' + o.number + '">' +
      '<span class="order-line__id"><strong>#' + o.number + "</strong><small>" + LP.formatDate(o.createdAt) + "</small></span>" +
      '<span class="order-line__who"><strong>' + esc(c.name) + '</strong><small dir="ltr">' + esc(c.phone) + "</small></span>" +
      '<span class="order-line__city">' + LP.label("cities", c.city) + "</span>" +
      '<span class="order-line__qty">' + LP.piecesLabel(qty) + "</span>" +
      '<span class="order-line__total">' + LP.totalText(o.total, o.tbd) + "</span>" +
      '<span class="order-line__status">' + statusTag(o.status) + tags + "</span>" +
    "</button></li>";
  }

  const orderHeadHtml = () => '<div class="order-head" aria-hidden="true"><span>' + t("orderNumber") + "</span><span>" + t("adminCustomer") + "</span><span>" + t("city") + "</span><span>" + t("adminItems") + "</span><span>" + t("total") + "</span><span>" + t("adminStatus") + "</span></div>";

  function homeHtml() {
    const counter = (label, value, attrs, mod) => '<button class="dash-todo' + (mod && value ? " dash-todo--" + mod : "") + '" type="button" ' + attrs + '><span class="dash-todo__value">' + value + '</span><span class="dash-todo__label">' + label + "</span></button>";
    const recent = summary.recent;
    return '<h1 class="sr-only">' + t("adminHome") + "</h1>" +
      '<div class="dash-todos">' +
        counter(t("adminNewOrders"), summary.counts.new, 'data-goto="status:new"') +
        counter(t("adminHeldOrders"), summary.counts.held, 'data-goto="status:held"', "danger") +
        counter(t("adminDepositsDue", { amount: LP.formatPrice(summary.depositsDue.amount) }), summary.depositsDue.count, 'data-goto="deposit"') +
        counter(t("adminNoPriceCount"), summary.noPrice, 'data-goto="noprice"') +
      "</div>" +
      '<section class="admin-card"><div class="admin-card__head"><h2 class="h3">' + t("adminLatestOrders") + "</h2>" +
        '<button class="btn btn--primary" type="button" data-new-order>' + LP.icons.plus + "<span>" + t("adminNewOrder") + "</span></button></div>" +
        (recent.length ? orderHeadHtml() + '<ul class="order-lines">' + recent.map(orderRow).join("") + "</ul>"
          : '<p class="text-secondary">' + t("adminNoOrdersText") + "</p>") +
      "</section>";
  }

  /* ---------- Orders ---------- */
  function ordersHtml() {
    const chips = [["all", t("any"), orders.counts.all]].concat(STATUSES.map(s => [s, LP.statusLabel(s), orders.counts[s]]))
      .map(([v, label, n]) => '<button class="chip chip--small" type="button" data-filter="' + v + '" aria-pressed="' + (state.status === v) + '">' + label + ' <span class="admin-chip-count">' + n + "</span></button>").join("");
    const list = orders.items;
    return '<h1 class="sr-only">' + t("adminOrders") + "</h1>" +
      '<div class="admin-toolbar">' +
        '<input class="input admin-search" type="search" id="order-search" placeholder="' + t("adminSearchOrders") + '" aria-label="' + t("adminSearchOrders") + '" value="' + esc(state.q) + '">' +
        '<button class="btn btn--primary" type="button" data-new-order>' + LP.icons.plus + "<span>" + t("adminNewOrder") + "</span></button>" +
      "</div>" +
      '<div class="chips admin-chips" role="group" aria-label="' + t("adminStatus") + '">' + chips + "</div>" +
      '<div class="admin-toolbar admin-toolbar--filters">' +
        select("order-source", ["", "website", "manual"], v => t("adminSource") + ": " + (v ? t(v === "website" ? "adminWebsite" : "adminManual") : t("any")), state.source, 'aria-label="' + t("adminSource") + '"') +
        '<div class="admin-dates">' +
          '<label class="admin-quick"><span>' + t("adminFrom") + '</span><input class="input" type="date" id="order-from" value="' + state.from + '"></label>' +
          '<label class="admin-quick"><span>' + t("adminTo") + '</span><input class="input" type="date" id="order-to" value="' + state.to + '"></label>' +
        "</div>" +
        '<label class="admin-check"><input type="checkbox" id="order-preorder"' + (state.preorder ? " checked" : "") + "><span>" + t("adminHasPreorder") + "</span></label>" +
        '<label class="admin-check"><input type="checkbox" id="order-deposit"' + (state.depositDue ? " checked" : "") + "><span>" + t("adminDepositDueTag") + "</span></label>" +
      "</div>" +
      (list.length
        ? orderHeadHtml() + '<ul class="order-lines">' + list.map(orderRow).join("") + "</ul>" + pagerHtml("data-order-page", orders)
        : '<div class="empty">' + LP.icons.receipt + '<p class="h3">' + t("adminNoOrders") + '</p><p class="text-secondary">' + t("adminNoOrdersText") + "</p></div>");
  }

  function orderSheetHtml(o) {
    const c = o.customer;
    const idx = STEPS.indexOf(o.status);
    const next = idx >= 0 && idx < STEPS.length - 1 ? STEPS[idx + 1] : "";
    const closed = o.status === "cancelled";
    const wa = "https://wa.me/962" + c.phone.replace(/^0/, "");
    const row = (label, value, cls) => '<div class="order-row' + (cls ? " " + cls : "") + '"><span>' + label + "</span><span>" + value + "</span></div>";
    const items = o.items.map(i =>
      '<li class="order-item"><img src="' + LP.thumb(LP.orderItemImage(i)) + '" alt="" width="400" height="400" loading="lazy">' +
        '<div class="order-item__body"><p class="order-item__name">' + LP.nameHtml(i.name[LP.lang] || i.name.ar) + "</p>" +
        '<p class="order-item__meta">' + LP.itemMeta(i) + " · " + t("qtyShort", { n: i.qty }) + " × " + LP.linePrice(i.price, 1) + "</p></div>" +
        '<strong class="order-item__price">' + LP.linePrice(i.price, i.qty) + "</strong></li>").join("");
    const history = o.history.slice().reverse().map(h => "<li>" + statusTag(h.status) + "<time>" + LP.formatDate(h.at) + "</time></li>").join("");
    const banNow = isBanned(c.phone);
    const statusChoices = STATUSES.filter(s => s !== "held" || o.status === "held");

    return sheetHead(t("orderTitle", { n: o.number }), statusTag(o.status) + (o.source === "manual" ? tag(t("adminManual"), "muted") : "")) +
      '<div class="admin-sheet__body">' +
        (o.status === "held" ? '<div class="notice notice--danger">' + LP.icons.info + "<div><strong>" + t("adminHeldTitle") + "</strong><p>" + t("adminHeldText") + "</p>" +
          '<div class="admin-actions"><button class="btn btn--primary" type="button" data-set-status="new">' + t("adminRelease") + "</button></div></div></div>" : "") +
        '<section class="admin-block admin-status">' +
          (next && !closed ? '<button class="btn btn--primary btn--block" type="button" data-set-status="' + next + '">' + t("adminMoveTo", { s: LP.statusLabel(next) }) + "</button>" : "") +
          '<button class="btn btn--secondary btn--block" type="button" data-edit-order="' + o.number + '">' + t("adminEditOrder", { n: o.number }) + "</button>" +
          (!closed ? fieldHtml("status-select", t("adminSetStatus"), select("status-select", statusChoices, LP.statusLabel, o.status, "data-status-select")) : '<p class="text-secondary">' + t("adminCancelledText") + "</p>") +
          (!closed ? '<button class="btn btn--danger btn--block" type="button" data-cancel-order="' + o.number + '">' + armedLabel("cancel-" + o.number, "adminCancelOrder", "adminConfirmCancel") + "</button>" : "") +
        "</section>" +
        '<section class="admin-block"><h3 class="admin-block__title">' + t("adminCustomer") + "</h3>" +
          '<div class="order-rows">' +
            row(t("name"), esc(c.name)) +
            row(t("phone"), '<span dir="ltr">' + esc(c.phone) + "</span>" + (banNow ? " " + tag(t("adminBannedNumber"), "danger") : "")) +
            row(t("city"), LP.label("cities", c.city) + " · " + esc(c.area || "")) +
            row(t("address"), esc(c.address)) +
            row(t("inspection"), t(c.inspection ? "yes" : "no")) +
            (c.notes ? row(t("notes"), esc(c.notes)) : "") +
          "</div>" +
          '<div class="admin-contact">' +
            '<a class="btn btn--secondary" href="tel:' + esc(c.phone) + '">' + LP.icons.phone + "<span>" + t("adminCall") + "</span></a>" +
            '<a class="btn btn--secondary" href="' + wa + '" target="_blank" rel="noopener">' + LP.icons.whatsapp + "<span>" + t("adminWhatsapp") + "</span></a>" +
          "</div>" +
          (banNow
            ? '<button class="link" type="button" data-unban="' + esc(c.phone) + '">' + t("adminUnban") + "</button>"
            : '<div class="admin-inline"><input class="input" id="ban-reason" placeholder="' + t("adminBanReason") + '" maxlength="200" aria-label="' + t("adminBanReason") + '" value="' + esc(state.banReason) + '">' +
                '<button class="btn btn--danger" type="button" data-ban="' + esc(c.phone) + '">' + armedLabel("ban-" + c.phone, "adminBanThis", "adminConfirmBan") + "</button></div>") +
        "</section>" +
        '<section class="admin-block"><h3 class="admin-block__title">' + t("adminItems") + "</h3>" +
          '<ul class="order-items">' + items + "</ul>" +
          '<div class="order-rows">' +
            row(t("subtotal"), LP.totalText(o.subtotal, o.tbd)) +
            row(t("delivery"), LP.feeText(o.deliveryFee)) +
            row(t("total"), LP.totalText(o.total, o.tbd), "order-row--total") +
            (o.depositRequired > 0 ? row(t("adminDepositRequired"), LP.formatPrice(o.depositRequired)) : "") +
            row(t("depositPaid"), LP.formatPrice(o.depositPaid)) +
            row(t("balanceDue"), LP.totalText(o.balance, o.tbd), "order-row--strong") +
          "</div>" +
          '<div class="admin-inline"><label class="sr-only" for="deposit-paid">' + t("depositPaid") + "</label>" +
            '<input class="input" id="deposit-paid" type="number" inputmode="decimal" min="0" step="0.5" dir="ltr" value="' + o.depositPaid + '">' +
            '<button class="btn btn--secondary" type="button" data-save-deposit="' + o.number + '">' + t("adminSaveDeposit") + "</button></div>" +
        "</section>" +
        '<section class="admin-block"><h3 class="admin-block__title">' + t("adminNote") + "</h3>" +
          '<textarea class="textarea" id="order-note" aria-label="' + t("adminNote") + '">' + esc(o.adminNote || "") + "</textarea>" +
          '<p class="field__hint">' + t("adminNoteHint") + "</p>" +
          '<button class="btn btn--secondary" type="button" data-save-note="' + o.number + '">' + t("adminSaveNote") + "</button>" +
        "</section>" +
        '<section class="admin-block"><h3 class="admin-block__title">' + t("adminHistory") + "</h3>" +
          '<ol class="admin-history">' + history + "</ol>" +
          '<div class="admin-actions">' +
            '<a class="link" href="order.html?t=' + encodeURIComponent(o.token) + '" target="_blank" rel="noopener">' + t("adminReceipt") + LP.icons.arrow + "</a>" +
            '<button class="link" type="button" data-copy-receipt="' + esc(o.token) + '">' + t("copyLink") + "</button>" +
          "</div>" +
        "</section>" +
        '<button class="btn btn--danger" type="button" data-delete-order="' + o.number + '">' + armedLabel("delete-order-" + o.number, "adminDeleteOrder", "adminConfirmDelete") + "</button>" +
      "</div>";
  }

  /* ---------- Order form: a manual order from a DM, or changes to an order ---------- */
  function blankOrder() {
    return { number: null, customer: { name: "", phone: "", city: "amman", area: "", address: "", notes: "", inspection: false },
      items: [], deliveryFee: fee(LP.cityFee(settings.deliveryFees, "amman")), depositPaid: 0, feeTouched: false };
  }
  function orderToDraft(o) {
    return { number: o.number, customer: Object.assign({}, o.customer), items: o.items.map(l => ({ id: l.id, option: l.option || "", qty: l.qty })),
      deliveryFee: fee(o.deliveryFee), depositPaid: o.depositPaid, feeTouched: true };
  }

  // A product picker: the products its search found (state.pickResults, loaded as she types)
  function pickerHtml(addAttr) {
    const results = state.pickResults;
    return '<div class="admin-picker">' +
      '<input class="input" type="search" id="picker" placeholder="' + t("adminPickProduct") + '" aria-label="' + t("adminPickProduct") + '" value="' + esc(state.pick) + '" autocomplete="off">' +
      (results.length ? '<ul class="admin-picker__list">' + results.map(p =>
        '<li><button type="button" ' + addAttr + '="' + p.id + '"><img src="' + LP.thumb(LP.imagesFor(p)[0]) + '" alt="" width="400" height="400" loading="lazy">' +
          "<span><strong>" + LP.nameHtml(p.name[LP.lang]) + "</strong><small>" + bdi(LP.brandName(p.brand)) + " · " + LP.priceHtml(p) + "</small></span></button></li>").join("") + "</ul>"
        : state.pick.trim().length >= 2 ? '<p class="field__hint">' + t("noResults") + "</p>" : "") +
    "</div>";
  }

  function orderFormHtml() {
    const d = state.orderDraft;
    const c = d.customer;
    const cityOpts = LP.config.cities;
    const lines = d.items.map((l, i) => {
      const p = product(l.id);
      if (!p) return "";
      const a = LP.availability(p, l.option);
      return '<li class="admin-line">' +
        '<img src="' + LP.thumb(LP.lineImage(p, l)) + '" alt="" width="400" height="400">' +
        '<div class="admin-line__body"><strong>' + LP.nameHtml(p.name[LP.lang]) + "</strong>" +
          "<small>" + bdi(LP.brandName(p.brand)) + " · " + LP.priceHtml(LP.priceFor(p, l.option)) + " · " + stateText(a.state) + "</small>" +
          (LP.hasChoices(p) ? optionSelect(p, "line-option-" + i, l.option, 'data-line-option="' + i + '"', "adminPickOption") : "") +
        "</div>" +
        '<input class="input admin-line__qty" type="number" min="1" max="' + LP.config.maxQty + '" value="' + l.qty + '" data-line-qty="' + i + '" aria-label="' + t("qtyLabel") + '" dir="ltr">' +
        '<button class="icon-btn" type="button" data-line-remove="' + i + '" aria-label="' + t("remove") + '">' + LP.icons.close + "</button>" +
      "</li>";
    }).join("");
    const linePrice = l => (product(l.id) ? LP.priceFor(product(l.id), l.option) : null);
    const subtotal = d.items.reduce((n, l) => n + (linePrice(l) && LP.hasPrice(linePrice(l)) ? linePrice(l).price * l.qty : 0), 0);
    const tbd = d.items.some(l => linePrice(l) && !LP.hasPrice(linePrice(l)));
    const problems = (state.errors.problems || []).map(pr => {
      const p = product(pr.id);
      const o = p && LP.hasChoices(p) ? LP.optionOf(p, pr.option) : null;
      return "<li>" + (p ? LP.nameHtml(p.name[LP.lang]) : esc(pr.id)) + (o ? " · " + bdi(o.name) : "") + ": " +
        (pr.reason === "stock" ? t("onlyLeft", { n: pr.left }) : pr.reason === "soldOut" ? t("soldOut") : LP.tOpt(p, "adminPickOptionOrRemove")) + "</li>";
    }).join("");

    return sheetHead(d.number ? t("adminEditOrder", { n: d.number }) : t("adminNewOrder")) +
      '<form class="admin-sheet__body admin-form" id="order-form" novalidate>' +
        (d.number ? "" : '<p class="field__hint">' + t("adminManualHint") + "</p>") +
        '<section class="admin-block admin-form__grid">' +
          fieldHtml("o-name", t("name"), input("o-name", c.name, 'maxlength="60" required')) +
          fieldHtml("o-phone", t("phone"), input("o-phone", c.phone, 'type="tel" inputmode="tel" dir="ltr" required')) +
          fieldHtml("o-city", t("city"), select("o-city", cityOpts, v => LP.label("cities", v), c.city)) +
          fieldHtml("o-area", t("area"), input("o-area", c.area, 'maxlength="60" required')) +
          '<div class="admin-form__wide">' + fieldHtml("o-address", t("address"), input("o-address", c.address, 'maxlength="200" required')) + "</div>" +
          '<div class="admin-form__wide">' + fieldHtml("o-notes", t("notes"), '<textarea class="textarea" id="o-notes" maxlength="300">' + esc(c.notes) + "</textarea>") + "</div>" +
          '<label class="admin-check admin-form__wide"><input type="checkbox" id="o-inspection"' + (c.inspection ? " checked" : "") + "><span>" + t("inspection") + "</span></label>" +
        "</section>" +
        '<section class="admin-block"><h3 class="admin-block__title">' + t("adminItems") + "</h3>" +
          (lines ? '<ul class="admin-lines">' + lines + "</ul>" : '<p class="text-secondary">' + t("adminNoItems") + "</p>") +
          (problems ? '<ul class="admin-problems">' + problems + "</ul>" : "") + errorHtml("items") +
          pickerHtml("data-add-line") +
        "</section>" +
        '<section class="admin-block admin-form__grid">' +
          fieldHtml("o-fee", t("delivery"), input("o-fee", d.deliveryFee, 'type="number" inputmode="decimal" min="0" step="0.5" dir="ltr" placeholder="—"'), t("adminFeeHint")) +
          fieldHtml("o-deposit", t("depositPaid"), input("o-deposit", d.depositPaid, 'type="number" inputmode="decimal" min="0" step="0.5" dir="ltr"')) +
          '<div class="order-rows admin-form__wide"><div class="order-row"><span>' + t("subtotal") + "</span><span>" + LP.totalText(subtotal, tbd) + "</span></div></div>" +
        "</section>" +
        '<p class="field__error" role="alert">' + (state.errors.form || "") + "</p>" +
        '<div class="admin-form__actions">' +
          '<button class="btn btn--primary" type="submit">' + t(d.number ? "adminSave" : "adminCreateOrder") + "</button>" +
          '<button class="btn btn--secondary" type="button" data-close-sheet>' + t("adminCancel") + "</button>" +
        "</div>" +
      "</form>";
  }

  function readOrderForm() {
    const d = state.orderDraft;
    const val = id => document.getElementById(id).value;
    d.customer = { name: val("o-name"), phone: val("o-phone"), city: val("o-city"), area: val("o-area"), address: val("o-address"),
      notes: val("o-notes"), inspection: document.getElementById("o-inspection").checked };
    d.deliveryFee = val("o-fee");
    d.depositPaid = val("o-deposit");
    document.querySelectorAll("[data-line-qty]").forEach(el => { d.items[Number(el.dataset.lineQty)].qty = Math.max(1, Math.min(LP.config.maxQty, Number(el.value) || 1)); });
    document.querySelectorAll("[data-line-option]").forEach(el => { d.items[Number(el.dataset.lineOption)].option = el.value; });
  }

  async function saveOrderForm() {
    readOrderForm();
    const d = state.orderDraft;
    state.errors = {};
    if (!d.items.length) { state.errors.items = t("adminNoItems"); renderSheet(); return; }
    // Every product with options needs its option chosen before the order is saved
    const unchosen = d.items.filter(l => LP.hasChoices(product(l.id)) && !l.option);
    if (unchosen.length) { state.errors.problems = unchosen.map(l => ({ id: l.id, reason: "option" })); renderSheet(); return; }
    const data = { items: d.items, customer: d.customer, deliveryFee: d.deliveryFee, depositPaid: d.depositPaid, lang: LP.lang };
    try {
      const o = d.number ? await A.updateOrder(d.number, data) : await A.createOrder(data);
      state.sheet = { type: "order", number: o.number };
      state.orderDraft = null;
      state.pick = "";
      await refresh();
      LP.toast("<span>" + t("adminSaved") + "</span>");
    } catch (e) {
      if (e.code === "customer") {
        const map = { name: ["o-name", "errName"], phone: ["o-phone", "invalidPhone"], city: ["o-city", "errCity"], area: ["o-area", "errArea"], address: ["o-address", "errAddress"] };
        e.fields.forEach(f => { if (map[f]) state.errors[map[f][0]] = t(map[f][1]); });
      } else if (e.code === "items") state.errors.problems = e.problems;
      else state.errors.form = t(e.code === "storage-full" ? "adminStorageFull" : "adminSaveFailed");
      renderSheet();
    }
  }

  // Previous / next under a list; list: a page from the API ({ page, pages })
  function pagerHtml(attr, list) {
    if (list.pages < 2) return "";
    const btn = (to, key, off) => '<button class="btn btn--secondary" type="button" ' + attr + '="' + to + '"' + (off ? " disabled" : "") + ">" + t(key) + "</button>";
    return '<nav class="admin-pager" aria-label="' + t("adminPages") + '">' + btn(list.page - 1, "adminPrev", list.page === 1) +
      "<span>" + t("adminPageOf", { n: list.page, of: list.pages }) + "</span>" + btn(list.page + 1, "adminNext", list.page === list.pages) + "</nav>";
  }

  /* ---------- Products ---------- */
  // What customers see for an option (or a whole product): In stock, Pre-order or Sold out
  const stateText = s => (s === "soldout" ? t("soldOut") : LP.label("stock", s));
  const stockTag = s => tag(stateText(s), s === "soldout" ? "danger" : s === "preorder" ? "preorder" : "ready");

  // A product's stock in a few words, under its name in the list
  function stockSummary(p) {
    if (LP.hasChoices(p)) return LP.tOpt(p, "adminOptionStock", { n: p.options.filter(o => LP.unitAvailability(o).state === "ready").length, all: p.options.length });
    const o = p.options[0];
    return LP.stockMode(o) === "counted" ? t("adminPieces", { n: o.stock }) : t("adminAvail_" + LP.stockMode(o));
  }

  // An option's name, with its own price when it has one
  const optionTitle = o => bdi(o.name) + (Number(o.price) > 0 ? " · " + LP.formatPrice(o.price) : "");
  // An option's photo with its colour behind it; sizes have neither
  const optionSwatch = (p, o) => (LP.isSized(p) || (!o.color && !o.photo) ? "" : '<span class="shade-line__swatch" style="background:' + esc(o.color || "") + '">' +
    (o.photo ? '<img src="' + LP.thumb(LP.photoSrc(o.photo)) + '" alt="" width="400" height="400" loading="lazy">' : "") + "</span>");
  // A product's options to pick from (manual orders, set pieces), each with what customers see beside it
  const optionSelect = (p, id, current, attrs, emptyKey) => select(id, [""].concat(p.options.map(o => o.id)),
    v => (v ? esc(LP.optionOf(p, v).name) + " · " + stateText(LP.unitAvailability(LP.optionOf(p, v)).state) : LP.tOpt(p, emptyKey)), current,
    attrs + ' aria-label="' + LP.tOpt(p, "adminOptionName") + '"' + (current || emptyKey !== "adminPickOption" ? "" : ' aria-invalid="true"'));

  /* One option's stock: the same controls in the product list and the product form.
     Availability (in stock without counting / counted / pre-order / sold out); when counted, how many
     and whether it turns to pre-order once they run out. key: "productId|optionId" in the list, "f|row" in the form. */
  const STOCK_MODES = ["open", "counted", "preorder", "soldout"];
  function stockControls(key, o, mode, count, invalid, compact) {
    const k = esc(key);
    const label = text => "<span" + (compact ? ' class="sr-only"' : "") + ">" + text + "</span>";
    return '<div class="stock-controls">' +
      '<label class="admin-quick">' + label(t("adminAvailability")) + '<select class="select" data-stock-mode="' + k + '">' +
        STOCK_MODES.map(m => '<option value="' + m + '"' + (m === mode ? " selected" : "") + ">" + t("adminAvail_" + m) + "</option>").join("") + "</select></label>" +
      (mode === "counted"
        ? '<label class="admin-quick">' + label(t("adminCount")) + '<input class="input" type="number" inputmode="numeric" min="0" step="1" dir="ltr" data-stock-count="' + k + '" value="' + esc(count) + '"' + (invalid ? ' aria-invalid="true"' : "") + "></label>" +
          sw('data-stock-pre="' + k + '"', o.preorder, t("adminAllowPreorder"))
        : "") +
    "</div>";
  }

  // A product's options opened under its line in the list: stock for each one (the name opens the product)
  function optionLinesHtml(p) {
    return '<ul class="shade-lines" id="options-' + p.id + '">' + p.options.map(o => {
      const key = p.id + "|" + o.id;
      const counting = state.counting.has(key);
      const mode = counting ? "counted" : LP.stockMode(o);
      return '<li class="shade-line">' +
        '<button class="shade-line__open" type="button" data-edit-product="' + p.id + '">' + optionSwatch(p, o) +
          '<span class="shade-line__name"><strong>' + optionTitle(o) + "</strong>" + (mode === "counted" ? stockTag(LP.unitAvailability(o).state) : "") + "</span></button>" +
        stockControls(key, o, mode, counting ? "" : o.stock, false, true) +
      "</li>";
    }).join("") + "</ul>";
  }

  function productsHtml() {
    const cats = Object.keys(LP.labels.categories);
    const brands = products.brands.slice().sort((a, b) => LP.brandName(a).localeCompare(LP.brandName(b)));
    const visible = products.items;
    const shows = ["", "ready", "preorder", "soldout", "noprice", "hidden"];
    const showLabel = v => t("adminShow") + ": " + (v === "" ? t("any") : v === "noprice" ? t("adminNoPrice") : v === "hidden" ? t("adminHidden") : v === "soldout" ? t("soldOut") : LP.label("stock", v));
    const rows = visible.map(p => {
      const state1 = LP.stockFor(p);
      const choices = LP.hasChoices(p);
      const open = choices && state.openOptions.has(p.id);
      const listed = !choices && !state.counting.has(p.id + "|default") && LP.stockMode(p.options[0]) !== "counted";
      const tags = (listed ? "" : state1 === "preorder" ? tag(t("badgePreorder"), "preorder") : state1 === "soldout" ? tag(t("soldOut"), "danger") : "") +
        (p.includes && p.includes.length ? tag(t("badgeSet")) : "") +
        (LP.hasPrice(p) ? "" : tag(t("adminNoPrice"), "muted")) +
        (p.hidden ? tag(t("adminHidden"), "muted") : "");
      return '<li class="product-line' + (p.hidden ? " is-hidden" : "") + '">' +
        '<button class="product-line__main" type="button" data-edit-product="' + p.id + '">' +
          '<img src="' + LP.thumb(LP.imagesFor(p)[0]) + '" alt="" width="400" height="400" loading="lazy">' +
          '<span class="product-line__text"><strong>' + LP.nameHtml(p.name[LP.lang]) + "</strong>" +
            "<small>" + bdi(LP.brandName(p.brand)) + " · " + LP.label("categories", p.category) + (choices ? " · " + stockSummary(p) : "") + "</small>" +
            (tags ? '<span class="admin-tags">' + tags + "</span>" : "") +
          "</span>" +
        "</button>" +
        // Quick edit: price, stock and shown in the store, without opening the form
        '<div class="product-line__quick">' +
          '<label class="admin-quick"><span>' + t("adminPrice") + '</span><input class="input" type="number" inputmode="decimal" min="0" step="0.5" dir="ltr" placeholder="—" data-quick-price="' + p.id + '" value="' + (LP.hasPrice(p) ? p.price : "") + '"></label>' +
          (choices
            ? '<div class="admin-quick"><span>' + t("adminAvailability") + '</span><button class="input admin-quick__shades" type="button" data-toggle-options="' + p.id + '" aria-expanded="' + open + '" aria-controls="options-' + p.id + '" title="' + LP.tOpt(p, "adminPerOptionHint") + '"><span>' + LP.tOpt(p, "adminPerOption") + "</span>" + LP.icons.chevron + "</button></div>"
            : stockControls(p.id + "|default", p.options[0], state.counting.has(p.id + "|default") ? "counted" : LP.stockMode(p.options[0]), state.counting.has(p.id + "|default") ? "" : p.options[0].stock)) +
          sw('data-quick-visible="' + p.id + '"', !p.hidden, t(p.hidden ? "adminHidden" : "adminShown"), "", "visibility") +
        "</div>" +
        (open ? optionLinesHtml(p) : "") +
      "</li>";
    }).join("");

    return '<h1 class="sr-only">' + t("adminProducts") + "</h1>" +
      '<div class="admin-toolbar">' +
        '<input class="input admin-search" type="search" id="product-search" placeholder="' + t("adminSearchProducts") + '" aria-label="' + t("adminSearchProducts") + '" value="' + esc(state.productQ) + '">' +
        '<button class="btn btn--primary" type="button" data-new-product>' + LP.icons.plus + "<span>" + t("adminAddProduct") + "</span></button>" +
      "</div>" +
      '<div class="admin-toolbar admin-toolbar--selects">' +
        select("product-cat", [""].concat(cats), v => t("adminCategory") + ": " + (v ? LP.label("categories", v) : t("any")), state.productCat, 'aria-label="' + t("adminCategory") + '"') +
        select("product-brand", [""].concat(brands), v => t("adminBrand") + ": " + (v ? esc(LP.brandName(v)) : t("any")), state.productBrand, 'aria-label="' + t("adminBrand") + '"') +
        select("product-show", shows, showLabel, state.productShow, 'aria-label="' + t("adminShow") + '"') +
        select("product-sort", ["newest", "oldest", "name", "brand", "price-low", "price-high"], v => t("adminSort") + ": " + t("adminSort_" + v), state.productSort, 'aria-label="' + t("adminSort") + '"') +
      "</div>" +
      '<p class="admin-count">' + t("adminProductCount", { n: products.total }) + "</p>" +
      '<ul class="product-lines">' + rows + "</ul>" + pagerHtml("data-product-page", products);
  }

  // The brand list's last choice: a brand that isn't there yet (she types its name)
  const NEW_BRAND = "+new";
  function blankProduct() {
    return { id: "", name: { ar: "", en: "" }, desc: { ar: "", en: "" }, price: "", wasPrice: "", brand: Object.keys(LP.brands)[0], category: "face",
      badges: ["new"], hidden: false, optionType: "", options: [blankOption("")], includes: [], photos: [], post: "", size: "" };
  }
  // A new option: pre-order until she says she has it (a row added after others copies the last one's stock)
  function blankOption(type, like) {
    const o = { id: type ? LP.newOptionId() : "default", name: "", trackStock: true, stock: 0, preorder: true, _mode: "preorder" };
    if (like) Object.assign(o, { trackStock: like.trackStock, stock: like.trackStock && like.stock > 0 ? like.stock : 0, preorder: like.preorder, _mode: like._mode || LP.stockMode(like) });
    if (type && type !== "size" && type !== "scent") o.color = "#cccccc";
    return o;
  }

  // The draft's photos: references (a shipped file or an upload) that LP.photoSrc turns into addresses
  const photosOf = d => d.photos.slice();

  // Moves the draft's photo at `from` to position `to` (the first one is the cover)
  function movePhoto(from, to) {
    readForm();
    state.dirty = true;
    const list = photosOf(state.draft);
    if (from === to || to < 0 || to >= list.length) return;
    list.splice(to, 0, list.splice(from, 1)[0]);
    state.draft.photos = list;
    state.errors = {};
    renderSheet();
  }

  /* ---------- Photo viewer: the product's photos full size; swipe, arrows or the strip to move ---------- */
  const viewer = () => document.getElementById("admin-viewer");
  let viewerAt = 0;

  function openViewer(photos, start) {
    const el = viewer();
    el.setAttribute("aria-label", t("adminPhotos"));
    el.innerHTML =
      '<div class="admin-viewer__head"><span class="admin-viewer__count" dir="ltr" aria-live="polite"></span>' +
        '<button class="icon-btn" type="button" data-viewer-close aria-label="' + t("close") + '">' + LP.icons.close + "</button></div>" +
      '<div class="admin-viewer__track">' + photos.map((src, i) =>
        '<figure class="admin-viewer__slide"><img src="' + src + '" alt="' + (i + 1) + " / " + photos.length + '" decoding="async"' + (Math.abs(i - start) > 1 ? ' loading="lazy"' : "") + "></figure>").join("") + "</div>" +
      '<button class="icon-btn admin-viewer__nav admin-viewer__nav--prev" type="button" data-viewer-step="-1" aria-label="' + t("adminPrev") + '">' + LP.icons.chevron + "</button>" +
      '<button class="icon-btn admin-viewer__nav admin-viewer__nav--next" type="button" data-viewer-step="1" aria-label="' + t("adminNext") + '">' + LP.icons.chevron + "</button>" +
      '<div class="admin-viewer__thumbs">' + photos.map((src, i) =>
        '<button type="button" data-viewer-go="' + i + '" aria-label="' + t("adminViewPhoto", { n: i + 1 }) + '"><img src="' + LP.thumb(src) + '" alt="" width="400" height="400"></button>').join("") + "</div>";
    el.showModal();
    el.focus();
    viewerGo(start, "instant");
  }

  function viewerGo(i, behavior) {
    const track = viewer().querySelector(".admin-viewer__track");
    if (!track) return;
    i = Math.max(0, Math.min(track.children.length - 1, i));
    const motion = behavior || (matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth");
    // Scrolls only the track (scrollIntoView would also move other scrollers and stop a smooth scroll)
    track.scrollTo({ left: (document.dir === "rtl" ? -1 : 1) * i * track.clientWidth, behavior: motion });
    viewerMark(i);
  }

  // Counter, current thumbnail and the arrows follow the photo on screen
  function viewerMark(i) {
    const el = viewer();
    const thumbs = el.querySelectorAll("[data-viewer-go]");
    viewerAt = i;
    el.querySelector(".admin-viewer__count").textContent = i + 1 + " / " + thumbs.length;
    thumbs.forEach((b, k) => b.setAttribute("aria-current", k === i ? "true" : "false"));
    const strip = thumbs[i].parentElement.getBoundingClientRect();
    const thumb = thumbs[i].getBoundingClientRect();
    thumbs[i].parentElement.scrollBy({ left: thumb.left + thumb.width / 2 - (strip.left + strip.width / 2) });
    el.querySelector(".admin-viewer__nav--prev").disabled = i === 0;
    el.querySelector(".admin-viewer__nav--next").disabled = i === thumbs.length - 1;
  }

  function productSheetHtml() {
    const d = state.draft;
    const isNew = !d.id;
    const area = (id, label, value, attrs) => fieldHtml(id, label, '<textarea class="textarea" id="' + id + '" ' + (attrs || "") + ">" + esc(value) + "</textarea>");
    const checks = (name, values, labelFn, selected) => '<div class="admin-checks">' + values.map(v =>
      '<label class="admin-check"><input type="checkbox" name="' + name + '" value="' + v + '"' + (selected.includes(v) ? " checked" : "") + "><span>" + labelFn(v) + "</span></label>").join("") + "</div>";
    const brands = Object.keys(LP.brands).concat(LP.brands[d.brand] || d.brand === NEW_BRAND ? [] : [d.brand], [NEW_BRAND]);
    const photos = photosOf(d);
    const max = LP.config.uploadImage.maxPerProduct;
    const isSet = (d.badges || []).includes("set");

    const pieces = (d.includes || []).map((x, i) => {
      const p = product(x.id);
      if (!p) return "";
      return '<li class="admin-line"><img src="' + LP.thumb(LP.imagesFor(p)[0]) + '" alt="" width="400" height="400">' +
        '<div class="admin-line__body"><strong>' + LP.nameHtml(p.name[LP.lang]) + "</strong><small>" + bdi(LP.brandName(p.brand)) + " · " + LP.priceHtml(p) + "</small>" +
          (LP.hasChoices(p) ? optionSelect(p, "inc-option-" + i, x.option || "", 'data-inc-option="' + i + '"', "adminAnyOption") : "") +
        "</div>" +
        '<button class="icon-btn" type="button" data-inc-remove="' + i + '" aria-label="' + t("remove") + '">' + LP.icons.close + "</button></li>";
    }).join("");

    return sheetHead(t(isNew ? "adminNewProduct" : "adminEditProduct")) +
      '<form class="admin-sheet__body admin-form" id="product-form" novalidate>' +
        '<section class="admin-block"><h3 class="admin-block__title">' + t("adminPhotos") + "</h3>" +
          '<div class="admin-photos">' + photos.map((src, i) =>
            '<figure draggable="true" data-photo-index="' + i + '"><button class="admin-photos__open" type="button" data-photo-view="' + i + '" aria-label="' + t("adminViewPhoto", { n: i + 1 }) + '"><img src="' + LP.thumb(LP.photoSrc(src)) + '" alt="" width="400" height="400" draggable="false"></button>' +
              (i ? "" : '<span class="admin-tag admin-photos__cover">' + t("adminCover") + "</span>") +
              '<div class="admin-photos__bar">' +
                '<button class="icon-btn admin-photos__earlier" type="button" data-photo-move="' + i + '" data-photo-step="-1" aria-label="' + t("adminMoveEarlier") + '" title="' + t("adminMoveEarlier") + '"' + (i ? "" : " disabled") + ">" + LP.icons.chevron + "</button>" +
                (i ? '<button class="icon-btn" type="button" data-photo-first="' + i + '" aria-label="' + t("adminMakeCover") + '" title="' + t("adminMakeCover") + '">' + LP.icons.star + "</button>" : "") +
                '<button class="icon-btn" type="button" data-remove-photo="' + i + '" aria-label="' + t("adminRemovePhoto") + '" title="' + t("adminRemovePhoto") + '">' + LP.icons.close + "</button>" +
                '<button class="icon-btn" type="button" data-photo-move="' + i + '" data-photo-step="1" aria-label="' + t("adminMoveLater") + '" title="' + t("adminMoveLater") + '"' + (i < photos.length - 1 ? "" : " disabled") + ">" + LP.icons.chevron + "</button>" +
              "</div></figure>").join("") +
            (photos.length < max
              ? '<label class="admin-photos__add">' + LP.icons.plus + "<span>" + t("adminAddPhotos") + '</span><input type="file" accept="image/*" multiple data-photo-input class="sr-only"></label>'
              : "") +
          "</div>" +
          '<p class="field__hint">' + t("adminPhotosHint", { n: max }) + "</p>" + errorHtml("photos") +
        "</section>" +
        '<section class="admin-block admin-form__grid">' +
          fieldHtml("p-name-en", t("adminNameEn"), input("p-name-en", d.name.en, 'dir="ltr" lang="en" maxlength="80" required')) +
          fieldHtml("p-name-ar", t("adminNameAr"), input("p-name-ar", d.name.ar, 'dir="auto" lang="ar" maxlength="80"'), t("adminNameArHint")) +
          area("p-desc-en", t("adminDescEn"), d.desc.en, 'dir="ltr" lang="en" maxlength="1500"') +
          area("p-desc-ar", t("adminDescAr"), d.desc.ar, 'dir="rtl" lang="ar" maxlength="1500"') +
          fieldHtml("p-price", t("adminPrice"), input("p-price", d.price, 'type="number" inputmode="decimal" min="0" step="0.5" dir="ltr" placeholder="—"'), t("adminPriceHint")) +
          fieldHtml("p-was-price", t("adminWasPrice"), input("p-was-price", d.wasPrice, 'type="number" inputmode="decimal" min="0" step="0.5" dir="ltr"'), t("adminWasPriceHint")) +
          fieldHtml("p-brand", t("adminBrand"), select("p-brand", brands, b => (b === NEW_BRAND ? t("adminNewBrand") : esc(LP.brandName(b))), d.brand)) +
          fieldHtml("p-category", t("adminCategory"), select("p-category", Object.keys(LP.labels.categories), c => LP.label("categories", c), d.category)) +
          (d.brand === NEW_BRAND
            ? fieldHtml("p-brand-name", t("adminBrandName"), input("p-brand-name", d.newBrand.name, 'dir="ltr" lang="en" maxlength="40" required')) +
              fieldHtml("p-brand-aliases", t("adminBrandAliases"), input("p-brand-aliases", d.newBrand.aliases, 'dir="auto" lang="ar" maxlength="200"'), t("adminBrandAliasesHint"))
            : "") +
          fieldHtml("p-size", t("adminSize"), input("p-size", d.size, 'dir="auto" maxlength="20"'), t("adminSizeHint")) +
          fieldHtml("p-post", t("adminPost"), input("p-post", d.post, 'inputmode="url" dir="ltr" maxlength="200"'), t("adminPostHint")) +
        "</section>" +
        optionsSectionHtml(d) +
        '<section class="admin-block"><h3 class="admin-block__title">' + t("adminBadges") + "</h3>" +
          checks("badges", ["new", "limited", "set"], b => t({ new: "badgeNew", limited: "badgeLimited", set: "adminIsSet" }[b]), d.badges || []) +
          (isSet ? '<h4 class="admin-block__sub">' + t("adminSetPieces") + "</h4>" + '<p class="field__hint">' + t("adminSetPiecesHint") + "</p>" +
            (pieces ? '<ul class="admin-lines">' + pieces + "</ul>" : "") +
            pickerHtml("data-add-piece") : "") +
        "</section>" +
        '<section class="admin-block">' + sw('id="p-visible"', !d.hidden, t("adminShown"), t("adminShownHint"), "visibility") + "</section>" +
        '<p class="field__error" id="product-error" role="alert">' + (state.errors.form || "") + "</p>" +
        '<div class="admin-form__actions">' +
          '<button class="btn btn--primary" type="submit">' + t("adminSave") + "</button>" +
          '<button class="btn btn--secondary" type="button" data-close-sheet>' + t("adminCancel") + "</button>" +
          (!isNew ? '<button class="btn btn--danger" type="button" data-delete-product="' + d.id + '">' + armedLabel("delete-" + d.id, "adminDelete", "adminConfirmDelete") + "</button>" : "") +
        "</div>" +
      "</form>";
  }

  /* ---------- Stock and options, in the product form ----------
     No options: the product's stock. With options: a row per option (photo and colour for shades and
     colours, name, own price, stock), all saved with the product's one Save. */
  const draftMode = o => o._mode || LP.stockMode(o);
  const rowError = i => state.errors["opt-name-" + i] || state.errors["opt-price-" + i] || state.errors["opt-count-" + i];
  function optionsSectionHtml(d) {
    const type = d.optionType;
    const words = LP.optionTypes.map(x => [x, LP.optionWordTable[LP.lang][x]]);
    const typeSelect = select("p-option-type", [""].concat(LP.optionTypes), v => (v ? words.find(w => w[0] === v)[1][LP.lang === "ar" ? "theMany" : "Many"] : t("adminNoOptions")), type);
    const visual = type === "shade" || type === "colour";
    const photo = type && type !== "size";
    const rows = type ? d.options.map((o, i) => '<li class="option-row">' +
        (photo ? '<div class="option-row__look"><label class="option-row__photo" title="' + LP.tOpt(d, "adminOptionPhoto") + '">' +
          (o.photo ? '<img src="' + LP.thumb(LP.photoSrc(o.photo)) + '" alt="" width="400" height="400">' : LP.icons.plus) +
          '<input type="file" accept="image/*" class="sr-only" data-option-photo="' + i + '" aria-label="' + LP.tOpt(d, "adminOptionPhoto") + '"></label>' +
          (visual ? '<input class="option-row__color" type="color" data-option-color="' + i + '" value="' + esc(o.color || "#cccccc") + '" aria-label="' + t("adminOptionColor") + '" title="' + t("adminOptionColor") + '">' : "") + "</div>" : "") +
        '<div class="option-row__fields">' +
          '<label class="admin-quick option-row__name"><span>' + LP.tOpt(d, "adminOptionName") + '</span><input class="input" maxlength="60" dir="auto" data-option-name="' + i + '" value="' + esc(o.name) + '"' + (state.errors["opt-name-" + i] ? ' aria-invalid="true"' : "") + "></label>" +
          '<label class="admin-quick"><span>' + t("adminOptionPrice") + '</span><input class="input" type="number" inputmode="decimal" min="0" step="0.5" dir="ltr" data-option-price="' + i + '" value="' + esc(o.price === undefined || o.price === null ? "" : String(o.price)) + '" placeholder="' + (LP.hasPrice(d) ? "= " + esc(String(d.price)) : "—") + '"' + (state.errors["opt-price-" + i] ? ' aria-invalid="true"' : "") + "></label>" +
          stockControls("f|" + i, o, draftMode(o), o._count !== undefined ? o._count : o.stock, state.errors["opt-count-" + i]) +
        "</div>" +
        '<button class="icon-btn" type="button" data-option-remove="' + i + '" aria-label="' + esc(LP.tOpt(d, "adminRemoveOption", { name: o.name || LP.optionWords(d).one })) + '">' + LP.icons.close + "</button>" +
        (rowError(i) ? '<p class="field__error option-row__error" role="alert">' + rowError(i) + "</p>" : "") +
      "</li>").join("") : "";
    return '<section class="admin-block"><h3 class="admin-block__title">' + t("adminStock") + "</h3>" +
        fieldHtml("p-option-type", t("adminOptionType"), typeSelect, t("adminOptionTypeHint")) +
        (type
          ? '<h4 class="admin-block__sub">' + LP.tOpt(d, "adminOptionsOf") + "</h4>" +
            (rows ? '<ul class="option-rows">' + rows + "</ul>" : "") +
            '<p class="field__hint">' + t("adminOptionPriceHint") + "</p>" + errorHtml("options") +
            '<button class="btn btn--secondary" type="button" data-option-add>' + LP.icons.plus + "<span>" + LP.tOpt(d, "adminAddOption") + "</span></button>"
          : stockControls("f|0", d.options[0], draftMode(d.options[0]), d.options[0]._count !== undefined ? d.options[0]._count : d.options[0].stock, state.errors["opt-count-0"]) +
            errorHtml("opt-count-0") +
            '<p class="field__hint">' + t("adminAllowPreorderHint") + "</p>") +
      "</section>";
  }

  /* ---------- Banned numbers ---------- */
  function bannedHtml() {
    const rows = banned.map(b =>
      '<li class="admin-ban">' +
        '<div class="admin-ban__who"><strong dir="ltr">' + esc(b.phone) + "</strong><small>" + LP.formatDate(b.at, false) + "</small></div>" +
        '<input class="input" value="' + esc(b.reason) + '" data-ban-reason="' + esc(b.phone) + '" placeholder="' + t("adminBanReason") + '" aria-label="' + t("adminBanReason") + '" maxlength="200">' +
        '<button class="btn btn--secondary" type="button" data-unban="' + esc(b.phone) + '">' + armedLabel("unban-" + b.phone, "adminUnban", "adminConfirmUnban") + "</button>" +
      "</li>").join("");
    return '<h1 class="sr-only">' + t("adminBanned") + "</h1>" +
      '<div class="admin-narrow">' +
      '<form class="admin-card" id="ban-form" novalidate>' +
        '<h2 class="h3">' + t("adminBanTitle") + "</h2>" +
        '<p class="field__hint">' + t("adminBanHint") + "</p>" +
        '<div class="admin-form__grid">' +
          fieldHtml("b-phone", t("phone"), input("b-phone", "", 'type="tel" inputmode="tel" dir="ltr" required')) +
          fieldHtml("b-reason", t("adminBanReason"), input("b-reason", "", 'maxlength="200"')) +
        "</div>" +
        '<button class="btn btn--primary" type="submit">' + t("adminBanAdd") + "</button>" +
      "</form>" +
      (banned.length ? '<ul class="admin-bans">' + rows + "</ul>"
        : '<div class="empty">' + LP.icons.phone + '<p class="h3">' + t("adminNoBanned") + '</p><p class="text-secondary">' + t("adminNoBannedText") + "</p></div>") +
      "</div>";
  }

  /* ---------- Delivery fees and settings ---------- */
  function settingsHtml() {
    const fees = settings.deliveryFees;
    const cur = LP.config.currency[LP.lang];
    return '<h1 class="sr-only">' + t("adminSettings") + "</h1>" +
      '<form class="admin-settings admin-narrow" id="settings-form" novalidate>' +
        '<section class="admin-card admin-fees">' +
          '<h2 class="h3">' + t("adminFeesTitle") + "</h2>" +
          '<p class="field__hint">' + t("adminFeesHint") + "</p>" +
          '<div class="admin-fees__list">' + LP.config.cities.map(c =>
            '<label class="admin-fee"><span>' + LP.label("cities", c) + "</span>" +
              unitInput('<input class="input" type="number" inputmode="decimal" min="0" step="0.5" dir="ltr" name="' + c + '" value="' + fee(fees[c]) + '" placeholder="—">', cur) + "</label>").join("") +
          "</div>" +
        "</section>" +
        '<section class="admin-card admin-form__grid">' +
          '<h2 class="h3 admin-form__wide">' + t("adminShopSettings") + "</h2>" +
          fieldHtml("s-whatsapp", t("adminWhatsappNumber"), input("s-whatsapp", settings.whatsapp, 'name="whatsapp" type="tel" inputmode="tel" dir="ltr"'), t("adminWhatsappHint")) +
          fieldHtml("s-deposit", t("adminDepositPercent"), unitInput(input("s-deposit", settings.depositPercent, 'name="depositPercent" type="number" min="0" max="100" step="5" dir="ltr"'), "%")) +
          '<fieldset class="admin-pair admin-form__wide"><legend class="field__label">' + t("adminWaitTitle") + "</legend>" +
            '<label class="admin-quick"><span>' + t("adminWaitMin") + "</span>" + unitInput(input("s-wait-min", settings.preorderWeeks.min, 'name="waitMin" type="number" min="1" max="12" dir="ltr"'), t("adminWeeks")) + "</label>" +
            '<label class="admin-quick"><span>' + t("adminWaitMax") + "</span>" + unitInput(input("s-wait-max", settings.preorderWeeks.max, 'name="waitMax" type="number" min="1" max="12" dir="ltr"'), t("adminWeeks")) + "</label>" +
          "</fieldset>" +
        "</section>" +
        '<div class="admin-savebar"><button class="btn btn--primary" type="submit">' + t("adminSaveSettings") + "</button></div>" +
      "</form>";
  }

  /* ---------- Render ---------- */
  function renderSheet() {
    const el = sheet();
    if (!state.sheet) { if (el.open) LP.closeDialog(el); return; }
    const s = state.sheet;
    if (s.type === "order") {
      const o = sheetOrder && sheetOrder.number === s.number ? sheetOrder : null;
      if (!o) { state.sheet = null; LP.closeDialog(el); return; }
      el.innerHTML = orderSheetHtml(o);
    } else if (s.type === "orderForm") el.innerHTML = orderFormHtml();
    else el.innerHTML = productSheetHtml();
    // The order and product sheets share one dialog: a different sheet starts at its top
    const key = s.type + ":" + (s.number || s.id || "");
    if (!el.open) LP.openDialog(el);
    if (el.dataset.sheet !== key) { el.scrollTop = 0; el.dataset.sheet = key; }
  }

  function render() {
    LP.applyStaticText();
    document.title = t("adminTitle") + " · " + LP.config.brand;
    const root = document.getElementById("admin-root");
    if (!A.isLoggedIn()) {
      root.innerHTML = loginHtml();
      state.sheet = null;
      renderSheet();
      bind();
      return;
    }
    if (!settings) { load().then(render); return; }
    const views = { home: homeHtml, orders: ordersHtml, products: productsHtml, banned: bannedHtml, settings: settingsHtml };
    root.innerHTML = shellHtml(views[state.tab]());
    fitTabs();
    renderSheet();
    bind();
  }

  function fitTabs() {
    const bar = document.querySelector(".admin-tabs");
    const on = bar && bar.querySelector('[aria-selected="true"]');
    if (!bar) return;
    if (on) on.scrollIntoView({ block: "nearest", inline: "nearest" });
    const edge = () => {
      const left = Math.abs(bar.scrollLeft);
      bar.classList.toggle("is-more-end", left + bar.clientWidth < bar.scrollWidth - 1);
      bar.classList.toggle("is-more-start", left > 1);
    };
    edge();
    bar.onscroll = edge;
  }

  async function refresh() {
    await load();
    render();
  }

  // Re-render without losing the focus in a search box
  function keepFocus(id, draw) {
    const el = document.getElementById(id);
    const pos = el ? el.selectionStart : null;
    draw();
    const again = document.getElementById(id);
    if (again) { again.focus(); if (pos !== null) again.setSelectionRange(pos, pos); }
  }

  function arm(key, redraw) {
    state.confirm = key;
    clearTimeout(confirmTimer);
    confirmTimer = setTimeout(() => { state.confirm = ""; redraw(); }, 4000);
    redraw();
  }

  function goto(tab) {
    state.tab = tab;
    state.settingsDirty = false;
    history.replaceState(null, "", "#" + tab);
    refresh();
  }

  // The order sheet saves its note and deposit with their own buttons: unsaved when they differ from the order
  function sheetDirty() {
    const s = state.sheet;
    if (!s) return false;
    if (s.type !== "order") return state.dirty;
    const o = sheetOrder;
    const note = document.getElementById("order-note");
    const dep = document.getElementById("deposit-paid");
    return !!o && ((note && note.value !== (o.adminNote || "")) || (dep && Number(dep.value) !== Number(o.depositPaid)));
  }

  // Leaving unsaved changes takes a second tap; returns true when it may go ahead
  function mayLeave(dirty, key) {
    if (!dirty || state.confirm === key) { state.confirm = ""; return true; }
    arm(key, () => {});
    LP.toast("<span>" + t("adminUnsaved") + "</span>");
    return false;
  }
  const tryCloseSheet = () => { if (mayLeave(sheetDirty(), "close-sheet")) closeSheet(); };

  function closeSheet() {
    state.sheet = null;
    state.dirty = false;
    state.banReason = "";
    state.draft = null;
    state.orderDraft = null;
    state.pick = "";
    state.pickResults = [];
    state.errors = {};
    renderSheet();
  }

  const saved = () => LP.toast("<span>" + t("adminSaved") + "</span>");
  const failed = e => LP.toast("<span>" + t(e && e.code === "storage-full" ? "adminStorageFull" : "adminSaveFailed") + "</span>");

  /* ---------- Product form ---------- */
  function readForm() {
    const d = state.draft;
    const val = id => document.getElementById(id).value;
    d.name = { ar: val("p-name-ar").trim(), en: val("p-name-en").trim() };
    d.desc = { ar: val("p-desc-ar").trim(), en: val("p-desc-en").trim() };
    d.price = val("p-price");
    d.wasPrice = val("p-was-price");
    d.brand = val("p-brand");
    if (document.getElementById("p-brand-name")) d.newBrand = { name: val("p-brand-name").trim(), aliases: val("p-brand-aliases").trim() };
    d.size = val("p-size").trim();
    d.post = val("p-post").trim();
    d.category = val("p-category");
    d.badges = [...document.querySelectorAll('#product-form input[name="badges"]:checked')].map(i => i.value);
    d.hidden = !document.getElementById("p-visible").checked;
    const row = (attr, i) => document.querySelector("[" + attr + '="' + i + '"]');
    d.options.forEach((o, i) => {
      if (row("data-option-name", i)) o.name = row("data-option-name", i).value.trim();
      // The colour picker writes lower case: keep the saved colour when it's the same one
      const color = row("data-option-color", i);
      if (color && color.value.toLowerCase() !== String(o.color || "").toLowerCase()) o.color = color.value;
      if (row("data-option-price", i)) o.price = row("data-option-price", i).value;
      readStock("f|" + i, o);
    });
    (d.includes || []).forEach((x, i) => {
      const el = document.querySelector('[data-inc-option="' + i + '"]');
      if (el) x.option = el.value;
    });
  }

  // One option's stock controls (in the form) into the option; the typed count is kept as typed until it's saved
  function readStock(key, o) {
    const mode = document.querySelector('[data-stock-mode="' + key + '"]');
    if (!mode) return;
    const count = document.querySelector('[data-stock-count="' + key + '"]');
    // Just switched to "counted": the number starts empty, for her to type
    if (mode.value === "counted" && !count) o._count = "";
    o._mode = mode.value;
    const pre = document.querySelector('[data-stock-pre="' + key + '"]');
    if (count) o._count = count.value;
    if (pre) o.preorder = pre.checked;
  }

  // The stock an option is saved with, from how she set it (a count that isn't a whole number is left for the check to catch)
  function stockOf(o) {
    const mode = o._mode || LP.stockMode(o);
    if (mode === "open") return { trackStock: false, stock: 0, preorder: o.preorder !== false };
    if (mode === "counted") {
      const typed = String(o._count !== undefined ? o._count : o.stock).trim();
      return { trackStock: true, stock: /^\d+$/.test(typed) ? Number(typed) : NaN, preorder: o.preorder !== false };
    }
    return { trackStock: true, stock: 0, preorder: mode === "preorder" };
  }

  // The draft as the product it's saved as
  function productFrom(d) {
    const p = JSON.parse(JSON.stringify(d));
    const typed = v => v !== undefined && v !== null && String(v).trim() !== "";
    if (typed(d.price)) p.price = Number(d.price); else delete p.price;
    if (typed(d.wasPrice)) p.wasPrice = Number(d.wasPrice); else delete p.wasPrice;
    if (!p.name.ar) p.name.ar = p.name.en;   // the Arabic site shows the English name until she adds one
    p.options = d.options.map(o => {
      const out = Object.assign({ id: o.id, name: d.optionType ? o.name : "" }, stockOf(o));
      if (d.optionType && typed(o.price)) out.price = Number(o.price);   // empty: the product's price
      if (o.color && (d.optionType === "shade" || d.optionType === "colour")) out.color = o.color;
      if (o.photo && d.optionType && d.optionType !== "size") out.photo = o.photo;
      return out;
    });
    delete p._stash;
    delete p._stashRows;
    delete p.newBrand;
    if (!(p.badges || []).includes("set") || !(p.includes || []).length) delete p.includes;
    return p;
  }

  // What LP.productProblems found (here, or in the save's answer), as messages under the fields they're about
  function problemMessages(d, problems) {
    const e = {};
    Object.keys(problems).forEach(k => {
      const row = /^option-(\d+)-(\w+)$/.exec(k);
      if (row && row[2] === "name") e["opt-name-" + row[1]] = problems[k] === "duplicate" ? LP.tOpt(d, "adminOptionNamesDiffer") : t("required");
      else if (row && row[2] === "price") e["opt-price-" + row[1]] = t("adminInvalidPrice");
      else if (row) e["opt-count-" + row[1]] = t("adminCountRequired");
      else if (k === "name") e["p-name-en"] = t("required");
      else if (k === "brand") e["p-brand"] = t("required");
      else if (k === "price") e["p-price"] = t("adminInvalidPrice");
      else if (k === "wasPrice") e["p-was-price"] = t("adminInvalidWasPrice");
      else if (k === "photos") e.photos = t("adminNeedPhoto");
      else if (k === "options") e.options = LP.tOpt(d, "adminOptionsNeeded");
      else e.form = t("adminSaveFailed");
    });
    return e;
  }

  async function saveDraft() {
    readForm();
    const d = state.draft;
    const p = productFrom(d);
    const e = problemMessages(d, LP.productProblems(p));
    if (d.brand === NEW_BRAND && !d.newBrand.name) e["p-brand-name"] = t("required");
    state.errors = e;
    if (Object.keys(e).length) { renderSheet(); return; }
    try {
      // A new brand is added first (one with the same name is used instead)
      if (d.brand === NEW_BRAND) {
        p.brand = await A.addBrand(d.newBrand).catch(err => { if (err.code === "exists") return err.key; throw err; });
        LP.brands[p.brand] = LP.brands[p.brand] || d.newBrand.name;
        d.brand = p.brand;   // trying again doesn't add it twice
      }
      if (d.id) await A.saveProduct(p);
      else await A.createProduct(p);
      closeSheet();
      await refresh();
      saved();
    } catch (err) {
      state.errors = err.code === "invalid" && err.fields ? problemMessages(d, err.fields)
        : { form: t(err.code === "conflict" ? "adminConflict" : err.code === "storage-full" ? "adminStorageFull" : "adminSaveFailed") };
      renderSheet();
    }
  }

  // A photo she picked, made the shop's size, with its placeholder colour (the average of a tiny copy)
  function shrinkImage(file) {
    const { width, height, quality } = LP.config.uploadImage;
    return new Promise((resolve, reject) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        // Cover-crop to the shop's square product shape
        const scale = Math.max(width / img.naturalWidth, height / img.naturalHeight);
        const w = img.naturalWidth * scale;
        const h = img.naturalHeight * scale;
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        canvas.getContext("2d").drawImage(img, (width - w) / 2, (height - h) / 2, w, h);
        URL.revokeObjectURL(url);
        const tiny = document.createElement("canvas");
        tiny.width = tiny.height = 1;
        tiny.getContext("2d").drawImage(canvas, 0, 0, 1, 1);
        const tone = "#" + [...tiny.getContext("2d").getImageData(0, 0, 1, 1).data.slice(0, 3)].map(v => v.toString(16).padStart(2, "0")).join("");
        // WebP where the browser can write it, else JPEG
        const webp = canvas.toDataURL("image/webp", quality);
        resolve({ data: webp.startsWith("data:image/webp") ? webp : canvas.toDataURL("image/jpeg", quality), tone });
      };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("image")); };
      img.src = url;
    });
  }

  /* ---------- Events ---------- */
  function markDirty(el) {
    if (el.closest("#settings-form")) state.settingsDirty = true;
    else if (el.closest("#product-form, #order-form") && el.id !== "picker") state.dirty = true;
  }

  function bind() {
    if (bound) return;
    bound = true;
    const root = document;

    // An option's photo that fails to load (the local server can drop a few of many at once) is tried
    // again twice; after that the option's colour shows on its own
    root.addEventListener("error", e => {
      const img = e.target;
      if (!(img instanceof HTMLImageElement) || !img.closest(".shade-line__swatch")) return;
      const tries = Number(img.dataset.tries || 0);
      if (tries >= 2) { img.remove(); return; }
      img.dataset.tries = tries + 1;
      setTimeout(() => { img.src = img.src.replace(/([?&])retry=\d+/, "$1retry=" + (tries + 1)) + (img.src.includes("retry=") ? "" : (img.src.includes("?") ? "&" : "?") + "retry=" + (tries + 1)); }, 400 * (tries + 1));
    }, true);

    root.addEventListener("submit", async e => {
      if (e.target.matches("#login-form")) {
        e.preventDefault();
        const field = document.getElementById("a-code");
        if (await A.login(field.value)) { await refresh(); return; }
        field.setAttribute("aria-invalid", "true");
        document.getElementById("a-code-error").textContent = t("adminWrongCode");
        field.focus();
        return;
      }
      if (e.target.matches("#product-form")) { e.preventDefault(); saveDraft(); return; }
      if (e.target.matches("#order-form")) { e.preventDefault(); saveOrderForm(); return; }
      if (e.target.matches("#ban-form")) {
        e.preventDefault();
        const phone = document.getElementById("b-phone").value;
        try {
          await A.ban(phone, document.getElementById("b-reason").value);
          state.errors = {};
          await refresh();
          saved();
        } catch (err) {
          state.errors = { "b-phone": t("invalidPhone") };
          render();
        }
        return;
      }
      if (e.target.matches("#settings-form")) {
        e.preventDefault();
        const f = e.target.elements;
        const fees = {};
        LP.config.cities.forEach(c => { fees[c] = f[c].value; });
        try {
          settings = await A.saveSettings({ deliveryFees: fees, whatsapp: f.whatsapp.value, depositPercent: f.depositPercent.value,
            preorderWeeks: { min: f.waitMin.value, max: f.waitMax.value } });
          state.settingsDirty = false;
          render();
          saved();
        } catch (err) { failed(err); }
      }
    });

    root.addEventListener("click", async e => {
      // Photo viewer
      const photoView = e.target.closest("[data-photo-view]");
      if (photoView && state.draft) { openViewer(photosOf(state.draft).map(LP.photoSrc), Number(photoView.dataset.photoView)); return; }
      if (e.target.closest("[data-viewer-close]") || e.target === viewer() || e.target.matches(".admin-viewer__slide")) { viewer().close(); return; }
      const viewStep = e.target.closest("[data-viewer-step]");
      if (viewStep) { viewerGo(viewerAt + Number(viewStep.dataset.viewerStep)); return; }
      const viewTo = e.target.closest("[data-viewer-go]");
      if (viewTo) { viewerGo(Number(viewTo.dataset.viewerGo)); return; }

      const tabBtn = e.target.closest("[data-tab]");
      if (tabBtn) {
        if (state.tab === "settings" && tabBtn.dataset.tab !== "settings" && !mayLeave(state.settingsDirty, "leave-settings")) return;
        goto(tabBtn.dataset.tab);
        return;
      }
      if (e.target.closest("[data-logout]")) { await A.logout(); render(); return; }

      // Home counters open the list they count
      const go = e.target.closest("[data-goto]");
      if (go) {
        const [what, value] = go.dataset.goto.split(":");
        if (what === "noprice") { state.productShow = "noprice"; state.productPage = 1; goto("products"); return; }
        Object.assign(state, { status: what === "status" ? value : "all", depositDue: what === "deposit", preorder: false, source: "", from: "", to: "", q: "", orderPage: 1 });
        goto("orders");
        return;
      }

      const filter = e.target.closest("[data-filter]");
      if (filter) { state.status = filter.dataset.filter; state.orderPage = 1; refresh(); return; }
      const orderPage = e.target.closest("[data-order-page]");
      if (orderPage) { state.orderPage = Number(orderPage.dataset.orderPage); await refresh(); window.scrollTo({ top: 0 }); return; }

      const openOrder = e.target.closest("[data-open-order]");
      if (openOrder) {
        sheetOrder = await A.getOrder(openOrder.dataset.openOrder);
        state.sheet = { type: "order", number: sheetOrder.number };
        state.confirm = "";
        renderSheet();
        return;
      }

      if (e.target.closest("[data-close-sheet]") || e.target === sheet()) { tryCloseSheet(); return; }

      /* Order sheet */
      const setStatus = e.target.closest("[data-set-status]");
      if (setStatus && state.sheet) {
        try { await A.setStatus(state.sheet.number, setStatus.dataset.setStatus); await refresh(); } catch (err) { failed(err); }
        return;
      }
      const cancel = e.target.closest("[data-cancel-order]");
      if (cancel) {
        const key = "cancel-" + cancel.dataset.cancelOrder;
        if (state.confirm !== key) { arm(key, renderSheet); return; }
        state.confirm = "";
        await A.setStatus(Number(cancel.dataset.cancelOrder), "cancelled");
        await refresh();
        return;
      }
      const delOrder = e.target.closest("[data-delete-order]");
      if (delOrder) {
        const key = "delete-order-" + delOrder.dataset.deleteOrder;
        if (state.confirm !== key) { arm(key, renderSheet); return; }
        state.confirm = "";
        await A.deleteOrder(Number(delOrder.dataset.deleteOrder));
        closeSheet();
        await refresh();
        saved();
        return;
      }
      const deposit = e.target.closest("[data-save-deposit]");
      if (deposit) {
        try { await A.setDeposit(Number(deposit.dataset.saveDeposit), document.getElementById("deposit-paid").value); await refresh(); saved(); }
        catch (err) { LP.toast("<span>" + t("adminInvalidDeposit") + "</span>"); }
        return;
      }
      const note = e.target.closest("[data-save-note]");
      if (note) {
        await A.setNote(Number(note.dataset.saveNote), document.getElementById("order-note").value);
        await refresh();
        saved();
        return;
      }
      const ban = e.target.closest("[data-ban]");
      if (ban) {
        const key = "ban-" + ban.dataset.ban;
        state.banReason = (document.getElementById("ban-reason") || {}).value || "";
        if (state.confirm !== key) { arm(key, renderSheet); return; }
        state.confirm = "";
        await A.ban(ban.dataset.ban, state.banReason);
        state.banReason = "";
        await refresh();
        saved();
        return;
      }
      const unban = e.target.closest("[data-unban]");
      if (unban) {
        const key = "unban-" + unban.dataset.unban;
        // From the banned list it asks twice; from an order it's one tap (the number stays on the order)
        if (state.tab === "banned" && !state.sheet && state.confirm !== key) { arm(key, render); return; }
        state.confirm = "";
        await A.unban(unban.dataset.unban);
        await refresh();
        saved();
        return;
      }
      const copy = e.target.closest("[data-copy-receipt]");
      if (copy) {
        const url = new URL("order.html?t=" + encodeURIComponent(copy.dataset.copyReceipt), location.href).href;
        if (await LP.copyText(url)) LP.toast("<span>" + t("linkCopied") + "</span>");
        return;
      }

      /* Order form */
      if (e.target.closest("[data-new-order]")) {
        state.orderDraft = blankOrder();
        state.errors = {};
        state.pick = "";
        state.pickResults = [];
        state.sheet = { type: "orderForm", number: null };
        renderSheet();
        return;
      }
      const editOrder = e.target.closest("[data-edit-order]");
      if (editOrder) {
        const o = sheetOrder;
        if (!o) return;
        await need(o.items.map(l => l.id));
        state.orderDraft = orderToDraft(o);
        state.errors = {};
        state.pick = "";
        state.pickResults = [];
        state.sheet = { type: "orderForm", number: o.number };
        renderSheet();
        return;
      }
      const addLine = e.target.closest("[data-add-line]");
      if (addLine && state.orderDraft) {
        readOrderForm();
        const p = product(addLine.dataset.addLine);
        state.orderDraft.items.push({ id: p.id, option: "", qty: 1 });
        state.dirty = true;
        state.pick = "";
        state.pickResults = [];
        state.errors = {};
        renderSheet();
        return;
      }
      const removeLine = e.target.closest("[data-line-remove]");
      if (removeLine && state.orderDraft) {
        readOrderForm();
        state.dirty = true;
        state.orderDraft.items.splice(Number(removeLine.dataset.lineRemove), 1);
        state.errors = {};
        renderSheet();
        return;
      }

      /* Products */
      const optionsBtn = e.target.closest("[data-toggle-options]");
      if (optionsBtn) {
        const id = optionsBtn.dataset.toggleOptions;
        if (!state.openOptions.delete(id)) state.openOptions.add(id);
        render();
        return;
      }
      const page = e.target.closest("[data-product-page]");
      if (page) { state.productPage = Number(page.dataset.productPage); await refresh(); window.scrollTo({ top: 0 }); return; }
      if (e.target.closest("[data-new-product]")) {
        state.draft = blankProduct();
        state.errors = {};
        state.pick = "";
        state.pickResults = [];
        state.sheet = { type: "product", id: null };
        renderSheet();
        return;
      }
      const edit = e.target.closest("[data-edit-product]");
      if (edit) {
        const p = product(edit.dataset.editProduct);
        if (!p) return;
        await need((p.includes || []).map(x => x.id));
        state.draft = JSON.parse(JSON.stringify(Object.assign({ desc: { ar: "", en: "" }, badges: [], hidden: false, includes: [], wasPrice: "", post: "", size: "" }, p)));
        if (!LP.hasPrice(state.draft)) state.draft.price = "";
        state.errors = {};
        state.confirm = "";
        state.pick = "";
        state.pickResults = [];
        state.sheet = { type: "product", id: p.id };
        renderSheet();
        return;
      }
      if (state.draft) {
        const d = state.draft;
        const redraw = () => { state.errors = {}; renderSheet(); };
        // Options: add a row (it starts with the last row's stock), or remove one
        if (e.target.closest("[data-option-add]")) {
          readForm();
          state.dirty = true;
          d.options.push(blankOption(d.optionType, d.options[d.options.length - 1]));
          redraw();
          const names = document.querySelectorAll("[data-option-name]");
          if (names.length) names[names.length - 1].focus();
          return;
        }
        const removeOption = e.target.closest("[data-option-remove]");
        if (removeOption) { readForm(); state.dirty = true; d.options.splice(Number(removeOption.dataset.optionRemove), 1); redraw(); return; }
        const removePhoto = e.target.closest("[data-remove-photo]");
        if (removePhoto) { readForm(); state.dirty = true; const list = photosOf(d); list.splice(Number(removePhoto.dataset.removePhoto), 1); d.photos = list; redraw(); return; }
        const move = e.target.closest("[data-photo-move]");
        if (move) { const from = Number(move.dataset.photoMove); movePhoto(from, from + Number(move.dataset.photoStep)); return; }
        const first = e.target.closest("[data-photo-first]");
        if (first) { readForm(); state.dirty = true; const list = photosOf(d); list.unshift(list.splice(Number(first.dataset.photoFirst), 1)[0]); d.photos = list; redraw(); return; }
        const addPiece = e.target.closest("[data-add-piece]");
        if (addPiece) { readForm(); state.dirty = true; d.includes = (d.includes || []).concat({ id: addPiece.dataset.addPiece }); state.pick = ""; state.pickResults = []; redraw(); return; }
        const incRemove = e.target.closest("[data-inc-remove]");
        if (incRemove) { readForm(); state.dirty = true; d.includes.splice(Number(incRemove.dataset.incRemove), 1); redraw(); return; }
        const del = e.target.closest("[data-delete-product]");
        if (del) {
          const key = "delete-" + del.dataset.deleteProduct;
          if (state.confirm !== key) { arm(key, renderSheet); return; }
          state.confirm = "";
          const result = await A.deleteProduct(del.dataset.deleteProduct);
          closeSheet();
          await refresh();
          LP.toast("<span>" + t(result === "hidden" ? "adminHiddenInstead" : "adminDeleted") + "</span>");
        }
      }
    });

    root.addEventListener("change", async e => {
      const el = e.target;
      markDirty(el);
      if (el.matches("[data-status-select]") && state.sheet) {
        try { await A.setStatus(state.sheet.number, el.value); await refresh(); } catch (err) { failed(err); }
        return;
      }
      // Orders list filters
      if (el.matches("#order-source")) { state.source = el.value; state.orderPage = 1; refresh(); return; }
      if (el.matches("#order-from")) { state.from = el.value; state.orderPage = 1; refresh(); return; }
      if (el.matches("#order-to")) { state.to = el.value; state.orderPage = 1; refresh(); return; }
      if (el.matches("#order-preorder")) { state.preorder = el.checked; state.orderPage = 1; refresh(); return; }
      if (el.matches("#order-deposit")) { state.depositDue = el.checked; state.orderPage = 1; refresh(); return; }
      // Products list filters
      if (el.matches("#product-cat")) { state.productCat = el.value; state.productPage = 1; refresh(); return; }
      if (el.matches("#product-brand")) { state.productBrand = el.value; state.productPage = 1; refresh(); return; }
      if (el.matches("#product-show")) { state.productShow = el.value; state.productPage = 1; refresh(); return; }
      if (el.matches("#product-sort")) { state.productSort = el.value; state.productPage = 1; refresh(); return; }
      // Quick edit from the list
      // Stock controls: in the form they only redraw it (saved with Save); in the list each change saves that one option
      const stockKey = el.dataset.stockMode || el.dataset.stockCount || el.dataset.stockPre;
      if (stockKey && stockKey.startsWith("f|")) {
        if (el.dataset.stockMode && state.draft) { readForm(); renderSheet(); }
        return;
      }
      if (stockKey) {
        const [id, optionId] = stockKey.split("|");
        let change = null;
        if (el.dataset.stockMode) {
          const mode = el.value;
          state.counting.delete(stockKey);
          // "Counted" waits for her to type how many
          if (mode === "counted") { state.counting.add(stockKey); render(); const box = document.querySelector('[data-stock-count="' + stockKey + '"]'); if (box) box.focus(); return; }
          change = mode === "open" ? { trackStock: false } : { trackStock: true, stock: 0, preorder: mode === "preorder" };
        } else if (el.dataset.stockCount) {
          if (!/^\d+$/.test(el.value.trim())) { LP.toast("<span>" + t("adminCountRequired") + "</span>"); return; }
          state.counting.delete(stockKey);
          change = { trackStock: true, stock: Number(el.value) };
        } else change = { preorder: el.checked };
        try { await A.setOptionStock(id, optionId, change); await refresh(); saved(); } catch (err) { failed(err); }
        return;
      }
      const quick = el.dataset.quickPrice || el.dataset.quickVisible;
      if (quick) {
        const p = product(quick);
        if (!p) return;
        const next = Object.assign({}, p);
        if (el.dataset.quickPrice) {
          const v = Number(el.value);
          if (el.value === "") delete next.price;
          else if (!(v > 0)) { LP.toast("<span>" + t("adminInvalidPrice") + "</span>"); return; }
          else next.price = Math.round(v * 100) / 100;
          if (next.wasPrice && !(next.wasPrice > next.price)) delete next.wasPrice;
        }
        if (el.dataset.quickVisible) next.hidden = !el.checked;
        try { await A.saveProduct(next); await refresh(); saved(); } catch (err) { failed(err); }
        return;
      }
      // The governorate picks its fee in a new manual order (until she types one)
      if (el.matches("#o-city") && state.orderDraft && !state.orderDraft.feeTouched) {
        document.getElementById("o-fee").value = fee(LP.cityFee(settings.deliveryFees, el.value));
        return;
      }
      if (el.matches("#o-fee") && state.orderDraft) { state.orderDraft.feeTouched = true; return; }
      if (el.matches("[data-line-option], [data-line-qty]") && state.orderDraft) { readOrderForm(); state.errors = {}; renderSheet(); return; }
      if (el.matches("[data-ban-reason]")) {
        try { await A.setBanReason(el.dataset.banReason, el.value); await load(); saved(); } catch (err) { failed(err); }
        return;
      }
      // Photos: product photos, or one option's photo
      if (el.matches("[data-photo-input]") && state.draft) {
        readForm();
        const max = LP.config.uploadImage.maxPerProduct;
        const list = photosOf(state.draft);
        state.errors = {};
        for (const file of [...el.files].slice(0, max - list.length)) {
          // Not an image: skipped; no room left: she's told
          try { list.push(await A.uploadPhoto(await shrinkImage(file))); } catch (err) { if (err.code === "storage-full") state.errors = { photos: t("adminStorageFull") }; }
        }
        state.draft.photos = list;
        state.dirty = true;
        renderSheet();
        return;
      }
      if (el.matches("[data-option-photo]") && state.draft && el.files[0]) {
        readForm();
        try { state.draft.options[Number(el.dataset.optionPhoto)].photo = await A.uploadPhoto(await shrinkImage(el.files[0])); state.dirty = true; } catch (err) { /* not an image, or no room */ }
        renderSheet();
        return;
      }
      // The kind of options: changing to "No options" keeps the rows aside until she saves, so changing back brings them back
      // "New brand…" shows the boxes for its name
      if (el.matches("#p-brand") && state.draft) {
        readForm();
        if (el.value === NEW_BRAND && !state.draft.newBrand) state.draft.newBrand = { name: "", aliases: "" };
        state.errors = {};
        renderSheet();
        const name = document.getElementById("p-brand-name");
        if (name) name.focus();
        return;
      }
      if (el.matches("#p-option-type") && state.draft) {
        const d = state.draft;
        const before = d.optionType;
        readForm();
        d.optionType = el.value;
        if (!before && d.optionType) {
          const stock = d.options[0];
          d._stash = { none: stock };
          d.options = d._stashRows || [blankOption(d.optionType, stock)];
        } else if (before && !d.optionType) {
          d._stashRows = d.options;
          d.options = [(d._stash && d._stash.none) || blankOption("", d.options[0])];
          d.options[0].id = "default";
        }
        state.errors = {};
        renderSheet();
        return;
      }
      if (el.matches('#product-form input[name="badges"]') && state.draft) { readForm(); renderSheet(); }
    });

    // Searches ask the data layer as she types; an answer to an older search than what's typed now is dropped
    root.addEventListener("input", async e => {
      const el = e.target;
      markDirty(el);
      if (el.matches("#order-search")) {
        state.q = el.value;
        state.orderPage = 1;
        await load();
        if (state.q === el.value) keepFocus("order-search", render);
        return;
      }
      if (el.matches("#product-search")) {
        state.productQ = el.value;
        state.productPage = 1;
        await load();
        if (state.productQ === el.value) keepFocus("product-search", render);
        return;
      }
      if (el.matches("#picker")) {
        if (state.orderDraft) readOrderForm();
        else if (state.draft) readForm();
        const typed = state.pick = el.value;
        const q = typed.trim();
        // Hidden products are found too (she may sell them by DM); a set doesn't list itself or its pieces again
        const exclude = state.draft ? [state.draft.id].concat((state.draft.includes || []).map(x => x.id)) : [];
        const found = q.length < 2 ? [] : (await A.listProducts({ q, sort: "match", pageSize: 8, exclude })).items;
        if (state.pick !== typed) return;
        state.pickResults = keep(found);
        keepFocus("picker", renderSheet);
      }
    });

    // Back/forward or a link to #orders, #products… switches the tab
    window.addEventListener("hashchange", () => {
      const tab = location.hash.slice(1);
      if (TABS.includes(tab) && tab !== state.tab) { state.tab = tab; refresh(); }
    });

    // Escape closes the sheet through the dialog's own cancel event
    sheet().addEventListener("cancel", e => {
      e.preventDefault();
      tryCloseSheet();
    });
    // If the browser closes the sheet anyway (a second Escape), forget what was open
    sheet().addEventListener("close", () => { if (state.sheet) closeSheet(); });
    // Reloading or leaving the page with unsaved changes asks the browser's own question
    window.addEventListener("beforeunload", e => { if (sheetDirty() || state.settingsDirty) e.preventDefault(); });

    // Product photos: drag one onto another to put it in that place
    let dragFrom = null;
    const dropTarget = e => (dragFrom === null ? null : e.target.closest(".admin-photos [data-photo-index]"));
    root.addEventListener("dragstart", e => {
      const fig = e.target.closest && e.target.closest(".admin-photos [data-photo-index]");
      if (!fig) return;
      dragFrom = Number(fig.dataset.photoIndex);
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", String(dragFrom));
      fig.classList.add("is-dragging");
    });
    root.addEventListener("dragover", e => {
      const fig = dropTarget(e);
      if (!fig) return;
      e.preventDefault();
      document.querySelectorAll(".admin-photos .is-drop").forEach(x => x !== fig && x.classList.remove("is-drop"));
      fig.classList.add("is-drop");
    });
    root.addEventListener("drop", e => {
      const fig = dropTarget(e);
      if (!fig) return;
      e.preventDefault();
      const from = dragFrom;
      dragFrom = null;
      movePhoto(from, Number(fig.dataset.photoIndex));
    });
    root.addEventListener("dragend", () => {
      dragFrom = null;
      document.querySelectorAll(".admin-photos .is-dragging, .admin-photos .is-drop").forEach(x => x.classList.remove("is-dragging", "is-drop"));
    });

    // Photo viewer: arrow keys move (mirrored in Arabic), swiping updates the counter
    viewer().addEventListener("keydown", e => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      const forward = (e.key === "ArrowRight") !== (document.dir === "rtl");
      viewerGo(viewerAt + (forward ? 1 : -1));
    });
    let viewerFrame = 0;
    viewer().addEventListener("scroll", e => {
      if (!e.target.matches || !e.target.matches(".admin-viewer__track")) return;
      cancelAnimationFrame(viewerFrame);
      viewerFrame = requestAnimationFrame(() => {
        const i = Math.round(Math.abs(e.target.scrollLeft) / e.target.clientWidth);
        if (i !== viewerAt) viewerMark(i);
      });
    }, true);

    // New orders (and changes made elsewhere) show up without a reload: she's asked every so often and when
    // she comes back to the tab, but never while she's in the middle of something
    const check = async () => {
      if (document.hidden || !A.isLoggedIn() || state.sheet || state.dirty || state.settingsDirty) return;
      if (await A.changedSince(loadedAt)) refresh();
    };
    setInterval(check, LP.config.adminCheckEvery);
    document.addEventListener("visibilitychange", check);
  }

  LP.page = { id: "admin", standalone: true, render };
})();
