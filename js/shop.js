/* =========================================================
   Shop page: a filter panel beside the results (a sheet on phones)
   with the categories and brands (several at once), then search,
   sort, the products and pages.
   State lives in the URL so filtered views can be shared.
   ========================================================= */
(function () {
  const params = new URLSearchParams(location.search);
  const groups = LP.config.categoryGroups;
  const state = {
    cat: params.get("cat") || "",
    group: groups[params.get("group")] ? params.get("group") : "",
    brands: (params.get("brand") || "").split(",").filter(Boolean),
    sort: ["new", "priceAsc", "priceDesc"].includes(params.get("sort")) ? params.get("sort") : "new",
    q: params.get("q") || "",
    page: Math.max(1, parseInt(params.get("page"), 10) || 1)
  };
  // A link to one category (?cat=lips) opens its main category with that category picked
  if (state.cat) state.group = LP.groupOf(state.cat);
  let focusSearch = params.get("focus") === "search";
  let brandQ = "";
  let bound = false;

  const brandLabel = v => LP.esc(LP.brandName(v));

  // push: a new history entry (changing page), so Back returns to the previous page
  function syncUrl(push) {
    const q = new URLSearchParams();
    if (state.group) q.set("group", state.group);
    if (state.cat) q.set("cat", state.cat);
    if (state.brands.length) q.set("brand", state.brands.join(","));
    if (state.q) q.set("q", state.q);
    if (state.sort !== "new") q.set("sort", state.sort);
    if (state.page > 1) q.set("page", state.page);
    const url = location.pathname + (q.toString() ? "?" + q.toString() : "");
    if (push) history.pushState(null, "", url);
    else history.replaceState(null, "", url);
    setCanonical();
  }

  // Search engines index each category and each of its pages once, whatever filters or sort are on
  function setCanonical() {
    const q = new URLSearchParams();
    if (state.cat) q.set("cat", state.cat);
    else if (state.group) q.set("group", state.group);
    if (state.page > 1) q.set("page", state.page);
    LP.setCanonical("shop.html" + (q.toString() ? "?" + q.toString() : ""));
  }

  const inSection = p => (!state.group || groups[state.group].includes(p.category)) && (!state.cat || p.category === state.cat);

  function filtered() {
    // Search: see LP.searchScore (store.js). Best matches first unless she sorts by price.
    const term = state.q.trim();
    const score = new Map(term ? LP.products.map(p => [p, LP.searchScore(p, term)]) : []);
    let list = LP.products.filter(p => inSection(p) && (!state.brands.length || state.brands.includes(p.brand)));
    if (term) { const cut = LP.searchCut(list, term); list = list.filter(p => score.get(p) >= cut); }
    if (term && state.sort === "new") list = list.slice().sort((a, b) => score.get(b) - score.get(a));
    // Products are listed newest first in products.js. Sorted by price, the ones without a price come last
    if (state.sort === "priceAsc" || state.sort === "priceDesc") {
      const dir = state.sort === "priceAsc" ? 1 : -1;
      const priced = list.filter(LP.hasPrice).sort((a, b) => (a.price - b.price) * dir);
      list = priced.concat(list.filter(p => !LP.hasPrice(p)));
    }
    // Sold-out pieces stay visible, after everything that can be ordered
    return list.filter(p => !p.soldOut).concat(list.filter(p => p.soldOut));
  }

  const title = () => (state.cat ? LP.label("categories", state.cat)
    : state.group ? LP.label("groups", state.group)
    : state.brands.length === 1 ? LP.brandName(state.brands[0])
    : LP.t("allProducts"));

  /* ---------- Filter panel ---------- */
  function renderCategories() {
    const t = LP.t;
    const row = (attrs, label, on, sub) => '<li><button class="filter-option' + (sub ? " filter-option--sub" : "") + '" type="button" ' + attrs + ' aria-pressed="' + on + '">' +
      '<span class="filter-option__mark" aria-hidden="true"></span><span>' + label + "</span></button></li>";
    document.getElementById("f-cats").innerHTML =
      row('data-group=""', t("any"), !state.group) +
      Object.keys(groups).map(g => {
        const subs = groups[g];
        const open = state.group === g && subs.length > 1;
        return row('data-group="' + g + '"', LP.label("groups", g), state.group === g && !state.cat) +
          (open ? subs.map(c => row('data-cat="' + c + '"', LP.label("categories", c), state.cat === c, true)).join("") : "");
      }).join("");
  }

  // Brands with products in the chosen category, A–Z, with how many each has; the ones picked stay listed
  function renderBrands() {
    const count = {};
    LP.products.filter(inSection).forEach(p => { count[p.brand] = (count[p.brand] || 0) + 1; });
    state.brands.forEach(b => { count[b] = count[b] || 0; });
    const q = LP.searchText(brandQ.trim());
    const list = Object.keys(count)
      .filter(b => !q || LP.searchText(LP.brandName(b) + " " + ((LP.brandAliases || {})[b] || "")).includes(q))
      .sort((a, b) => LP.brandName(a).localeCompare(LP.brandName(b)));
    document.getElementById("f-brands").innerHTML = list.map(b =>
      '<li><label class="filter-check"><input type="checkbox" data-brand="' + b + '"' + (state.brands.includes(b) ? " checked" : "") + ">" +
        "<span>" + brandLabel(b) + '</span><span class="filter-check__count">' + count[b] + "</span></label></li>").join("") ||
      '<li class="filter-none">' + LP.t("noResults") + "</li>";
  }

  function renderControls() {
    const t = LP.t;
    document.getElementById("shop-title").textContent = title();
    document.getElementById("filters-close").innerHTML = LP.icons.close;
    renderCategories();
    renderBrands();
    const sorts = [["new", "sortNew"], ["priceAsc", "sortPriceAsc"], ["priceDesc", "sortPriceDesc"]];
    document.getElementById("f-sort").innerHTML = sorts.map(([v, k]) =>
      '<option value="' + v + '"' + (state.sort === v ? " selected" : "") + ">" + t("sortLabel") + ": " + t(k) + "</option>").join("");
    document.getElementById("search-input").value = state.q;
    const n = (state.group ? 1 : 0) + state.brands.length;
    document.getElementById("filters-toggle").innerHTML = LP.icons.filter + "<span>" + t("filters") + "</span>" + (n ? '<span class="count-badge">' + n + "</span>" : "");
  }

  function renderApplied() {
    const t = LP.t;
    const applied = state.brands.map(b => ["brand:" + b, brandLabel(b)]);
    if (state.q) applied.push(["q", t("search") + ": “" + LP.esc(state.q) + "”"]);
    const wrap = document.getElementById("applied");
    wrap.hidden = applied.length === 0;
    wrap.innerHTML = applied.map(([k, label]) =>
      '<button class="chip chip--small" type="button" data-clear="' + k + '" aria-label="' + t("removeFilter") + ": " + label + '">' + label + LP.icons.close + "</button>").join("") +
      (applied.length > 1 ? '<button class="link" type="button" data-clear="all">' + t("clearAll") + "</button>" : "");
  }

  /* ---------- Results ---------- */
  // Page numbers to show: all of them when there are few, otherwise
  // the first, the last and the ones around the current page, with gaps ("…")
  function pageList(current, total) {
    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
    const pages = [1];
    const from = Math.max(2, Math.min(current - 1, total - 3));
    const to = Math.min(total - 1, Math.max(current + 1, 4));
    if (from > 2) pages.push("gap");
    for (let n = from; n <= to; n++) pages.push(n);
    if (to < total - 1) pages.push("gap");
    pages.push(total);
    return pages;
  }

  function renderPager(pages) {
    const t = LP.t;
    const pager = document.getElementById("pager");
    pager.hidden = pages < 2;
    if (pages < 2) { pager.innerHTML = ""; return; }
    const arrow = (dir, target, label) =>
      '<button class="pager__btn pager__' + dir + '" type="button"' + (target ? ' data-page="' + target + '"' : " disabled") + ' aria-label="' + label + '">' + LP.icons.chevron + "</button>";
    pager.setAttribute("aria-label", t("pagerLabel"));
    pager.innerHTML = '<div class="pager__row">' +
        arrow("prev", state.page > 1 ? state.page - 1 : 0, t("prevPage")) +
        '<ol class="pager__list">' + pageList(state.page, pages).map(n => n === "gap"
          ? '<li class="pager__gap" aria-hidden="true">…</li>'
          : '<li><button class="pager__btn" type="button" data-page="' + n + '" aria-label="' + t("pageN", { n }) + '"' + (n === state.page ? ' aria-current="page"' : "") + ">" + n + "</button></li>").join("") +
        "</ol>" +
        arrow("next", state.page < pages ? state.page + 1 : 0, t("nextPage")) +
      "</div>";
  }

  function renderGrid() {
    const t = LP.t;
    const list = filtered();
    const size = LP.config.pageSize;
    const pages = Math.max(1, Math.ceil(list.length / size));
    state.page = Math.min(state.page, pages);
    const visible = list.slice((state.page - 1) * size, state.page * size);
    const from = list.length ? (state.page - 1) * size + 1 : 0;
    // "Showing 13–24 of 378": the range stays left to right in Arabic too
    document.getElementById("result-count").innerHTML = t("showing", { range: '<bdi dir="ltr">' + from + "–" + (from + visible.length - (list.length ? 1 : 0)) + "</bdi>", total: list.length });
    document.getElementById("filters-done").textContent = t("showResults", { n: list.length });
    document.getElementById("grid").innerHTML = visible.map((p, i) => LP.card(p, "h2", i < 3)).join("");

    document.getElementById("empty").innerHTML = list.length ? "" :
      '<div class="empty">' + LP.icons.search + '<p class="h3">' + t("noResults") + '</p><p class="text-secondary">' + t("noResultsText") + "</p>" +
        // Searched for something she doesn't list: ask her about it, with the search already in the message
        (state.q.trim() ? '<a class="btn btn--primary" href="' + LP.esc(LP.messageUrl(t("askSearchText", { q: state.q.trim() }))) + '" target="_blank" rel="noopener">' + LP.icons[LP.config.whatsapp ? "whatsapp" : "instagram"] + "<span>" + t("askSearch") + "</span></a>" : "") +
        '<button class="btn btn--secondary" type="button" data-clear="all">' + t("clearAll") + "</button></div>";

    renderPager(pages);
  }

  // Back to the top of the results after changing page, just under the floating header
  function toResults() {
    const head = document.getElementById("site-header");
    const top = document.getElementById("results").getBoundingClientRect().top + scrollY - (head ? head.offsetHeight : 0);
    if (top < scrollY) scrollTo({ top: Math.max(0, top), behavior: LP.reducedMotion() ? "instant" : "smooth" });
  }

  // Filters, sort or category changed: the new results cross-fade in
  function update() {
    state.page = 1;
    syncUrl();
    LP.swap(() => {
      renderControls();
      renderApplied();
      renderGrid();
    });
  }

  // Phones: the filter panel opens as a sheet over the page
  function setPanel(open) {
    document.getElementById("filters").classList.toggle("is-open", open);
    document.documentElement.classList.toggle("has-sheet", open);
    document.getElementById("filters-toggle").setAttribute("aria-expanded", String(open));
    if (open) document.getElementById("filters-close").focus();
  }

  function bind() {
    if (bound) return;
    bound = true;
    document.addEventListener("click", e => {
      if (e.target.closest("#filters-toggle")) { setPanel(true); return; }
      if (e.target.closest("#filters-done, #filters-close")) { setPanel(false); return; }
      const groupBtn = e.target.closest("[data-group]");
      if (groupBtn) { state.group = groupBtn.dataset.group; state.cat = ""; update(); return; }
      const catBtn = e.target.closest("[data-cat]");
      if (catBtn) { state.cat = catBtn.dataset.cat; update(); return; }
      const clear = e.target.closest("[data-clear]");
      if (clear) {
        const k = clear.dataset.clear;
        if (k === "all") { state.brands = []; state.q = state.cat = state.group = ""; brandQ = ""; document.getElementById("f-brand-search").value = ""; }
        else if (k.startsWith("brand:")) state.brands = state.brands.filter(b => b !== k.slice(6));
        else state[k] = "";
        update();
        return;
      }
      const pageBtn = e.target.closest("[data-page]");
      if (pageBtn) {
        const n = Number(pageBtn.dataset.page);
        if (n === state.page) return;
        state.page = n;
        syncUrl(true);
        const focused = pageBtn.matches(":focus-visible");
        LP.swap(() => {
          renderGrid();
          toResults();
          // Keep keyboard focus on the pager (the buttons are re-drawn)
          const again = document.querySelector('#pager [data-page="' + n + '"][aria-current]') || document.querySelector("#pager .pager__next:not([disabled]), #pager .pager__prev:not([disabled])");
          if (again && focused) again.focus({ preventScroll: true });
        });
      }
    });
    document.addEventListener("change", e => {
      if (e.target.matches("[data-brand]")) {
        const b = e.target.dataset.brand;
        state.brands = e.target.checked ? state.brands.concat(b) : state.brands.filter(x => x !== b);
        update();
        return;
      }
      if (e.target.matches("#f-sort")) { state.sort = e.target.value || "new"; update(); }
    });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && document.getElementById("filters").classList.contains("is-open")) setPanel(false); });
    // Back/forward between pages
    window.addEventListener("popstate", () => {
      state.page = Math.max(1, parseInt(new URLSearchParams(location.search).get("page"), 10) || 1);
      renderGrid();
    });
    document.getElementById("f-brand-search").addEventListener("input", e => { brandQ = e.target.value; renderBrands(); });
    let timer;
    document.getElementById("search-input").addEventListener("input", e => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        state.q = e.target.value;
        state.page = 1;
        syncUrl();
        LP.swap(() => {
          renderApplied();
          renderGrid();
        });
      }, 200);
    });
  }

  LP.page = {
    id: "shop",
    render() {
      LP.applyStaticText();
      const section = state.cat ? LP.label("categories", state.cat) : state.group ? LP.label("groups", state.group) : "";
      document.title = (section || title()) + " · " + LP.config.brand;
      LP.setDescription(section ? LP.t("metaShopCat", { cat: section }) : LP.t("metaShop"));
      setCanonical();
      bind();
      renderControls();
      renderApplied();
      renderGrid();
      if (focusSearch) {
        document.getElementById("search-input").focus();
        focusSearch = false;
      }
    }
  };
})();
