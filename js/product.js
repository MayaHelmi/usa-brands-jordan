/* =========================================================
   Product page: gallery, brand, price, options (shades, colours, sizes, scents), stock
   (in Jordan or pre-order), add to bag (with fly animation),
   buy now, sticky add-to-bag on mobile, details / delivery /
   returns
   ========================================================= */
(function () {
  const params = new URLSearchParams(location.search);
  let bound = false;
  let product = null;
  let choices = [];
  let option = "";   // the chosen option's id
  const chosen = () => choices.find(x => x.id === option);
  // The product, once the page has loaded the store (LP.boot). The chosen option stays chosen across
  // redraws; at first it's one she has here when she has any, else one that can be pre-ordered, else the first.
  function pick() {
    product = LP.getProduct(params.get("id"));
    choices = LP.hasChoices(product) ? product.options : [];
    const optionIn = state => choices.find(x => LP.unitAvailability(x).state === state);
    if (!chosen()) option = choices.length ? (optionIn("ready") || optionIn("preorder") || choices[0]).id : "";
  }

  function renderNotFound() {
    document.getElementById("main").innerHTML =
      '<div class="empty">' + LP.icons.search + '<p class="h3">' + LP.t("noResults") + '</p><a class="btn btn--primary" href="shop.html">' + LP.t("shop") + "</a></div>";
  }

  function renderGallery() {
    const imgs = LP.imagesFor(product);
    // A product with options opens on the chosen option's photo
    if (choices.length) imgs[0] = LP.optionImage(product, chosen());
    const name = LP.esc(LP.brandName(product.brand) + " " + product.name[LP.lang]);
    const track = document.getElementById("track");
    track.setAttribute("aria-label", name);
    // Photos after the first wait until it has loaded, so the first one shows sooner
    track.innerHTML = imgs.map((src, i) =>
      '<figure class="gallery__photo"><img ' + (i ? 'data-src="' + src + '" sizes="' + LP.config.images.sizes.gallery + '"' + LP.toneAttr(src) : LP.imgAttrs(src, "gallery")) + ' alt="' + name + " " + (i + 1) + '" width="800" height="800"' + (i ? ' loading="lazy"' : ' fetchpriority="high"') + ' data-index="' + i + '"></figure>').join("");
    const first = track.querySelector("img");
    const loadRest = () => track.querySelectorAll("img[data-src]").forEach(img => {
      LP.setImage(img, img.dataset.src);
      img.removeAttribute("data-src");
    });
    if (first.complete) loadRest();
    else {
      first.addEventListener("load", loadRest, { once: true });
      first.addEventListener("error", loadRest, { once: true });
    }
    document.getElementById("thumbs").innerHTML = imgs.length > 1 ? imgs.map((src, i) =>
      '<button type="button" data-thumb="' + i + '" aria-label="' + LP.t("image") + " " + (i + 1) + '"' + (i === 0 ? ' aria-current="true"' : "") + '><img src="' + LP.thumb(src) + '" alt="" width="400" height="400" loading="lazy"></button>').join("") : "";
    document.getElementById("dots").innerHTML = imgs.length > 1 ? imgs.map((_, i) => "<span" + (i === 0 ? ' class="is-active"' : "") + "></span>").join("") : "";
    track.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }

  // In stock in Jordan, or pre-order from the US: the label, what it means, and the button's words
  function renderStock() {
    const t = LP.t;
    const state = LP.stockFor(product, option);
    const pre = state === "preorder";
    const out = state === "soldout";
    const stock = document.getElementById("p-stock");
    stock.className = "stock" + (out ? " is-out" : pre ? " is-preorder" : "");
    stock.innerHTML = '<i class="stock__dot"></i>' + t(out ? "soldOut" : pre ? "stockPreorder" : "stockReady");
    const weeks = LP.config.preorderWeeks;
    document.getElementById("p-stock-text").textContent = out ? t("soldOutText") : pre ? t("stockPreorderText", Object.assign({ pct: LP.depositPercent }, weeks)) : t("stockReadyText");
    document.getElementById("p-stock-box").classList.toggle("is-preorder", pre);
    document.getElementById("p-stock-box").classList.toggle("is-out", out);
    // Sold out: the add button gives way to a message to her asking if it's coming back
    const label = t(out ? "soldOutMessage" : pre ? "preorderNow" : "addToBag");
    document.querySelector("#main-cta [type=submit]").hidden = out;
    document.getElementById("sticky-add").textContent = label;
    const message = document.getElementById("p-message");
    message.hidden = !out;
    if (out) message.outerHTML = LP.messageLink(product).replace("<a ", '<a id="p-message" ');
    else document.querySelector("#main-cta [type=submit]").textContent = label;
    // Buy now is for pieces in stock; a pre-order goes through the bag (it needs a deposit)
    document.getElementById("buy-now").hidden = out || pre;
  }

  /* ---------- Details, delivery, returns ---------- */
  // "Makeup · Lips"; just "Skincare" when the main category holds only one
  const group = () => LP.groupOf(product.category);
  function categoryText() {
    const g = group();
    return LP.label("groups", g) + (LP.config.categoryGroups[g].length > 1 ? " · " + LP.label("categories", product.category) : "");
  }

  /* ---------- Options ----------
     A swatch per shade or colour in its real colour (sizes and scents show their name), the chosen
     one's name beside the label. Hovering a swatch shows that option on the big photo; tapping one chooses it. */
  function renderOptions() {
    const el = document.getElementById("p-shades");
    el.hidden = !choices.length;
    if (!choices.length) return;
    const t = (key, vars) => LP.tOpt(product, key, vars);
    const named = ["size", "scent"].includes(product.optionType) || choices.some(x => !x.color);
    el.innerHTML = '<p class="shades__label">' + t("optionLabel") + ' <strong id="p-shade-name">' + LP.esc(chosen().name) + "</strong>" +
        ' <span class="shades__count">' + t("optionsCount", { n: choices.length }) + "</span></p>" +
      '<div class="shades__list" role="radiogroup" aria-label="' + t("optionLabel") + '">' +
      choices.map((x, k) => '<button class="swatch' + (named ? " swatch--size" : "") + '" type="button" role="radio" aria-checked="' + (x.id === option) + '" aria-label="' + LP.esc(x.name) + '" title="' + LP.esc(x.name) +
        '" data-option="' + k + '"' + (named ? ">" + LP.esc(x.name) : ' style="--swatch: ' + LP.esc(x.color) + '">') + "</button>").join("") + "</div>";
  }
  // Puts an option's photo in the first place of the gallery (the big photo and its small copy)
  function showOption(k) {
    const src = LP.optionImage(product, choices[k]);
    const img = document.querySelector('#track img[data-index="0"]');
    if (img) LP.setImage(img, src);
    const thumb = document.querySelector('#thumbs [data-thumb="0"] img');
    if (thumb) thumb.src = LP.thumb(src);
  }
  function chooseOption(k) {
    option = choices[k].id;
    renderOptions();
    renderPrice();
    renderStock();
    renderQty();
    renderInfo();
    showOption(k);
    showPhoto(0);
  }

  // The chosen option's own price, or the product's
  function renderPrice() {
    const html = LP.priceHtml(LP.priceFor(product, option));
    document.getElementById("p-price").innerHTML = html;
    document.getElementById("sticky-price").innerHTML = html;
  }

  /* ---------- Size (shoes) ---------- */
  function renderSize() {
    const el = document.getElementById("p-size");
    if (product.size) el.innerHTML = LP.t("sizeLine", { size: LP.esc(product.size) });
    else if (product.category === "shoes" && !choices.length)
      el.innerHTML = '<a class="link" href="' + LP.esc(LP.messageUrl(LP.t("sizeMessageText", { name: LP.brandName(product.brand) + " " + product.name[LP.lang] }))) +
        '" target="_blank" rel="noopener">' + LP.t("sizeAsk") + "</a>";
    el.hidden = !el.innerHTML;
  }

  function renderInfo() {
    const t = LP.t;
    const spec = [
      [t("specBrand"), '<a class="link" href="shop.html?brand=' + product.brand + '">' + LP.esc(LP.brandName(product.brand)) + "</a>"],
      [t("specCategory"), categoryText()],
      [t("specStock"), LP.stockFor(product, option) === "soldout" ? t("soldOut") : LP.label("stock", LP.stockFor(product, option))],
      product.size ? [t("specSize"), LP.esc(product.size)] : null
    ].filter(Boolean);
    document.getElementById("p-details").innerHTML = "<p>" + LP.esc(product.desc[LP.lang]) + "</p>" +
      '<dl class="spec">' + spec.map(([k, v]) => "<div><dt>" + k + "</dt><dd>" + v + "</dd></div>").join("") + "</dl>" +
      (product.post ? '<a class="link" href="https://www.instagram.com/p/' + product.post + '/" target="_blank" rel="noopener">' + LP.icons.instagram + "<span>" + t("seeOnInstagram") + "</span></a>" : "");

    const policy = LP.content.policies;
    document.getElementById("p-delivery").innerHTML =
      "<p>" + LP.esc(LP.fillText(LP.tx(policy.delivery))) + "</p>" +
      "<p>" + LP.esc(LP.fillText(LP.tx(policy.payment))) + "</p>";
    document.getElementById("p-returns").innerHTML =
      "<p>" + LP.tx(policy.returns) + '</p><a class="link" href="help.html">' + t("readFaq") + "</a>";

    document.getElementById("p-authentic").innerHTML = LP.icons.check + "<span>" + t("authentic") + "</span>";
  }

  // For search engines: the product with its brand, price and stock
  function renderSchema() {
    const url = LP.setCanonical("product.html?id=" + product.id);
    const abs = path => new URL(path, location.href).href;
    const item = (position, name, href) => ({ "@type": "ListItem", position, name, item: abs(href) });
    LP.setSchema({ "@graph": [
      Object.assign({
        "@type": "Product",
        name: product.name.en,
        description: product.desc[LP.lang],
        sku: product.id,
        image: LP.imagesFor(product).filter(src => !src.startsWith("data:")).map(abs),
        brand: { "@type": "Brand", name: LP.brandName(product.brand) }
      }, LP.hasPrice(product) ? { offers: {
        "@type": "Offer",
        url,
        price: Number(product.price).toFixed(LP.config.priceDecimals),
        priceCurrency: LP.config.currency.en,
        availability: "https://schema.org/" + (product.soldOut ? "OutOfStock" : product.stock === "preorder" ? "PreOrder" : "InStock"),
        itemCondition: "https://schema.org/NewCondition"
      } } : {}),
      { "@type": "BreadcrumbList", itemListElement: [
        item(1, LP.t("home"), "./"),
        item(2, LP.label("groups", group()), "shop.html?group=" + group()),
        item(3, product.name[LP.lang], "product.html?id=" + product.id)
      ] }
    ] });
  }

  function render() {
    const t = LP.t;
    LP.applyStaticText();
    pick();
    if (!product) { renderNotFound(); return; }
    const name = product.name[LP.lang];
    const brand = LP.brandName(product.brand);
    document.title = brand + " " + name + " · " + LP.config.brand;
    LP.setDescription(LP.hasPrice(product)
      ? t("metaProduct", { name: brand + " " + name, price: LP.formatPrice(product.price), desc: product.desc[LP.lang] })
      : t("metaProductAsk", { name: brand + " " + name, desc: product.desc[LP.lang] }));
    renderSchema();

    document.getElementById("breadcrumb").innerHTML =
      '<li><a href="index.html">' + t("home") + '</a></li><li><a href="shop.html?group=' + group() + '">' + LP.label("groups", group()) + '</a></li><li aria-current="page">' + LP.nameHtml(name) + "</li>";

    const brandLink = document.getElementById("p-brand");
    brandLink.textContent = brand;
    brandLink.href = "shop.html?brand=" + product.brand;
    document.getElementById("p-name").innerHTML = LP.nameHtml(name);
    document.getElementById("sticky-name").innerHTML = LP.nameHtml(brand + " " + name);
    renderPrice();
    renderQty();

    renderOptions();
    renderStock();
    renderSize();
    renderInfo();
    renderGallery();

    bind();
  }

  // The photo showing most in the photo area (it scrolls sideways on phones, down on desktop)
  function visibleImage() {
    const track = document.getElementById("track");
    const box = track.getBoundingClientRect();
    const shown = img => {
      const r = img.getBoundingClientRect();
      return Math.max(0, Math.min(r.right, box.right) - Math.max(r.left, box.left)) * Math.max(0, Math.min(r.bottom, box.bottom) - Math.max(r.top, box.top));
    };
    return [...track.querySelectorAll("img")].reduce((best, img) => (shown(img) > shown(best) ? img : best));
  }

  // Bring a photo up in the photo area (not the page)
  function showPhoto(index, instant) {
    const track = document.getElementById("track");
    const img = track.querySelector('img[data-index="' + index + '"]');
    if (!img) return;
    const box = track.getBoundingClientRect();
    const r = img.getBoundingClientRect();
    track.scrollTo({ top: track.scrollTop + r.top - box.top, left: track.scrollLeft + r.left - box.left, behavior: instant || LP.reducedMotion() ? "instant" : "smooth" });
  }

  // Where this product sits in the bag (-1 when it isn't there)
  function bagIndex() {
    return LP.bag.items().findIndex(i => i.id === product.id && (i.option || "") === option);
  }

  // The quantity stepper appears once this product is in the bag, and shows how many are in it
  function renderQty() {
    const item = LP.bag.items()[bagIndex()];
    document.getElementById("p-qty-box").hidden = !item;
    if (item) document.getElementById("p-qty").textContent = item.qty;
  }

  // Buy now: into the bag (unless it's already there) and straight to checkout
  function buyNow() {
    if (LP.stockFor(product, option) !== "ready") return;
    if (bagIndex() < 0) LP.bag.add(product.id, 1, option);
    location.href = "bag.html#checkout";
  }

  function addToBag() {
    if (LP.stockFor(product, option) === "soldout") { window.open(LP.preorderMessageUrl(product), "_blank", "noopener"); return; }
    LP.bag.add(product.id, 1, option);
    const img = visibleImage();
    LP.flyToBag(img.currentSrc || img.src, img.getBoundingClientRect(), LP.cart.open);
  }

  function bind() {
    if (bound) return;
    bound = true;

    document.getElementById("buybox").addEventListener("submit", e => { e.preventDefault(); addToBag(); });
    document.getElementById("buy-now").addEventListener("click", buyNow);
    document.getElementById("sticky-add").addEventListener("click", addToBag);

    document.addEventListener("click", e => {
      const step = e.target.closest("[data-qty]");
      if (step) {
        // Changes the bag itself; stepping down from 1 takes the product out (and hides the stepper)
        const i = bagIndex();
        if (i >= 0) LP.bag.setQty(i, LP.bag.items()[i].qty + Number(step.dataset.qty));
      }
      const thumb = e.target.closest("[data-thumb]");
      if (thumb) showPhoto(thumb.dataset.thumb);
      const sw = e.target.closest("[data-option]");
      if (sw) chooseOption(Number(sw.dataset.option));
    });
    // With a mouse: hovering a swatch shows that option; leaving the swatches goes back to the chosen one
    const optionBox = document.getElementById("p-shades");
    optionBox.addEventListener("mouseover", e => {
      const sw = e.target.closest("[data-option]");
      if (!sw) return;
      showOption(Number(sw.dataset.option));
      document.getElementById("p-shade-name").textContent = choices[Number(sw.dataset.option)].name;
    });
    optionBox.addEventListener("mouseleave", () => {
      if (!choices.length) return;
      showOption(choices.indexOf(chosen()));
      document.getElementById("p-shade-name").textContent = chosen().name;
    });

    // With a mouse: hovering a small photo brings it up
    document.getElementById("thumbs").addEventListener("mouseover", e => {
      const thumb = e.target.closest("[data-thumb]");
      if (thumb) showPhoto(thumb.dataset.thumb, true);
    });

    const track = document.getElementById("track");
    // Which photo is showing: phones scroll them sideways (dots), desktop scrolls them down in their own area (small photos)
    track.addEventListener("scroll", () => {
      const box = track.getBoundingClientRect();
      const offsets = [...track.children].map(fig => {
        const r = fig.getBoundingClientRect();
        return Math.abs(r.left - box.left) + Math.abs(r.top - box.top);
      });
      const atEnd = track.scrollTop > 0 && track.scrollTop + track.clientHeight >= track.scrollHeight - 1;
      const i = atEnd ? offsets.length - 1 : offsets.indexOf(Math.min(...offsets));
      document.querySelectorAll("#dots span").forEach((d, n) => d.classList.toggle("is-active", n === i));
      document.querySelectorAll("[data-thumb]").forEach((b, n) => {
        b.setAttribute("aria-current", String(n === i));
        if (n === i && b.offsetParent) b.scrollIntoView({ block: "nearest" });
      });
    }, { passive: true });

    const sticky = document.getElementById("sticky-buy");
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([entry]) => {
        const show = !entry.isIntersecting && entry.boundingClientRect.top < 0;
        sticky.classList.toggle("is-visible", show);
        sticky.setAttribute("aria-hidden", String(!show));
        document.getElementById("sticky-add").tabIndex = show ? 0 : -1;
      }).observe(document.getElementById("main-cta"));
    }
  }

  // The bag changed (here or in the bag drawer): keep the stepper in step with it
  document.addEventListener("lp:bag", () => { if (product) renderQty(); });

  LP.page = { id: "product", render };
})();
