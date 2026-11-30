/* =========================================================
   Contact page: Instagram (her main page, with her bags page under it),
   WhatsApp when a number is set in the admin settings, Snapchat, Facebook
   ========================================================= */
LP.page = {
  id: "contact",
  render() {
    LP.applyStaticText();
    const t = LP.t;
    const cfg = LP.config;
    const card = (icon, title, text, href, label, extra) =>
      '<div class="info-card">' + icon + '<h2 class="h3">' + title + "</h2><p>" + text + "</p>" +
        '<a class="btn btn--secondary" href="' + href + '" target="_blank" rel="noopener">' + label + "</a>" + (extra || "") + "</div>";
    // Her second page (bags, clothes, shoes) belongs to the same Instagram card
    const bagsPage = "<p>" + t("contactBagsText") + ' <a class="link" href="' + cfg.bagsUrl + '" target="_blank" rel="noopener">' + LP.handle(cfg.bagsHandle) + "</a></p>";
    const cards = [card(LP.icons.instagram, t("contactInstagram"), t("contactInstagramText"), cfg.instagramDm, LP.handle(), bagsPage)];
    if (cfg.whatsapp) cards.push(card(LP.icons.whatsapp, t("contactWhatsapp"), t("contactWhatsappText"), "https://wa.me/" + cfg.whatsapp, '<span dir="ltr">+' + cfg.whatsapp + "</span>"));
    cards.push(card(LP.icons.snapchat, t("contactSnapTitle"), t("contactSnapText"), cfg.snapchatUrl, '<span class="handle" dir="ltr">' + cfg.snapchatHandle + "</span>"));
    cards.push(card(LP.icons.facebook, t("contactFacebookTitle"), t("contactFacebookText"), cfg.facebookUrl, "Usa brands"));
    document.getElementById("contact-cards").innerHTML = cards.join("");
  }
};
