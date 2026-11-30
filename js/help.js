/* =========================================================
   FAQ — content comes from LP.content
   ========================================================= */
(function () {
  function renderFaq() {
    const list = document.getElementById("faq-list");
    const open = [...list.querySelectorAll("details")].map(d => d.open);
    list.innerHTML = LP.content.faq
      .map((f, i) => "<details" + ((open.length ? open[i] : i === 0) ? " open" : "") + "><summary>" + LP.esc(LP.tx(f.q)) + '</summary><div class="accordion__body"><p>' + LP.esc(LP.fillText(LP.tx(f.a))) + "</p></div></details>")
      .join("");
  }

  LP.page = {
    id: "help",
    render() {
      LP.applyStaticText();
      renderFaq();
    }
  };
})();
