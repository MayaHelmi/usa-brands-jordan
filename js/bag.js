/* =========================================================
   Bag page and checkout: items, quantities, summary with the delivery
   fee for the chosen governorate, the set suggestion, the deposit due for
   pre-order pieces, the delivery details (phone typed twice, notes,
   inspection on delivery) and placing the order (cash on delivery).
   The order is saved through LP.api and the customer lands on its receipt.
   ========================================================= */
(function () {
  const form = { name: "", phone: "", phoneConfirm: "", city: "", area: "", address: "", notes: "", inspection: false };
  let problems = {};      // "id|option" → { reason, left }, from the last attempt
  let removed = null;     // the piece just removed (undo)
  let placing = false;
  let orderKey = "";      // same key for every try of this checkout, so a retry can't place it twice
  let bound = false;
  const NOTES_MAX = 300;

  const lineKey = item => item.id + "|" + (item.option || "");

  function itemIssue(item) {
    const p = LP.getProduct(item.id);
    if (!p) return { reason: "unavailable" };
    if (LP.stockFor(p, item.option) === "soldout") return { reason: "soldOut" };
    return problems[lineKey(item)] || null;
  }
  const issueText = issue => (issue.reason === "soldOut" ? LP.t("soldOut")
    : issue.reason === "stock" ? LP.t("onlyLeft", { n: issue.left })
    : LP.t("itemUnavailable"));

  function itemsHtml(items) {
    const rows = items.map((item, i) => {
      const p = LP.getProduct(item.id);
      const issue = itemIssue(item);
      const remove = '<button class="bag-item__remove" type="button" data-remove="' + i + '">' + LP.t("remove") + "</button>";
      if (!p) {
        return '<li class="bag-item bag-item--issue"><div class="bag-item__ph"></div><div class="bag-item__body">' +
          '<p class="bag-item__issue">' + LP.t("itemUnavailable") + "</p>" + remove + "</div></li>";
      }
      const img = LP.lineImage(p, item);
      const href = "product.html?id=" + p.id;
      return '<li class="bag-item' + (issue ? " bag-item--issue" : "") + '">' +
        '<a href="' + href + '"><img src="' + LP.thumb(img) + '" alt="" width="400" height="400" loading="lazy"></a>' +
        '<div class="bag-item__body">' +
          '<div class="bag-item__top"><a class="h3" href="' + href + '">' + LP.nameHtml(p.name[LP.lang]) + "</a>" +
          "<strong>" + LP.linePrice(LP.priceFor(p, item.option).price, item.qty) + "</strong></div>" +
          '<p class="bag-item__meta">' + LP.itemMeta(item) + "</p>" +
          (issue ? '<p class="bag-item__issue">' + issueText(issue) + "</p>" : "") +
          '<div class="bag-item__bottom">' +
            '<div class="qty" aria-label="' + LP.t("qtyLabel") + '">' +
              '<button type="button" data-step="' + i + '" data-delta="-1" aria-label="' + LP.t("decrease") + '">−</button>' +
              "<output>" + item.qty + "</output>" +
              '<button type="button" data-step="' + i + '" data-delta="1" aria-label="' + LP.t("increase") + '"' +
                (item.qty >= LP.availability(p, item.option).max ? " disabled" : "") + ">+</button>" +
            "</div>" + remove +
          "</div>" +
        "</div>" +
      "</li>";
    });
    // The piece just removed stays in its spot with an Undo button
    if (removed) rows.splice(Math.min(removed.index, rows.length), 0, LP.removedRow(removed, "bag-item", "data-undo"));
    return rows.join("");
  }

  function field(id, labelKey, input, hint) {
    return '<div class="field"><label class="field__label" for="' + id + '">' + LP.t(labelKey) + "</label>" + input +
      (hint !== undefined ? '<p class="field__hint" id="' + id + '-hint">' + hint + "</p>" : "") +
      '<p class="field__error" id="' + id + '-error"></p></div>';
  }

  function notesHint() {
    return form.notes.length >= 250 ? LP.t("charsLeft", { n: NOTES_MAX - form.notes.length }) : "";
  }

  function formHtml() {
    const cities = LP.config.cities.map(c => '<option value="' + c + '"' + (form.city === c ? " selected" : "") + ">" + LP.label("cities", c) + "</option>").join("");
    const phone = (id, name, value, auto) => '<input class="input" id="' + id + '" name="' + name + '" type="tel" inputmode="tel" autocomplete="' + auto + '" required dir="ltr" value="' + LP.esc(value) + '">';
    return '<form class="order-form" id="order-form" novalidate>' +
      '<h2 class="h3">' + LP.t("yourDetails") + "</h2>" +
      field("f-name", "name", '<input class="input" id="f-name" name="name" autocomplete="name" required maxlength="60" value="' + LP.esc(form.name) + '">') +
      field("f-phone", "phone", phone("f-phone", "phone", form.phone, "tel"), LP.t("phoneHint")) +
      field("f-phoneConfirm", "phoneConfirm", phone("f-phoneConfirm", "phoneConfirm", form.phoneConfirm, "off")) +
      field("f-city", "city", '<select class="select" id="f-city" name="city" autocomplete="address-level1" required><option value="">' + LP.t("chooseCity") + "</option>" + cities + "</select>") +
      field("f-area", "area", '<input class="input" id="f-area" name="area" autocomplete="address-level2" required maxlength="60" value="' + LP.esc(form.area) + '">') +
      field("f-address", "address", '<input class="input" id="f-address" name="address" autocomplete="street-address" required maxlength="200" placeholder="' + LP.t("addressPlaceholder") + '" value="' + LP.esc(form.address) + '">') +
      field("f-notes", "notes", '<textarea class="textarea" id="f-notes" name="notes" maxlength="' + NOTES_MAX + '" placeholder="' + LP.t("notesPlaceholder") + '" aria-describedby="f-notes-hint">' + LP.esc(form.notes) + "</textarea>", notesHint()) +
      '<label class="check"><input type="checkbox" name="inspection"' + (form.inspection ? " checked" : "") + '><span><strong>' + LP.t("inspection") + "</strong><small>" + LP.t("inspectionHint") + "</small></span></label>" +
      '<fieldset class="pay"><legend class="field__label">' + LP.t("paymentTitle") + "</legend>" +
        '<label class="pay__option"><input type="radio" name="payment" value="cod" checked><span><strong>' + LP.t("paymentCod") + "</strong>" + LP.t("paymentCodText") + "</span></label>" +
      "</fieldset>" +
      '<p class="notice">' + LP.icons.info + "<span>" + LP.t("noReturns") + "</span></p>" +
      '<p class="field__error" id="order-error" role="alert"></p>' +
      '<button class="btn btn--primary btn--block" type="submit" id="place-order"' + (placing ? " disabled" : "") + ">" + placeLabel() + "</button>" +
    "</form>";
  }

  function totals() {
    const subtotal = LP.bag.subtotal();
    const fee = form.city ? LP.cityFee(LP.deliveryFees, form.city) : null;
    return { subtotal, fee, total: subtotal + (fee || 0), tbd: LP.bag.hasTbd(), deposit: LP.depositFor(LP.bag.lines(), LP.depositPercent) };
  }

  // "Place order · 87.00 JD" once the total is known
  function placeLabel() {
    if (placing) return LP.t("placingOrder");
    const s = totals();
    return LP.t("placeOrder") + (form.city ? " · " + LP.totalText(s.total, s.tbd) : "");
  }

  function summaryRowsHtml() {
    const s = totals();
    const feeCell = !form.city ? '<span class="text-secondary">' + LP.t("chooseCity") + "</span>"
      : s.fee === null ? '<span class="text-secondary">' + LP.t("feeByMessage") + "</span>"
      : "<span>" + LP.formatPrice(s.fee) + "</span>";
    // The set suggestion sits above the total (one per piece)
    const offers = LP.bag.items().map((item, i) => LP.setOfferHtml(item, i)).join("");
    return '<div class="summary__row"><span>' + LP.t("subtotal") + "</span><span>" + LP.totalText(s.subtotal, s.tbd) + "</span></div>" +
      '<div class="summary__row"><span>' + LP.t("delivery") + "</span>" + feeCell + "</div>" +
      offers +
      '<div class="summary__row summary__row--total"><span>' + LP.t("total") + "</span><span>" + LP.totalText(s.total, s.tbd) + "</span></div>" +
      // Pre-orders need a deposit before they're ordered from the US (her page policy); arranged by message
      (s.deposit > 0 ? '<div class="notice notice--preorder">' + LP.icons.info + "<div><strong>" + LP.t("depositDueNow", { amount: LP.formatPrice(s.deposit), pct: LP.depositPercent }) + "</strong><p>" + LP.t("depositHow") + "</p></div></div>" : "");
  }

  function updateSummary() {
    const rows = document.getElementById("summary-rows");
    if (rows) rows.innerHTML = summaryRowsHtml();
    const btn = document.getElementById("place-order");
    if (btn) btn.textContent = placeLabel();
  }

  function render() {
    LP.applyStaticText();
    const items = LP.bag.items();
    const root = document.getElementById("bag-root");

    if (!items.length) {
      root.innerHTML = (removed ? '<ul class="bag-items">' + itemsHtml(items) + "</ul>" : "") +
        '<div class="empty">' + LP.icons.bag +
        '<p class="h3">' + LP.t("bagEmpty") + '</p><p class="text-secondary">' + LP.t("bagEmptyText") + "</p>" +
        '<a class="btn btn--primary" href="shop.html">' + LP.t("heroCta") + "</a></div>";
      bind();
      return;
    }

    root.innerHTML = '<div class="bag">' +
      '<ul class="bag-items">' + itemsHtml(items) + "</ul>" +
      '<aside class="summary">' +
        '<div class="summary__rows" id="summary-rows">' + summaryRowsHtml() + "</div>" +
        formHtml() +
      "</aside>" +
    "</div>";
    bind();
  }

  function validate() {
    let ok = true;
    const set = (id, msg) => {
      const input = document.getElementById(id);
      document.getElementById(id + "-error").textContent = msg || "";
      input.setAttribute("aria-invalid", msg ? "true" : "false");
      if (msg && ok) { input.focus(); ok = false; }
    };
    set("f-name", form.name.trim().length >= 2 ? "" : LP.t("errName"));
    set("f-phone", LP.validPhone(form.phone) ? "" : LP.t("invalidPhone"));
    set("f-phoneConfirm", !LP.validPhone(form.phone) || LP.normPhone(form.phone) === LP.normPhone(form.phoneConfirm) ? "" : LP.t("errPhoneMatch"));
    set("f-city", form.city ? "" : LP.t("errCity"));
    set("f-area", form.area.trim().length >= 2 ? "" : LP.t("errArea"));
    set("f-address", form.address.trim().length >= 5 ? "" : LP.t("errAddress"));
    return ok;
  }

  function showOrderError(msg) {
    const el = document.getElementById("order-error");
    if (el) el.textContent = msg;
  }

  async function placeOrder() {
    if (placing) return;
    const items = LP.bag.items();
    if (items.some(itemIssue)) { showOrderError(LP.t("removeUnavailable")); return; }
    if (!validate()) return;
    placing = true;
    const btn = document.getElementById("place-order");
    btn.disabled = true;
    btn.textContent = LP.t("placingOrder");
    orderKey = orderKey || LP.uid();
    try {
      // The prices she sees: if one changed since the page loaded, the order is refused and she sees the new ones
      const seen = items.map(item => ({ id: item.id, option: item.option || "", price: LP.priceFor(LP.getProduct(item.id), item.option).price }));
      const order = await LP.api.createOrder({ items, customer: Object.assign({}, form), lang: LP.lang, key: orderKey, seen });
      LP.bag.clear();
      location.href = "order.html?t=" + encodeURIComponent(order.token) + "&placed=1";
    } catch (err) {
      placing = false;
      if (err.code === "items") {
        // Something changed since it went in the bag (sold out, fewer left): show it on the piece
        // A price that changed: the bag shows the new one (the shop's prices are loaded again)
        problems = {};
        err.problems.filter(p => p.reason !== "price").forEach(p => { problems[p.id + "|" + (p.option || "")] = p; });
        const repriced = err.problems.some(p => p.reason === "price");
        if (repriced) await LP.boot();
        render();
        showOrderError(LP.t(Object.keys(problems).length ? "removeUnavailable" : "pricesChanged"));
      } else {
        btn.disabled = false;
        btn.textContent = placeLabel();
        showOrderError(LP.t(err.code === "customer" ? "checkDetails" : "orderFailed"));
      }
    }
  }

  function bind() {
    if (bound) return;
    bound = true;

    document.addEventListener("click", e => {
      if (LP.page.id === "bag" && e.target.closest("#summary-rows") && LP.handleSetOffer(e)) return;
      // Removing a piece (or stepping down from 1) can be undone right there, instead of asking first
      const step = e.target.closest("[data-step]");
      if (step) {
        const i = Number(step.dataset.step);
        const item = LP.bag.items()[i];
        if (item) { delete problems[lineKey(item)]; removed = LP.bag.setQty(i, item.qty + Number(step.dataset.delta)); }
        render();
        return;
      }
      const rm = e.target.closest("[data-remove]");
      if (rm) {
        const item = LP.bag.items()[Number(rm.dataset.remove)];
        if (item) delete problems[lineKey(item)];
        removed = LP.bag.remove(Number(rm.dataset.remove));
        render();
        const undo = document.querySelector("[data-undo]");
        if (undo) undo.focus();
        return;
      }
      if (e.target.closest("[data-undo]")) {
        const r = removed;
        removed = null;
        LP.bag.restore(r);
        render();
        const back = document.querySelectorAll("[data-remove]")[r.index];
        if (back) back.focus();
      }
    });

    const take = e => {
      if (!e.target.closest("#order-form") || !(e.target.name in form)) return false;
      form[e.target.name] = e.target.type === "checkbox" ? e.target.checked : e.target.value;
      return true;
    };
    document.addEventListener("input", e => {
      if (!take(e)) return;
      if (e.target.name === "notes") document.getElementById("f-notes-hint").textContent = notesHint();
    });
    document.addEventListener("change", e => {
      if (take(e) && e.target.name === "city") updateSummary();
    });
    document.addEventListener("submit", e => {
      if (!e.target.matches("#order-form")) return;
      e.preventDefault();
      placeOrder();
    });
    // The set was switched in (or turned down) from the summary
    document.addEventListener("lp:bag", () => { if (!placing) render(); });
  }

  LP.page = { id: "bag", render };


  // From the bag drawer's checkout button: go straight to the delivery details
  if (location.hash === "#checkout") {
    window.addEventListener("load", () => {
      const f = document.getElementById("order-form");
      if (f) f.scrollIntoView({ behavior: "smooth", block: "start" });
    }, { once: true });
  }
})();
