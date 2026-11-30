/* =========================================================
   Receipt page: opened with ?t=<receipt token> (10 random characters, so
   orders can't be guessed); &placed=1 right after checkout adds the thank-you.
   Shows what she has on the order now (deposit recorded, delivery fee),
   in the order's language unless the visitor picked one, and prints on one page.
   ========================================================= */
(function () {
  const params = new URLSearchParams(location.search);
  const token = params.get("t") || "";
  const placed = params.get("placed") === "1";
  let order = null;
  let loaded = false;
  let bound = false;

  function row(label, value, cls) {
    return '<div class="order-row' + (cls ? " " + cls : "") + '"><span>' + label + "</span><span>" + value + "</span></div>";
  }

  function render() {
    const t = LP.t;
    LP.applyStaticText();
    const root = document.getElementById("order-root");
    if (!loaded) return;
    root.removeAttribute("aria-busy");

    if (!order) {
      document.title = t("orderNotFound") + " · " + LP.config.brand;
      root.innerHTML = '<div class="empty">' + LP.icons.search +
        '<p class="h3">' + t("orderNotFound") + '</p><p class="text-secondary">' + t("orderNotFoundText") + "</p>" +
        '<a class="btn btn--primary" href="contact.html">' + t("navContact") + "</a></div>";
      return;
    }

    const o = order;
    const c = o.customer;
    document.title = t("receiptTitle", { n: o.number }) + " · " + LP.config.brand;

    const thanks = placed
      ? '<header class="order-hero order-hero--thanks">' +
          '<span class="order-hero__icon">' + LP.icons.check + "</span>" +
          '<h1 class="h2">' + t("orderThanksTitle") + "</h1>" +
          "<p>" + t("orderThanksText") + "</p>" +
          '<p class="order-hero__number">' + t("orderTitle", { n: o.number }) + "</p>" +
        "</header>"
      : "";

    const items = o.items.map(item => {
      const name = LP.nameHtml(item.name[LP.lang] || item.name.ar);
      return '<li class="order-item">' +
        '<img src="' + LP.thumb(LP.orderItemImage(item)) + '" alt="" width="400" height="400" loading="lazy">' +
        '<div class="order-item__body"><p class="order-item__name">' + name + "</p>" +
          '<p class="order-item__meta">' + LP.itemMeta(item) + " · " + t("qtyShort", { n: item.qty }) + " × " + LP.linePrice(item.price, 1) + "</p></div>" +
        '<strong class="order-item__price">' + LP.linePrice(item.price, item.qty) + "</strong>" +
      "</li>";
    }).join("");

    const wa = LP.config.whatsapp;
    root.innerHTML = thanks +
      '<article class="receipt" aria-labelledby="receipt-title">' +
        '<header class="receipt__head">' + LP.wordmark("p") +
          '<div class="receipt__id">' +
            (placed ? '<p class="h3" id="receipt-title">' : '<h1 class="h3" id="receipt-title">') + t("receiptTitle", { n: o.number }) + (placed ? "</p>" : "</h1>") +
            "<p>" + LP.formatDate(o.createdAt) + "</p>" +
          "</div>" +
        "</header>" +
        (o.status === "cancelled" ? '<p class="order-cancelled">' + LP.icons.close + "<span>" + t("receiptCancelled") + "</span></p>" : "") +
        '<section class="receipt__block">' +
          '<div class="order-rows">' +
            row(t("name"), LP.esc(c.name)) +
            row(t("phone"), '<span dir="ltr">' + LP.esc(LP.maskPhone(c.phone)) + "</span>") +
            row(t("city"), LP.label("cities", c.city) + (c.area ? " · " + LP.esc(c.area) : "")) +
            row(t("inspection"), t(c.inspection ? "yes" : "no")) +
            (c.notes ? row(t("notes"), LP.esc(c.notes)) : "") +
          "</div>" +
        "</section>" +
        '<section class="receipt__block"><ul class="order-items">' + items + "</ul></section>" +
        '<section class="receipt__block"><div class="order-rows">' +
          row(t("subtotal"), LP.totalText(o.subtotal, o.tbd)) +
          row(t("delivery"), LP.feeText(o.deliveryFee)) +
          row(t("total"), LP.totalText(o.total, o.tbd), "order-row--total") +
          (o.depositRequired > 0 || o.depositPaid > 0 ? row(t("depositPaid"), LP.formatPrice(o.depositPaid)) : "") +
          row(t("balanceDue"), LP.totalText(o.balance, o.tbd), "order-row--strong") +
          row(t("paymentTitle"), t("paymentCod")) +
        "</div>" +
        // Pre-order pieces wait for the deposit (arranged by message)
        (o.depositRequired > o.depositPaid && o.status !== "cancelled"
          ? '<p class="notice notice--preorder">' + LP.icons.info + "<span>" + t("depositDueNow", { amount: LP.formatPrice(o.depositRequired - o.depositPaid), pct: LP.depositPercent }) + " " + t("depositHow") + "</span></p>" : "") +
        "</section>" +
        '<footer class="receipt__foot">' +
          (wa ? '<a class="link" href="https://wa.me/' + wa + '" target="_blank" rel="noopener">' + LP.icons.whatsapp + '<span dir="ltr">+' + LP.esc(wa) + "</span></a>" : "") +
          '<a class="link" href="' + LP.config.instagramUrl + '" target="_blank" rel="noopener">' + LP.icons.instagram + LP.handle() + "</a>" +
        "</footer>" +
      "</article>" +
      '<div class="order-link">' +
        "<p>" + t("saveLinkText") + "</p>" +
        '<button class="link" type="button" data-copy-link>' + t("copyLink") + "</button>" +
      "</div>" +
      '<div class="order-actions">' +
        '<button class="btn btn--primary" type="button" data-print>' + t("printReceipt") + "</button>" +
        '<a class="btn btn--secondary" href="shop.html">' + t("continueShopping") + "</a>" +
      "</div>";
    bind();
  }

  function bind() {
    if (bound) return;
    bound = true;
    document.addEventListener("click", async e => {
      if (e.target.closest("[data-print]")) { window.print(); return; }
      if (e.target.closest("[data-copy-link]")) {
        // Share the plain link, without the "just placed" flag
        const url = location.origin + location.pathname + "?t=" + encodeURIComponent(token);
        if (await LP.copyText(url)) LP.toast("<span>" + LP.t("linkCopied") + "</span>");
      }
    });
  }

  // No first-visit language popup here: the receipt opens in the order's language, with the switch in the header
  LP.page = { id: "order", render, noLangPicker: true };

  LP.api.getOrder(token).then(o => {
    order = o;
    loaded = true;
    // Opened on another phone without a language picked: the language it was ordered in
    const relang = o && !LP.langChosen && o.lang !== LP.lang;
    if (relang) LP.lang = o.lang;
    if (document.readyState !== "loading") { if (relang) LP.renderAll(); else render(); }
  });
})();
