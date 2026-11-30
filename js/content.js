/* =========================================================
   Page content — About, FAQ, policies.
   Edit text here, not in the pages.
   The policies come from her Instagram bio and Policy highlight.
   {amman}, {others}, {min}–{max} (pre-order weeks) and {pct} (deposit) are filled in from the admin settings.
   ========================================================= */
window.LP = window.LP || {};

// Shop policies: shown on the product page and in the FAQ ({amman} and {others} become the current fees)
const LP_POLICIES = {
  delivery: {
    ar: "التوصيل داخل عمّان {amman} وبيوصل تاني يوم. رسوم باقي المحافظات: {others}، والتوصيل بياخد كم يوم. الطلب المسبق بيوصل خلال {min}–{max} أسابيع من أمريكا.",
    en: "Delivery in Amman is {amman} and arrives the next day. Other governorates' fee: {others}; delivery takes a few days. Pre-orders arrive in {min}–{max} weeks from the US."
  },
  payment: {
    ar: "الدفع عند الاستلام لشركة التوصيل، كاش أو CliQ. الطلب المسبق بنأكده بعد دفع عربون {pct}٪ من سعره، والباقي عند الاستلام.",
    en: "You pay the delivery company when your order arrives, in cash or by CliQ. Pre-orders are confirmed once a {pct}% deposit is paid; the rest is paid on delivery."
  },
  returns: {
    ar: "ما في إرجاع أو تبديل بعد الاستلام، لأن كل قطعة بتنجاب مخصوص من أمريكا. إذا بدك تلغي طلبك، احكيلنا قبل ما يطلع مع مندوب التوصيل.",
    en: "There are no returns or exchanges after delivery, as every piece is brought especially from the US. If you need to cancel, tell us before your order leaves with the courier."
  }
};

