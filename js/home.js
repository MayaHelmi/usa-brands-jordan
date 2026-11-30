/* =========================================================
   Home page: hero, categories, about
   ========================================================= */
(function () {
  LP.page = {
    id: "home",
    overlayHeader: true,
    render() {
      const t = LP.t;
      document.title = t("homeTitle");
      LP.setSchema({
        "@type": "OnlineStore",
        name: LP.config.brand + " " + t("tagline"),
        description: t("metaHome"),
        url: new URL("./", location.href).href,
        logo: new URL(LP.config.brandImagePath + LP.config.logo, location.href).href,
        sameAs: [LP.config.instagramUrl, LP.config.facebookUrl],
        areaServed: "JO"
      });
      const h = LP.home;
      const c = LP.content;

      // Hero: shop, or ask her for something she doesn't list (special order); a few of her products float beside the headline
      document.getElementById("hero-actions").innerHTML =
        '<a class="btn btn--primary btn--large" href="shop.html"><span>' + t("heroCta") + "</span>" + LP.icons.arrow + "</a>" +
        '<a class="btn btn--secondary btn--large" href="contact.html">' + t("navSpecial") + "</a>";
      document.getElementById("hero-products").innerHTML = h.heroProducts.map(LP.getProduct).filter(Boolean).map((p, i) =>
        '<span class="hero__product hero__product--' + (i + 1) + '"><img ' + LP.imgAttrs(LP.imagesFor(p)[0], "strip") + ' alt="" width="800" height="800"' +
          (i < 2 ? ' fetchpriority="high"' : ' loading="lazy"') + "></span>").join("");

      // Categories: icon tiles
      document.getElementById("categories").innerHTML = Object.keys(LP.config.categoryGroups).map(key =>
        '<a class="cat" href="shop.html?group=' + key + '">' + LP.categoryIcons[key] +
          '<span class="cat__name">' + LP.label("groups", key) + "</span></a>").join("");

      // About: three of her own photos beside the story
      document.getElementById("about-media").innerHTML = h.instagram.slice(0, 3)
        .map(src => '<figure class="brand-about__photo"><img ' + LP.imgAttrs(src, "instagram") + ' alt="" loading="lazy" decoding="async" width="800" height="800"></figure>')
        .join("");
      document.getElementById("about-teaser-text").innerHTML = [c.about.lead].concat(c.about.body).map(p => "<p>" + LP.tx(p) + "</p>").join("");
      const ig = document.getElementById("ig-link");
      ig.href = LP.config.instagramUrl;
      ig.innerHTML = LP.icons.instagram + "<span>" + t("igCta") + "</span>";
    }
  };
})();
