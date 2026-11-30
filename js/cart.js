/* =========================================================
   Bag drawer: slides in after "Add to bag" and from the bag
   icon in the header.
   • The pieces, with quantity and remove (and Undo)
   • A set suggestion under a piece that one of her sets includes
   • Subtotal, the deposit due for pre-order pieces, and a checkout
     button with the total in it
   The full bag page (bag.html) is the checkout.
   ========================================================= */
(function () {
  let dialog = null;
  let removed = null;   // the piece just removed, kept in its place with an Undo button

  /* ---------- Pieces ---------- */
  // "Linen set removed from your bag · Undo", in the spot the piece was
  LP.removedRow = function (r, className, undoAttr) {
    const p = LP.getProduct(r.item.id);
    return '<li class="' + className + ' is-removed"><p>' + LP.t("removedItem", { name: p ? LP.nameHtml(p.name[LP.lang]) : LP.t("itemUnavailable") }) + "</p>" +
      '<button class="link" type="button" ' + undoAttr + ">" + LP.t("undo") + "</button></li>";
  };
  const withRemoved = (rows, className, undoAttr) => {
    if (removed) rows.splice(Math.min(removed.index, rows.length), 0, LP.removedRow(removed, className, undoAttr));
    return rows.join("");
  };
  /* ---------- Set suggestion ----------
     A piece in the bag that one of her sets includes: "add X JD and get the rest — save Y JD".
     extra = set price − piece price; saving = the other pieces' prices − extra
     (shown only when every other piece has a price and it's above 0). Biggest saving wins. */
  const dismissKey = item => item.id + "|" + (item.option || "");
  const dismissed = () => { try { return JSON.parse(sessionStorage.getItem("ub_set_no") || "[]"); } catch (e) { return []; } };
  LP.dismissSetOffer = item => { try { sessionStorage.setItem("ub_set_no", JSON.stringify(dismissed().concat(dismissKey(item)))); } catch (e) { /* private mode */ } };

  LP.setOffer = function (item) {
    const p = LP.getProduct(item.id);
    if (!p || !LP.hasPrice(p) || dismissed().includes(dismissKey(item))) return null;
    const inBag = new Set(LP.bag.items().map(i => i.id));
    const offers = LP.products.filter(s => s.includes && s.includes.length && !LP.hasChoices(s) &&
        !inBag.has(s.id) && LP.hasPrice(s) && LP.stockFor(s) !== "soldout")
      .map(set => {
        const k = set.includes.findIndex(x => x.id === item.id && (!x.option || x.option === item.option));
        if (k < 0) return null;
        const others = set.includes.filter((_, i) => i !== k);
        const priced = others.every(x => LP.getProduct(x.id) && LP.hasPrice(LP.getProduct(x.id)));
        const extra = Math.round((set.price - p.price) * 100) / 100;
        const value = others.reduce((sum, x) => sum + (LP.getProduct(x.id) ? Number(LP.getProduct(x.id).price) || 0 : 0), 0);
        const saving = priced && extra > 0 ? Math.round((value - extra) * 100) / 100 : 0;
        const names = others.map(x => {
          const o = LP.getProduct(x.id);
          const piece = o && x.option ? LP.optionOf(o, x.option) : null;
          return o ? LP.nameHtml(o.name[LP.lang]) + (piece ? " (" + LP.esc(piece.name) + ")" : "") : "";
        }).filter(Boolean);
        return { set, extra, saving: saving > 0 ? saving : 0, names };
      })
      .filter(Boolean)
      .sort((a, b) => b.saving - a.saving);
    return offers[0] || null;
  };

  // The suggestion's box; switching puts the set in place of one of this piece
  LP.setOfferHtml = function (item, index) {
    const o = LP.setOffer(item);
    if (!o) return "";
    const name = LP.nameHtml(o.set.name[LP.lang]);
    const msg = o.saving > 0
      ? LP.t("setOffer", { set: name, extra: LP.formatPrice(o.extra), items: o.names.join("، "), saving: LP.formatPrice(o.saving) })
      : LP.t("setOfferPlain", { set: name, items: o.names.join("، ") });
    return '<div class="set-offer">' + LP.icons.gift +
      '<div class="set-offer__body"><p>' + msg + "</p>" +
        '<div class="set-offer__actions">' +
          '<button class="btn btn--secondary" type="button" data-set-switch="' + index + '" data-set-id="' + o.set.id + '">' + LP.t("setSwitch") + "</button>" +
          '<button class="link" type="button" data-set-no="' + index + '">' + LP.t("setNoThanks") + "</button>" +
        "</div></div></div>";
  };

  // Shared by the drawer and the checkout page
  LP.handleSetOffer = function (e) {
    const sw = e.target.closest("[data-set-switch]");
    if (sw) {
      const i = Number(sw.dataset.setSwitch);
      const item = LP.bag.items()[i];
      if (!item) return true;
      LP.bag.setQty(i, item.qty - 1);
      LP.bag.add(sw.dataset.setId, 1);
      return true;
    }
    const no = e.target.closest("[data-set-no]");
    if (no) {
      const item = LP.bag.items()[Number(no.dataset.setNo)];
      if (item) LP.dismissSetOffer(item);
      document.dispatchEvent(new CustomEvent("lp:bag"));
      return true;
    }
    return false;
  };

  // Subtotal and, with pre-order pieces, the deposit due now
  LP.bagRowsHtml = function () {
    const deposit = LP.depositFor(LP.bag.lines(), LP.depositPercent);
    return '<div class="summary__row"><span>' + LP.t("subtotal") + "</span><span>" + LP.totalText(LP.bag.subtotal(), LP.bag.hasTbd()) + "</span></div>" +
      (deposit > 0 ? '<div class="summary__row"><span>' + LP.t("depositDue", { pct: LP.depositPercent }) + "</span><span>" + LP.formatPrice(deposit) + "</span></div>" : "");
  };

  function itemsHtml(items) {
    const t = LP.t;
    return items.map((item, i) => {
      const p = LP.getProduct(item.id);
      if (!p) {
        return '<li class="cart-item"><span class="cart-item__ph"></span><div class="cart-item__body"><p class="cart-item__issue">' + t("itemUnavailable") + "</p>" +
          '<button class="link" type="button" data-cart-remove="' + i + '">' + t("remove") + "</button></div></li>";
      }
      const href = "product.html?id=" + p.id;
      return '<li class="cart-item">' +
        '<a href="' + href + '"><img src="' + LP.thumb(LP.lineImage(p, item)) + '" alt="" width="400" height="400" loading="lazy"></a>' +
        '<div class="cart-item__body">' +
          '<div class="cart-item__top"><a class="cart-item__name" href="' + href + '">' + LP.nameHtml(p.name[LP.lang]) + "</a>" +
            "<strong>" + LP.linePrice(LP.priceFor(p, item.option).price, item.qty) + "</strong></div>" +
          '<p class="cart-item__meta">' + LP.itemMeta(item) + "</p>" +
          (LP.stockFor(p, item.option) === "soldout" ? '<p class="cart-item__issue">' + t("soldOut") + "</p>" : "") +
          '<div class="cart-item__bottom">' +
            '<div class="qty qty--small" aria-label="' + t("qtyLabel") + '">' +
              '<button type="button" data-cart-step="' + i + '" data-delta="-1" aria-label="' + t("decrease") + '">−</button>' +
              "<output>" + item.qty + "</output>" +
              '<button type="button" data-cart-step="' + i + '" data-delta="1" aria-label="' + t("increase") + '">+</button>' +
            "</div>" +
            '<button class="link cart-item__remove" type="button" data-cart-remove="' + i + '">' + t("remove") + "</button>" +
          "</div>" +
          LP.setOfferHtml(item, i) +
        "</div></li>";
    });
  }

  /* ---------- Render ---------- */
  function render() {
    if (!dialog) return;
    const t = LP.t;
    const items = LP.bag.items();
    const count = LP.bag.count();
    const head = '<header class="cart__head">' +
        '<h2 class="h3" id="cart-title">' + t("cartTitle") + (count ? ' <span class="cart__count">(' + count + ")</span>" : "") + "</h2>" +
        '<button class="icon-btn" type="button" data-cart-close aria-label="' + t("close") + '">' + LP.icons.close + "</button>" +
      "</header>";
    if (!items.length) {
      dialog.innerHTML = '<div class="cart__panel">' + head +
        '<div class="cart__body cart__body--empty">' +
          (removed ? '<ul class="cart-items">' + withRemoved([], "cart-item", "data-cart-undo") + "</ul>" : "") +
          '<div class="empty">' + LP.icons.bag +
          '<p class="h3">' + t("bagEmpty") + '</p><p class="text-secondary">' + t("bagEmptyText") + "</p>" +
          '<a class="btn btn--primary" href="shop.html">' + t("heroCta") + "</a></div>" +
        "</div></div>";
      return;
    }
    dialog.innerHTML = '<div class="cart__panel">' + head +
      '<div class="cart__body">' +
        '<ul class="cart-items">' + withRemoved(itemsHtml(items), "cart-item", "data-cart-undo") + "</ul>" +
      "</div>" +
      '<footer class="cart__foot">' +
        '<div class="cart__rows">' + LP.bagRowsHtml() + "</div>" +
        '<a class="btn btn--primary btn--block" href="bag.html#checkout">' + t("cartCheckout", { total: LP.totalText(LP.bag.subtotal(), LP.bag.hasTbd()) }) + "</a>" +
        '<p class="cart__note">' + t("cartNote") + "</p>" +
        '<button class="link" type="button" data-cart-close>' + t("continueShopping") + "</button>" +
      "</footer></div>";
  }

  function build() {
    dialog = document.createElement("dialog");
    dialog.className = "cart";
    dialog.id = "cart-drawer";
    dialog.setAttribute("aria-labelledby", "cart-title");
    document.body.appendChild(dialog);
    dialog.addEventListener("click", e => {
      if (e.target === dialog || e.target.closest("[data-cart-close]")) { LP.closeDialog(dialog); return; }
      if (LP.handleSetOffer(e)) return;
      // Removing a piece (or stepping down from 1) can be undone right there, instead of asking first.
      // A new change ends the last undo offer.
      const step = e.target.closest("[data-cart-step]");
      if (step) {
        const i = Number(step.dataset.cartStep);
        const item = LP.bag.items()[i];
        if (!item) return;
        removed = null;
        removed = LP.bag.setQty(i, item.qty + Number(step.dataset.delta));
        if (removed) render();
        return;
      }
      const remove = e.target.closest("[data-cart-remove]");
      if (remove) {
        removed = null;
        removed = LP.bag.remove(Number(remove.dataset.cartRemove));
        render();
        const undo = dialog.querySelector("[data-cart-undo]");
        if (undo) undo.focus();
        return;
      }
      if (e.target.closest("[data-cart-undo]")) {
        const r = removed;
        removed = null;
        LP.bag.restore(r);
        const back = dialog.querySelectorAll("[data-cart-remove]")[r.index];
        if (back) back.focus();
      }
    });
    // The undo offer ends when the drawer closes
    dialog.addEventListener("close", () => { removed = null; });
    // Quantity or bag changed anywhere: refresh while open
    document.addEventListener("lp:bag", () => { if (dialog.open) render(); });
    document.addEventListener("lp:lang", render);
  }

  LP.cart = {
    open() {
      if (!dialog) build();
      render();
      if (!dialog.open) LP.openDialog(dialog);
    }
  };

  // The bag icon in the header opens the drawer (the bag page itself keeps the link)
  document.addEventListener("click", e => {
    const link = e.target.closest("[data-open-bag]");
    if (!link || LP.page && LP.page.id === "bag" || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    LP.cart.open();
  });
})();