LP.content = {
  policies: LP_POLICIES,

  /* ---------- About (the home page's About section) ----------
     Only what she says herself: her pinned post (DU1BtDICOcN) and her "Important" highlight. */
  about: {
    lead: {
      ar: "بنوفر منتجات أصلية من أمريكا وسيفورا: ميكاب، سكين كير، شنط ماركات، أواعي، أحذية، مكملات غذائية وغيرها.",
      en: "We provide authentic products from the USA and Sephora: makeup, skincare, designer bags, clothes, shoes, supplements and more."
    },
    body: [
      {
        ar: "ما بنشتري من أي مكان: كل إشي بيوصلك أصلي وفريش من سيفورا ومن مواقع البراندات نفسها. بنشحن أول بأول، والسوق مليان بضاعة ستوكات وإكسباير من محلات الأوت ليت وتجار الجملة، فما تسترخصي ببشرتك.",
        en: "We don't buy from just anywhere: everything reaches you authentic and fresh, from Sephora and the brands' own sites. We ship continuously, while the market is full of old and expired stock from outlet stores and wholesalers, so don't take chances with your skin."
      }
    ]
  },

  /* ---------- FAQ ---------- */
  faq: [
    {
      q: { ar: "المنتجات أصلية؟", en: "Are the products authentic?" },
      a: { ar: "أكيد. كل منتج بنجيبه جديد وأصلي من أمريكا: الميكاب والسكين كير من سيفورا أو من موقع البراند نفسه، وبنشحن أول بأول عشان يوصلك فريش.", en: "Yes. Every product comes new and authentic from the US; makeup and skincare from Sephora or the brand's own site, and we ship in small batches so it reaches you fresh." }
    },
    {
      q: { ar: "شو الفرق بين «متوفر بالأردن» و«طلب مسبق»؟", en: "What's the difference between “In stock in Jordan” and “Pre-order”?" },
      a: { ar: "«متوفر بالأردن» يعني المنتج موجود عنا وبيوصلك خلال أيام. «طلب مسبق» يعني بنطلبه إلك من أمريكا وبياخد تقريباً {min}–{max} أسابيع.", en: "“In stock in Jordan” means we have it here and it reaches you within days. “Pre-order” means we order it for you from the US, which takes about {min}–{max} weeks." }
    },
    {
      q: { ar: "ليش لازم أدفع عربون للطلب المسبق؟", en: "Why do pre-orders need a deposit?" },
      a: { ar: "لأنه بنشتري المنتج خصيصاً إلك من أمريكا. العربون {pct}٪ من سعر المنتج، وهو جزء من سياسة الصفحة لتأكيد الطلب وحجز القطعة، وما بنقدر نأكد أي طلب مسبق بدونه. بعد ما تطلبي بنتواصل معك على رقمك.", en: "Because we buy the product especially for you in the US. The deposit is {pct}% of the product's price and is part of our page policy to confirm the order and reserve the item, and we can't confirm a pre-order without it. We'll contact you on your number after you order." }
    },
    {
      q: { ar: "كيف بطلب من الموقع؟", en: "How do I order from the site?" },
      a: { ar: "أضيفي المنتجات للسلة، عبّي معلومات التوصيل، واضغطي «تأكيد الطلب». بتوصلك صفحة فيها رقم طلبك ورابط الفاتورة، ومنتواصل معك على واتساب لنأكد الطلب. الدفع عند الاستلام كاش أو CliQ.", en: "Add products to your bag, fill in your delivery details and tap “Place order”. You'll get your order number and a link to your receipt, and we'll contact you on WhatsApp to confirm. You pay on delivery, in cash or by CliQ." }
    },
    {
      q: { ar: "بدي منتج مش موجود بالموقع", en: "I want a product that isn't on the site" },
      a: { ar: "ابعتيلنا اسم المنتج مع صورته أو رابطه وتفاصيله على الدايركت، ومنجيبلك ياه بطلب مسبق. بنوفر كمان شنط ماركات وأواعي وشوزات ومكملات.", en: "Send us the product name with a photo or link and its details in a DM, and we'll bring it as a pre-order. We also source designer bags, clothes, shoes and supplements." }
    },
    {
      q: { ar: "قديش التوصيل وقديش بياخد وقت؟", en: "How much is delivery and how long does it take?" },
      a: LP_POLICIES.delivery
    },
    {
      q: { ar: "بقدر أرجّع أو أبدّل المنتج؟", en: "Can I return or exchange a product?" },
      a: LP_POLICIES.returns
    },
    {
      q: { ar: "بقدر ألغي طلبي؟", en: "Can I cancel my order?" },
      a: { ar: "أكيد، بس احكيلنا قبل ما يطلع الطلب للتوصيل. الطلبات اللي بتتلغى بعد ما تطلع مع المندوب، أو ما حدا بيرد على المندوب، بتتسجل على البلاك ليست الخاصة بالصفحة. بنحترم وقتك، وبنتمنى تحترمي وقت فريقنا وتكاليف التوصيل.", en: "Yes, just tell us before the order leaves for delivery. Orders cancelled after they've left with the courier, or where nobody answers the courier, go on the page's blacklist. We respect your time, and ask the same for our team and delivery costs." }
    },
    {
      q: { ar: "شو يعني «مع معاينة»؟", en: "What does “inspection on delivery” mean?" },
      a: { ar: "إذا اخترتي «مع معاينة» وقت الطلب، بتقدري تشوفي الأغراض مع المندوب قبل ما تدفعي.", en: "If you tick “inspection on delivery” when you order, you can check the items with the courier before you pay." }
    },
    {
      q: { ar: "وين بلاقي فاتورة طلبي؟", en: "Where do I find my receipt?" },
      a: { ar: "بعد الطلب بتوصلك صفحة الفاتورة برابط خاص فيكي، احفظيه. بتقدري تفتحيه من أي تلفون وتطبعيه، وإذا ضاع احكيلنا برقم الطلب.", en: "After you order you get your receipt on a private link — keep it. You can open it on any phone and print it; if you lose it, message us with your order number." }
    }
  ]
};
