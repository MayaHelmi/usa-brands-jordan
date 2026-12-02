/* =========================================================
   Product catalog — taken from @usa_brands_jordan posts (Dec 2025 – Nov 2026) and, for bags,
   wallets, accessories, men's gifts and cups, from her highlight stories and her bags page
   @trendy.usa.closet (posts and highlights).
   price: from the post caption or her highlight stories where they had one. wasPrice: the
   price before the sale, on the pieces she has on sale now. A product with no price has
   none in her posts yet: the shop shows "Price TBD" and asks for it by message until she adds it.
   stock: "ready" (in Jordan now) or "preorder" (ordered from the US with a deposit).
   images = number of photos in assets/products/, named <id>-<n>.webp
   post = the Instagram post the product comes from.
   ========================================================= */
window.LP = window.LP || {};

// Brand names stay in Latin letters in both languages, as on the packaging
LP.brands = {
  "abib": "Abib",
  "adidas": "adidas",
  "albeaut": "ALBEAUT",
  "almond-clear": "Almond Clear",
  "amazing-grass": "Amazing Grass",
  "amika": "amika",
  "anastasia": "Anastasia Beverly Hills",
  "anne-klein": "Anne Klein",
  "anua": "Anua",
  "aprilskin": "APRILSKIN",
  "arencia": "Arencia",
  "armani": "Armani Beauty",
  "bariatric-fusion": "Bariatric Fusion",
  "benefit": "Benefit Cosmetics",
  "billie-eilish": "Billie Eilish",
  "brumate": "BrüMate",
  "byoma": "BYOMA",
  "c-care": "C Care",
  "calvin-klein": "Calvin Klein",
  "caudalie": "Caudalie",
  "celimax": "celimax",
  "chanel": "CHANEL",
  "charles-keith": "Charles & Keith",
  "charlotte-tilbury": "Charlotte Tilbury",
  "clarins": "Clarins",
  "clinique": "Clinique",
  "club-room": "Club Room",
  "coach": "Coach",
  "covergirl": "COVERGIRL",
  "crest": "Crest",
  "daubigny": "Daubigny",
  "dior": "Dior",
  "dkny": "DKNY",
  "dr-althea": "Dr. Althea",
  "dr-melaxin": "Dr. Melaxin",
  "elf": "e.l.f.",
  "eos": "eos",
  "eqqualberry": "EQQUALBERRY",
  "estee-lauder": "Estée Lauder",
  "eucerin": "Eucerin",
  "euthymol": "Euthymol",
  "fable-mane": "Fable & Mane",
  "fenty": "Fenty Beauty",
  "flexitol": "Flexitol",
  "gisou": "Gisou",
  "gk-hair": "GK Hair",
  "glow-recipe": "Glow Recipe",
  "goli": "Goli",
  "got2b": "got2b",
  "greoay": "Greoay",
  "guerlain": "Guerlain",
  "guess": "Guess",
  "hairtamin": "HAIRtamin",
  "homeoplasmine": "Homeoplasmine",
  "horbaach": "Horbaach",
  "hourglass": "Hourglass",
  "huda-beauty": "Huda Beauty",
  "hydrojug": "HydroJug",
  "inc": "INC International Concepts",
  "inkey-list": "The INKEY List",
  "it-cosmetics": "IT Cosmetics",
  "juicy-couture": "Juicy Couture",
  "jw-pei": "JW PEI",
  "k-secret": "K-Secret",
  "kaja": "Kaja",
  "karl-lagerfeld": "Karl Lagerfeld Paris",
  "karma-organic": "Karma Organic",
  "kayali": "KAYALI",
  "keshima": "Keshima",
  "kiehls": "Kiehl's",
  "kosas": "Kosas",
  "lancome": "Lancôme",
  "laneige": "LANEIGE",
  "laura-mercier": "Laura Mercier",
  "loccitane": "L'Occitane",
  "loreal": "L'Oréal Paris",
  "lucky-brand": "Lucky Brand",
  "mac": "M·A·C",
  "madden-girl": "Madden Girl",
  "make-up-for-ever": "MAKE UP FOR EVER",
  "makeup-by-mario": "MAKEUP BY MARIO",
  "marc-anthony": "Marc Anthony",
  "mary-may": "Mary&May",
  "mavala": "Mavala",
  "maybelline": "Maybelline New York",
  "medicube": "medicube",
  "medik8": "Medik8",
  "michael-kors": "Michael Kors",
  "milk-makeup": "Milk Makeup",
  "minoxidil": "Minoxidil 5%",
  "mizani": "Mizani",
  "morphe": "Morphe",
  "nars": "NARS",
  "natures-bounty": "Nature's Bounty",
  "natures-way": "Nature's Way",
  "naturewise": "NatureWise",
  "nike": "Nike",
  "nine-west": "Nine West",
  "novaclear": "Novaclear",
  "now-foods": "NOW Foods",
  "nudestix": "NUDESTIX",
  "nutrafol": "Nutrafol",
  "nutricost": "Nutricost",
  "nyx": "NYX Professional Makeup",
  "ofra": "OFRA Cosmetics",
  "olaplex": "Olaplex",
  "olivita": "OLIVITA",
  "on-34th": "On 34th",
  "ouai": "OUAI",
  "owala": "Owala",
  "panoxyl": "PanOxyl",
  "patrick-ta": "PATRICK TA",
  "pureology": "Pureology",
  "rare-beauty": "Rare Beauty",
  "real-techniques": "Real Techniques",
  "refy": "REFY",
  "rhode": "rhode",
  "rigenforte": "Rigenforte",
  "sacheu": "Sacheu",
  "saie": "Saie",
  "scaraway": "ScarAway",
  "sephora": "Sephora Collection",
  "sheamoisture": "SheaMoisture",
  "skin1004": "SKIN1004",
  "sol-de-janeiro": "Sol de Janeiro",
  "solinotes": "Solinotes",
  "stanley": "Stanley",
  "stila": "Stila",
  "summer-fridays": "Summer Fridays",
  "swanson": "Swanson",
  "tarte": "tarte",
  "the-ordinary": "The Ordinary",
  "tirtir": "TIRTIR",
  "tommy-hilfiger": "Tommy Hilfiger",
  "too-faced": "Too Faced",
  "ugg": "UGG",
  "urban-decay": "Urban Decay",
  "vagisil": "Vagisil",
  "vital-proteins": "Vital Proteins",
  "vt-cosmetics": "VT Cosmetics",
  "wet-brush": "Wet Brush",
  "ysl": "Yves Saint Laurent",
  "zeylamum": "Zeylamum",
  "unknown": "Unknown brand"
};

// Other ways people type a brand in the search box: Arabic spellings and short forms
LP.brandAliases = {
  "abib": "ابيب",
  "adidas": "اديداس",
  "amika": "اميكا",
  "anastasia": "انستازيا abh",
  "anua": "انوا",
  "arencia": "ارينسيا",
  "armani": "ارماني",
  "bariatric-fusion": "فيوجن",
  "benefit": "بنفت",
  "billie-eilish": "بيلي ايليش",
  "brumate": "برومات",
  "c-care": "سي كير",
  "calvin-klein": "ck كالفن كلاين",
  "caudalie": "كودالي",
  "celimax": "سيليماكس",
  "chanel": "شانيل",
  "charles-keith": "تشارلز كيث",
  "charlotte-tilbury": "شارلوت تيلبوري ct",
  "clarins": "كلارنس",
  "clinique": "كلينيك",
  "club-room": "كلوب روم",
  "coach": "كوتش",
  "covergirl": "كفر جيرل كوفرجيرل",
  "dior": "ديور",
  "dkny": "دي كي ان واي",
  "dr-althea": "د الثيا",
  "elf": "ايلف",
  "eos": "ايوس",
  "estee-lauder": "استي لودر",
  "eucerin": "يوسرين",
  "fenty": "فنتي",
  "flexitol": "فليكسيتول فلكستول",
  "gisou": "جيسو",
  "gk-hair": "جي كي هير",
  "glow-recipe": "جلو ريسيبي",
  "goli": "جولي",
  "guerlain": "جيرلان",
  "guess": "جيس قس",
  "hourglass": "اورجلاس هورجلاس",
  "huda-beauty": "هدى بيوتي هدي",
  "hydrojug": "هايدروجغ",
  "it-cosmetics": "ات كوزمتكس آيت",
  "juicy-couture": "جوسي كوتور جوسي",
  "jw-pei": "جي دبليو بي",
  "k-secret": "كي سيكرت سيول",
  "kaja": "كاجا",
  "karl-lagerfeld": "كارل لاغرفيلد",
  "kayali": "كيالي",
  "kiehls": "كيلز",
  "kosas": "كوساس",
  "lancome": "لانكوم لانكم",
  "laneige": "لانيج",
  "laura-mercier": "لورا ميرسيه",
  "loccitane": "لوكسيتان",
  "loreal": "لوريال",
  "lucky-brand": "لاكي براند",
  "mac": "ماك mac",
  "madden-girl": "مادن",
  "make-up-for-ever": "ميكب فور ايفر mufe",
  "makeup-by-mario": "ماريو mario",
  "marc-anthony": "مارك انتوني",
  "mavala": "مافالا",
  "maybelline": "ميبيلين",
  "medicube": "ميديكيوب",
  "medik8": "ميديكيت",
  "michael-kors": "mk مايكل كورس",
  "milk-makeup": "ميلك ميكاب",
  "minoxidil": "مينوكسيديل",
  "mizani": "ميزاني",
  "morphe": "مورفي",
  "nars": "نارس",
  "natures-bounty": "نيتشرز باونتي",
  "naturewise": "نيتشر وايز",
  "nike": "نايك",
  "nine-west": "ناين وست",
  "nudestix": "نودستكس",
  "nutrafol": "نيوترافول",
  "nyx": "نيكس",
  "ofra": "اوفرا",
  "olaplex": "اولابلكس",
  "olivita": "اوليفيتا",
  "ouai": "واي",
  "owala": "اوالا",
  "patrick-ta": "باتريك",
  "pureology": "بيورولوجي",
  "rare-beauty": "رير بيوتي",
  "real-techniques": "ريل تكنيكس",
  "refy": "ريفي",
  "rhode": "رود",
  "sacheu": "ساشو",
  "saie": "ساي",
  "sephora": "سيفورا",
  "sheamoisture": "شيا مويستشر",
  "skin1004": "سكين 1004",
  "sol-de-janeiro": "سول دي جانيرو",
  "solinotes": "سولينوتس",
  "stanley": "ستانلي",
  "stila": "ستيلا",
  "summer-fridays": "سمر فرايدز",
  "swanson": "سوانسون",
  "tarte": "تارت",
  "the-ordinary": "ذا اوردينري اورديناري",
  "tirtir": "تيرتير",
  "tommy-hilfiger": "تومي هيلفيغر",
  "too-faced": "توفيسد",
  "ugg": "اغ",
  "urban-decay": "اربن ديكاي",
  "vital-proteins": "فيتال بروتينز",
  "ysl": "ايف سان لوران",
  "aprilskin": "ابريل سكين",
  "vt-cosmetics": "في تي vt",
  "unknown": "ماركة غير معروفة"
};

LP.products = [
  {
    id: "dkny-paula-commuter-tote", brand: "dkny", category: "bags", badges: ["new"], stock: "preorder",
    images: 3, post: "", added: "2026-12-02",
    shades: [{ name: "Black", color: "#3B393A" }, { name: "Aged Wine", color: "#573133" }],
    name: { ar: "Paula Commuter Tote", en: "Paula Commuter Tote" },
    desc: { ar: "شنتة توت Paula من DKNY بإيدين معقودين ولوغو DKNY، ومعها جزدان صغير منفصل.", en: "The DKNY Paula tote with knotted handles and a DKNY logo, with a matching detachable pouch." }
  },
  {
    id: "dkny-willa-satchel-hot-cocoa", brand: "dkny", category: "bags", badges: ["new"], stock: "preorder", hidden: true,
    images: 1, post: "", added: "2026-12-02",
    name: { ar: "Willa Satchel (Hot Cocoa)", en: "Willa Satchel (Hot Cocoa)" },
    desc: { ar: "شنتة Willa من DKNY بلون Hot Cocoa، بإيدين وحزام كتف.", en: "The DKNY Willa satchel in Hot Cocoa, with top handles and a shoulder strap." }
  },
  {
    id: "tarte-limited-edition-tartelette-tubing-mascara", brand: "tarte", category: "eyes", badges: ["new", "limited"], stock: "ready",
    images: 6, post: "", added: "2026-12-02",
    name: { ar: "Limited-Edition tartelette Tubing Mascara", en: "Limited-Edition tartelette Tubing Mascara" },
    desc: { ar: "ماسكارا tartelette tubing من تارت بإصدار محدود للأعياد، غطاها مرصّع بالكريستال، بتطوّل الرموش وبتدوم ٢٤ ساعة بدون تكتل.", en: "tarte's tartelette tubing mascara in a limited-edition holiday pack with a crystal cap, for long, smudge-free lashes that last 24 hours." }
  },
  {
    id: "mac-fix-plus-setting-spray", brand: "mac", category: "face", badges: ["new"], stock: "ready",
    images: 4, post: "", added: "2026-12-02",
    name: { ar: "Fix+ Setting Spray", en: "Fix+ Setting Spray" },
    desc: { ar: "سبراي Fix+ من ماك، بيثبّت المكياج وبيرطب البشرة وبيعطيها انتعاش.", en: "MAC's Fix+ setting spray that sets makeup while hydrating and refreshing skin." }
  },
  {
    id: "mac-fix-plus-magic-radiance-setting-spray", brand: "mac", category: "face", badges: ["new"], stock: "ready",
    images: 4, post: "", added: "2026-12-02",
    name: { ar: "Fix+ Magic Radiance Setting Spray", en: "Fix+ Magic Radiance Setting Spray" },
    desc: { ar: "سبراي Fix+ Magic Radiance من ماك بفيتامين C والهيالورونيك أسيد، بيرطب وبيعطي لمعة ندية.", en: "MAC Fix+ Magic Radiance, a hydrating setting spray with vitamin C and hyaluronic acid for a dewy glow." }
  },
  {
    id: "mac-fix-stay-over-setting-spray", brand: "mac", category: "face", badges: ["new"], stock: "ready",
    images: 4, post: "", added: "2026-12-02",
    name: { ar: "Fix+ Stay Over Alcohol-Free Setting Spray", en: "Fix+ Stay Over Alcohol-Free Setting Spray" },
    desc: { ar: "سبراي تثبيت Fix+ Stay Over من ماك بدون كحول، بيثبّت المكياج لساعات طويلة وبيرطب البشرة.", en: "MAC Fix+ Stay Over, an alcohol-free, hydrating setting spray that locks makeup in for hours." }
  },
  {
    id: "charlotte-tilbury-hollywood-flawless-filter", brand: "charlotte-tilbury", category: "face", badges: ["new"], stock: "ready",
    images: 5, post: "", added: "2026-12-02",
    shades: [{ name: "1 - Fair", color: "#F3D6C6" }, { name: "2 - Fair", color: "#F0CEBA" }, { name: "2.5 - Fair", color: "#E0AF81" }, { name: "3 - Fair", color: "#EDC2AB" }, { name: "4 - Medium", color: "#E2C3AB" }, { name: "4.5 - Medium", color: "#DFB195" }, { name: "5 - Tan", color: "#EBBA9D" }, { name: "5.5 - Tan", color: "#E0B487" }, { name: "6 - Tan", color: "#E7B393" }, { name: "6.5 - Deep", color: "#C88E69" }, { name: "7 - Deep", color: "#D89F84" }, { name: "8 - Deep", color: "#B28167" }],
    shadesReady: ["1 - Fair", "2 - Fair", "2.5 - Fair", "3 - Fair", "4 - Medium", "4.5 - Medium", "5 - Tan", "5.5 - Tan", "6 - Tan", "6.5 - Deep", "7 - Deep", "8 - Deep"],
    name: { ar: "Hollywood Flawless Filter", en: "Hollywood Flawless Filter" },
    desc: { ar: "فلتر Hollywood Flawless من شارلوت تيلبوري، بيوحّد البشرة وبيعطيها لمعة طبيعية، بينحط لحاله أو تحت أو فوق الفاونديشن.", en: "Charlotte Tilbury's Hollywood Flawless Filter, a complexion booster that blurs and gives a natural glow, worn alone, under or over foundation." }
  },
  {
    id: "stanley-iceflow-flip-straw-tumbler-lilac", brand: "stanley", category: "home", badges: ["new"], stock: "ready",
    images: 3, post: "", added: "2026-12-02",
    name: { ar: "IceFlow Flip Straw Tumbler (Lilac)", en: "IceFlow Flip Straw Tumbler (Lilac)" },
    desc: { ar: "كاسة ستانلي IceFlow بلون ليلكي، مع شفّاطة بتنطوي ومسكة، بتحافظ على برودة المشروب.", en: "A lilac Stanley IceFlow tumbler with a flip straw and carry handle that keeps drinks cold." }
  },
  {
    id: "kayali-marshmallow-candy-mini-duo", brand: "kayali", category: "fragrance", badges: ["new", "set"], stock: "ready",
    images: 8, post: "", added: "2026-12-02",
    name: { ar: "Marshmallow Candy Mini Duo", en: "Marshmallow Candy Mini Duo" },
    desc: { ar: "سيت عطور ميني من كيالي فيه Yum Boujee Marshmallow 81 و Vanilla Candy Rock Sugar 42، كل واحد ٥ مل.", en: "A KAYALI mini duo with Yum Boujee Marshmallow | 81 and Vanilla Candy Rock Sugar | 42, 5 ml each." }
  },
  {
    id: "guess-logo-slide-sandals-brown", brand: "guess", category: "shoes", badges: ["new"], stock: "ready", hidden: true,
    images: 1, post: "", added: "2026-12-02",
    name: { ar: "Logo Slide Sandals (Brown)", en: "Logo Slide Sandals (Brown)" },
    desc: { ar: "شحاطة من جس بقماش اللوغو البني وقطعة G ذهبية، مقاس ٣٧، عليها تنزيلات.", en: "GUESS slides in brown logo fabric with a gold G hardware, size 37, on sale." }
  },
  {
    id: "unknown-6-shade-eyeshadow-palette", brand: "unknown", category: "eyes", badges: ["new"], stock: "ready", hidden: true,
    images: 1, post: "", added: "2026-12-02",
    name: { ar: "6-Shade Eyeshadow Palette", en: "6-Shade Eyeshadow Palette" },
    desc: { ar: "باليت ظلال عيون بـ٦ ألوان: كريمي، شامبين لامع، موف، بنفسجي غليتر، فضي لامع وبني.", en: "A six-shade eyeshadow palette in cream, shimmery champagne, mauve, plum glitter, metallic silver and brown." }
  },
  {
    id: "dkny-foster-medium-fringe-satchel-chocolate", brand: "dkny", category: "bags", badges: ["new"], stock: "ready",
    images: 5, post: "", added: "2026-12-01",
    name: { ar: "Foster Medium Fringe Satchel (Chocolate)", en: "Foster Medium Fringe Satchel (Chocolate)" },
    desc: { ar: "شنتة Foster من DKNY من الشامواه بلون شوكولا، مع شراشيب على الجوانب ولوغو DKNY وحزام كروس.", en: "A chocolate suede DKNY satchel with side fringe, the DKNY logo and a crossbody strap." }
  },
  {
    id: "ofra-highlighter-palette-glow-up", brand: "ofra", category: "cheeks", badges: ["new"], stock: "ready",
    images: 2, post: "", added: "2026-12-01",
    name: { ar: "Highlighter Palette – Glow Up", en: "Highlighter Palette – Glow Up" },
    desc: { ar: "باليت هايلايتر Glow Up من اوفرا فيها ٤ هايلايترات بدرجات ذهبية وشامبين ووردي.", en: "OFRA's Glow Up palette with four highlighters in gold, champagne and rosy tones." }
  },
  {
    id: "rare-beauty-stay-vulnerable-glossy-lip-balm", brand: "rare-beauty", category: "lips", badges: ["new"], stock: "ready",
    price: 15, images: 1, post: "", added: "2026-12-01",
    shades: [{ name: "Nearly Neutral", color: "#94453D" }, { name: "Nearly Rose", color: "#CA4B61" }, { name: "Nearly Berry", color: "#6B202C" }, { name: "Nearly Mauve", color: "#9C4350" }, { name: "Nearly Apricot", color: "#D1585D" }, { name: "Nearly Petal", color: "#D98D88" }],
    shadesReady: ["Nearly Apricot"],
    name: { ar: "Stay Vulnerable Glossy Lip Balm", en: "Stay Vulnerable Glossy Lip Balm" },
    desc: { ar: "بلسم شفايف لامع من رير بيوتي بيرطّب الشفايف وبيعطي لون خفيف ولمعة بدون ما يلزّق.", en: "A Rare Beauty glossy lip balm that hydrates and gives a soft wash of colour and shine, with no stickiness." }
  },
  {
    id: "eqqualberry-bakuchiol-plumping-serum", brand: "eqqualberry", category: "skincare", badges: ["new"], stock: "ready",
    price: 20, wasPrice: 25, images: 4, post: "", added: "2026-12-01",
    name: { ar: "Bakuchiol Plumping Serum", en: "Bakuchiol Plumping Serum" },
    desc: { ar: "سيروم بالباكوتشيول، بديل لطيف للريتينول، بيشد البشرة وبيخفف الخطوط الرفيعة، مع سيراميد ونياسيناميد.", en: "A bakuchiol serum, a gentle retinol alternative, that firms skin and softens fine lines, with ceramides and niacinamide." }
  },
  {
    id: "eqqualberry-hyaltoin-flooding-serum", brand: "eqqualberry", category: "skincare", badges: ["new"], stock: "ready",
    price: 20, wasPrice: 25, images: 4, post: "", added: "2026-12-01",
    name: { ar: "Hyaltoin Flooding Serum", en: "Hyaltoin Flooding Serum" },
    desc: { ar: "سيروم ترطيب مكثف بالهيالورونيك أسيد والألانتوين، بيرطّب وبيهدّي البشرة.", en: "An intensely hydrating serum with hyaluronic acid and allantoin that moisturises and calms skin." }
  },
  {
    id: "amika-the-kure-multi-task-strength-repair-treatment", brand: "amika", category: "hair", badges: ["new"], stock: "ready",
    images: 2, post: "", added: "2026-12-01",
    name: { ar: "The Kure Multi-Task Strength Repair Treatment", en: "The Kure Multi-Task Strength Repair Treatment" },
    desc: { ar: "ترطيب وترميم للشعر التالف من اميكا، بيقوّي الشعر وبيخفف التكسّر، عشان يرجع ناعم وحيوي.", en: "An amika treatment that repairs damaged hair, strengthens it and reduces breakage for soft, healthy-looking hair." }
  },
  {
    id: "eucerin-radiant-tone-body-cream", brand: "eucerin", category: "body", badges: ["new"], stock: "ready",
    images: 4, post: "", added: "2026-12-01",
    name: { ar: "Radiant Tone Body Cream", en: "Radiant Tone Body Cream" },
    desc: { ar: "كريم جسم من يوسرين بيساعد على تقليل مظهر البقع الداكنة وتوحيد لون الجسم، مع ترطيب ونعومة.", en: "A Eucerin body cream that helps fade the look of dark spots and even out skin tone, while moisturising." }
  },
  {
    id: "olivita-minoxidil-foam-5-for-women", brand: "olivita", category: "hair", badges: ["new"], stock: "ready", hidden: true,
    price: 38, images: 1, post: "", added: "2026-12-01",
    name: { ar: "Minoxidil Foam 5% for Women (4-Month Supply)", en: "Minoxidil Foam 5% for Women (4-Month Supply)" },
    desc: { ar: "فوم مينوكسيديل ٥٪ من اوليفيتا لنمو الشعر وتقويته، للنساء، بيكفي ٤ شهور.", en: "OLIVITA 5% minoxidil foam for hair growth and strength, for women, a 4-month supply." }
  },
  {
    id: "guerlain-rouge-g-showtime-case", brand: "guerlain", category: "lips", badges: ["new"], stock: "ready",
    images: 2, post: "", added: "2026-12-01",
    name: { ar: "Rouge G Showtime Case", en: "Rouge G Showtime Case" },
    desc: { ar: "علبة روج Rouge G من جيرلان إصدار محدود Showtime، مرصّعة بكريستالات ملوّنة ومعها مراية مزدوجة.", en: "Guerlain's limited-edition Rouge G Showtime case, covered in colourful rhinestones, with a double mirror." }
  },
  {
    id: "michael-kors-jet-set-travel-extra-small-saffiano-tote-luggage", brand: "michael-kors", category: "bags", badges: ["new"], stock: "ready",
    images: 4, post: "", added: "2026-12-01",
    name: { ar: "Jet Set Travel Extra-Small Saffiano Leather Top-Zip Tote Bag (Luggage)", en: "Jet Set Travel Extra-Small Saffiano Leather Top-Zip Tote Bag (Luggage)" },
    desc: { ar: "شنتة توت صغيرة من مايكل كورس جلد سافيانو بلون كاميل، بسحّاب من فوق وتعليقة MK وحزام كروس.", en: "A small Michael Kors Saffiano leather tote in luggage brown, with a top zip, MK charm and crossbody strap." }
  },
  {
    id: "michael-kors-jet-set-travel-medium-logo-crossbody", brand: "michael-kors", category: "bags", badges: ["new"], stock: "ready",
    images: 4, post: "", added: "2026-12-01",
    shades: [{ name: "Vanilla", color: "#D9CDBF" }, { name: "Brown", color: "#5B4334" }, { name: "Black", color: "#2A2726" }],
    shadesReady: ["Vanilla", "Brown", "Black"],
    name: { ar: "Jet Set Travel Medium Logo Crossbody Bag", en: "Jet Set Travel Medium Logo Crossbody Bag" },
    desc: { ar: "شنتة كروس طولية من مايكل كورس بمونوغرام MK، فيها جيبة أمامية بسحّاب وحزام بسلسلة.", en: "A tall Michael Kors logo crossbody with a front zip pocket and a chain-trimmed strap." }
  },
  {
    id: "michael-kors-jet-set-large-east-west-crossbody-burgundy", brand: "michael-kors", category: "bags", badges: ["new"], stock: "ready",
    images: 1, post: "", added: "2026-12-01",
    name: { ar: "Jet Set Large East West Crossbody Bag (Burgundy)", en: "Jet Set Large East West Crossbody Bag (Burgundy)" },
    desc: { ar: "شنتة كروس من مايكل كورس جلد بلون خمري، بحزام بسلسلة ذهبية.", en: "A burgundy leather Michael Kors crossbody with a gold chain strap." }
  },
  {
    id: "beaded-beach-shoulder-bag", brand: "unknown", category: "bags", badges: ["new"], stock: "ready", hidden: true,
    price: 65, images: 1, post: "", added: "2026-12-01",
    name: { ar: "Beaded Beach Shoulder Bag", en: "Beaded Beach Shoulder Bag" },
    desc: { ar: "شنتة كتف مطرّزة بالخرز برسمة شمسيات وبحر، وحزامها نعناعي.", en: "A beaded shoulder bag with a beach-umbrella scene and a mint strap." }
  },
  {
    id: "guess-tote-bag-cognac", brand: "guess", category: "bags", badges: ["new"], stock: "ready", hidden: true,
    price: 72, images: 1, post: "", added: "2026-12-01",
    name: { ar: "Tote Bag (Cognac)", en: "Tote Bag (Cognac)" },
    desc: { ar: "شنتة توت من Guess بلون كونياك بسحّاب وجيبة أمامية.", en: "A cognac Guess tote with a top zip and a front pocket." }
  },
  {
    id: "adidas-womens-3-stripes-track-jacket", brand: "adidas", category: "clothing", badges: ["new"], stock: "ready", hidden: true,
    images: 1, post: "", added: "2026-12-01",
    name: { ar: "Women's 3-Stripes Track Jacket (Navy)", en: "Women's 3-Stripes Track Jacket (Navy)" },
    desc: { ar: "جاكيت رياضي نسائي من أديداس كحلي بالخطوط الثلاثة البيضاء.", en: "A navy adidas women's track jacket with the white 3-Stripes." }
  },
  {
    id: "adidas-womens-court-sneakers-white", brand: "adidas", category: "shoes", badges: ["new"], stock: "ready", hidden: true,
    price: 49, images: 1, post: "", added: "2026-12-01",
    name: { ar: "Women's Court Sneakers (White)", en: "Women's Court Sneakers (White)" },
    desc: { ar: "سنيكرز نسائي أبيض من أديداس.", en: "White adidas women's sneakers." }
  },
  {
    id: "guess-shoulder-bag-orange", brand: "guess", category: "bags", badges: ["new"], stock: "ready", hidden: true,
    price: 62, wasPrice: 80, images: 1, post: "", added: "2026-12-01",
    name: { ar: "Shoulder Bag (Orange)", en: "Shoulder Bag (Orange)" },
    desc: { ar: "شنتة كتف من Guess برتقالية بقفل G وحزام سلسلة.", en: "An orange Guess shoulder bag with a G clasp and a chain strap." }
  },
  {
    id: "sephora-beauty-insider-bag-charm-set", brand: "sephora", category: "accessories", badges: ["new"], stock: "ready", hidden: true,
    price: 18, images: 1, post: "", added: "2026-12-01",
    name: { ar: "Beauty Insider Bag Charm Set (2 Pieces)", en: "Beauty Insider Bag Charm Set (2 Pieces)" },
    desc: { ar: "قطعتين تعليقة شنتة من سيفورا: شنتة صغيرة سوداء وشفايف حمرا.", en: "Two Sephora bag charms: a mini black bag and red lips." }
  },
  {
    id: "huda-beauty-baby-bake-mini-loose-powder", brand: "huda-beauty", category: "face", badges: ["new"], stock: "ready",
    images: 3, post: "", added: "2026-12-01",
    shades: [{ name: "Sugar Cookie", color: "#967C79" }, { name: "Cherry Blossom", color: "#A58482" }, { name: "Banana Bread", color: "#B19782" }, { name: "Kunafa", color: "#AB8867" }],
    shadesReady: ["Sugar Cookie"],
    name: { ar: "Baby Bake Mini Easy Bake Loose Powder", en: "Baby Bake Mini Easy Bake Loose Powder" },
    desc: { ar: "بودرة تثبيت لوز من هدى بيوتي بحجم صغير للشنتة، بتثبّت المكياج وبتنعّم المسام، ومعها إسفنجة صغيرة.", en: "Huda Beauty's mini loose baking and setting powder, a travel size that sets makeup and blurs pores, with a mini sponge inside." }
  },
  {
    id: "dkny-remy-shoulder-bag-black", brand: "dkny", category: "bags", badges: ["new"], stock: "ready",
    images: 4, post: "", added: "2026-12-01",
    name: { ar: "Remy Shoulder Bag (Black)", en: "Remy Shoulder Bag (Black)" },
    desc: { ar: "شنتة كتف من DKNY باللون الأسود مع لوغو ذهبي وسحّاب من فوق.", en: "A black DKNY shoulder bag with a gold logo and a top zip." }
  },
  {
    id: "michael-kors-jet-set-travel-medium-logo-dome-crossbody-vanilla", brand: "michael-kors", category: "bags", badges: ["new"], stock: "ready",
    price: 85, images: 4, post: "", added: "2026-12-01",
    name: { ar: "Jet Set Travel Medium Logo Dome Crossbody Bag (Vanilla)", en: "Jet Set Travel Medium Logo Dome Crossbody Bag (Vanilla)" },
    desc: { ar: "شنتة كروس من مايكل كورس بلون فانيلا بمونوغرام MK وجيبة أمامية مايلة.", en: "A vanilla Michael Kors logo crossbody with a slanted front pocket." }
  },
  {
    id: "mac-macximal-silky-matte-lipstick", brand: "mac", category: "lips", badges: ["new"], stock: "ready",
    images: 3, post: "", added: "2026-12-01",
    shades: [{ name: "Velvet Teddy", color: "#9E554E" }, { name: "Warm Teddy", color: "#8F4F47" }],
    shadesReady: [],
    name: { ar: "M·A·Cximal Silky Matte Lipstick", en: "M·A·Cximal Silky Matte Lipstick" },
    desc: { ar: "روج مات من ماك بقوام ناعم وتغطية كاملة، بيثبت لساعات وما بينشّف الشفايف.", en: "M·A·C's silky matte lipstick with full coverage that lasts for hours without drying lips." }
  },
  {
    id: "guess-quilted-half-moon-shoulder-bag-black", brand: "guess", category: "bags", badges: ["new"], stock: "ready", hidden: true,
    price: 59, wasPrice: 75, images: 1, post: "", added: "2026-12-01",
    name: { ar: "Quilted Flap Shoulder Bag (Black)", en: "Quilted Flap Shoulder Bag (Black)" },
    desc: { ar: "شنتة كتف من Guess سوداء مبطّنة بقلبة.", en: "A black quilted Guess shoulder bag with a flap." }
  },
  {
    id: "michael-kors-logo-belt-grey", brand: "michael-kors", category: "accessories", badges: ["new"], stock: "ready", hidden: true,
    images: 1, post: "", added: "2026-12-01",
    name: { ar: "Logo Belt (Grey)", en: "Logo Belt (Grey)" },
    desc: { ar: "حزام من مايكل كورس بمونوغرام MK وبكلة دائرية.", en: "A Michael Kors logo belt with a round MK buckle." }
  },
  {
    id: "dkny-hadlee-small-tote-winter-sky", brand: "dkny", category: "bags", badges: ["new"], stock: "ready",
    price: 80, images: 5, post: "", added: "2026-11-30",
    name: { ar: "Hadlee Small Tote (Winter Sky)", en: "Hadlee Small Tote (Winter Sky)" },
    desc: { ar: "شنتة توت كانفس صغيرة من DKNY بلوغو New York وستراب للكتف، لون أزرق فاتح.", en: "A small DKNY canvas tote with the New York logo and a shoulder strap, in light blue." }
  },
  {
    id: "mac-strobe-cream", brand: "mac", category: "face", badges: ["new"], stock: "ready",
    images: 7, post: "", added: "2026-11-30",
    shades: [{ name: "Pinklite", color: "#D3A2AD" }],
    shadesReady: ["Pinklite"],
    name: { ar: "Strobe Cream", en: "Strobe Cream" },
    desc: { ar: "كريم مرطب من ماك بيعطي البشرة لمعة وإشراقة، بينحط لحاله أو تحت الفاونديشن أو فوقه. لون Pinklite الوردي الأصلي.", en: "A M·A·C moisturizer and highlighter in one that gives skin a luminous glow, worn alone, under or over foundation. In Pinklite, the original pearlescent pink." }
  },
  {
    id: "mac-mineralize-skinfinish-natural", brand: "mac", category: "face", badges: ["new"], stock: "ready",
    images: 4, post: "", added: "2026-11-30",
    shades: [{ name: "Light", color: "#C0A088" }, { name: "Light Plus", color: "#BE9880" }, { name: "Medium", color: "#BB927B" }, { name: "Medium Plus", color: "#BB8E74" }, { name: "Medium Golden", color: "#BB8A6B" }, { name: "Medium Dark", color: "#BB8C71" }, { name: "Medium Tan", color: "#BE8C6B" }, { name: "Medium Deep", color: "#BC8B6E" }, { name: "Dark Golden", color: "#B38169" }, { name: "Dark", color: "#B47C55" }, { name: "Dark Tan", color: "#B37A56" }, { name: "Dark Deep", color: "#B37856" }, { name: "Dark Deepest", color: "#AF7651" }],
    shadesReady: [],
    name: { ar: "Mineralize Skinfinish Natural Face Powder", en: "Mineralize Skinfinish Natural Face Powder" },
    desc: { ar: "بودرة مخبوزة من ماك بتغطية خفيفة ولمسة طبيعية، بتثبت المكياج أو بتنحط لحالها.", en: "A M·A·C baked face powder with sheer coverage and a natural, dimensional finish, to set makeup or wear alone." }
  },
  {
    id: "elf-camo-liquid-blush", brand: "elf", category: "cheeks", badges: ["new"], stock: "ready",
    price: 13, images: 6, post: "", added: "2026-11-30",
    shades: [{ name: "Peach Perfect", color: "#D3816A" }, { name: "Cheeky Lychee", color: "#BC7278" }, { name: "Dusty Rosé", color: "#BF7669" }, { name: "Coral Crush", color: "#CD5B53" }, { name: "Bold-Faced Lilac", color: "#A87287" }],
    shadesReady: ["Peach Perfect", "Cheeky Lychee", "Dusty Rosé", "Coral Crush", "Bold-Faced Lilac"],
    name: { ar: "Camo Liquid Blush", en: "Camo Liquid Blush" },
    desc: { ar: "بلاشر سائل من e.l.f. بلون قوي، نقطة صغيرة بتكفي وبيدوم طول اليوم.", en: "A highly pigmented e.l.f. liquid blush: a tiny dot goes a long way and it lasts all day." }
  },
  {
    id: "huda-beauty-fauxfilter-under-eye-color-corrector", brand: "huda-beauty", category: "face", badges: ["new"], stock: "ready",
    price: 27, wasPrice: 30, images: 6, post: "", added: "2026-11-30",
    shades: [{ name: "Cherry Light", color: "#D69387" }, { name: "Peach Light", color: "#D58C79" }, { name: "Pink Pomelo", color: "#D48F81" }, { name: "Peach", color: "#D48B7B" }, { name: "Mango", color: "#D3826D" }, { name: "Papaya", color: "#D07457" }, { name: "Cherry Blossom", color: "#D59185" }, { name: "Lychee", color: "#D17E71" }, { name: "Blood Orange", color: "#BF4723" }],
    shadesReady: ["Cherry Light", "Peach Light", "Pink Pomelo", "Peach", "Mango", "Papaya", "Cherry Blossom", "Lychee", "Blood Orange"],
    name: { ar: "#FauxFilter Under Eye Color Corrector", en: "#FauxFilter Under Eye Color Corrector" },
    desc: { ar: "كوريكتور من هدى بيوتي بيصحح الهالات وآثار الحبوب، قوامه مائي وما بيخطط، وتغطيته قوية.", en: "A Huda Beauty color corrector that cancels out dark circles and marks, with a light, crease-proof formula and strong coverage." }
  },
  {
    id: "michael-kors-jet-set-travel-extra-small-logo-tote-black", brand: "michael-kors", category: "bags", badges: ["new"], stock: "ready",
    images: 4, post: "", added: "2026-11-30",
    name: { ar: "Jet Set Travel Extra-Small Logo Top-Zip Tote Bag (Black)", en: "Jet Set Travel Extra-Small Logo Top-Zip Tote Bag (Black)" },
    desc: { ar: "شنطة توت صغيرة من مايكل كورس بنقشة MK وسحاب من فوق وتعليقة MK، بتنلبس عالإيد أو كروس.", en: "A small Michael Kors logo-print tote with a top zip and MK charm, carried by hand or crossbody." }
  },
  {
    id: "michael-kors-tri-fold-wallet-burgundy", brand: "michael-kors", category: "wallets", badges: ["new"], stock: "ready", hidden: true,
    price: 65, images: 1, post: "", added: "2026-11-30",
    name: { ar: "Tri-Fold Wallet (Burgundy)", en: "Tri-Fold Wallet (Burgundy)" },
    desc: { ar: "محفظة من مايكل كورس بلون خمري، بقلبة وكبسة MK.", en: "A Michael Kors tri-fold wallet in burgundy, with a flap and MK snap." }
  },
  {
    id: "calvin-klein-flap-shoulder-bag-black", brand: "calvin-klein", category: "bags", badges: ["new"], stock: "ready", hidden: true,
    price: 72, images: 2, post: "", added: "2026-11-30",
    name: { ar: "Flap Shoulder Bag (Black)", en: "Flap Shoulder Bag (Black)" },
    desc: { ar: "شنطة كتف من كالفن كلاين بقلبة، جلد محبب لون أسود.", en: "A black pebbled Calvin Klein shoulder bag with a flap." }
  },
  {
    id: "tommy-hilfiger-lace-up-sneakers-cream", brand: "tommy-hilfiger", category: "shoes", badges: ["new"], stock: "ready", hidden: true,
    images: 1, post: "", added: "2026-11-30",
    name: { ar: "Lace-Up Sneakers (Cream)", en: "Lace-Up Sneakers (Cream)" },
    desc: { ar: "سنيكرز من تومي هيلفيغر بشعار H، لون كريمي.", en: "Tommy Hilfiger lace-up sneakers with the H logo, in cream." }
  },
  {
    id: "michael-kors-jet-set-zip-around-card-case-wallet-red", brand: "michael-kors", category: "wallets", badges: ["new"], stock: "preorder",
    images: 5, post: "", added: "2026-11-30",
    name: { ar: "Jet Set Zip Around Card Case Wallet (Red)", en: "Jet Set Zip Around Card Case Wallet (Red)" },
    desc: { ar: "محفظة صغيرة بسحاب من مايكل كورس بنقشة MK، لون أحمر، ومن ورا جيبة للكروت.", en: "A small Michael Kors zip-around wallet in the MK signature print, in Red, with a card slip pocket on the back." }
  },
  {
    id: "michael-kors-jet-set-double-zip-pebble-leather-wristlet-black", brand: "michael-kors", category: "wallets", badges: ["new"], stock: "preorder",
    images: 4, post: "", added: "2026-11-30",
    name: { ar: "Jet Set Double-Zip Pebble Leather Wristlet (Black)", en: "Jet Set Double-Zip Pebble Leather Wristlet (Black)" },
    desc: { ar: "محفظة يد من مايكل كورس من جلد محبب، بسحابين ومسكة للمعصم، وبتتسع للموبايل. لون أسود.", en: "A Michael Kors pebble leather wristlet with two zip compartments and a wrist strap, roomy enough for your phone. In Black." }
  },
  {
    id: "sephora-totally-juicy-lip-tint", brand: "sephora", category: "lips", badges: ["new"], stock: "ready",
    price: 15, images: 8, post: "", added: "2026-11-30",
    shades: [{ name: "01 Sweet Jelly", color: "#F5BFCD" }, { name: "02 Rose Syrup", color: "#E7BBC5" }, { name: "07 Cranberry Fizz", color: "#E79CAC" }, { name: "10 Grapes For Dessert", color: "#DEA7B5" }],
    shadesReady: ["01 Sweet Jelly", "02 Rose Syrup", "07 Cranberry Fizz", "10 Grapes For Dessert"],
    name: { ar: "Totally Juicy Lip Tint", en: "Totally Juicy Lip Tint" },
    desc: { ar: "تنت للشفايف من سيفورا، بيبلش لامع وبيترك لون على الشفايف. متوفر بالألوان 01 و 02 و 07 و 10.", en: "A Sephora Collection lip tint that starts glossy and leaves a juicy tint. Available in shades 01, 02, 07 and 10." }
  },
  {
    id: "medicube-pdrn-pink-peptide-eye-cream", brand: "medicube", category: "skincare", badges: ["new"], stock: "ready",
    price: 25, images: 5, post: "", added: "2026-11-30",
    name: { ar: "PDRN Pink Peptide Eye Cream", en: "PDRN Pink Peptide Eye Cream" },
    desc: { ar: "كريم عيون من ميديكيوب بيرطب منطقة تحت العين بعمق، بيحسن نوعية الجلد وبيخفف الهالات بشكل خفيف.", en: "A Medicube eye cream that deeply hydrates the under-eye area, improves skin texture and gently softens dark circles." }
  },
  {
    id: "fenty-brow-mvp-ultra-fine-brow-pencil-styler", brand: "fenty", category: "eyes", badges: ["new"], stock: "ready",
    price: 17, images: 4, post: "", added: "2026-11-30",
    name: { ar: "Brow MVP Ultra Fine Brow Pencil & Styler", en: "Brow MVP Ultra Fine Brow Pencil & Styler" },
    desc: { ar: "قلم حواجب رفيع من فنتي بيوتي مع فرشاية لتسريح الحواجب.", en: "An ultra-fine Fenty Beauty brow pencil with a spoolie to style the brows." }
  },
  {
    id: "anastasia-brow-pencil-brow-mascara-set-dark-brown", brand: "anastasia", category: "eyes", badges: ["new"], stock: "ready",
    price: 35, images: 5, post: "", added: "2026-11-30",
    name: { ar: "Ultimate Brow Essentials Kit (Dark Brown)", en: "Ultimate Brow Essentials Kit (Dark Brown)" },
    desc: { ar: "سيت من انستازيا فيه قلم حواجب Brow Wiz وجل حواجب ملوّن Volumizing Tinted Brow Gel، الاثنين حجم كامل، لون Dark Brown.", en: "An Anastasia Beverly Hills kit with a full-size Brow Wiz pencil and a full-size Volumizing Tinted Brow Gel, in Dark Brown." }
  },
  {
    id: "juicy-couture-platform-slippers-natural", brand: "juicy-couture", category: "shoes", badges: ["new"], stock: "preorder",
    images: 4, post: "", added: "2026-11-30",
    name: { ar: "Platform Slippers (Natural)", en: "Platform Slippers (Natural)" },
    desc: { ar: "سليبر بنعل عالي من جوسي كوتور. متوفر كمان باللون الأسود.", en: "Juicy Couture platform slippers. Also comes in black." }
  },
  {
    id: "tarte-maracuja-juicy-lip-plump-liner-blushed-rose", brand: "tarte", category: "lips", badges: ["new"], stock: "ready",
    images: 2, post: "", added: "2026-11-30",
    name: { ar: "Maracuja Juicy Lip Plump Liner (Blushed Rose) + Free Charm", en: "Maracuja Juicy Lip Plump Liner (Blushed Rose) + Free Charm" },
    desc: { ar: "قلم شفايف من تارت بلون Blushed Rose، ومعه تعليقة هدية.", en: "A tarte lip plumping liner in Blushed Rose, with a free charm." }
  },
  {
    id: "flexitol-heel-magic", brand: "flexitol", category: "body", badges: ["new"], stock: "ready",
    images: 8, post: "", added: "2026-11-30",
    name: { ar: "Heel Magic", en: "Heel Magic" },
    desc: { ar: "ستيك من فليكسيتول لتشققات الكعب والقدمين الجافة، بتبين النتيجة خلال ٣ أيام.", en: "A Flexitol stick for dry, cracked heels and feet, with visible results in 3 days." }
  },
  {
    id: "ysl-mascara-duo-gift-set", brand: "ysl", category: "eyes", badges: ["new"], stock: "ready",
    images: 7, post: "", added: "2026-11-30",
    name: { ar: "Lash Clash Mascara Gift Set", en: "Lash Clash Mascara Gift Set" },
    desc: { ar: "علبة هدية من ايف سان لوران فيها ماسكارتين Lash Clash باللون الأسود، لكثافة عالية.", en: "A YSL gift box with two Lash Clash extreme volume mascaras in Overnoir Black." }
  },
  {
    id: "ofra-highlighter", brand: "ofra", category: "cheeks", badges: ["new"], stock: "ready",
    images: 7, post: "", added: "2026-11-30",
    name: { ar: "Highlighter – Everglow", en: "Highlighter – Everglow" },
    desc: { ar: "هايلايتر Everglow من اوفرا بثلاث درجات: أبيض، شيمر محايد، ونحاسي، بتعطي لمعة حلوة للوجه.", en: "OFRA Everglow: a three-in-one highlighter in frosty white, neutral shimmer and sunset copper." }
  },
  {
    id: "huda-beauty-life-liner-double-ended-eyeliner", brand: "huda-beauty", category: "eyes", badges: ["new"], stock: "preorder",
    images: 5, post: "", added: "2026-11-30",
    name: { ar: "Life Liner Double Ended Eyeliner Liquid & Pencil", en: "Life Liner Double Ended Eyeliner Liquid & Pencil" },
    desc: { ar: "آيلاينر من هدى بيوتي بطرفين، قلم من جهة وسائل من الجهة التانية.", en: "A double-ended Huda Beauty eyeliner: pencil on one end, liquid liner on the other." }
  },
  {
    id: "too-faced-born-this-way-eyeshadow-palette", brand: "too-faced", category: "eyes", badges: ["new"], stock: "preorder",
    images: 8, post: "", added: "2026-11-30",
    shades: [{ name: "The Natural Nudes", color: "#99645B" }, { name: "Sunset Stripped", color: "#AD7864" }],
    shadesReady: [],
    name: { ar: "Born This Way Eyeshadow Palette", en: "Born This Way Eyeshadow Palette" },
    desc: { ar: "باليت ظلال عيون من توفيسد. متوفرة بنسختين، The Natural Nudes و Sunset Stripped، اختاري اللي بدك ياها.", en: "A Too Faced eyeshadow palette. Comes in two versions, The Natural Nudes and Sunset Stripped: pick yours below." }
  },
  {
    id: "calvin-klein-crossbody-bag-with-monogram-pouch-mauve", brand: "calvin-klein", category: "bags", badges: ["new"], stock: "ready",
    price: 75, wasPrice: 85, images: 7, post: "", added: "2026-11-30",
    name: { ar: "Zulle Top Zipper Camera Bag (Thistle)", en: "Zulle Top Zipper Camera Bag (Thistle)" },
    desc: { ar: "شنتة كاميرا Zulle من كالفن كلاين بسحاب من فوق، ومعها جزدان صغير بشعار CK. أصلية وجايبينها من أمريكا.", en: "The Calvin Klein Zulle top-zip camera bag with a small CK signature hang-off pouch. Authentic, brought from the US." }
  },
  {
    id: "nars-climax-volumizing-mascara", brand: "nars", category: "eyes", badges: ["new"], stock: "preorder",
    images: 2, post: "", added: "2026-11-30",
    name: { ar: "Climax Volumizing Mascara", en: "Climax Volumizing Mascara" },
    desc: { ar: "ماسكارا من نارس بتعطي كثافة ودراما للرموش.", en: "A NARS mascara for dramatic, volumized lashes." }
  },
  {
    id: "it-cosmetics-bye-bye-under-eye-concealer", brand: "it-cosmetics", category: "face", badges: ["new"], stock: "ready",
    images: 4, post: "", added: "2026-11-30",
    name: { ar: "Bye Bye Under Eye Full Coverage Concealer", en: "Bye Bye Under Eye Full Coverage Concealer" },
    desc: { ar: "كونسيلر من آيت كوزمتكس بتغطية كاملة، فيه فيتامينات وهيالورونيك اسد بيساعدوا عالترطيب.", en: "A full-coverage IT Cosmetics concealer with vitamins and hyaluronic acid to help hydrate." }
  },
  {
    id: "it-cosmetics-do-it-all-radiant-concealer", brand: "it-cosmetics", category: "face", badges: ["new"], stock: "ready",
    images: 3, post: "", added: "2026-11-30",
    name: { ar: "Do It All Radiant Concealer", en: "Do It All Radiant Concealer" },
    desc: { ar: "كونسيلر من آيت كوزمتكس بتغطية متوسطة مع ترطيب طول اليوم بدون ما يجف، فيه هيالورونيك اسد و B5.", en: "A medium-coverage IT Cosmetics concealer that keeps skin hydrated all day without drying, with hyaluronic acid and B5." }
  },
  {
    id: "unknown-sweet-almond-nail-cuticle-oil", brand: "c-care", category: "body", badges: ["new"], stock: "ready",
    price: 15, images: 2, post: "", added: "2026-11-30",
    name: { ar: "Sweet Almond Cuticle Oil 75 ml", en: "Sweet Almond Cuticle Oil 75 ml" },
    desc: { ar: "زيت للأظافر والجلد المحيط فيها، فيه زيت اللوز الحلو وفيتامين E، لليدين والقدمين.", en: "A nail and cuticle oil with sweet almond oil and vitamin E, for hands and feet." }
  },
  {
    id: "the-ordinary-multi-peptide-ha-serum", brand: "the-ordinary", category: "skincare", badges: ["new"], stock: "ready",
    images: 2, post: "", added: "2026-11-30",
    name: { ar: "Multi-Peptide + HA Serum", en: "Multi-Peptide + HA Serum" },
    desc: { ar: "سيروم من ذا اوردينري بيرطب وبيشد وبيعبي الخطوط الرفيعة، بينحط بعد غسيل الوجه وقبل المرطب أو واقي الشمس.", en: "A The Ordinary serum that hydrates, firms and plumps fine lines. Apply after cleansing, before moisturizer or sunscreen." }
  },
  {
    id: "tarte-shape-tape-tubing-mascara-set", brand: "tarte", category: "face", badges: ["new"], stock: "preorder",
    images: 2, post: "", added: "2026-11-30",
    name: { ar: "Spotted: Icons Shape Tape Concealer & Tartelette Tubing Mascara Set", en: "Spotted: Icons Shape Tape Concealer & Tartelette Tubing Mascara Set" },
    desc: { ar: "سيت من تارت فيه كونسيلر Shape Tape وماسكارا Tubing بعلبة شفافة.", en: "A tarte set with Shape Tape concealer and Tartelette Tubing mascara in a clear pouch." }
  },
  {
    id: "dior-glow-face-palette", brand: "dior", category: "cheeks", badges: ["new"], stock: "preorder",
    images: 2, post: "", added: "2026-11-30",
    shades: [{ name: "001 Universal Glow", color: "#D3B3B3" }, { name: "003 Pearly Peach Glow", color: "#DBB5AB" }, { name: "004 Rose Gold Glow", color: "#E8D0C8" }, { name: "005 Sunlit Amber Glow", color: "#D09C96" }, { name: "007 Glazed Honey Glow", color: "#ECCECE" }, { name: "006 Icy Rosy Glow", color: "#E7DADD" }, { name: "008 Sparkly Plum Glow", color: "#E69CAE" }],
    shadesReady: [],
    name: { ar: "Backstage Glow Maximizer Palette", en: "Backstage Glow Maximizer Palette" },
    desc: { ar: "باليت هايلايتر وبلشر من ديور، بأربع درجات لمعة للوجه والعيون. اختاري الدرجة تحت.", en: "Dior's Backstage Glow Maximizer palette: four glow shades for face and eyes. Pick your shade below." }
  },
  {
    id: "michael-kors-cuffed-boots-camel", brand: "michael-kors", category: "shoes", badges: ["new"], stock: "ready",
    images: 4, post: "", added: "2026-11-30",
    name: { ar: "Winnie Faux Shearling Boot (Camel)", en: "Winnie Faux Shearling Boot (Camel)" },
    desc: { ar: "بوت Winnie من مايكل كورس بفرو صناعي من فوق وشعار MK.", en: "The Michael Kors Winnie boot with a faux shearling cuff and MK logo." }
  },
  {
    id: "gisou-honey-gloss-ceramide-therapy-hair-mask", brand: "gisou", category: "hair", badges: ["new"], stock: "preorder",
    images: 3, post: "", added: "2026-11-30",
    name: { ar: "Honey Gloss Ceramide Therapy Hydrating Hair Mask", en: "Honey Gloss Ceramide Therapy Hydrating Hair Mask" },
    desc: { ar: "ماسك للشعر من جيسو بالعسل والسيراميد بيرطب الشعر وبيعطيه لمعة.", en: "A Gisou honey and ceramide hair mask that hydrates and adds shine." }
  },
  {
    id: "make-up-for-ever-mini-artist-color-pencil-lip-liner-set", brand: "make-up-for-ever", category: "lips", badges: ["new"], stock: "preorder",
    images: 1, post: "", added: "2026-11-30",
    name: { ar: "Mini Artist Color Pencil Original & Extreme Lip Liner Set", en: "Mini Artist Color Pencil Original & Extreme Lip Liner Set" },
    desc: { ar: "سيت أقلام شفايف ميني من ميكب فور ايفر.", en: "A MAKE UP FOR EVER set of mini lip liners." }
  },
  {
    id: "elf-halo-glow-liquid-filter", brand: "elf", category: "face", badges: ["new"], stock: "preorder",
    images: 6, post: "", added: "2026-11-29",
    shades: [{ name: "0 Fair", color: "#F6E3D3" }, { name: "0.5 Fair", color: "#F3DCC8" }, { name: "1 Fair", color: "#EFD3BC" }, { name: "2 Fair", color: "#EACBB0" }, { name: "3 Light", color: "#E3BE9E" }, { name: "3.5 Medium", color: "#D9B08C" }, { name: "4 Medium", color: "#CFA27C" }],
    shadesReady: [],
    name: { ar: "Halo Glow Liquid Filter", en: "Halo Glow Liquid Filter" },
    desc: { ar: "فلتر سائل من e.l.f. بيعطي البشرة لمعة وإشراقة، بينحط لحاله أو تحت الفاونديشن أو مخلوط معه.", en: "A liquid glow booster from e.l.f. for a radiant, filtered look, worn alone, under or mixed with foundation." }
  },
  {
    id: "anastasia-brow-freeze-gel", brand: "anastasia", category: "eyes", badges: ["new"], stock: "preorder",
    images: 5, post: "", added: "2026-11-29",
    name: { ar: "Brow Freeze Gel", en: "Brow Freeze Gel" },
    desc: { ar: "جل حواجب من انستازيا بيرفع الحواجب ويثبتها طول اليوم.", en: "An Anastasia Beverly Hills brow gel that lifts and sets brows in place all day." }
  },
  {
    id: "charlotte-tilbury-magic-vanish", brand: "charlotte-tilbury", category: "face", badges: ["new"], stock: "preorder",
    images: 5, post: "", added: "2026-11-29",
    shades: [{ name: "Fair", color: "#FAD1B5" }, { name: "Medium", color: "#FFA26D" }, { name: "Tan", color: "#FF7D4A" }, { name: "Deep", color: "#EC4829" }],
    shadesReady: [],
    name: { ar: "Charlotte's Magic Vanish", en: "Charlotte's Magic Vanish" },
    desc: { ar: "كوريكتور من شارلوت تيلبوري بيغطي الهالات السوداء تحت العيون.", en: "A Charlotte Tilbury colour corrector that cancels out dark circles under the eyes." }
  },
  {
    id: "panoxyl-pm-overnight-spot-patches", brand: "panoxyl", category: "skincare", badges: ["new"], stock: "preorder",
    images: 4, post: "", added: "2026-11-29",
    name: { ar: "PM Overnight Spot Patches (40 Patches)", en: "PM Overnight Spot Patches (40 Patches)" },
    desc: { ar: "لصقات شفافة من PanOxyl للحبوب، بتنحط بالليل وبتساعد الحبة تهدى وتطيب أسرع.", en: "Clear hydrocolloid PanOxyl patches worn overnight to help blemishes heal faster." }
  },
  {
    id: "inkey-list-retinol-eye-cream", brand: "inkey-list", category: "skincare", badges: ["new"], stock: "preorder",
    images: 5, post: "", added: "2026-11-29",
    name: { ar: "Retinol Eye Cream", en: "Retinol Eye Cream" },
    desc: { ar: "كريم عيون بالريتينول من The INKEY List بيخفف علامات التقدم بالعمر حوالين العين.", en: "A retinol eye cream from The INKEY List that helps reduce visible signs of ageing around the eyes." }
  },
  {
    id: "inkey-list-caffeine-eye-cream", brand: "inkey-list", category: "skincare", badges: ["new"], stock: "preorder",
    images: 6, post: "", added: "2026-11-29",
    name: { ar: "Caffeine Eye Cream", en: "Caffeine Eye Cream" },
    desc: { ar: "كريم عيون بالكافيين من The INKEY List بيخفف مظهر العيون التعبانة.", en: "A caffeine eye cream from The INKEY List that helps reduce the look of tired eyes." }
  },
  {
    id: "guess-embossed-logo-crossbody-bag-teal", brand: "guess", category: "bags", badges: ["new"], stock: "ready",
    price: 70, images: 7, post: "", added: "2026-11-29",
    name: { ar: "Embossed Logo Crossbody Bag (Teal)", en: "Embossed Logo Crossbody Bag (Teal)" },
    desc: { ar: "شنتة كروس من Guess بلوغو بارز، بتنلبس على الكتف أو كروس.", en: "A Guess crossbody bag with an embossed logo print." }
  },
  {
    id: "guess-wallet-in-gift-box-burgundy", brand: "guess", category: "wallets", badges: ["new"], stock: "ready",
    price: 40, images: 2, post: "", added: "2026-11-29",
    name: { ar: "Wallet in Gift Box (Burgundy)", en: "Wallet in Gift Box (Burgundy)" },
    desc: { ar: "محفظة من Guess بعلبة هدية.", en: "A Guess wallet that comes in a gift box." }
  },
  {
    id: "guess-snap-wallet-in-gift-box-beige", brand: "guess", category: "wallets", badges: [], stock: "ready", hidden: true,
    price: 40, images: 2, post: "", added: "2026-11-29",
    name: { ar: "Snap Wallet in Gift Box (Beige)", en: "Snap Wallet in Gift Box (Beige)" },
    desc: { ar: "محفظة بيج من Guess بكبسة، بتيجي بعلبة هدية.", en: "A beige Guess snap wallet that comes in a gift box." }
  },
  {
    id: "billie-eilish-eilish-eau-de-parfum", brand: "billie-eilish", category: "fragrance", badges: ["new"], stock: "preorder",
    images: 2, post: "", added: "2026-11-29",
    name: { ar: "Eilish Eau de Parfum", en: "Eilish Eau de Parfum" },
    desc: { ar: "عطر Eilish من بيلي ايليش بزجاجته الذهبية المميزة على شكل تمثال.", en: "Billie Eilish's Eilish eau de parfum in its signature gold sculpted bust bottle." }
  },
  {
    id: "sol-de-janeiro-fresh-fruity-perfume-mist-duo-with-wristlet", brand: "sol-de-janeiro", category: "fragrance", badges: ["new"], stock: "preorder",
    images: 8, post: "", added: "2026-11-29",
    name: { ar: "Fresh & Fruity Perfume Mist Duo with Wristlet", en: "Fresh & Fruity Perfume Mist Duo with Wristlet" },
    desc: { ar: "مجموعة من Sol de Janeiro فيها بخاخين Cheirosa 68 و Cheirosa 48 حجم 90 مل مع شنطة يد زهرية بتساعهم.", en: "A Sol de Janeiro set with Cheirosa 68 and Cheirosa 48 perfume mists (90 ml each) and a pink wristlet that fits both." }
  },
  {
    id: "eqqualberry-vitamin-illuminating-serum", brand: "eqqualberry", category: "skincare", badges: ["new"], stock: "preorder",
    images: 6, post: "", added: "2026-11-29",
    name: { ar: "Vitamin Illuminating Serum (30ml)", en: "Vitamin Illuminating Serum (30ml)" },
    desc: { ar: "سيروم فيتامين C من Eqqualberry بماء الأسيرولا والنياسيناميد، بيفتّح البشرة وبيخفف التصبغات والبقع الغامقة وبيعطي إشراقة.", en: "An Eqqualberry vitamin C serum with acerola water and niacinamide that brightens dull skin and fades dark spots and pigmentation." }
  },
  {
    id: "anastasia-brow-freeze", brand: "anastasia", category: "eyes", badges: ["new"], stock: "preorder",
    images: 8, post: "", added: "2026-11-29",
    name: { ar: "Brow Freeze", en: "Brow Freeze" },
    desc: { ar: "واكس شفاف للحواجب من انستازيا، بيرفع الشعر وبيثبته بشكل مرتب طول اليوم.", en: "A clear Anastasia Beverly Hills brow wax that lifts, shapes and holds brows in place all day." }
  },
  {
    id: "kiehls-ultra-facial-cream", brand: "kiehls", category: "skincare", badges: ["new"], stock: "ready",
    images: 7, post: "", added: "2026-11-28",
    name: { ar: "Ultra Facial Cream", en: "Ultra Facial Cream" },
    desc: { ar: "كريم الترطيب Ultra Facial Cream من كيلز، متوفر بالحجمين.", en: "Kiehl's Ultra Facial Cream moisturizer, available in both sizes." }
  },
  {
    id: "aprilskin-txa-niacinamide-collagen-99-capsule-gel-mask", brand: "aprilskin", category: "skincare", badges: ["new"], stock: "ready",
    price: 7, images: 7, post: "", added: "2026-11-28",
    name: { ar: "TXA Niacinamide Collagen 99 Capsule Gel Mask", en: "TXA Niacinamide Collagen 99 Capsule Gel Mask" },
    desc: { ar: "ماسك جل من أبريل سكين بالكولاجين والنياسيناميد وTXA لترطيب البشرة والعناية فيها. السعر للقطعة.", en: "An APRILSKIN gel mask with collagen, niacinamide and TXA to hydrate and care for the skin. Price is per mask." }
  },
  {
    id: "vt-pro-cica-reedle-shot-100-2-step-hydrogel-mask", brand: "vt-cosmetics", category: "skincare", badges: ["new"], stock: "ready",
    price: 7, images: 7, post: "", added: "2026-11-28",
    name: { ar: "Pro Cica Reedle Shot 100 2-Step Hydrogel Mask", en: "Pro Cica Reedle Shot 100 2-Step Hydrogel Mask" },
    desc: { ar: "ماسك هيدروجل بخطوتين من VT، فيه مكونات مهدئة مثل السنتيلا (CICA) للعناية بالبشرة وترطيبها وتهدئتها، خاصة للبشرة الجافة أو بعد التعرض للشمس. السعر للقطعة.", en: "A VT 2-step hydrogel mask with soothing ingredients like centella (CICA) to care for, hydrate and calm the skin, especially dry skin or after sun. Price is per mask." }
  },
  {
    id: "medicube-kojic-acid-turmeric-brightening-gel-mask", brand: "medicube", category: "skincare", badges: ["new"], stock: "ready",
    price: 7, images: 6, post: "", added: "2026-11-28",
    name: { ar: "Kojic Acid Turmeric Brightening Gel Mask", en: "Kojic Acid Turmeric Brightening Gel Mask" },
    desc: { ar: "ماسك جل من ميديكيوب بالـPDRN وحمض الكوجيك والكركم، للنضارة والشد ولمعة حلوة على البشرة. السعر للقطعة.", en: "A medicube gel mask with PDRN, kojic acid and turmeric for glow and firmness. Price is per mask." }
  },
  {
    id: "benefit-badgal-bang-volumizing-mascara", brand: "benefit", category: "eyes", badges: ["new"], stock: "ready",
    images: 7, post: "", added: "2026-11-28",
    name: { ar: "BADgal BANG! Volumizing Mascara", en: "BADgal BANG! Volumizing Mascara" },
    desc: { ar: "مسكارا BADgal BANG! من بنفت لكثافة وطول الرموش.", en: "Benefit's BADgal BANG! mascara for volume and length." }
  },
  {
    id: "clinique-clarifying-lotion-3-travel-size", brand: "clinique", category: "skincare", badges: ["new"], stock: "ready",
    price: 7, images: 2, post: "", added: "2026-11-28",
    name: { ar: "Clarifying Lotion 3, Travel Size", en: "Clarifying Lotion 3, Travel Size" },
    desc: { ar: "تونر Clarifying Lotion 3 من كلينيك بحجم السفر، للبشرة المختلطة إلى الدهنية.", en: "Clinique Clarifying Lotion 3 in travel size, for combination to oily skin." }
  },
  {
    id: "sephora-the-face-brush-set", brand: "sephora", category: "tools", badges: ["new", "set"], stock: "ready",
    images: 9, post: "", added: "2026-11-28",
    name: { ar: "The Face Brush Set", en: "The Face Brush Set" },
    desc: { ar: "سيت فراشي الوجه من سيفورا مع شنطة شفافة: فرشاة فاونديشن، كونسيلر، بودرة، هايلايتر وبلاشر.", en: "Sephora's face brush set in a clear case: foundation, concealer, powder, highlighter and blush brushes." }
  },
  {
    id: "the-ordinary-hyaluronic-acid-2-b5", brand: "the-ordinary", category: "skincare", badges: ["new"], stock: "ready",
    images: 7, post: "", added: "2026-11-28",
    name: { ar: "Hyaluronic Acid 2% + B5", en: "Hyaluronic Acid 2% + B5" },
    desc: { ar: "سيروم الهيالورونيك أسيد 2% مع فيتامين B5 من ذا اورديناري لترطيب البشرة.", en: "The Ordinary's Hyaluronic Acid 2% + B5 serum for hydration." }
  },
  {
    id: "got2b-glued-spiking-glue", brand: "got2b", category: "hair", badges: ["new"], stock: "ready",
    images: 6, post: "", added: "2026-11-28",
    name: { ar: "Glued Styling Spiking Glue", en: "Glued Styling Spiking Glue" },
    desc: { ar: "جل تثبيت Glued Styling Spiking Glue من got2b، شفاف وتثبيته قوي.", en: "got2b's Glued Styling Spiking Glue, a clear gel with a strong hold." }
  },
  {
    id: "too-faced-born-this-way-multi-use-concealer", brand: "too-faced", category: "face", badges: ["new"], stock: "preorder",
    images: 9, post: "", added: "2026-11-28",
    shades: [{ name: "Cloud", color: "#FFDFC8" }, { name: "Marshmallow", color: "#FACBAF" }, { name: "Swan", color: "#FBD8BA" }, { name: "Snow", color: "#F5CCB0" }, { name: "Cream Puff", color: "#EEBD9D" }, { name: "Almond", color: "#F0C7A9" }, { name: "Porcelain", color: "#F6C8A4" }, { name: "Shortbread", color: "#FECB94" }, { name: "Vanilla", color: "#E9BF95" }, { name: "Nude", color: "#E7B286" }, { name: "Golden Beige", color: "#E1AC80" }, { name: "Light Beige", color: "#DFAB84" }, { name: "Taffy", color: "#E39F78" }, { name: "Natural Beige", color: "#E1A37C" }, { name: "Warm Beige", color: "#DB9C73" }, { name: "Sand", color: "#D79F6C" }, { name: "Cookie", color: "#D98B49" }, { name: "Warm Sand", color: "#BF7948" }, { name: "Honey", color: "#AB714C" }, { name: "Butterscotch", color: "#AC6040" }, { name: "Caramel", color: "#B26F44" }, { name: "Mocha", color: "#9B5637" }, { name: "Maple", color: "#A35830" }, { name: "Chestnut", color: "#995A3B" }, { name: "Chai", color: "#965923" }, { name: "Spiced Rum", color: "#733D25" }, { name: "Toffee", color: "#7C3E19" }, { name: "Cocoa", color: "#722604" }, { name: "Sable", color: "#4D1E04" }, { name: "Ganache", color: "#3F1D11" }],
    shadesReady: [],
    name: { ar: "Born This Way Super Coverage Multi-Use Concealer", en: "Born This Way Super Coverage Multi-Use Concealer" },
    desc: { ar: "كونسيلر Born This Way من توفيسد، تغطيته عالية ومتعدد الاستخدامات. بالطلب من أمريكا، اختاري درجتك تحت.", en: "Too Faced's Born This Way high-coverage multi-use concealer. Ordered from the US: pick your shade below." }
  },
  {
    id: "patrick-ta-major-headlines-creme-powder-blush-duo-shes-blushing", brand: "patrick-ta", category: "cheeks", badges: ["new"], stock: "ready",
    price: 38, images: 8, post: "", added: "2026-11-28",
    shades: [{ name: "She's Blushing", color: "#B76B60" }, { name: "She Goes to the Gym", color: "#B66E6D" }, { name: "She's Seductive", color: "#BA7970" }, { name: "She's Giving", color: "#C17F80" }],
    shadesReady: ["She's Blushing", "She Goes to the Gym", "She's Seductive", "She's Giving"],
    name: { ar: "Major Headlines Double-Take Crème & Powder Blush Duo", en: "Major Headlines Double-Take Crème & Powder Blush Duo" },
    desc: { ar: "ديو بلاشر كريم وبودرة من باتريك تا، متوفر بأربع ألوان.", en: "Patrick Ta's crème and powder blush duo, in four shades." }
  },
  {
    id: "benefit-benetint-raspberry", brand: "benefit", category: "cheeks", badges: ["new"], stock: "preorder",
    images: 7, post: "", added: "2026-11-28",
    name: { ar: "Benetint Lip & Cheek Stain, Raspberry", en: "Benetint Lip & Cheek Stain, Raspberry" },
    desc: { ar: "تنت Benetint من بنفت للشفايف والخدود بلون Raspberry.", en: "Benefit's Benetint lip and cheek stain in Raspberry." }
  },
  {
    id: "hydrojug-everyday-tumbler-chestnut", brand: "hydrojug", category: "home", badges: ["new"], stock: "preorder",
    images: 7, post: "", added: "2026-11-28",
    name: { ar: "Everyday Tumbler, Chestnut", en: "Everyday Tumbler, Chestnut" },
    desc: { ar: "كوب Everyday Tumbler من هايدروجغ باللون البني Chestnut، مع شفاطة وغطا.", en: "HydroJug's Everyday Tumbler in Chestnut brown, with a straw and lid." }
  },
  {
    id: "k-secret-seoul-1988-advanced-shot-retinal-liposome-12", brand: "k-secret", category: "skincare", badges: ["new"], stock: "preorder",
    images: 8, post: "", added: "2026-11-28",
    name: { ar: "Seoul 1988 Advanced Shot: Retinal Liposome 12% + Black Rice", en: "Seoul 1988 Advanced Shot: Retinal Liposome 12% + Black Rice" },
    desc: { ar: "كريم Seoul 1988 Advanced Shot من K-Secret بالريتينال 12% والأرز الأسود.", en: "K-Secret Seoul 1988 Advanced Shot with 12% retinal liposome and black rice." }
  },
  {
    id: "benefit-24-hr-brow-setter-clear-brow-gel", brand: "benefit", category: "eyes", badges: ["new"], stock: "preorder",
    images: 9, post: "", added: "2026-11-28",
    name: { ar: "24-HR Brow Setter Clear Brow Gel", en: "24-HR Brow Setter Clear Brow Gel" },
    desc: { ar: "جل الحواجب الشفاف 24-HR Brow Setter من بنفت، بيثبت الحواجب طول اليوم.", en: "Benefit's 24-HR Brow Setter clear brow gel that keeps brows in place all day." }
  },
  {
    id: "sephora-size-up-mascara", brand: "sephora", category: "eyes", badges: ["new"], stock: "preorder",
    images: 7, post: "", added: "2026-11-28",
    name: { ar: "Size Up Mascara", en: "Size Up Mascara" },
    desc: { ar: "مسكارا Size Up من سيفورا لكثافة وطول ورفعة للرموش.", en: "Sephora Collection Size Up mascara for supersized volume, length and lift." }
  },
  {
    id: "rare-beauty-hope-faves-4-piece-gift-set", brand: "rare-beauty", category: "cheeks", badges: ["new", "set"], stock: "preorder",
    images: 5, post: "", added: "2026-11-28",
    name: { ar: "Hope Faves 4-Piece Makeup Gift Set", en: "Hope Faves 4-Piece Makeup Gift Set" },
    desc: { ar: "سيت محدود من رير بيوتي بلون Hope: ميني بلاشر سائل Soft Pinch، بلاشر Soft Pinch Matte Bouncy، غلوس Positive Light، وميدالية شنطة منفوخة صغيرة.", en: "A limited-edition Rare Beauty set in the shade Hope: a mini Soft Pinch Liquid Blush, a Soft Pinch Matte Bouncy Blush, a Positive Light lip gloss and a Mini Puffy Tote Keychain." }
  },
  {
    id: "jw-pei-hana-medium-faux-fur-deer-tote-dark-brown", brand: "jw-pei", category: "bags", badges: ["new"], stock: "preorder",
    images: 2, post: "", added: "2026-11-28",
    name: { ar: "Hana Medium Faux Fur Deer Pattern Tote Bag, Dark Brown", en: "Hana Medium Faux Fur Deer Pattern Tote Bag, Dark Brown" },
    desc: { ar: "شنطة توت Hana من JW PEI، فرو صناعي بنقشة الغزال بلون بني غامق، مع قطع ذهبية. مقاسها 43 × 25 × 13.5 سم وبتساع آيباد برو 12.9 إنش.", en: "JW PEI's Hana tote in dark brown faux fur with a deer pattern and gold hardware. 43 × 25 × 13.5 cm, fits a 12.9-inch iPad Pro." }
  },
  {
    id: "dior-forever-natural-bronze", brand: "dior", category: "cheeks", badges: ["new"], stock: "ready",
    images: 5, post: "", added: "2026-11-27",
    name: { ar: "Forever Natural Bronze Powder Bronzer", en: "Forever Natural Bronze Powder Bronzer" },
    desc: { ar: "برونزر بودرة Dior Forever Natural Bronze، بيعطي لون برونزي طبيعي وإطلالة مشمسة، بعلبة كريمي وذهبي.", en: "Dior Forever Natural Bronze powder bronzer for a natural, sun-kissed glow, in a cream and gold compact." }
  },
  {
    id: "club-room-cable-knit-quarter-zip-sweater-olive", brand: "club-room", category: "men", badges: [], stock: "preorder",
    images: 5, post: "", added: "2026-11-27",
    name: { ar: "Men's Cable Knit Quarter-Zip Sweater, Olive Heather", en: "Men's Cable Knit Quarter-Zip Sweater, Olive Heather" },
    desc: { ar: "كنزة رجالي محبوكة بسحاب نص من Club Room (حصرية لـ Macy's)، لون زيتي.", en: "Club Room's men's cable-knit quarter-zip sweater (a Macy's exclusive), in olive heather." }
  },
  {
    id: "olaplex-total-hair-repair-gift-set", brand: "olaplex", category: "hair", badges: ["new"], stock: "preorder",
    images: 7, post: "", added: "2026-11-27",
    name: { ar: "Total Hair Repair Gift Set", en: "Total Hair Repair Gift Set" },
    desc: { ar: "سيت Total Hair Repair من أولابلكس: علاج No.0 قبل الشامبو، وشامبو No.4 وبلسم No.5 لإصلاح الشعر وتقويته.", en: "Olaplex's Total Hair Repair set: No.0 pre-shampoo treatment, No.4 shampoo and No.5 conditioner to repair and strengthen hair." }
  },
  {
    id: "huda-beauty-bombshell-lip-duo", brand: "huda-beauty", category: "lips", badges: ["new"], stock: "ready",
    images: 7, post: "", added: "2026-11-27",
    name: { ar: "Bombshell Lip Duo", en: "Bombshell Lip Duo" },
    desc: { ar: "سيت Bombshell من هدى بيوتي: قلم شفايف أوتوماتيك وروج سائل مات.", en: "A Huda Beauty lip duo: an automatic lip pencil and a matte liquid lipstick." }
  },
  {
    id: "fenty-extra-fussy-lip-liner-mini-gloss-duo", brand: "fenty", category: "lips", badges: ["new"], stock: "ready",
    images: 6, post: "", added: "2026-11-27",
    name: { ar: "Extra Fu$$y Lip Liner + Mini Lip Luminizer Duo", en: "Extra Fu$$y Lip Liner + Mini Lip Luminizer Duo" },
    desc: { ar: "سيت من فنتي بيوتي حصري لسيفورا: قلم شفايف Trace'd Out وغلوس Gloss Bomb ميني، مع برّاية هدية.", en: "A Sephora-exclusive Fenty Beauty duo: a Trace'd Out lip liner and a mini Gloss Bomb, with a free sharpener." }
  },
  {
    id: "anastasia-sparkle-gloss-duo", brand: "anastasia", category: "lips", badges: ["new"], stock: "ready",
    images: 6, post: "", added: "2026-11-27",
    name: { ar: "Sparkle Gloss Duo", en: "Sparkle Gloss Duo" },
    desc: { ar: "سيت غلوس من أناستازيا: ليب غلوس ولمعة دايموند للشفايف.", en: "An Anastasia Beverly Hills duo with a lip gloss and a diamond lip gloss." }
  },
  {
    id: "too-faced-lip-injection-liner-plumping-gloss-set", brand: "too-faced", category: "lips", badges: ["new"], stock: "ready",
    images: 6, post: "", added: "2026-11-27",
    name: { ar: "Lip Injection Liner & Plumping Gloss Set", en: "Lip Injection Liner & Plumping Gloss Set" },
    desc: { ar: "سيت ليب إنجكشن من توفيسد، إصدار محدود: قلم شفايف بينفخ وغلوس منفخ للشفايف.", en: "A limited-edition Too Faced Lip Injection set: a plumping lip liner and a plumping gloss." }
  },
  {
    id: "fenty-glossy-posse-viii-lip-luminizer-set", brand: "fenty", category: "lips", badges: ["new"], stock: "ready",
    images: 5, post: "", added: "2026-11-27",
    name: { ar: "Glossy Posse VIII 3-Piece Lip Luminizer Set", en: "Glossy Posse VIII 3-Piece Lip Luminizer Set" },
    desc: { ar: "سيت Glossy Posse VIII من فنتي بيوتي: 3 غلوس Gloss Bomb و Gloss Bomb Stackz، كل واحد 9 مل.", en: "A Fenty Beauty set of three lip luminizers (Gloss Bomb and Gloss Bomb Stackz), 9 ml each." }
  },
  {
    id: "fenty-glown-xtra-lip-set", brand: "fenty", category: "lips", badges: ["new"], stock: "ready",
    price: 35, images: 5, post: "", added: "2026-11-27",
    name: { ar: "Glow'n Xtra 2-Piece Lip Set", en: "Glow'n Xtra 2-Piece Lip Set" },
    desc: { ar: "سيت Glow'n Xtra من فنتي بيوتي: قلم شفايف Trace'd Out وغلوس ستيك Gloss Bomb Stix.", en: "A Fenty Beauty 2-piece lip set: a Trace'd Out lip liner and a Gloss Bomb Stix gloss stick." }
  },
  {
    id: "milk-makeup-jelly-lip-kit", brand: "milk-makeup", category: "lips", badges: ["new"], stock: "ready",
    images: 7, post: "", added: "2026-11-27",
    name: { ar: "Jelly Lip Kit", en: "Jelly Lip Kit" },
    desc: { ar: "سيت من ميلك ميكاب: تنت Cooling Water Jelly للشفايف والخدود بلون Burst، وزيت شفايف KUSH بلون Strawberry Banana.", en: "A Milk Makeup set: a Cooling Water Jelly Tint for lips and cheeks in Burst, and a KUSH lip oil in Strawberry Banana." }
  },
  {
    id: "ofra-midi-palette", brand: "ofra", category: "cheeks", badges: ["new"], stock: "ready",
    price: 30, images: 10, post: "", added: "2026-11-27",
    shades: [{ name: "Cotton Candy Skies", color: "#E7ADCB" }, { name: "Toasted Cashmere", color: "#CCAC95" }, { name: "Sitting Pretty", color: "#D7B293" }, { name: "Velvet Hues", color: "#E0A4A6" }],
    shadesReady: ["Cotton Candy Skies", "Toasted Cashmere", "Sitting Pretty", "Velvet Hues"],
    name: { ar: "Midi Palette", en: "Midi Palette" },
    desc: { ar: "باليت ميدي من أوفرا فيها كريم وبودرة بلاشر وهايلايتر. وصلتنا بأكتر من لون، اختاري اللون تحت.", en: "An OFRA midi palette with cream and powder blush and highlighter. We have several shades: pick yours below." }
  },
  {
    id: "ofra-signature-palette-blush", brand: "ofra", category: "cheeks", badges: ["new"], stock: "ready",
    price: 30, images: 8, post: "", added: "2026-11-27",
    name: { ar: "Signature Palette – Blush", en: "Signature Palette – Blush" },
    desc: { ar: "باليت Signature من أوفرا فيها 5 ألوان بلاشر.", en: "An OFRA Signature palette with five blush shades." }
  },
  {
    id: "too-faced-chocolate-soleil-natural-chocolate-bronzer", brand: "too-faced", category: "cheeks", badges: ["new"], stock: "ready",
    images: 9, post: "", added: "2026-11-27",
    shades: [{ name: "Golden Cocoa", color: "#CC8862" }, { name: "Caramel Cocoa", color: "#9D583C" }],
    name: { ar: "Chocolate Soleil Natural Chocolate Bronzer", en: "Chocolate Soleil Natural Chocolate Bronzer" },
    desc: { ar: "برونزر Natural Chocolate من توفيسد بالكاكاو، بيعطي سمرة طبيعية ولمعة صحية وريحته شوكولا.", en: "A Too Faced cocoa-infused bronzer for a natural, healthy glow that smells like chocolate." }
  },
  {
    id: "too-faced-chocolate-soleil-matte-bronzer", brand: "too-faced", category: "cheeks", badges: ["new"], stock: "ready",
    images: 8, post: "", added: "2026-11-27",
    name: { ar: "Chocolate Soleil Matte Bronzer", en: "Chocolate Soleil Matte Bronzer" },
    desc: { ar: "برونزر Chocolate Soleil مات من توفيسد بالكاكاو، ثابت وبيعطي سمرة طبيعية.", en: "Too Faced Chocolate Soleil, a long-wearing cocoa-infused matte bronzer for a natural-looking tan." }
  },
  {
    id: "benefit-hoola-matte-bronzer", brand: "benefit", category: "cheeks", badges: ["new"], stock: "ready",
    images: 8, post: "", added: "2026-11-27",
    name: { ar: "Hoola Matte Powder Bronzer", en: "Hoola Matte Powder Bronzer" },
    desc: { ar: "برونزر Hoola المات من بنفت، متوفر بالحجم الكامل والميني.", en: "Benefit's Hoola matte powder bronzer, in full size and mini." }
  },
  {
    id: "nudestix-stax-all-over-color-blush-balm", brand: "nudestix", category: "cheeks", badges: ["new"], stock: "ready",
    images: 8, post: "", added: "2026-11-27",
    shades: [{ name: "Love & Roses", color: "#C7717C" }, { name: "Barely Nude", color: "#C87A67" }, { name: "Sunkissed", color: "#B06A59" }, { name: "Picante Nude", color: "#CD6152" }, { name: "Pink Love", color: "#D86F7E" }, { name: "Melon Sugar", color: "#E95860" }, { name: "Magenta Matte", color: "#ED5B8C" }, { name: "Cheeky Coral", color: "#CF6C66" }, { name: "Sunstone", color: "#A36746" }, { name: "Boys N' Berry", color: "#6D2C6C" }, { name: "Cherry Pie", color: "#8C2046" }, { name: "Fruit Punch", color: "#BB3354" }],
    shadesReady: ["Sunkissed"],
    name: { ar: "STAX All Over Color Blush Balm", en: "STAX All Over Color Blush Balm" },
    desc: { ar: "بلاشر بلسم STAX من نودستكس للخدود والشفايف والعيون.", en: "A NUDESTIX STAX blush balm for cheeks, lips and eyes." }
  },
  {
    id: "loreal-infallible-24h-fresh-wear-bronzer", brand: "loreal", category: "cheeks", badges: ["new"], stock: "ready",
    images: 5, post: "", added: "2026-11-27",
    name: { ar: "Infallible Bronzer", en: "Infallible Bronzer" },
    desc: { ar: "برونزر بودرة Infallible من لوريال.", en: "L'Oréal Infallible powder bronzer." }
  },
  {
    id: "sephora-colorful-12h-waterproof-eyeliner", brand: "sephora", category: "eyes", badges: ["new"], stock: "ready",
    images: 6, post: "", added: "2026-11-27",
    name: { ar: "Colorful 12H Waterproof Eyeliner – Special Effects", en: "Colorful 12H Waterproof Eyeliner – Special Effects" },
    desc: { ar: "قلم عيون Colorful من سيفورا ضد الماء، بيثبت 12 ساعة، باللون 04.", en: "A Sephora Collection Colorful waterproof eyeliner with 12-hour wear, in shade 04." }
  },
  {
    id: "kosas-blush-is-life-baked-blush", brand: "kosas", category: "cheeks", badges: ["new"], stock: "ready",
    images: 10, post: "", added: "2026-11-27",
    shades: [{ name: "Heartbeat", color: "#F47767" }, { name: "Wavelength", color: "#F48375" }, { name: "Blissed", color: "#F07C84" }, { name: "Butterflies", color: "#F783B6" }, { name: "Adrenaline", color: "#D7607D" }, { name: "Thrill", color: "#D4707B" }, { name: "Dreamland", color: "#E9989C" }, { name: "Euphoria", color: "#C87A94" }, { name: "Chills", color: "#EA4894" }, { name: "Hype", color: "#F38695" }, { name: "Swoon", color: "#D08E9B" }],
    name: { ar: "Blush is Life Baked Dimensional + Brightening Blush", en: "Blush is Life Baked Dimensional + Brightening Blush" },
    desc: { ar: "بلاشر Blush is Life المخبوز من كوساس، خالي من التالك وبيعطي لون ولمعة.", en: "Kosas Blush is Life, a talc-free baked blush for colour and glow." }
  },
  {
    id: "too-faced-cloud-crush-blush", brand: "too-faced", category: "cheeks", badges: ["new"], stock: "ready",
    images: 10, post: "", added: "2026-11-27",
    shades: [{ name: "Golden Hour", color: "#FE99A8" }, { name: "Head In The Clouds", color: "#FE8F83" }, { name: "Super Candy Clouds", color: "#F883BB" }, { name: "Watermelon Rain", color: "#FB667F" }, { name: "Berry Dreamy", color: "#8F4B64" }, { name: "Candy Clouds", color: "#FEB2CC" }, { name: "Velvet Crush", color: "#EF9783" }],
    name: { ar: "Cloud Crush Blurring Powder Blush", en: "Cloud Crush Blurring Powder Blush" },
    desc: { ar: "بلاشر بودرة Cloud Crush من توفيسد، بيموّه المسامات وبيعطي لون ناعم.", en: "Too Faced Cloud Crush, a blurring powder blush for a soft flush." }
  },
  {
    id: "ysl-make-me-blush-powder-blush", brand: "ysl", category: "cheeks", badges: ["new"], stock: "ready",
    images: 10, post: "", added: "2026-11-27",
    shades: [{ name: "15 Chili Crush", color: "#C76664" }, { name: "84 Flirty Barista", color: "#B86C81" }, { name: "6 Rose Haze", color: "#F2A298" }, { name: "37 Peachy Nude", color: "#EC8074" }, { name: "42 Babydoll Pink", color: "#F2A5C9" }, { name: "44 Nude Lavalliere", color: "#D17E8C" }, { name: "54 Berry Bang", color: "#DD7180" }, { name: "87 Pink Voltage", color: "#FE99AF" }, { name: "93 Restless Rose", color: "#F2A0A6" }, { name: "23 Hot Mauve", color: "#C48075" }, { name: "03 Mischievous Magenta", color: "#DF5785" }, { name: "38 Velvet Latte", color: "#B56566" }, { name: "12 Honeymoon", color: "#B85F57" }, { name: "66 Fuchsia Fizz", color: "#BA4369" }],
    name: { ar: "Make Me Blush 24H Buildable Powder Blush", en: "Make Me Blush 24H Buildable Powder Blush" },
    desc: { ar: "بلاشر بودرة Make Me Blush من إيف سان لوران، ثابت 24 ساعة وقابل للبناء.", en: "YSL Make Me Blush, a buildable powder blush with 24-hour wear." }
  },
  {
    id: "tarte-amazonian-clay-blush", brand: "tarte", category: "cheeks", badges: ["new"], stock: "ready",
    images: 12, post: "", added: "2026-11-27",
    shades: [{ name: "paaarty", color: "#DB826F" }, { name: "seduce", color: "#D17664" }, { name: "white peach", color: "#E48C71" }, { name: "blushing bride", color: "#C67177" }, { name: "big ego", color: "#E76899" }, { name: "natural beauty", color: "#E46166" }, { name: "drama", color: "#C3332B" }, { name: "captivating", color: "#E98471" }, { name: "exposed", color: "#CA7D72" }, { name: "enchanted", color: "#AC5340" }, { name: "flush", color: "#C1665D" }, { name: "fearless", color: "#BE505D" }, { name: "honeysuckle", color: "#9F3A46" }, { name: "confident", color: "#562621" }],
    shadesReady: ["honeysuckle"],
    name: { ar: "Amazonian Clay 12-Hour Blush", en: "Amazonian Clay 12-Hour Blush" },
    desc: { ar: "بلاشر Amazonian Clay من تارت، ثابت 12 ساعة. من البضاعة الجديدة، حلو كتير للخريف والشتا.", en: "Tarte Amazonian Clay blush with 12-hour wear. New in, lovely for autumn and winter." }
  },
  {
    id: "too-faced-jewel-crush-blush-highlighter-palette", brand: "too-faced", category: "cheeks", badges: ["new"], stock: "ready",
    images: 10, post: "", added: "2026-11-27",
    name: { ar: "Jewel Crush Blush & Highlighter Palette", en: "Jewel Crush Blush & Highlighter Palette" },
    desc: { ar: "باليت Jewel Crush من توفيسد، إصدار محدود: 3 بلاشر Cloud Crush (Golden Hour و Velvet Crush و Watermelon Rain) وهايلايتر Moon Crush بلون Shooting Star.", en: "A limited-edition Too Faced palette with three Cloud Crush blushes (Golden Hour, Velvet Crush, Watermelon Rain) and Moon Crush highlighter in Shooting Star." }
  },
  {
    id: "rare-beauty-soft-pinch-luminous-powder-blush", brand: "rare-beauty", category: "cheeks", badges: ["new"], stock: "ready",
    images: 12, post: "", added: "2026-11-27",
    shades: [{ name: "Cheer", color: "#F4AFAF" }, { name: "Hope", color: "#EEB3B5" }, { name: "Happy", color: "#F5AAB5" }, { name: "Truth", color: "#D0838B" }, { name: "Love", color: "#E18A86" }, { name: "Joy", color: "#ECA38F" }],
    shadesReady: ["Joy", "Cheer", "Hope"],
    name: { ar: "Soft Pinch Luminous Powder Blush", en: "Soft Pinch Luminous Powder Blush" },
    desc: { ar: "بلاشر بودرة Soft Pinch من رير بيوتي، خفيف وبيعطي لمعة طبيعية.", en: "Rare Beauty Soft Pinch, an airy powder blush with a luminous, natural flush." }
  },
  {
    id: "nyx-bridgerton-royal-blush-palette-lady-in-silver", brand: "nyx", category: "cheeks", badges: ["new"], stock: "ready",
    price: 20, images: 6, post: "", added: "2026-11-27",
    name: { ar: "Bridgerton Royal Blush Palette – 02 Lady in Silver", en: "Bridgerton Royal Blush Palette – 02 Lady in Silver" },
    desc: { ar: "باليت بلاشر من نيكس من مجموعة Bridgerton بدرجة 02 Lady in Silver، فيها لونين بلاشر وردي بعلبة بنفسجية.", en: "A two-shade powder blush palette from NYX's Bridgerton collection in 02 Lady in Silver, in a lilac tin." }
  },
  {
    id: "kaja-play-bento-sculpting-trio", brand: "kaja", category: "cheeks", badges: ["new"], stock: "ready",
    images: 9, post: "", added: "2026-11-27",
    shades: [{ name: "Sugar Cookie", color: "#C38F8B" }, { name: "Butter Up", color: "#D28C87" }, { name: "Cloud Latte", color: "#CB6F71" }, { name: "Dolce Cappuccino", color: "#B56F78" }, { name: "Mochamallow", color: "#AD5955" }],
    shadesReady: ["Cloud Latte"],
    name: { ar: "Play Bento Cream Bronzer, Powder Blush & Highlighter Trio", en: "Play Bento Cream Bronzer, Powder Blush & Highlighter Trio" },
    desc: { ar: "تريو Play Bento من كاجا: برونزر كريمي وبلاشر بودرة وهايلايتر بعلبة وحدة. أحلى شي ممكن ينحط بالشنتة للدوام أو السفر.", en: "A Kaja Play Bento trio with a cream bronzer, a powder blush and a highlighter in one stacked compact. Perfect for your bag, for work or travel." }
  },
  {
    id: "make-up-for-ever-hd-skin-blush-glow-palette", brand: "make-up-for-ever", category: "cheeks", badges: ["new"], stock: "preorder",
    images: 7, post: "", added: "2026-11-27",
    name: { ar: "HD Skin Blush & Glow Longwear Cream Face Palette", en: "HD Skin Blush & Glow Longwear Cream Face Palette" },
    desc: { ar: "باليت HD Skin Blush & Glow من ميك أب فور إيفر، ألوان بلاشر وهايلايتر كريمية ثابتة.", en: "A MAKE UP FOR EVER HD Skin palette of long-wearing cream blushes and highlighters." }
  },
  {
    id: "sephora-total-coverage-blending-sponge-set", brand: "sephora", category: "tools", badges: ["new"], stock: "preorder",
    images: 6, post: "", added: "2026-11-27",
    name: { ar: "Total Coverage Blending Sponge Set", en: "Total Coverage Blending Sponge Set" },
    desc: { ar: "سيت سفنجات Total Coverage من سيفورا لدمج الفاونديشن والكونسيلر.", en: "A Sephora Collection set of blending sponges for foundation and concealer." }
  },
  {
    id: "the-ordinary-alpha-arbutin-2-ha", brand: "the-ordinary", category: "skincare", badges: ["new"], stock: "ready",
    images: 8, post: "", added: "2026-11-27",
    name: { ar: "Alpha Arbutin 2% + HA", en: "Alpha Arbutin 2% + HA" },
    desc: { ar: "سيروم ألفا أربوتين 2% مع الهيالورونيك أسيد من ذا أورديناري، للبقع الداكنة وتوحيد لون البشرة.", en: "The Ordinary's Alpha Arbutin 2% + HA serum for dark spots and uneven skin tone." }
  },
  {
    id: "anastasia-dewy-set-setting-spray", brand: "anastasia", category: "face", badges: ["new"], stock: "preorder",
    images: 2, post: "", added: "2026-11-27",
    name: { ar: "Dewy Set Hydrating Setting Spray", en: "Dewy Set Hydrating Setting Spray" },
    desc: { ar: "سبراي تثبيت Dewy Set من أناستازيا، بيرطب وبيعطي لمعة ندية.", en: "Anastasia Beverly Hills Dewy Set, a hydrating setting spray for a dewy finish." }
  },
  {
    id: "ysl-candy-glaze-lip-gloss-stick-duo", brand: "ysl", category: "lips", badges: ["new"], stock: "ready",
    images: 7, post: "", added: "2026-11-27",
    name: { ar: "Candy Glaze Lip Gloss Stick Duo", en: "Candy Glaze Lip Gloss Stick Duo" },
    desc: { ar: "سيت من إيف سان لوران فيه 2 Candy Glaze، غلوس ستيك بيرطب وبيعطي لون ولمعة.", en: "A YSL duo of Candy Glaze lip gloss sticks for hydrating colour and shine." }
  },
  {
    id: "jw-pei-cleo-box-top-handle-bag-black-croc", brand: "jw-pei", category: "bags", badges: ["new"], stock: "ready",
    images: 5, post: "", added: "2026-11-27",
    name: { ar: "Cleo Box Shape Top Handle Bag (Black Croc)", en: "Cleo Box Shape Top Handle Bag (Black Croc)" },
    desc: { ar: "شنتة Cleo من JW PEI بشكل صندوق، جلد نباتي بنقشة التمساح باللون الأسود، مع إيد وحزام كروس.", en: "A JW PEI Cleo box bag in black croc-embossed vegan leather, with a top handle and a crossbody strap." }
  },
  {
    id: "michael-kors-romey-logo-platform-sneaker-vanilla", brand: "michael-kors", category: "shoes", badges: ["new"], stock: "preorder",
    images: 5, post: "", added: "2026-11-27",
    name: { ar: "Romey Two-Tone Logo Platform Sneaker (Vanilla)", en: "Romey Two-Tone Logo Platform Sneaker (Vanilla)" },
    desc: { ar: "سنيكرز Romey من مايكل كورس بنقشة اللوغو باللون الفانيلا مع بني، بنعل عالي.", en: "Michael Kors Romey platform sneakers in the vanilla signature logo print with brown accents." }
  },
  {
    id: "michael-kors-eva-extra-small-signature-logo-tote-vanilla", brand: "michael-kors", category: "bags", badges: ["new"], stock: "preorder",
    images: 5, post: "", added: "2026-11-27",
    name: { ar: "Eva Extra-Small Signature Logo Convertible Tote (Vanilla)", en: "Eva Extra-Small Signature Logo Convertible Tote (Vanilla)" },
    desc: { ar: "شنتة توت Eva صغيرة من مايكل كورس بنقشة اللوغو الفانيلا مع جلد بني، وحزام كروس بينفك.", en: "The Michael Kors Eva extra-small tote in the vanilla signature logo print with brown leather trim and a removable crossbody strap." }
  },
  {
    id: "coach-mollie-tote-signature-canvas", brand: "coach", category: "bags", badges: ["new"], stock: "preorder",
    images: 9, post: "", added: "2026-11-27",
    name: { ar: "Mollie Tote 25 in Signature Canvas (Beige)", en: "Mollie Tote 25 in Signature Canvas (Beige)" },
    desc: { ar: "شنتة Mollie توت 25 من كوتش بقماش السيغنتشر البيج مع حزامين كتف وردي فاتح وقطع ذهبية.", en: "The Coach Mollie Tote 25 in beige signature canvas with soft pink shoulder straps and gold-tone hardware." }
  },
  {
    id: "coach-mollie-tote-black", brand: "coach", category: "bags", badges: ["new"], stock: "preorder",
    images: 8, post: "", added: "2026-11-27",
    name: { ar: "Mollie Tote 25 (Black)", en: "Mollie Tote 25 (Black)" },
    desc: { ar: "شنتة Mollie توت 25 من كوتش، جلد أسود مع حزامين كتف.", en: "The Coach Mollie Tote 25 in black leather with two shoulder straps." }
  },
  {
    id: "adidas-kids-tricot-track-suit-black", brand: "adidas", category: "clothing", badges: ["new"], stock: "ready",
    price: 40, images: 5, post: "", added: "2026-11-27",
    name: { ar: "Girls' Event Tricot Jacket & Joggers Set (Black & Pink)", en: "Girls' Event Tricot Jacket & Joggers Set (Black & Pink)" },
    desc: { ar: "ترينغ أديداس Event Tricot للبنات: جاكيت وبنطلون جوغر أسود بالخطوط الزهرية.", en: "An adidas Event Tricot set for girls: a black jacket and joggers with pink stripes." }
  },
  {
    id: "jw-pei-woven-tote-black", brand: "jw-pei", category: "bags", badges: ["new"], stock: "preorder",
    images: 6, post: "", added: "2026-11-26",
    name: { ar: "Hana Medium Woven Tote (Black)", en: "Hana Medium Woven Tote (Black)" },
    desc: { ar: "شنتة توت مجدولة من JW PEI باللون الأسود، من أحلى الموديلات.", en: "A black woven tote from JW PEI." }
  },
  {
    id: "jw-pei-hana-medium-faux-suede-tote-black", brand: "jw-pei", category: "bags", badges: ["new"], stock: "preorder",
    images: 7, post: "", added: "2026-11-26",
    name: { ar: "Hana Medium Faux Suede Tote (Black)", en: "Hana Medium Faux Suede Tote (Black)" },
    desc: { ar: "شنتة توت Hana من JW PEI بقماش سويد صناعي باللون الأسود.", en: "JW PEI's Hana medium tote in black faux suede." }
  },
  {
    id: "marc-anthony-grow-long-leave-in-conditioner", brand: "marc-anthony", category: "hair", badges: ["new"], stock: "ready",
    images: 8, post: "", added: "2026-11-26",
    name: { ar: "Grow Long Super Fast Strength Leave-In Conditioner", en: "Grow Long Super Fast Strength Leave-In Conditioner" },
    desc: { ar: "ليف إن Grow Long من مارك أنتوني بالكافيين، بيقوي الشعر وبيخفف التكسر، مع حماية من الحرارة.", en: "Marc Anthony Grow Long leave-in conditioner with caffeine, for stronger hair and less breakage, with heat protection." }
  },
  {
    id: "gk-hair-leave-in-cream", brand: "gk-hair", category: "hair", badges: ["new"], stock: "ready",
    images: 8, post: "", added: "2026-11-26",
    name: { ar: "Leave-In Cream", en: "Leave-In Cream" },
    desc: { ar: "ليف إن كريم من GK Hair، بينعم الشعر وبيقويه وبيخفف وقت التصفيف.", en: "GK Hair leave-in cream that smooths and strengthens hair and cuts styling time." }
  },
  {
    id: "minoxidil-5-hair-regrowth-treatment", brand: "minoxidil", category: "hair", badges: ["new"], stock: "ready",
    images: 8, post: "", added: "2026-11-26",
    name: { ar: "Hair Regrowth Treatment with Biotin & Rosemary", en: "Hair Regrowth Treatment with Biotin & Rosemary" },
    desc: { ar: "سيروم مينوكسيديل 5% مع البيوتين وإكليل الجبل لإنبات الشعر، للرجال والنساء. 60 مل، بكفي شهر.", en: "Minoxidil 5% hair regrowth treatment with biotin and rosemary, for men and women. 60 ml, a one-month supply." }
  },
  {
    id: "crest-3d-white-toothpaste", brand: "crest", category: "wellness", badges: ["new"], stock: "ready",
    images: 6, post: "", added: "2026-11-26",
    name: { ar: "3D White Toothpaste", en: "3D White Toothpaste" },
    desc: { ar: "معجون أسنان 3D White من كرست للتبييض.", en: "Crest 3D White whitening toothpaste." }
  },
  {
    id: "crest-3d-whitestrips-sensitive-gentle-light", brand: "crest", category: "wellness", badges: ["new"], stock: "ready",
    images: 6, post: "", added: "2026-11-26",
    name: { ar: "3D Whitestrips Sensitive & Gentle + Whitening Light", en: "3D Whitestrips Sensitive & Gentle + Whitening Light" },
    desc: { ar: "كيت تبييض Sensitive & Gentle من كرست مع ضوء تبييض، لطيف على الأسنان الحساسة: 14 علاج.", en: "Crest 3D Whitestrips Sensitive & Gentle with a whitening light, gentle on sensitive teeth: 14 treatments." }
  },
  {
    id: "medicube-pdrn-collagen-gua-sha-neck-cream", brand: "medicube", category: "skincare", badges: ["new"], stock: "ready",
    images: 8, post: "", added: "2026-11-26",
    name: { ar: "PDRN Collagen Gua Sha Neck Wrinkle Cream", en: "PDRN Collagen Gua Sha Neck Wrinkle Cream" },
    desc: { ar: "كريم الرقبة من ميديكيوب بالـPDRN والكولاجين و5% فولوفيلين، مع راس قوا شا.", en: "Medicube PDRN collagen neck wrinkle cream with 5% Volufiline and a gua sha tip." }
  },
  {
    id: "skin1004-madagascar-centella-light-cleansing-oil", brand: "skin1004", category: "skincare", badges: ["new"], stock: "ready",
    images: 7, post: "", added: "2026-11-26",
    name: { ar: "Madagascar Centella Light Cleansing Oil", en: "Madagascar Centella Light Cleansing Oil" },
    desc: { ar: "زيت منظف خفيف من SKIN1004 بالسنتيلا من مدغشقر.", en: "SKIN1004 Madagascar Centella light cleansing oil." }
  },
  {
    id: "abib-kojic-acid-eye-patch", brand: "abib", category: "skincare", badges: ["new"], stock: "ready",
    images: 8, post: "", added: "2026-11-26",
    name: { ar: "Kojic Acid Eye Patch", en: "Kojic Acid Eye Patch" },
    desc: { ar: "باتشات عيون من Abib بحمض الكوجيك، 60 باتش (30 زوج).", en: "Abib kojic acid eye patches, 60 patches (30 pairs)." }
  },
  {
    id: "abib-pdrn-volume-fill-it-serum", brand: "abib", category: "skincare", badges: ["new"], stock: "ready",
    images: 2, post: "", added: "2026-11-26",
    name: { ar: "5.1 PDRN Volume Fill-it Serum", en: "5.1 PDRN Volume Fill-it Serum" },
    desc: { ar: "سيروم 5.1 PDRN Volume Fill-it من Abib، 30 مل.", en: "Abib 5.1 PDRN Volume Fill-it serum, 30 ml." }
  },
  {
    id: "glow-recipe-watermelon-glow-niacinamide-dew-drops", brand: "glow-recipe", category: "skincare", badges: ["new"], stock: "ready",
    images: 8, post: "", added: "2026-11-26",
    name: { ar: "Watermelon Glow Niacinamide Dew Drops", en: "Watermelon Glow Niacinamide Dew Drops" },
    desc: { ar: "سيروم Watermelon Glow Niacinamide Dew Drops من جلو ريسيبي للإشراقة.", en: "Glow Recipe's Watermelon Glow Niacinamide Dew Drops serum, for glow and brightening." }
  },
  {
    id: "tirtir-ceramic-milk-ampoule", brand: "tirtir", category: "skincare", badges: ["new"], stock: "ready",
    images: 8, post: "", added: "2026-11-26",
    name: { ar: "Ceramic Milk Ampoule", en: "Ceramic Milk Ampoule" },
    desc: { ar: "أمبول Ceramic Milk من TIRTIR للترطيب والتغذية واللمعة، 40 مل.", en: "TIRTIR Ceramic Milk Ampoule for glow, moisture and nourishment, 40 ml." }
  },
  {
    id: "k-secret-seoul-1988-eye-cream-retinal", brand: "k-secret", category: "skincare", badges: ["new"], stock: "ready",
    images: 7, post: "", added: "2026-11-26",
    name: { ar: "Seoul 1988 Eye Cream: Retinal Liposome 4% + Fermented Bean", en: "Seoul 1988 Eye Cream: Retinal Liposome 4% + Fermented Bean" },
    desc: { ar: "كريم عيون Seoul 1988 من K-Secret بالريتينال 4% والفول المخمر.", en: "K-Secret Seoul 1988 eye cream with 4% retinal liposome and fermented bean." }
  },
  {
    id: "dr-melaxin-calcium-dark-spot-cover-eye-cream", brand: "dr-melaxin", category: "skincare", badges: ["new"], stock: "ready",
    images: 7, post: "", added: "2026-11-26",
    name: { ar: "Calcium Dark Spot Cover Eye Cream", en: "Calcium Dark Spot Cover Eye Cream" },
    desc: { ar: "كريم عيون Calcium من Dr.Melaxin للهالات والبقع الداكنة.", en: "Dr.Melaxin Calcium eye cream for dark circles and dark spots." }
  },
  {
    id: "ugg-classic-micro-sand", brand: "ugg", category: "shoes", badges: ["new"], stock: "preorder",
    images: 9, post: "", added: "2026-11-26",
    name: { ar: "Classic Micro (Sand)", en: "Classic Micro (Sand)" },
    desc: { ar: "بوت UGG Classic Micro للنساء، شامواه بلون الرملي مع فرو من جوا ونعل خفيف.", en: "The women's UGG Classic Micro in sand suede with a plush sheepskin lining and a lightweight sole." }
  },
  {
    id: "michael-kors-marilyn-tote-black", brand: "michael-kors", category: "bags", badges: ["new"], stock: "ready",
    price: 100, images: 5, post: "", added: "2026-11-26",
    name: { ar: "Marilyn Tote (Black)", en: "Marilyn Tote (Black)" },
    desc: { ar: "شنتة توت Marilyn من مايكل كورس باللون الأسود، أنيقة وعملية.", en: "The Michael Kors Marilyn tote in black: elegant and practical." }
  },
  {
    id: "nars-natural-radiant-longwear-foundation", brand: "nars", category: "face", badges: ["new"], stock: "ready",
    price: 35, images: 8, post: "", added: "2026-11-26",
    shades: [{ name: "Punjab - Medium 1", color: "#E7BB8E" }, { name: "Oslo - Light 1", color: "#FBE0D5" }, { name: "Mont Blanc - Light 2", color: "#F0D1B8" }, { name: "Gobi - Light 3", color: "#F5D8B0" }, { name: "Salzburg - Light 3.5", color: "#F1C59E" }, { name: "Deauville - Light 4", color: "#F4CCA1" }, { name: "Vienna - Light 4.5", color: "#FAD8B8" }, { name: "Fiji - Light 5", color: "#EBBF94" }, { name: "Patagonia - Medium 1.2", color: "#E6B894" }, { name: "Vallauris - Medium 1.5", color: "#EBBE9B" }, { name: "Santa Fe - Medium 2", color: "#E5B88F" }, { name: "Sahel - Medium 2.5", color: "#E9AF83" }, { name: "Stromboli - Medium 3", color: "#E3B17C" }, { name: "Vanuatu - Medium 3.5", color: "#E4B68C" }, { name: "Barcelona - Medium 4", color: "#DEB285" }, { name: "Valencia - Medium 5", color: "#E5B489" }, { name: "Aruba - Medium 6", color: "#E2B07F" }, { name: "Syracuse - Medium Dark 1", color: "#D89E6C" }, { name: "Tahoe - Medium Dark 2", color: "#D29B63" }, { name: "Moorea - Medium Dark 2.3", color: "#D29B63" }, { name: "Huahine - Medium Dark 2.6", color: "#D49665" }, { name: "Cadiz - Medium Dark 3", color: "#D1935F" }, { name: "Caracas - Medium Dark 3.3", color: "#CA814E" }, { name: "Macao - Medium 4", color: "#B8763C" }, { name: "Marquises - Medium Dark 5", color: "#AF6834" }, { name: "New Caledonia - Dark 2", color: "#A3612F" }, { name: "Iguacu - Dark 3", color: "#905531" }, { name: "Namibia - Dark 4", color: "#9C5730" }, { name: "Zambie - Dark 5", color: "#895741" }, { name: "Anguilla", color: "#643E27" }, { name: "Majorca", color: "#472B1F" }, { name: "Cordoba", color: "#E1B88D" }, { name: "Timaru", color: "#93604B" }, { name: "Perth", color: "#A6652D" }, { name: "Lima", color: "#F9D9B5" }, { name: "Lanai", color: "#E7B493" }, { name: "Port Louis", color: "#673625" }, { name: "Ambato", color: "#6A443C" }, { name: "Alexandria", color: "#B67948" }, { name: "Yulong", color: "#FDE8D7" }, { name: "La Serena", color: "#B4714E" }],
    name: { ar: "Natural Radiant Longwear Foundation", en: "Natural Radiant Longwear Foundation" },
    desc: { ar: "فاونديشن Natural Radiant Longwear من نارس، تغطية ثابتة وطبيعية.", en: "NARS Natural Radiant Longwear Foundation: lasting, natural-looking coverage." }
  },
  {
    id: "maybelline-grippy-hydrating-serum-primer", brand: "maybelline", category: "face", badges: ["new"], stock: "ready",
    price: 14, images: 7, post: "", added: "2026-11-26",
    name: { ar: "Grippy Hydrating Serum Primer", en: "Grippy Hydrating Serum Primer" },
    desc: { ar: "برايمر سيروم Grippy من ميبيلين بالنياسيناميد، بيرطب البشرة وبيثبت المكياج لحد 24 ساعة.", en: "Maybelline Grippy hydrating serum primer with niacinamide, for makeup that holds up to 24 hours." }
  },
  {
    id: "makeup-by-mario-surrealskin-soft-blur-setting-powder", brand: "makeup-by-mario", category: "face", badges: ["new"], stock: "ready",
    images: 8, post: "", added: "2026-11-26",
    shades: [{ name: "2 Neutral Light", color: "#F1D2B7" }, { name: "1 Fair Pink", color: "#FEECE3" }, { name: "3 Neutral Peach", color: "#F6CBAF" }, { name: "4 Warm Honey", color: "#FCBB84" }, { name: "4.5 Medium Dark Honey", color: "#F6A573" }, { name: "5 Neutral Medium Deep", color: "#DA7F51" }, { name: "6 Warm Deep", color: "#894A2E" }],
    name: { ar: "SurrealSkin Soft Blur Setting Powder", en: "SurrealSkin Soft Blur Setting Powder" },
    desc: { ar: "بودرة تثبيت SurrealSkin Soft Blur من ميكب باي ماريو.", en: "Makeup by Mario's SurrealSkin Soft Blur loose setting powder." }
  },
  {
    id: "sheamoisture-manuka-honey-intensive-hydration-masque", brand: "sheamoisture", category: "hair", badges: ["new"], stock: "ready",
    price: 20, images: 3, post: "", added: "2026-11-26",
    name: { ar: "Manuka Honey & Mafura Oil Intensive Hydration Hair Masque", en: "Manuka Honey & Mafura Oil Intensive Hydration Hair Masque" },
    desc: { ar: "ماسك ترطيب كثيف وعميق من SheaMoisture للشعر الجاف والمتشابك، فيه عسل المانوكا وخلاصات التين وزيوت مرطبة.", en: "SheaMoisture intensive hydration hair masque for dry, tangled hair, with manuka honey, fig extract and nourishing oils." }
  },
  {
    id: "crest-3d-whitestrips-radiant-express-led", brand: "crest", category: "wellness", badges: ["new"], stock: "ready",
    price: 75, images: 4, post: "", added: "2026-11-26",
    name: { ar: "3D Whitestrips Radiant Express + LED Light", en: "3D Whitestrips Radiant Express + LED Light" },
    desc: { ar: "كيت تبييض Crest 3D Whitestrips مع ضوء LED، لحد 34 درجة أبيض: 40 لصقة (20 علاج).", en: "Crest 3D Whitestrips Radiant Express with an LED accelerator light, up to 34 levels whiter: 40 strips (20 treatments)." }
  },
  {
    id: "charlotte-tilbury-airbrush-flawless-setting-spray", brand: "charlotte-tilbury", category: "face", badges: ["new"], stock: "ready",
    price: 38, images: 9, post: "", added: "2026-11-26",
    name: { ar: "Airbrush Flawless Setting Spray", en: "Airbrush Flawless Setting Spray" },
    desc: { ar: "سبراي تثبيت Airbrush Flawless من شارلوت تيلبوري، بيعطي المكياج فينيش غير شكل.", en: "Charlotte Tilbury's Airbrush Flawless setting spray for a flawless, long-lasting finish." }
  },
  {
    id: "sacheu-peel-off-lip-liner-stay-n", brand: "sacheu", category: "lips", badges: ["new"], stock: "ready",
    images: 7, post: "", added: "2026-11-26",
    shades: [{ name: "nOOHde", color: "#BD785B" }, { name: "MUAH-ve", color: "#A0624F" }, { name: "p-INKED", color: "#CB6D67" }, { name: "HEY-zel", color: "#704B41" }, { name: "cLOVER", color: "#6F5952" }, { name: "coREAL", color: "#E56557" }, { name: "getREDy", color: "#AF2035" }, { name: "SINamon", color: "#BB4D38" }, { name: "PLUMped", color: "#963451" }, { name: "Low Key", color: "#BF7163" }, { name: "Main Character", color: "#9B4A55" }, { name: "No Shade", color: "#AC6847" }, { name: "Double Shot", color: "#6D3022" }, { name: "Power Move", color: "#EA3060" }, { name: "Sweet Talk", color: "#AF2F4C" }, { name: "After Party", color: "#902C40" }, { name: "Plot Twist", color: "#B56563" }, { name: "Slow Burn", color: "#865A53" }, { name: "Hush Hush", color: "#8D3533" }],
    name: { ar: "Peel-Off Lip Liner Stay-N", en: "Peel-Off Lip Liner Stay-N" },
    desc: { ar: "لاينر شفايف Peel-Off Stay-N من ساشو، بتحطيه وبتقشريه وبيضل اللون ثابت.", en: "Sacheu's Stay-N peel-off lip liner: apply, peel, and the colour stays." }
  },
  {
    id: "urban-decay-24-7-glide-on-eye-pencil", brand: "urban-decay", category: "eyes", badges: ["new"], stock: "ready",
    price: 25, images: 8, post: "", added: "2026-11-26",
    shades: [{ name: "Whiskey", color: "#6C483C" }, { name: "Perversion", color: "#2D2D2F" }, { name: "Zero", color: "#3A3A3C" }, { name: "Black Market", color: "#303031" }, { name: "Smoke", color: "#564A50" }, { name: "Mushroom", color: "#826D5D" }, { name: "Double Life", color: "#9C6254" }, { name: "Alkaline", color: "#884F5C" }, { name: "Love Drug", color: "#7B4158" }, { name: "Bourbon", color: "#845D50" }, { name: "Corrupt", color: "#7D5648" }, { name: "Demolition", color: "#5B3D3E" }, { name: "Goldmine", color: "#D2AA4D" }, { name: "Mildew", color: "#637859" }, { name: "Stash", color: "#927B62" }, { name: "Overdrive", color: "#4F796D" }, { name: "LSD", color: "#4C82A0" }, { name: "Sabbath", color: "#43445C" }, { name: "Chaos", color: "#3155C4" }, { name: "Vice", color: "#773E6F" }, { name: "Rockstar", color: "#663C4C" }, { name: "Empire", color: "#533F6E" }, { name: "Woodstock", color: "#D14B85" }, { name: "Yeyo", color: "#E8E7E4" }, { name: "Cuff", color: "#A7A7AD" }, { name: "Roxy", color: "#4280BB" }, { name: "Viper", color: "#604072" }, { name: "Electric Empire", color: "#648F92" }, { name: "Faux Doe", color: "#DEB5A7" }, { name: "Hemp Milk", color: "#F7F4EE" }, { name: "Beige Flag", color: "#F6D6BB" }, { name: "Cool Coyote", color: "#958B86" }, { name: "Tootsie", color: "#826768" }, { name: "Caffeinated", color: "#D0B097" }, { name: "Space Cowboy", color: "#DFC3BE" }],
    name: { ar: "24/7 Glide-On Eye Pencil", en: "24/7 Glide-On Eye Pencil" },
    desc: { ar: "قلم كحل 24/7 من اربن ديكاي، كريمي وثابت 24 ساعة وضد الماي. متوفر بالبني والأسود المات.", en: "Urban Decay 24/7 Glide-On eye pencil: creamy, waterproof, 24-hour wear. In brown and matte black." }
  },
  {
    id: "anastasia-glow-seeker-highlighter", brand: "anastasia", category: "cheeks", badges: ["new"], stock: "ready",
    price: 35, images: 9, post: "", added: "2026-11-26",
    name: { ar: "Glow Seeker Highlighter", en: "Glow Seeker Highlighter" },
    desc: { ar: "هايلايتر Glow Seeker من أناستازيا، لمعة ناعمة بتدوم طول اليوم.", en: "Anastasia Beverly Hills Glow Seeker highlighter, a soft glow that lasts all day." }
  },
  {
    id: "charlotte-tilbury-magic-cream-heroes", brand: "charlotte-tilbury", category: "skincare", badges: ["new", "set"], stock: "ready",
    images: 3, post: "", added: "2026-11-26",
    name: { ar: "Charlotte's Magic Cream Heroes Kit", en: "Charlotte's Magic Cream Heroes Kit" },
    desc: { ar: "بكج Magic Cream Heroes من شارلوت تيلبوري.", en: "Charlotte Tilbury's Magic Cream Heroes skincare kit." }
  },
  {
    id: "clinique-dramatically-different-moisturizing-lotion", brand: "clinique", category: "skincare", badges: ["new"], stock: "ready",
    images: 8, post: "", added: "2026-11-26",
    name: { ar: "Dramatically Different Moisturizing Lotion+", en: "Dramatically Different Moisturizing Lotion+" },
    desc: { ar: "لوشن مرطب Dramatically Different من كلينيك، 125 مل مع بمب، للبشرة الجافة والمختلطة.", en: "Clinique Dramatically Different Moisturizing Lotion+, 125 ml with pump, for very dry to dry combination skin." }
  },
  {
    id: "morphe-blush-trio", brand: "morphe", category: "cheeks", badges: ["new"], stock: "ready",
    price: 22, images: 5, post: "", added: "2026-11-26",
    shades: [{ name: "Honeymoon Suite", color: "#CA8888" }, { name: "Private Island", color: "#B97161" }, { name: "Poolside Spritz", color: "#E18364" }, { name: "After Party", color: "#D2887A" }, { name: "Beach Bonfire", color: "#E29289" }, { name: "Sunset Swim", color: "#C69365" }, { name: "Blind Date", color: "#E88990" }, { name: "Cabana Club", color: "#E24F5A" }, { name: "Apres-Ski", color: "#F68DC1" }, { name: "Wine & Dine", color: "#9B324E" }],
    shadesReady: ["Apres-Ski"],
    name: { ar: "Cheek Thrills Multi-Finish Face Trio", en: "Cheek Thrills Multi-Finish Face Trio" },
    desc: { ar: "تريو بلشر من مورفي: كريمي، شيمر ومات.", en: "A Morphe blush trio: creamy, shimmer and matte." }
  },
  {
    id: "huda-beauty-legit-lashes-mascara", brand: "huda-beauty", category: "eyes", badges: ["new"], stock: "ready",
    price: 28, images: 8, post: "", added: "2026-11-26",
    name: { ar: "Legit Lashes Mascara", en: "Legit Lashes Mascara" },
    desc: { ar: "ماسكارا Legit Lashes من هدى بيوتي: كثافة وطول ورفعة.", en: "Huda Beauty Legit Lashes mascara for volume, curl and length." }
  },
  {
    id: "morphe-totally-set-mini-loose-powder-duo", brand: "morphe", category: "face", badges: ["new", "set"], stock: "ready",
    price: 20, images: 7, post: "", added: "2026-11-26",
    name: { ar: "Totally Set Mini Loose Powder Duo", en: "Totally Set Mini Loose Powder Duo" },
    desc: { ar: "بودرتين ميني من مورفي: شفافة ووردية، خفيفة وريحتها حلوة.", en: "Two Morphe mini loose setting powders, translucent and pink: light, with a sweet scent." }
  },
  {
    id: "sephora-cream-powder-blush-palette-berry", brand: "sephora", category: "cheeks", badges: ["new"], stock: "ready",
    price: 20, images: 8, post: "", added: "2026-11-26",
    name: { ar: "Cream & Powder Blush Palette (Berry)", en: "Cream & Powder Blush Palette (Berry)" },
    desc: { ar: "باليت بلشر من سيفورا كولكشن فيها كريم وبودرة.", en: "A Sephora Collection blush palette with cream and powder shades." }
  },
  {
    id: "patrick-ta-major-dimension-iii-matte-eyeshadow-palette", brand: "patrick-ta", category: "eyes", badges: ["new"], stock: "ready",
    price: 60, images: 8, post: "", added: "2026-11-26",
    name: { ar: "Major Dimension III Matte Eyeshadow Palette", en: "Major Dimension III Matte Eyeshadow Palette" },
    desc: { ar: "باليت ظلال مات من باتريك تا، 12 لون من الفاتح للغامق.", en: "A Patrick Ta matte eyeshadow palette with 12 shades from light to deep." }
  },
  {
    id: "lucky-brand-mens-bracelet-set", brand: "lucky-brand", category: "men", badges: ["new", "set"], stock: "ready",
    price: 40, images: 8, post: "", added: "2026-11-26",
    name: { ar: "Stretch Bead & Magnetic Cord Bracelet Set – 2 Piece", en: "Stretch Bead & Magnetic Cord Bracelet Set – 2 Piece" },
    desc: { ar: "سيت أساور رجالي من لاكي براند: أسوارة خرز مطاطية وأسوارة جلد مجدول بقفل مغناطيسي.", en: "A Lucky Brand men's set: a stretch bead bracelet and a braided cord bracelet with a magnetic clasp." }
  },
  {
    id: "it-cosmetics-cc-cream-spf-50", brand: "it-cosmetics", category: "face", badges: ["new"], stock: "ready",
    images: 9, post: "", added: "2026-11-26",
    shades: [{ name: "Light", color: "#F7D2B5" }, { name: "Fair Porcelain", color: "#FDEDDF" }, { name: "Fair Ivory", color: "#FEECD8" }, { name: "Fair Warm", color: "#FCE6CE" }, { name: "Fair Beige", color: "#FBD9C3" }, { name: "Fair", color: "#F8DCBE" }, { name: "Fair Light", color: "#F9D3C0" }, { name: "Light Neutral", color: "#F3CDB4" }, { name: "Light Cool", color: "#F2C6AE" }, { name: "Light Medium", color: "#F3C5A4" }, { name: "Light Medium Warm", color: "#EEC49F" }, { name: "Medium", color: "#F0BF9D" }, { name: "Neutral Medium", color: "#E9B797" }, { name: "Medium Cool", color: "#E3B29C" }, { name: "Medium Tan", color: "#E5B68E" }, { name: "Neutral Tan", color: "#DAAF88" }, { name: "Tan Cool", color: "#E39E72" }, { name: "Tan Warm", color: "#D4A67F" }, { name: "Tan", color: "#CF9B7A" }, { name: "Tan Rich", color: "#D2997D" }, { name: "Rich", color: "#DC9569" }, { name: "Rich Cool", color: "#D68E66" }, { name: "Rich Honey", color: "#D18F62" }, { name: "Neutral Rich", color: "#B67B51" }, { name: "Deep", color: "#A86A4C" }, { name: "Deep Honey", color: "#A06542" }, { name: "Deep Bronze", color: "#895742" }, { name: "Neutral Deep", color: "#7D533D" }, { name: "Deep Mocha", color: "#784E36" }, { name: "Deep Cool", color: "#684B3D" }, { name: "Fair Porcelain (Travel Size)", color: "#FFE6D7" }, { name: "Fair Ivory (Travel Size)", color: "#FAEBD8" }, { name: "Fair Warm (Travel Size)", color: "#FFDFC6" }, { name: "Fair Beige (Travel Size)", color: "#FFD2B5" }, { name: "Fair (Travel Size)", color: "#FFD2B5" }, { name: "Fair Light (Travel Size)", color: "#FFC1AF" }, { name: "Light (Travel Size)", color: "#F7C2A3" }, { name: "Light Neutral (Travel Size)", color: "#FFC4AC" }, { name: "Light Cool (Travel Size)", color: "#FFC2AD" }, { name: "Light Medium (Travel Size)", color: "#FFC39F" }, { name: "Light Medium Warm (Travel Size)", color: "#FFC09D" }, { name: "Medium (Travel Size)", color: "#F5B184" }, { name: "Neutral Medium (Travel Size)", color: "#EAA885" }, { name: "Medium Cool (Travel Size)", color: "#F6AF93" }, { name: "Medium Tan (Travel Size)", color: "#EBAD86" }, { name: "Neutral Tan (Travel Size)", color: "#F0A97D" }, { name: "Tan Cool (Travel Size)", color: "#F38F5D" }, { name: "Tan Warm (Travel Size)", color: "#E5A277" }, { name: "Tan (Travel Size)", color: "#D8936C" }, { name: "Tan Rich (Travel Size)", color: "#CF8361" }, { name: "Rich (Travel Size)", color: "#EB894C" }, { name: "Rich Cool (Travel Size)", color: "#DB7245" }, { name: "Neutral Rich (Travel Size)", color: "#A65C2D" }, { name: "Deep (Travel Size)", color: "#974C24" }, { name: "Deep Honey (Travel Size)", color: "#8F4D1B" }, { name: "Deep Bronze (Travel Size)", color: "#814428" }, { name: "Neutral Deep (Travel Size)", color: "#7A4630" }, { name: "Deep Mocha (Travel Size)", color: "#6B3825" }, { name: "Deep Cool (Travel Size)", color: "#3F2214" }],
    name: { ar: "CC+ Cream Full Coverage Foundation SPF 50+", en: "CC+ Cream Full Coverage Foundation SPF 50+" },
    desc: { ar: "كريم CC+ من آيت كوزمتكس: تغطية كاملة مع حماية SPF 50+، بأكثر من درجة.", en: "IT Cosmetics CC+ Cream: full-coverage colour-correcting foundation with SPF 50+, in several shades." }
  },
  {
    id: "it-cosmetics-cc-nude-glow-spf-40", brand: "it-cosmetics", category: "face", badges: ["new"], stock: "ready",
    images: 9, post: "", added: "2026-11-26",
    shades: [{ name: "Light Neutral", color: "#F3D4BF" }, { name: "Fair Warm", color: "#FFE9D0" }, { name: "Fair Beige", color: "#FEE0C9" }, { name: "Fair", color: "#FFDDBA" }, { name: "Light", color: "#F6D5B7" }, { name: "Light Cool", color: "#F1CDB9" }, { name: "Light Medium Warm", color: "#F3CDA9" }, { name: "Medium", color: "#F2C9A6" }, { name: "Medium Cool", color: "#E6BBA9" }, { name: "Medium Tan", color: "#EBB99A" }, { name: "Neutral Tan", color: "#E8B89D" }, { name: "Tan Cool", color: "#E9A37C" }, { name: "Tan Warm", color: "#EBB485" }, { name: "Tan", color: "#DBAE8F" }, { name: "Rich", color: "#D49F76" }, { name: "Rich Cool", color: "#DB9470" }, { name: "Rich Honey", color: "#CF9570" }, { name: "Neutral Rich", color: "#D4966F" }, { name: "Deep", color: "#C68865" }, { name: "Deep Honey", color: "#A26743" }, { name: "Deep Bronze", color: "#A36F51" }, { name: "Neutral Deep", color: "#9E6F54" }, { name: "Deep Mocha", color: "#915F3E" }, { name: "Deep Cool", color: "#7C5641" }],
    name: { ar: "CC+ Nude Glow Lightweight Foundation SPF 40", en: "CC+ Nude Glow Lightweight Foundation SPF 40" },
    desc: { ar: "CC+ Nude Glow من آيت كوزمتكس: فاونديشن خفيف مع سيروم للإشراقة وحماية SPF 40.", en: "IT Cosmetics CC+ Nude Glow: a lightweight foundation and glow serum with SPF 40." }
  },
  {
    id: "loreal-infallible-3-second-setting-mist", brand: "loreal", category: "face", badges: ["new"], stock: "ready",
    images: 4, post: "", added: "2026-11-26",
    name: { ar: "Infallible 3-Second Setting Mist", en: "Infallible 3-Second Setting Mist" },
    desc: { ar: "بخاخ تثبيت المكياج Infallible من لوريال، بينشف بـ3 ثواني وثبات لحد 36 ساعة. متوفر بالحجم الكبير والصغير.", en: "L'Oréal Paris Infallible 3-Second Setting Mist: dries in seconds and holds makeup up to 36 hours. In large and small sizes." }
  },
  {
    id: "crest-3d-whitestrips-professional-effects", brand: "crest", category: "wellness", badges: ["new"], stock: "ready",
    images: 5, post: "", added: "2026-11-26",
    name: { ar: "3D Whitestrips Professional Effects", en: "3D Whitestrips Professional Effects" },
    desc: { ar: "لصقات تبييض الأسنان Professional Effects من كرست، لحد 19 درجة أبيض خلال 22 يوم.", en: "Crest 3D Whitestrips Professional Effects: up to 19 levels whiter in 22 days." }
  },
  {
    id: "crest-3d-whitestrips-sensitive-white", brand: "crest", category: "wellness", badges: ["new"], stock: "ready",
    images: 7, post: "", added: "2026-11-26",
    name: { ar: "3D Whitestrips Sensitive White", en: "3D Whitestrips Sensitive White" },
    desc: { ar: "لصقات تبييض Sensitive White من كرست، لطيفة على الأسنان الحساسة.", en: "Crest 3D Whitestrips Sensitive White, gentle on sensitive teeth." }
  },
  {
    id: "bariatric-fusion-iron-45mg-soft-chews", brand: "bariatric-fusion", category: "wellness", badges: ["new"], stock: "ready",
    images: 3, post: "", added: "2026-11-26",
    name: { ar: "Iron 45 mg + Vitamin C Soft Chews", en: "Iron 45 mg + Vitamin C Soft Chews" },
    desc: { ar: "حبات حديد 45 ملغ مع فيتامين C من Bariatric Fusion، علكة طرية بطعم الكرز.", en: "Bariatric Fusion iron 45 mg with vitamin C, as cherry-flavoured soft chews." }
  },
  {
    id: "bariatric-fusion-multivitamin-chewable", brand: "bariatric-fusion", category: "wellness", badges: ["new"], stock: "ready",
    images: 6, post: "", added: "2026-11-26",
    name: { ar: "Bariatric Multivitamin Chewable Tablets", en: "Bariatric Multivitamin Chewable Tablets" },
    desc: { ar: "ملتي فيتامين من Bariatric Fusion مع 45 ملغ حديد، حبة وحدة باليوم للمضغ بطعم الحمضيات والتوت.", en: "Bariatric Fusion one-per-day chewable multivitamin with 45 mg iron, in citrus berry." }
  },
  {
    id: "swanson-pumpkin-seed-oil", brand: "swanson", category: "wellness", badges: ["new"], stock: "ready",
    images: 7, post: "", added: "2026-11-26",
    name: { ar: "Pumpkin Seed Oil 1,000 mg", en: "Pumpkin Seed Oil 1,000 mg" },
    desc: { ar: "زيت بذور اليقطين 1000 ملغ من سوانسون، 100 كبسولة.", en: "Swanson pumpkin seed oil, 1,000 mg per softgel, 100 softgels." }
  },
  {
    id: "panoxyl-acne-foaming-wash-10-benzoyl-peroxide", brand: "panoxyl", category: "skincare", badges: ["new"], stock: "ready",
    images: 8, post: "", added: "2026-11-26",
    name: { ar: "Acne Foaming Wash 10% Benzoyl Peroxide", en: "Acne Foaming Wash 10% Benzoyl Peroxide" },
    desc: { ar: "غسول PanOxyl الرغوي بتركيز 10% بنزويل بيروكسايد للحبوب، للوجه والجسم.", en: "PanOxyl Acne Foaming Wash with 10% benzoyl peroxide, for face and body." }
  },
  {
    id: "panoxyl-acne-creamy-wash-4-benzoyl-peroxide", brand: "panoxyl", category: "skincare", badges: ["new"], stock: "ready",
    images: 8, post: "", added: "2026-11-26",
    name: { ar: "Acne Creamy Wash 4% Benzoyl Peroxide", en: "Acne Creamy Wash 4% Benzoyl Peroxide" },
    desc: { ar: "غسول PanOxyl الكريمي بتركيز 4% بنزويل بيروكسايد، ألطف على البشرة.", en: "PanOxyl Acne Creamy Wash with 4% benzoyl peroxide, gentler on skin." }
  },
  {
    id: "coach-small-wallet-brown", brand: "coach", category: "wallets", badges: ["new"], stock: "ready",
    images: 5, post: "", added: "2026-11-26",
    name: { ar: "Small Wallet with C Hardware (Brown)", en: "Small Wallet with C Hardware (Brown)" },
    desc: { ar: "محفظة صغيرة من كوتش بلوغو C ذهبي، باللون البني.", en: "A small Coach wallet with the gold C hardware, in brown." }
  },
  {
    id: "coach-small-wallet-pink", brand: "coach", category: "wallets", badges: ["new"], stock: "ready",
    images: 8, post: "", added: "2026-11-26",
    name: { ar: "Small Wallet with C Hardware (Pink)", en: "Small Wallet with C Hardware (Pink)" },
    desc: { ar: "محفظة صغيرة من كوتش بلوغو C ذهبي، باللون الوردي.", en: "A small Coach wallet with the gold C hardware, in pink." }
  },
  {
    id: "michael-kors-wallet-pink", brand: "michael-kors", category: "wallets", badges: ["new"], stock: "ready",
    images: 4, post: "", added: "2026-11-26",
    name: { ar: "Snap Wallet (Pink)", en: "Snap Wallet (Pink)" },
    desc: { ar: "محفظة نسائية من مايكل كورس بكبسة، باللون الوردي.", en: "A Michael Kors women's snap wallet in pink." }
  },
  {
    id: "naturewise-liquid-collagen-renewal", brand: "naturewise", category: "wellness", badges: ["new"], stock: "ready",
    images: 8, post: "", added: "2026-11-26",
    name: { ar: "Liquid Collagen Renewal with Hyaluronic Acid & Biotin", en: "Liquid Collagen Renewal with Hyaluronic Acid & Biotin" },
    desc: { ar: "كولاجين سائل نباتي من NatureWise مع هيالورونيك أسيد وبيوتين، أمبولات بطعم الفواكه بتنفتح ببكاسة مي.", en: "NatureWise Liquid Collagen Renewal with hyaluronic acid and biotin: fruit-flavoured vials to mix into a glass of water." }
  },
  {
    id: "makeup-by-mario-soft-pop-blush-stick", brand: "makeup-by-mario", category: "cheeks", badges: ["new"], stock: "preorder",
    images: 9, post: "", added: "2026-11-26",
    shades: [{ name: "Pale Petal", color: "#C96972" }, { name: "Soft Peach", color: "#D86A62" }, { name: "Soft Coral", color: "#E36368" }, { name: "Sweet Pink", color: "#BE5558" }, { name: "Dusty Rose", color: "#AD5F68" }, { name: "Earthy Pink", color: "#B25C5E" }, { name: "Raspberry", color: "#FC6380" }, { name: "Watermelon", color: "#D05662" }, { name: "Pomegranate", color: "#9F3936" }],
    name: { ar: "Soft Pop Blush Stick", en: "Soft Pop Blush Stick" },
    desc: { ar: "ستيك بلشر Soft Pop من ميكب باي ماريو، قوامه كريمي وسهل الدمج.", en: "Makeup by Mario's Soft Pop blush stick: creamy and easy to blend." }
  },
  {
    id: "makeup-by-mario-mini-soft-pop-blush-stick", brand: "makeup-by-mario", category: "cheeks", badges: ["new"], stock: "preorder",
    images: 2, post: "", added: "2026-11-26",
    shades: [{ name: "Pale Petal", color: "#DD6D7C" }, { name: "Watermelon", color: "#DB5D6E" }],
    name: { ar: "Mini Soft Pop Blush Stick", en: "Mini Soft Pop Blush Stick" },
    desc: { ar: "ستيك بلشر Soft Pop من ميكب باي ماريو بالحجم الميني، قوامه كريمي وسهل الدمج.", en: "Makeup by Mario's Soft Pop blush stick in mini size: creamy and easy to blend." }
  },
  {
    id: "pureology-color-fanatic-leave-in-spray", brand: "pureology", category: "hair", badges: ["new"], stock: "ready",
    images: 8, post: "", added: "2026-11-26",
    name: { ar: "Color Fanatic Multi-Tasking Leave-In Spray", en: "Color Fanatic Multi-Tasking Leave-In Spray" },
    desc: { ar: "ليف إن Color Fanatic من بيورولوجي بـ21 فايدة للشعر المصبوغ، مع حماية من الحرارة.", en: "Pureology Color Fanatic leave-in spray with 21 benefits for colour-treated hair, including heat protection." }
  },
  {
    id: "mizani-25-miracle-milk-leave-in", brand: "mizani", category: "hair", badges: ["new"], stock: "ready",
    images: 8, post: "", added: "2026-11-26",
    name: { ar: "25 Miracle Milk Leave-In Conditioner", en: "25 Miracle Milk Leave-In Conditioner" },
    desc: { ar: "ليف إن 25 Miracle Milk من ميزاني، بيرطب وبيحمي الشعر من الحرارة.", en: "Mizani 25 Miracle Milk leave-in conditioner that moisturises and protects hair from heat." }
  },
  {
    id: "solinotes-vanille-perfumed-mist", brand: "solinotes", category: "fragrance", badges: ["new"], stock: "ready",
    images: 3, post: "", added: "2026-11-26",
    name: { ar: "Vanille Perfumed Mist", en: "Vanille Perfumed Mist" },
    desc: { ar: "بودي ميست بريحة الفانيلا من سولينوتس.", en: "Solinotes Vanille perfumed body mist." }
  },
  {
    id: "eos-vanilla-cashmere-body-mist", brand: "eos", category: "body", badges: ["new"], stock: "ready",
    images: 5, post: "", added: "2026-11-26",
    name: { ar: "Vanilla Cashmere Body Mist", en: "Vanilla Cashmere Body Mist" },
    desc: { ar: "بودي ميست Vanilla Cashmere من ايوس.", en: "eos Vanilla Cashmere body mist." }
  },
  {
    id: "michael-kors-jet-set-travel-tote-light-cream", brand: "michael-kors", category: "bags", badges: ["new"], stock: "ready",
    price: 88, images: 5, post: "", added: "2026-11-26",
    name: { ar: "Jet Set Travel Tote (Light Cream)", en: "Jet Set Travel Tote (Light Cream)" },
    desc: { ar: "شنتة Jet Set Travel من مايكل كورس بلون كريمي فاتح، بيدين وستراب للكتف.", en: "The Michael Kors Jet Set Travel tote in light cream, with top handles and a shoulder strap." }
  },
  {
    id: "dkny-varsity-logo-tote", brand: "dkny", category: "bags", badges: ["new"], stock: "ready",
    price: 80, images: 2, post: "", added: "2026-11-26",
    name: { ar: "Varsity Logo Canvas Tote", en: "Varsity Logo Canvas Tote" },
    desc: { ar: "شنتة توت كانفس من DKNY بلوغو New York وستراب للكتف.", en: "A DKNY canvas tote with the varsity New York logo and a shoulder strap." }
  },
  {
    id: "the-ordinary-multi-peptide-serum-hair-density", brand: "the-ordinary", category: "hair", badges: ["new"], stock: "preorder",
    images: 2, post: "", added: "2026-11-25",
    name: { ar: "Multi-Peptide Serum for Hair Density", en: "Multi-Peptide Serum for Hair Density" },
    desc: { ar: "سيروم Multi-Peptide لكثافة الشعر من ذا أورديناري.", en: "The Ordinary's Multi-Peptide Serum for Hair Density, for thicker, fuller-looking hair." }
  },
  {
    id: "sephora-total-brush-set", brand: "sephora", category: "tools", badges: ["new", "set"], stock: "ready",
    images: 8, post: "", added: "2026-11-25",
    name: { ar: "The Total Brush Set", en: "The Total Brush Set" },
    desc: { ar: "سيت فراشي The Total من سيفورا كولكشن مع شنتة.", en: "A Sephora Collection set of face and eye brushes with a clear case." }
  },
  {
    id: "makeup-by-mario-f-series-dual-ended-brushes", brand: "makeup-by-mario", category: "tools", badges: ["new"], stock: "ready",
    images: 8, post: "", added: "2026-11-25",
    name: { ar: "F Series Dual-Ended Face Brushes", en: "F Series Dual-Ended Face Brushes" },
    desc: { ar: "فراشي وجه بطرفين من ميكب باي ماريو: F1 للكريمات، F2 للبودرة والبرونزر، F3 للهايلايتر والبلشر، F4 للفاونديشن.", en: "Makeup by Mario dual-ended face brushes: F1 for cream formulas, F2 for powders and bronzer, F3 for highlighter and blush, F4 for foundation." }
  },
  {
    id: "nars-talc-free-powder-blush", brand: "nars", category: "cheeks", badges: ["new"], stock: "preorder",
    images: 15, post: "", added: "2026-11-25",
    shades: [{ name: "Amour – 901", color: "#C37274" }, { name: "Catch Me", color: "#ED94B8" }, { name: "Deep Throat – 237", color: "#E19395" }, { name: "Dolce Vita – 888", color: "#BD6971" }, { name: "Dominant – 951", color: "#FC859A" }, { name: "Exhibit A – 953", color: "#EA4540" }, { name: "Impassioned – 903", color: "#E3A5B4" }, { name: "Mad Love", color: "#B16A70" }, { name: "Never Enough", color: "#E19EA0" }, { name: "Orgasm – 777", color: "#FA9897" }, { name: "Orgasm Edge – 778", color: "#F7898D" }, { name: "Orgasm Rush – 775", color: "#9D4F54" }, { name: "Orgasm X – 776", color: "#EF7484" }, { name: "Sex Appeal – 920", color: "#F3B9B5" }, { name: "Teased", color: "#CC4893" }],
    name: { ar: "Talc-Free Powder Blush", en: "Talc-Free Powder Blush" },
    desc: { ar: "بلشر بودرة من نارس بدون تالك، بأكثر من لون.", en: "NARS's talc-free powder blush, in several shades." }
  },
  {
    id: "nars-afterglow-liquid-blush", brand: "nars", category: "cheeks", badges: ["new"], stock: "preorder",
    images: 4, post: "", added: "2026-11-25",
    name: { ar: "Afterglow Liquid Blush", en: "Afterglow Liquid Blush" },
    desc: { ar: "بلشر سائل Afterglow من نارس.", en: "NARS's Afterglow liquid blush." }
  },
  {
    id: "nars-the-multiple-soft-blur-blush-stick", brand: "nars", category: "cheeks", badges: ["new"], stock: "preorder",
    images: 8, post: "", added: "2026-11-25",
    shades: [{ name: "Bad Habit", color: "#B96170" }, { name: "Behave", color: "#C96259" }, { name: "Dazed", color: "#C58477" }, { name: "Dolce Vita", color: "#A95C64" }, { name: "Fierce", color: "#671A26" }, { name: "Fling", color: "#A1474D" }, { name: "Hot Take", color: "#C96259" }, { name: "Orgasm Crave", color: "#B66461" }, { name: "Sex Appeal", color: "#E8BBAE" }, { name: "Sinful", color: "#A44A45" }, { name: "Swing", color: "#BF7C8A" }, { name: "Trance", color: "#AE6D84" }],
    name: { ar: "The Multiple Soft Blur Blush Stick", en: "The Multiple Soft Blur Blush Stick" },
    desc: { ar: "ستيك The Multiple من نارس للخدود والعيون والشفايف.", en: "NARS's The Multiple stick for cheeks, eyes and lips." }
  },
  {
    id: "anua-niacinamide-10-txa-4-dark-spot-serum", brand: "anua", category: "skincare", badges: ["new"], stock: "preorder",
    images: 6, post: "", added: "2026-11-25",
    name: { ar: "Niacinamide 10% + TXA 4% Dark Spot Serum", en: "Niacinamide 10% + TXA 4% Dark Spot Serum" },
    desc: { ar: "سيروم أنوا للبقع الداكنة بالنياسيناميد 10% و TXA 4%.", en: "Anua's dark spot serum with 10% niacinamide and 4% TXA." }
  },
  {
    id: "dkny-satchel-bag-sangria", brand: "dkny", category: "bags", badges: ["new"], stock: "preorder",
    images: 7, post: "", added: "2026-11-25",
    name: { ar: "Bryar Small Satchel (Light Taupe)", en: "Bryar Small Satchel (Light Taupe)" },
    desc: { ar: "شنتة يد من DKNY مع ستراب للكتف، باللون Sangria.", en: "A DKNY handbag with a shoulder strap, in Sangria." }
  },
  {
    id: "guess-top-handle-bag-brown", brand: "guess", category: "bags", badges: ["new"], stock: "ready",
    images: 7, post: "", added: "2026-11-25",
    name: { ar: "Danielle Top Handle Crossbody Bag (Brown)", en: "Danielle Top Handle Crossbody Bag (Brown)" },
    desc: { ar: "شنتة يد بني من Guess بيد علوية وستراب للكتف. آخر قطعة، تسليم فوري.", en: "A brown Guess top-handle bag with a shoulder strap. Last piece, ready for immediate delivery." }
  },
  {
    id: "nars-mini-insatiable-liquid-blush-duo", brand: "nars", category: "cheeks", badges: ["new", "set"], stock: "preorder",
    images: 9, post: "", added: "2026-11-25",
    shades: [{ name: "All Access / Worship", color: "#D57B85" }, { name: "Fast Ride / Hooked", color: "#E2989C" }],
    name: { ar: "Mini Insatiable Liquid Blush Duo", en: "Mini Insatiable Liquid Blush Duo" },
    desc: { ar: "ديو ميني بلشر سائل Insatiable من نارس.", en: "A NARS duo of mini Insatiable liquid blushes." }
  },
  {
    id: "dkny-shoulder-bag-taupe", brand: "dkny", category: "bags", badges: ["new"], stock: "ready",
    price: 77, images: 10, post: "", added: "2026-11-25",
    name: { ar: "Remy Shoulder Bag (Taupe)", en: "Remy Shoulder Bag (Taupe)" },
    desc: { ar: "شنتة كتف من DKNY بلون بيج. متوفر قطعتين.", en: "A taupe DKNY shoulder bag. Two pieces available." }
  },
  {
    id: "benefit-fan-fest-mascara", brand: "benefit", category: "eyes", badges: ["new"], stock: "preorder",
    images: 8, post: "", added: "2026-11-25",
    name: { ar: "Fan Fest Fanning & Volumizing Mascara", en: "Fan Fest Fanning & Volumizing Mascara" },
    desc: { ar: "ماسكارا Fan Fest من بنفت للكثافة والفرد.", en: "Benefit's Fan Fest fanning and volumizing mascara." }
  },
  {
    id: "real-techniques-miracle-2-in-1-powder-puff", brand: "real-techniques", category: "tools", badges: ["new"], stock: "ready",
    price: 12, images: 6, post: "", added: "2026-11-25",
    name: { ar: "Miracle 2-in-1 Powder Puff", en: "Miracle 2-in-1 Powder Puff" },
    desc: { ar: "بودرة باف بوجهين من ريل تكنيكس: وجه للبودرة ووجه للدمج.", en: "A double-sided Real Techniques powder puff: one side for powder, one for blending." }
  },
  {
    id: "loreal-infallible-32h-fresh-wear-foundation", brand: "loreal", category: "face", badges: ["new"], stock: "ready",
    images: 7, post: "", added: "2026-11-25",
    name: { ar: "Infallible 32H Fresh Wear Foundation", en: "Infallible 32H Fresh Wear Foundation" },
    desc: { ar: "فاونديشن Infallible Fresh Wear من لوريال، ثبات 32 ساعة.", en: "L'Oréal Paris Infallible Fresh Wear foundation, with 32-hour wear." }
  },
  {
    id: "maybelline-super-stay-30h-foundation", brand: "maybelline", category: "face", badges: ["new"], stock: "ready",
    images: 7, post: "", added: "2026-11-25",
    name: { ar: "Super Stay Lumi-Matte Foundation", en: "Super Stay Lumi-Matte Foundation" },
    desc: { ar: "فاونديشن Super Stay Lumi-Matte من ميبيلين، ثبات لحد 30 ساعة.", en: "Maybelline Super Stay Lumi-Matte foundation, with up to 30-hour wear." }
  },
  {
    id: "vital-proteins-collagen-peptides", brand: "vital-proteins", category: "wellness", badges: ["new"], stock: "ready",
    images: 6, post: "", added: "2026-11-25",
    name: { ar: "Collagen Peptides", en: "Collagen Peptides" },
    desc: { ar: "كولاجين بقري Collagen Peptides من فيتال بروتينز، بدون نكهة.", en: "Vital Proteins Collagen Peptides (bovine), unflavored." }
  },
  {
    id: "vital-proteins-marine-collagen", brand: "vital-proteins", category: "wellness", badges: ["new"], stock: "ready",
    images: 6, post: "", added: "2026-11-25",
    name: { ar: "Marine Collagen", en: "Marine Collagen" },
    desc: { ar: "كولاجين بحري من فيتال بروتينز، بدون نكهة.", en: "Vital Proteins Marine Collagen, unflavored." }
  },
  {
    id: "covergirl-outlast-lip-stain", brand: "covergirl", category: "lips", badges: ["new"], stock: "ready",
    price: 15, images: 6, post: "", added: "2026-11-25",
    name: { ar: "Outlast Lip Stain", en: "Outlast Lip Stain" },
    desc: { ar: "تينت شفايف Outlast من كفرجيرل، ثابت وبألوان حلوة.", en: "COVERGIRL Outlast lip stain: long-wearing colour in several shades." }
  },
  {
    id: "urban-decay-naked3-palette", brand: "urban-decay", category: "eyes", badges: ["new"], stock: "preorder",
    images: 3, post: "", added: "2026-11-25",
    name: { ar: "Naked3 Soft Pink Eyeshadow Palette", en: "Naked3 Soft Pink Eyeshadow Palette" },
    desc: { ar: "باليت Naked3 من اربن ديكاي بدرجات وردية ناعمة.", en: "Urban Decay's Naked3 eyeshadow palette in soft pinks." }
  },
  {
    id: "armani-stronger-with-you-gift-set", brand: "armani", category: "fragrance", badges: ["new", "set"], stock: "ready",
    images: 2, post: "", added: "2026-11-25",
    name: { ar: "Stronger With You Intensely Gift Set", en: "Stronger With You Intensely Gift Set" },
    desc: { ar: "سيت عطر رجالي Stronger With You من ارماني.", en: "Armani's Stronger With You men's fragrance gift set." }
  },
  {
    id: "armani-acqua-di-gio-gift-set", brand: "armani", category: "fragrance", badges: ["new", "set"], stock: "ready",
    images: 2, post: "", added: "2026-11-25",
    name: { ar: "Acqua di Giò Eau de Toilette 2-Piece Gift Set", en: "Acqua di Giò Eau de Toilette 2-Piece Gift Set" },
    desc: { ar: "سيت عطر رجالي Acqua di Giò من ارماني.", en: "Armani's Acqua di Giò men's fragrance gift set." }
  },
  {
    id: "kosas-revealer-super-creamy-brightening-concealer", brand: "kosas", category: "face", badges: ["new"], stock: "preorder",
    images: 9, post: "", added: "2026-11-25",
    shades: [{ name: "Tone 0.5 N", color: "#F3DCCD" }, { name: "Tone 0.7 C", color: "#FAE1D8" }, { name: "Tone 01 N", color: "#EAD6C5" }, { name: "Tone 1.5 C", color: "#EECBBF" }, { name: "Tone 02 W", color: "#EBCAA9" }, { name: "Tone 2.3 N", color: "#F0DACD" }, { name: "Tone 2.5 C", color: "#FDE1D6" }, { name: "Tone 2.6 C", color: "#FEDCD3" }, { name: "Tone 03 W", color: "#EFC9AA" }, { name: "Tone 3.2 O", color: "#EACBB8" }, { name: "Tone 3.5 W", color: "#EDCAB5" }, { name: "Tone 3.6 C", color: "#FCCCBE" }, { name: "Tone 3.8 N", color: "#F6CBB2" }, { name: "Tone 04 N", color: "#E5C7AE" }, { name: "Tone 4.5 N", color: "#F5CDBB" }, { name: "Tone 05 W", color: "#E5BD9E" }, { name: "Tone 5.3 C", color: "#D9AA92" }, { name: "Tone 5.5 O", color: "#D3B290" }, { name: "Tone 5.8 N", color: "#E9B792" }, { name: "Tone 06 O", color: "#D49F7A" }, { name: "Tone 6.2 N", color: "#E2A57F" }, { name: "Tone 6.3 N", color: "#E0AB91" }, { name: "Tone 6.5 O", color: "#D09C70" }, { name: "Tone 6.8 W", color: "#E5A576" }, { name: "Tone 07 N", color: "#D39670" }, { name: "Tone 7.3 N", color: "#D59569" }, { name: "Tone 7.5 W", color: "#D48B56" }, { name: "Tone 7.8 N", color: "#CA895E" }, { name: "Tone 08 W", color: "#D38B59" }, { name: "Tone 8.1 O", color: "#C58E61" }, { name: "Tone 8.2 W", color: "#AC5D36" }, { name: "Tone 8.5 C", color: "#BB724F" }, { name: "Tone 8.7 N", color: "#8A472C" }, { name: "Tone 8.8 N", color: "#916241" }, { name: "Tone 9.1 N", color: "#8A5C4A" }, { name: "Tone 9.5 N", color: "#77402B" }, { name: "Tone 10 W", color: "#814D34" }, { name: "Tone 10.5 N", color: "#7A4F3F" }],
    name: { ar: "Revealer Super Creamy + Brightening Concealer", en: "Revealer Super Creamy + Brightening Concealer" },
    desc: { ar: "كونسيلر Revealer من كوساس، كريمي ويفتّح تحت العين، فيه كافيين وهيالورونيك أسيد.", en: "Kosas Revealer super creamy, brightening concealer with caffeine and hyaluronic acid." }
  },
  {
    id: "too-faced-killer-liner-36-hour-waterproof-gel-eyeliner", brand: "too-faced", category: "eyes", badges: ["new"], stock: "ready",
    images: 10, post: "", added: "2026-11-25",
    shadesReady: ["Metallic Burgundy"],
    shades: [{ name: "Killer Black", color: "#000000" }, { name: "Killer Cashmere", color: "#EBBFB1" }, { name: "Killer Espresso", color: "#402020" }, { name: "Killer Chocolate", color: "#572F2E" }, { name: "Killer Storm", color: "#594747" }, { name: "Killer Sapphire", color: "#1E2843" }, { name: "Killer Queen", color: "#602650" }, { name: "Metallic Burgundy", color: "#4E143F" }, { name: "Killer Taupe", color: "#816563" }],
    name: { ar: "Killer Liner 36 Hour Waterproof Gel Eyeliner", en: "Killer Liner 36 Hour Waterproof Gel Eyeliner" },
    desc: { ar: "كحل جل Killer Liner من توفيسد، مقاوم للمي وثابت 36 ساعة. متوفر باللون البرغندي Metallic Burgundy.", en: "Too Faced Killer Liner waterproof gel eyeliner pencil with 36-hour wear. Metallic Burgundy is in stock." }
  },
  {
    id: "lancome-hypnose-drama-instant-full-body-volume-mascara", brand: "lancome", category: "eyes", badges: ["new"], stock: "ready",
    images: 11, post: "", added: "2026-11-25",
    name: { ar: "Hypnôse Drama Instant Full Body Volume Mascara", en: "Hypnôse Drama Instant Full Body Volume Mascara" },
    desc: { ar: "مسكارة Hypnôse Drama من لانكوم: طول وكثافة، وتنظيفها سهل.", en: "Lancôme Hypnôse Drama mascara for instant length and full-body volume, and easy to remove." }
  },
  {
    id: "anua-pdrn-hyaluronic-acid-capsule-hydrating-mist", brand: "anua", category: "skincare", badges: ["new"], stock: "ready",
    images: 8, post: "", added: "2026-11-24",
    name: { ar: "PDRN Hyaluronic Acid Capsule Hydrating Mist", en: "PDRN Hyaluronic Acid Capsule Hydrating Mist" },
    desc: { ar: "بخاخ ترطيب من أنوا بالـ PDRN والهيالورونيك أسيد، فيه كبسولات صغيرة بتنفجر على البشرة.", en: "Anua's hydrating mist with PDRN and hyaluronic acid, filled with tiny capsules." }
  },
  {
    id: "anua-pdrn-hyaluronic-acid-100-moisturizing-cream", brand: "anua", category: "skincare", badges: ["new"], stock: "ready",
    images: 8, post: "", added: "2026-11-24",
    name: { ar: "PDRN Hyaluronic Acid 100 Moisturizing Cream", en: "PDRN Hyaluronic Acid 100 Moisturizing Cream" },
    desc: { ar: "كريم مرطب من أنوا بالـ PDRN والهيالورونيك أسيد، لكل أنواع البشرة.", en: "Anua's moisturizing cream with PDRN and hyaluronic acid, for all skin types." }
  },
  {
    id: "huda-beauty-easy-blur-primer", brand: "huda-beauty", category: "face", badges: ["new"], stock: "ready",
    images: 8, post: "", added: "2026-11-24",
    name: { ar: "Easy Blur Primer", en: "Easy Blur Primer" },
    desc: { ar: "برايمر Easy Blur من هدى بيوتي.", en: "Huda Beauty's Easy Blur primer." }
  },
  {
    id: "huda-beauty-easy-bake-duo-loose-powder-pink", brand: "huda-beauty", category: "face", badges: ["new"], stock: "ready",
    images: 6, post: "", added: "2026-11-24",
    name: { ar: "Easy Bake Duo Loose Powder – Pink & Lilac", en: "Easy Bake Duo Loose Powder – Pink & Lilac" },
    desc: { ar: "بودرة سائبة بلونين من هدى بيوتي، بالزهري والليلكي.", en: "Huda Beauty's two-tone loose setting powder, in pink and lilac." }
  },
  {
    id: "arencia-vitamin-c-booster-shot", brand: "arencia", category: "skincare", badges: ["new"], stock: "ready",
    images: 2, post: "", added: "2026-11-24",
    name: { ar: "Vitamin C Booster Shot", en: "Vitamin C Booster Shot" },
    desc: { ar: "Vitamin C Booster Shot من أرينسيا، 30 مل.", en: "Arencia's Vitamin C Booster Shot, 30 ml." }
  },
  {
    id: "dr-althea-345-relief-cream", brand: "dr-althea", category: "skincare", badges: ["new"], stock: "ready",
    images: 6, post: "", added: "2026-11-24",
    name: { ar: "345 Relief Cream", en: "345 Relief Cream" },
    desc: { ar: "كريم 345 Relief من د. ألثيا.", en: "Dr. Althea's 345 Relief Cream." }
  },
  {
    id: "medicube-zero-pore-pad", brand: "medicube", category: "skincare", badges: ["new"], stock: "ready",
    images: 9, post: "", added: "2026-11-24",
    name: { ar: "Zero Pore Pad", en: "Zero Pore Pad" },
    desc: { ar: "مسحات تونر من ميديكيوب بالـ AHA وBHA والبانثينول والألانتوين، 70 مسحة.", en: "medicube toner pads with AHA, BHA, panthenol and allantoin. 70 pads." }
  },
  {
    id: "medicube-kojic-acid-turmeric-deodorant-rose", brand: "medicube", category: "body", badges: ["new"], stock: "ready",
    images: 8, post: "", added: "2026-11-24",
    name: { ar: "Fresh That Lasts Deodorant – Coconut & Rose", en: "Fresh That Lasts Deodorant – Coconut & Rose" },
    desc: { ar: "ديودرنت Fresh That Lasts من ميديكيوب، بريحة جوز الهند والورد.", en: "medicube's Fresh That Lasts deodorant, in coconut and rose." }
  },
  {
    id: "rhode-glazing-milk", brand: "rhode", category: "skincare", badges: ["new"], stock: "ready",
    images: 10, post: "", added: "2026-11-24",
    name: { ar: "Glazing Milk", en: "Glazing Milk" },
    desc: { ar: "Glazing Milk من رود، 124 مل.", en: "rhode's Glazing Milk, 124 ml." }
  },
  {
    id: "sephora-blush-trio-palette-pink", brand: "sephora", category: "cheeks", badges: ["new"], stock: "ready",
    images: 6, post: "", added: "2026-11-24",
    name: { ar: "Blush Blush Blush Cream & Powder Palette, Pink", en: "Blush Blush Blush Cream & Powder Palette, Pink" },
    desc: { ar: "باليت بلاشر بثلاث درجات زهري من سيفورا كولكشن.", en: "A Sephora Collection blush palette with three pink shades." }
  },
  {
    id: "makeup-by-mario-master-mattes-eyeshadow-palette", brand: "makeup-by-mario", category: "eyes", badges: ["new"], stock: "ready",
    images: 2, post: "", added: "2026-11-24",
    name: { ar: "Master Mattes Eyeshadow Palette", en: "Master Mattes Eyeshadow Palette" },
    desc: { ar: "باليت ايشادو Master Mattes من ميكب باي ماريو، 12 لون مطفي.", en: "Makeup by Mario's Master Mattes eyeshadow palette, with 12 matte shades." }
  },
  {
    id: "makeup-by-mario-softsculpt-shaping-stick", brand: "makeup-by-mario", category: "face", badges: ["new"], stock: "ready",
    images: 3, post: "", added: "2026-11-24",
    shades: [{ name: "Light", color: "#BB8B6A" }, { name: "Light Medium", color: "#AB7B5A" }, { name: "Medium", color: "#975F42" }, { name: "Medium Dark", color: "#8F5B3C" }, { name: "Dark", color: "#774730" }, { name: "Dark Deep", color: "#613E2E" }, { name: "Fair", color: "#CDA387" }],
    name: { ar: "SoftSculpt Shaping Stick", en: "SoftSculpt Shaping Stick" },
    desc: { ar: "ستيك كونتور SoftSculpt من ميكب باي ماريو، بأكثر من درجة.", en: "Makeup by Mario's SoftSculpt shaping stick, in several shades." }
  },
  {
    id: "makeup-by-mario-dual-ended-face-brush", brand: "makeup-by-mario", category: "tools", badges: ["new"], stock: "ready",
    images: 4, post: "", added: "2026-11-24",
    name: { ar: "Dual-Ended Face Brush", en: "Dual-Ended Face Brush" },
    desc: { ar: "فرشاية وجه بطرفين من ميكب باي ماريو.", en: "A dual-ended face brush from Makeup by Mario." }
  },
  {
    id: "albeaut-pro-precision-brush", brand: "albeaut", category: "tools", badges: ["new"], stock: "ready",
    images: 8, post: "", added: "2026-11-24",
    name: { ar: "193 Concealer Brush", en: "193 Concealer Brush" },
    desc: { ar: "فرشاية دقيقة من ALBEAUT.", en: "A precision makeup brush from ALBEAUT." }
  },
  {
    id: "daubigny-dual-ended-complexion-brush", brand: "daubigny", category: "tools", badges: ["new"], stock: "ready",
    images: 7, post: "", added: "2026-11-24",
    name: { ar: "Dual-Ended Foundation & Concealer Brush", en: "Dual-Ended Foundation & Concealer Brush" },
    desc: { ar: "فرشاية بطرفين من Daubigny، طرف للفاونديشن وطرف للكونسيلر.", en: "A dual-ended brush from Daubigny, with a foundation end and a concealer end." }
  },
  {
    id: "keshima-concealer-brush", brand: "keshima", category: "tools", badges: ["new"], stock: "ready",
    images: 6, post: "", added: "2026-11-24",
    name: { ar: "Angled Concealer Brush", en: "Angled Concealer Brush" },
    desc: { ar: "فرشاية كونسيلر من كيشيما.", en: "A concealer brush from Keshima." }
  },
  {
    id: "hydrojug-everyday-tumbler-14-oz-leopard", brand: "hydrojug", category: "home", badges: ["new"], stock: "ready",
    images: 8, post: "", added: "2026-11-24",
    name: { ar: "Everyday Tumbler 14 oz, Leopard", en: "Everyday Tumbler 14 oz, Leopard" },
    desc: { ar: "كوب Everyday Tumbler من هايدروجغ بنقشة النمر، 14 أونصة، مع شفاطة وغطا.", en: "HydroJug's Everyday Tumbler in leopard print, 14 oz, with a straw and lid." }
  },
  {
    id: "michael-kors-ballet-flats-black", brand: "michael-kors", category: "shoes", badges: ["new"], stock: "ready",
    images: 8, post: "", added: "2026-11-24",
    name: { ar: "Piper Flex Logo Stitched Suede Ballet Flats (Chocolate)", en: "Piper Flex Logo Stitched Suede Ballet Flats (Chocolate)" },
    desc: { ar: "باليرينا من مايكل كورس بفيونكة ومونوغرام محفور، ناعمة وكلاسيك، بتمشي مع الفورمال والسيمي فورمال.", en: "Michael Kors ballet flats with a bow and an embossed monogram. Soft and classic, for formal or semi-formal looks." }
  },
  {
    id: "loreal-infallible-pro-last-pencil-eyeliner-burgundy", brand: "loreal", category: "eyes", badges: ["new"], stock: "ready",
    images: 7, post: "", added: "2026-11-24",
    name: { ar: "Infallible Pro-Last Waterproof Pencil Eyeliner, Burgundy", en: "Infallible Pro-Last Waterproof Pencil Eyeliner, Burgundy" },
    desc: { ar: "كحل Infallible Pro-Last من لوريال، مقاوم للمي، بلون البرغندي (830).", en: "L'Oréal Infallible Pro-Last waterproof pencil eyeliner in Burgundy (830)." }
  },
  {
    id: "michael-kors-leather-crossbody-vanity-case-burgundy", brand: "michael-kors", category: "bags", badges: ["new"], stock: "ready",
    images: 6, post: "", added: "2026-11-24",
    name: { ar: "Vivi Small Vanity Crossbody Bag", en: "Vivi Small Vanity Crossbody Bag" },
    desc: { ar: "شنطة فانيتي جلد من مايكل كورس بلون البرغندي، بسحاب ومسكة وحزام كروس. متوفرة للتوصيل الفوري.", en: "A Michael Kors leather vanity case in burgundy, with a zip top, a top handle and a crossbody strap. Available for immediate delivery." }
  },
  {
    id: "jw-pei-suede-shoulder-bag-brown", brand: "jw-pei", category: "bags", badges: ["new"], stock: "ready",
    images: 5, post: "", added: "2026-11-24",
    name: { ar: "Suede Shoulder Bag, Brown", en: "Suede Shoulder Bag, Brown" },
    desc: { ar: "شنطة كتف سويد من JW PEI باللون البني، مع كيس الحفظ تبعها.", en: "A JW PEI suede shoulder bag in brown, with its dust bag." }
  },
  {
    id: "olaplex-no-0-intensive-bond-building-treatment", brand: "olaplex", category: "hair", badges: ["new"], stock: "ready",
    images: 4, post: "", added: "2026-11-24",
    name: { ar: "No.0 Intensive Bond Building Treatment", en: "No.0 Intensive Bond Building Treatment" },
    desc: { ar: "علاج No.0 Intensive Bond Building من أولابلكس، بخاخ قبل الشامبو بيقوّي الشعر المتضرر.", en: "Olaplex No.0 Intensive Bond Building Treatment, a pre-shampoo spray that strengthens damaged hair." }
  },
  {
    id: "olaplex-no-4-bond-maintenance-shampoo", brand: "olaplex", category: "hair", badges: ["new"], stock: "ready",
    images: 2, post: "", added: "2026-11-24",
    name: { ar: "No.4 Bond Maintenance Shampoo", en: "No.4 Bond Maintenance Shampoo" },
    desc: { ar: "شامبو No.4 Bond Maintenance من أولابلكس، بينظف وبيرطب وبيقوّي الشعر.", en: "Olaplex No.4 Bond Maintenance Shampoo that cleans, hydrates and strengthens hair." }
  },
  {
    id: "olaplex-no-5-bond-maintenance-conditioner", brand: "olaplex", category: "hair", badges: ["new"], stock: "ready",
    images: 2, post: "", added: "2026-11-24",
    name: { ar: "No.5 Bond Maintenance Conditioner", en: "No.5 Bond Maintenance Conditioner" },
    desc: { ar: "بلسم No.5 Bond Maintenance من أولابلكس، بيرطب الشعر وبيخليه ناعم وسهل التسريح.", en: "Olaplex No.5 Bond Maintenance Conditioner that hydrates hair and leaves it smooth and easy to detangle." }
  },
  {
    id: "novaclear-whiten-whitening-bikini-roll-on", brand: "novaclear", category: "body", badges: ["new"], stock: "ready",
    price: 15, images: 3, post: "", added: "2026-11-24",
    name: { ar: "Whiten Whitening Bikini Roll On", en: "Whiten Whitening Bikini Roll On" },
    desc: { ar: "رول التفتيح من نوفاكلير، للأندر آرم والبكيني والركب والأكواع.", en: "Novaclear's whitening roll-on, for the underarms, bikini line, knees and elbows." }
  },
  {
    id: "saie-glowy-super-gel", brand: "saie", category: "face", badges: ["new"], stock: "ready",
    images: 8, post: "", added: "2026-11-24",
    shades: [{ name: "Beachglow", color: "#998777" }, { name: "Starglow", color: "#907F7A" }, { name: "Warmglow", color: "#A68C83" }, { name: "Sunglow", color: "#998072" }, { name: "Roseglow", color: "#98807A" }],
    name: { ar: "Glowy Super Gel", en: "Glowy Super Gel" },
    desc: { ar: "جل Glowy Super Gel من Saie، متوفر بثلاث أحجام.", en: "Saie's Glowy Super Gel, available in three sizes." }
  },
  {
    id: "mavala-double-lash", brand: "mavala", category: "eyes", badges: ["new"], stock: "ready",
    price: 12, images: 5, post: "", added: "2026-11-24",
    name: { ar: "Double-Lash", en: "Double-Lash" },
    desc: { ar: "سيروم Double-Lash من مافالا لتقوية وتطويل الرموش، 10 مل.", en: "Mavala Double-Lash, for stronger, longer lashes. 10 ml." }
  },
  {
    id: "natures-bounty-magnesium-glycinate-240-mg", brand: "natures-bounty", category: "wellness", badges: ["new"], stock: "ready",
    images: 2, post: "", added: "2026-11-24",
    name: { ar: "High Absorption Magnesium Glycinate 240 mg", en: "High Absorption Magnesium Glycinate 240 mg" },
    desc: { ar: "مغنيسيوم جلايسينات عالي الامتصاص من نيتشرز باونتي، 240 ملغ.", en: "Nature's Bounty high absorption magnesium glycinate, 240 mg." }
  },
  {
    id: "tommy-hilfiger-lace-up-sneakers-brown", brand: "tommy-hilfiger", category: "shoes", badges: ["new"], stock: "ready",
    size: "37", images: 4, post: "", added: "2026-11-24",
    name: { ar: "Maisie Low Profile Lace-Up Sneakers (Dark Brown)", en: "Maisie Low Profile Lace-Up Sneakers (Dark Brown)" },
    desc: { ar: "سنيكرز من تومي هيلفيغر باللون البني، مقاس 37.", en: "Tommy Hilfiger lace-up sneakers in brown, size 37." }
  },
  {
    id: "wet-brush-original-detangler-brush", brand: "wet-brush", category: "hair", badges: ["new"], stock: "ready",
    price: 15, images: 9, post: "", added: "2026-11-23",
    shades: [{ name: "Frost Purple", color: "#7E3F70" }, { name: "Frost Pink", color: "#DB3164" }, { name: "Frost Black", color: "#333333" }],
    name: { ar: "Original Detangler Brush", en: "Original Detangler Brush" },
    desc: { ar: "فرشاية الشعر الأصلية من Wet Brush، بتفك التشابك بسهولة بدون وجع أو تكسير للشعر، للشعر الناشف أو المبلول.", en: "The original Wet Brush detangler that glides through knots without pain or breakage, on wet or dry hair." }
  },
  {
    id: "got2b-glued-brow-styling-mascara", brand: "got2b", category: "eyes", badges: ["new"], stock: "ready",
    price: 14, images: 5, post: "", added: "2026-11-23",
    name: { ar: "Glued Brow Styling Mascara", en: "Glued Brow Styling Mascara" },
    desc: { ar: "ماسكارا حواجب شفافة من got2b، خفيفة على الحواجب وبتثبتها مرتبة طول اليوم، وحجمها كبير.", en: "A clear brow mascara from got2b that's light on the brows and holds them in place all day. Big size." }
  },
  {
    id: "horbaach-licorice-root-liquid-extract", brand: "horbaach", category: "skincare", badges: ["new"], stock: "ready",
    price: 17, images: 8, post: "", added: "2026-11-23",
    name: { ar: "Licorice Root Liquid Extract", en: "Licorice Root Liquid Extract" },
    desc: { ar: "سيروم عرق السوس المركز من هورباخ، مصنوع بأمريكا، بيساعد يفتّح البشرة ويوحد لونها.", en: "Horbaach's concentrated licorice root extract, made in the USA, that helps brighten and even the skin tone." }
  },
  {
    id: "huda-beauty-mini-easy-bake-sponge-set", brand: "huda-beauty", category: "tools", badges: ["new"], stock: "ready",
    price: 20, images: 5, post: "", added: "2026-11-23",
    name: { ar: "Mini Easy Bake Sponge Set", en: "Mini Easy Bake Sponge Set" },
    desc: { ar: "سيت إسفنجات صغيرة من هدى بيوتي لتثبيت البودرة والبيك تحت العين وحوالين الأنف بسهولة.", en: "A set of mini Huda Beauty sponges for baking and setting powder under the eyes and around the nose." }
  },
  {
    id: "huda-beauty-easy-blur-natural-airbrush-foundatio", brand: "huda-beauty", category: "face", badges: ["new"], stock: "ready",
    price: 30, wasPrice: 40, images: 16, post: "", added: "2026-11-23",
    shades: [{ name: "Milkshake 100B", color: "#FDDCC5" }, { name: "Angel Food 110N", color: "#FADFC2" }, { name: "Vanilla 120B", color: "#FEDCBA" }, { name: "Cashew 140G", color: "#FCD2AB" }, { name: "Creme Brulee 150G", color: "#FBD3A6" }, { name: "Shortbread 200B", color: "#FCCDA8" }, { name: "Chai 210B", color: "#F1BF93" }, { name: "Custard 220N", color: "#F5BE93" }, { name: "Macaroon 230N", color: "#F5C191" }, { name: "Toasted Coconut 240N", color: "#EFB787" }, { name: "Cheesecake 250G", color: "#F0B688" }, { name: "Apple Pie 255B", color: "#F5B78B" }, { name: "Cream Puff 260W", color: "#EFB381" }, { name: "Latte 300N", color: "#E4AC84" }, { name: "Iced Frappe 305C", color: "#D69F78" }, { name: "Golden Milk 307N", color: "#D9A172" }, { name: "Amaretti 310G", color: "#E4AB7A" }, { name: "Tres Leches 320G", color: "#DFAB7A" }, { name: "Butter Pecan 330N", color: "#E6A97E" }, { name: "Baklava 340G", color: "#EAAD77" }, { name: "Dulce De Leche 350G", color: "#E4AB73" }, { name: "Creme Caramel 355W", color: "#D89B60" }, { name: "Macchiato 400G", color: "#DFA670" }, { name: "Toffee 420G", color: "#D99C60" }, { name: "Pistachio Cream 425N", color: "#D5935E" }, { name: "Gingerbread 430N", color: "#D89862" }, { name: "Cinnamon 440G", color: "#D9935C" }, { name: "Chocolate Mousse 450G", color: "#C0844F" }, { name: "Peanut Butter 455R", color: "#CC8754" }, { name: "Mocha 500G", color: "#AF6E3A" }, { name: "Cocoa 510R", color: "#A06138" }, { name: "Hot Fudge 550R", color: "#80492A" }, { name: "Ganache 560R", color: "#7C3F24" }, { name: "Chocolate Swirl 570W", color: "#6B3B26" }, { name: "Truffle Cake 580N", color: "#583224" }, { name: "True Lava Cake 590R", color: "#4B2418" }, { name: "Molten Cocoa 595N", color: "#37201C" }, { name: "Espresso 600N", color: "#301A1C" }],
    shadesReady: ["Milkshake 100B", "Angel Food 110N", "Vanilla 120B", "Cashew 140G", "Creme Brulee 150G", "Shortbread 200B", "Macaroon 230N", "Toasted Coconut 240N", "Cheesecake 250G", "Latte 300N", "Golden Milk 307N"],
    name: { ar: "Easy Blur Natural Airbrush Foundation", en: "Easy Blur Natural Airbrush Foundation" },
    desc: { ar: "فاونديشن Easy Blur من هدى بيوتي، بيعطي فينيش طبيعي ناعم كأنه ايربرش وبيغطي بدون ما يتقل على البشرة. متوفر بالحجم الكامل والميني.", en: "Huda Beauty's Easy Blur foundation for a soft, natural airbrushed finish that covers without feeling heavy. In full size and mini." }
  },
  {
    id: "charlotte-tilbury-beautiful-skin-sun-kissed-glow", brand: "charlotte-tilbury", category: "face", badges: ["new"], stock: "ready",
    images: 6, post: "", added: "2026-11-23",
    name: { ar: "Beautiful Skin Sun-Kissed Glow Cream Bronzer", en: "Beautiful Skin Sun-Kissed Glow Cream Bronzer" },
    desc: { ar: "برونزر كريمي من شارلوت تيلبوري بيعطي لمعة دافية وطبيعية كأنك راجعة من البحر.", en: "A cream bronzer from Charlotte Tilbury for a warm, natural sun-kissed glow." }
  },
  {
    id: "hairtamin-gummy-stars-hair-vitamins", brand: "hairtamin", category: "hair", badges: ["new"], stock: "ready",
    images: 8, post: "", added: "2026-11-23",
    name: { ar: "Gummy Stars Hair Vitamins", en: "Gummy Stars Hair Vitamins" },
    desc: { ar: "فيتامينات شعر على شكل نجوم جيلي من هيرتامين، بتطلع الشعر وبتقويه وبتخفف التساقط، بطعم كاندي.", en: "Hairtamin star-shaped gummy hair vitamins that support growth, strength and less shedding, with a candy taste." }
  },
  {
    id: "medicube-glow-vanilla-hair-and-body-mist", brand: "medicube", category: "fragrance", badges: ["new"], stock: "ready",
    images: 9, post: "", added: "2026-11-23",
    name: { ar: "Glow Vanilla Hair & Body Mist", en: "Glow Vanilla Hair & Body Mist" },
    desc: { ar: "بخاخ شعر وجسم Glow Vanilla من ميديكيوب، ريحته فانيلا ناعمة وبتضل لفترة طويلة.", en: "A Glow Vanilla hair and body mist from Medicube with a soft, long-lasting vanilla scent." }
  },
  {
    id: "goli-ashwagandha-gummies", brand: "goli", category: "wellness", badges: ["new"], stock: "ready",
    images: 3, post: "", added: "2026-11-23",
    name: { ar: "Ashwagandha Gummies", en: "Ashwagandha Gummies" },
    desc: { ar: "حبوب جيلي أشواغاندا من جولي، بتساعد تخفف التوتر وبتحسن المزاج والنوم.", en: "Goli ashwagandha gummies that help ease stress and support mood and sleep." }
  },
  {
    id: "eucerin-roughness-relief-smoothing-lotion", brand: "eucerin", category: "body", badges: ["new"], stock: "ready",
    price: 22, images: 7, post: "", added: "2026-11-23",
    name: { ar: "Roughness Relief Smoothing Lotion", en: "Roughness Relief Smoothing Lotion" },
    desc: { ar: "لوشن من يوسيرين للجسم الخشن والجاف، بينعّم البشرة ويرطبها بعمق وبيخفف الحبوب الصغيرة والخشونة.", en: "A body lotion from Eucerin for rough, dry skin that smooths, deeply hydrates and eases bumps and roughness." }
  },
  {
    id: "kayali-mini-fragrance-discovery-set-with-pouch", brand: "kayali", category: "fragrance", badges: ["new"], stock: "ready",
    images: 6, post: "", added: "2026-11-23",
    name: { ar: "Eden Obsessions Miniature Set", en: "Eden Obsessions Miniature Set" },
    desc: { ar: "سيت عطور Eden ميني من كيالي (4 عطور) مع شنطة حمراء، متوفر للتوصيل الفوري.", en: "KAYALI's Eden Obsessions mini set (4 Eden fragrances) with a red pouch, ready for immediate delivery." }
  },
  {
    id: "novaclear-whiten-whitening-facial-foam", brand: "novaclear", category: "skincare", badges: ["new"], stock: "ready",
    price: 16, images: 2, post: "", added: "2026-11-23",
    name: { ar: "Whiten Whitening Facial Foam", en: "Whiten Whitening Facial Foam" },
    desc: { ar: "غسول تبييض رغوي من نوفاكلير، فيه ألفا أربوتين وجلايكوليك أسيد، بينضّف البشرة وبيفتّحها وبيرطبها بشكل يومي.", en: "A whitening foaming face wash from Novaclear with alpha arbutin and glycolic acid that cleans, brightens and hydrates every day." }
  },
  {
    id: "novaclear-whiten-whitening-hand-cream", brand: "novaclear", category: "body", badges: ["new"], stock: "ready",
    price: 8, images: 5, post: "", added: "2026-11-23",
    name: { ar: "Whiten Whitening Hand Cream", en: "Whiten Whitening Hand Cream" },
    desc: { ar: "كريم ترطيب وتبييض لليدين من نوفاكلير، فيه حماية من الشمس، بينعّم ايديكي وبيوحد لونهم.", en: "A whitening hand cream from Novaclear with sun protection that softens hands and evens their tone." }
  },
  {
    id: "coach-signature-shoulder-bag-brown-and-black", brand: "coach", category: "bags", badges: ["new"], stock: "ready",
    images: 1, post: "", added: "2026-11-20",
    name: { ar: "Signature Shoulder Bag (Brown & Black)", en: "Signature Shoulder Bag (Brown & Black)" },
    desc: { ar: "شنتة كتف ناعمة وعملية للطلعات اليومية، أصلية من Coach وجايبينها من أمريكا مع التاغ.", en: "A soft, practical shoulder bag for everyday outings. Authentic Coach, brought from the US with tags." }
  },
  {
    id: "coach-rowan-satchel-in-signature-canvas", brand: "coach", category: "bags", badges: ["new"], stock: "ready",
    images: 3, post: "", added: "2026-11-20",
    name: { ar: "Rowan Satchel in Signature Canvas", en: "Rowan Satchel in Signature Canvas" },
    desc: { ar: "شنتة يد أنيقة مع ستراب للكتف، أصلية من Coach وجايبينها من أمريكا مع التاغ.", en: "An elegant handbag with a shoulder strap. Authentic Coach, brought from the US with tags." }
  },
  {
    id: "coach-rowan-leather-satchel", brand: "coach", category: "bags", badges: ["new"], stock: "ready",
    images: 2, post: "", added: "2026-11-20",
    name: { ar: "Rowan Leather Satchel", en: "Rowan Leather Satchel" },
    desc: { ar: "شنتة يد أنيقة مع ستراب للكتف، أصلية من Coach وجايبينها من أمريكا مع التاغ.", en: "An elegant handbag with a shoulder strap. Authentic Coach, brought from the US with tags." }
  },
  {
    id: "patrick-ta-major-dimension-essential-artistry", brand: "patrick-ta", category: "eyes", badges: ["new"], stock: "ready",
    images: 12, post: "Df7AQNdCLIV", added: "2026-11-19",
    shades: [{ name: "Cool Taupe", color: "#CEA497" }, { name: "Warm Rose", color: "#CD9A8E" }, { name: "Light", color: "#CCA897" }, { name: "Medium", color: "#C3A295" }, { name: "Deep", color: "#CBA79B" }],
    name: { ar: "Major Dimension Essential Artistry Edit Eyeshadow Palette", en: "Major Dimension Essential Artistry Edit Eyeshadow Palette" },
    desc: { ar: "باليت ايشادو من patrick ta، فيو ٦ درجات مات أساسية من النود، بتجمع بين الدرجات الدافئة والباردة، وبتندمج بسهولة عشان تعطيكي لوكات ناعمة ومرتبة لكل يوم، خالية من التالك ومناسبة للاستخدام اليوم والمناسبات.", en: "A talc-free matte eyeshadow palette with six essential neutrals that blend warm and cool tones, curated by Patrick for your everyday looks." }
  },
  {
    id: "dkny-clear-crossbody-bag-with-pouch-yellow", brand: "dkny", category: "bags", badges: [], stock: "ready",
    price: 75, wasPrice: 95, images: 8, post: "", added: "2026-11-13",
    name: { ar: "Hadlee Tote Bag with Pouch (Yellow)", en: "Hadlee Tote Bag with Pouch (Yellow)" },
    desc: { ar: "شنتة كروس عملية بتنلبس كروس أو على الكتف، أصلية من DKNY وجايبينها من أمريكا مع التاغ.", en: "A practical crossbody you can wear across the body or on the shoulder. Authentic DKNY, brought from the US with tags." }
  },
  {
    id: "tommy-hilfiger-stripe-tote-bag", brand: "tommy-hilfiger", category: "bags", badges: [], stock: "ready",
    price: 79, wasPrice: 85, images: 6, post: "", added: "2026-11-13",
    name: { ar: "Corporate Tote Bag (Space Blue)", en: "Corporate Tote Bag (Space Blue)" },
    desc: { ar: "شنتة توت واسعة بتوسع كل أغراضك، أصلية من Tommy Hilfiger وجايبينها من أمريكا مع التاغ.", en: "A roomy tote that fits all your everyday essentials. Authentic Tommy Hilfiger, brought from the US with tags." }
  },
  {
    id: "makeup-by-mario-mini-blush-veil-skin-enhancer", brand: "makeup-by-mario", category: "cheeks", badges: ["new", "set"], stock: "ready",
    images: 5, post: "DfhRlvWm3B7", added: "2026-11-09",
    shades: [{ name: "Light Medium + Perfect Pink", color: "#CA8081" }, { name: "Medium + Rose Crush", color: "#B76F65" }, { name: "Dark + Strawberry Sunset", color: "#AF534A" }],
    name: { ar: "Mini Blush Veil & Skin Enhancer Duo", en: "Mini Blush Veil & Skin Enhancer Duo" },
    desc: { ar: "ديوي بلش وبرونزر بباليت وحدة دوييو MAKEUP BY MARIO الميني بيجمعلكم البلاشر والبرونزر بتركيبة كريمية بتعطي البشرة لوك ناعم، صحي ومشرق مع لمعة طبيعية.", en: "A mini compact featuring Mario’s dewy blush and bronzer balms in artist-approved pairs." }
  },
  {
    id: "sol-de-janeiro-cheirosa-59-intense-perfume-mist", brand: "sol-de-janeiro", category: "fragrance", badges: ["new"], stock: "ready",
    images: 11, post: "DfcW7zziOOR", added: "2026-11-07",
    name: { ar: "Cheirosa 59 Intense Perfume Mist", en: "Cheirosa 59 Intense Perfume Mist" },
    desc: { ar: "ريحة دافية وفخمة بطابع خشبي وحلو، فيها نفحات الأوركيد وخشب الصندل والعنبر، بتعطيكي مزيج جذاب وناعم بلمسة دافئة.", en: "An intense fragrance mist with notes of orchid, sandalwood, and amber." }
  },
  {
    id: "michael-kors-mens-card-holder", brand: "michael-kors", category: "men", badges: [], stock: "ready",
    price: 40, images: 4, post: "", added: "2026-11-03",
    name: { ar: "Men's Card Case Wallet", en: "Men's Card Case Wallet" },
    desc: { ar: "هدية رجالية أصلية من Michael Kors بعلبتها الأصلية، بتزبط كهدية للعيد أو المناسبات.", en: "An authentic Michael Kors men's piece in its original gift box — an easy gift for Eid or any occasion." }
  },
  {
    id: "kayali-yummy-marshmallow-kiss-set", brand: "kayali", category: "fragrance", badges: ["new", "limited", "set"], stock: "ready",
    images: 7, post: "DfKLkkRiGB3", added: "2026-10-31",
    name: { ar: "Yummy Marshmallow Kiss Set", en: "Yummy Marshmallow Kiss Set" },
    desc: { ar: "سيت من كيالي فيه عطر Yum Boujee Marshmallow 81 بحجم ١٠ مل مع ليب بالم Yum Cashmere Kiss.", en: "A KAYALI gift set with Yum Boujee Marshmallow 81 Eau de Parfum Intense (10 ml) and Yum Cashmere Kiss Lip Balm (15 g)." }
  },
  {
    id: "huda-beauty-dual-ended-bronze-contour-brush", brand: "huda-beauty", category: "tools", badges: ["new"], stock: "ready",
    images: 7, post: "DfIFqqFCDuP", added: "2026-10-30",
    name: { ar: "Dual-Ended Bronze & Contour Brush", en: "Dual-Ended Bronze & Contour Brush" },
    desc: { ar: "فرشاة بطرفين من هدى بيوتي: طرف للبرونزر وطرف للكونتور، لنحت ودمج ناعم.", en: "A dual-ended brush with one head for bronzer and one for sharp contour, for a sculpted, blended finish." }
  },
  {
    id: "hourglass-ambient-lighting-edit-unlocked-brush-wish", brand: "hourglass", category: "tools", badges: ["new", "limited"], stock: "ready",
    images: 6, post: "De0lX8rCBRy", added: "2026-10-23",
    name: { ar: "Ambient Lighting Edit Unlocked Brush, Wish", en: "Ambient Lighting Edit Unlocked Brush, Wish" },
    desc: { ar: "فرشاة إصدار محدود من آورغلاس بطرفين، تصميم Wish مع تعليقة على شكل برسيم بأربع ورقات من المصممة لورين روبنسكي.", en: "A limited-edition double-ended Hourglass brush in the Wish design, with a four-leaf clover charm by jewelry designer Lauren Rubinski." }
  },
  {
    id: "hourglass-ambient-lighting-edit-unlocked-brush-luck", brand: "hourglass", category: "tools", badges: ["new", "limited"], stock: "ready",
    images: 5, post: "De0lX8rCBRy", added: "2026-10-23",
    name: { ar: "Ambient Lighting Edit Unlocked Brush, Luck", en: "Ambient Lighting Edit Unlocked Brush, Luck" },
    desc: { ar: "فرشاة إصدار محدود من آورغلاس بطرفين، تصميم Luck مع تعليقة على شكل حدوة حصان مقلوبة من المصممة لورين روبنسكي.", en: "A limited-edition double-ended Hourglass brush in the Luck design, with a upside-down horseshoe charm by jewelry designer Lauren Rubinski." }
  },
  {
    id: "hourglass-ambient-lighting-edit-unlocked-brush-love", brand: "hourglass", category: "tools", badges: ["new", "limited"], stock: "ready",
    images: 5, post: "De0lX8rCBRy", added: "2026-10-23",
    name: { ar: "Ambient Lighting Edit Unlocked Brush, Love", en: "Ambient Lighting Edit Unlocked Brush, Love" },
    desc: { ar: "فرشاة إصدار محدود من آورغلاس بطرفين، تصميم Love مع تعليقة على شكل قلب من المصممة لورين روبنسكي.", en: "A limited-edition double-ended Hourglass brush in the Love design, with a heart charm by jewelry designer Lauren Rubinski." }
  },
  {
    id: "laneige-bouncy-firm-hydrogel-eye-patches", brand: "laneige", category: "skincare", badges: ["new"], stock: "ready",
    images: 11, post: "DezKFwdiA6j", added: "2026-10-22",
    name: { ar: "Bouncy & Firm Hydrogel Eye Patches", en: "Bouncy & Firm Hydrogel Eye Patches" },
    desc: { ar: "ماسكات تحت العين من لانيج لعلاج النفخة والهالات والخطوط الرفيعة.", en: "Bouncy hydrogel eye patches that help with dark circles, puffiness and fine lines." }
  },
  {
    id: "sephora-favorites-makeup-experts-value-set", brand: "sephora", category: "face", badges: ["new", "limited", "set"], stock: "ready",
    images: 4, post: "Dey1z-8iLM4", added: "2026-10-22",
    name: { ar: "Sephora Favorites Makeup Experts Value Set", en: "Sephora Favorites Makeup Experts Value Set" },
    desc: { ar: "شنطة من سيفورا فيها ١٣ منتج أساسي من أشهر البراندات لروتين المكياج اليومي.", en: "A makeup bag with 13 must-have beauty products from top brands, curated by Sephora's makeup experts." }
  },
  {
    id: "sephora-all-that-matters-eye-palette", brand: "sephora", category: "eyes", badges: ["new"], stock: "ready",
    images: 11, post: "Deyu2C3iMIC", added: "2026-10-22",
    shades: [{ name: "Cool Tones", color: "#85574B" }, { name: "Warm Tones", color: "#9E5E3D" }],
    name: { ar: "All That Matters Eye Palette", en: "All That Matters Eye Palette" },
    desc: { ar: "آي شادو سيفورا بأجمل الدرجات الترابيه.", en: "A matte eyeshadow palette featuring nine blendable shades in warm or cool tones, perfect for creating a range of looks from natural to smoky." }
  },
  {
    id: "huda-beauty-bronze-filter-bronzer-contour", brand: "huda-beauty", category: "face", badges: ["new"], stock: "ready",
    images: 11, post: "DesRCVSCNfX", added: "2026-10-19",
    name: { ar: "Bronze Filter Bronzer & Contour Palette", en: "Bronze Filter Bronzer & Contour Palette" },
    desc: { ar: "باليت برونزر وكونتور من هدى بيوتي بدرجات بتدفّي البشرة وبتحدد ملامح الوجه بلمسة طبيعية.", en: "A bronzer and contour palette in soft-focus shades that warm up and sculpt the face with a natural, filtered finish." }
  },
  {
    id: "laneige-lip-sleeping-mask-vitamin-c", brand: "laneige", category: "lips", badges: ["new", "limited"], stock: "ready",
    images: 11, post: "DesPOyPCOD7", added: "2026-10-19",
    shades: [{ name: "Berry (Original)", color: "#E16C76" }, { name: "Gingerbread", color: "#A25420" }, { name: "Lemon Sorbet", color: "#E9D779" }, { name: "Acai Mango Smoothie", color: "#9F4F78" }, { name: "Strawberry Shortcake", color: "#E38A93" }, { name: "Pink Lemonade", color: "#F88883" }, { name: "Matcha Bubble Tea", color: "#A9A297" }, { name: "Taro Bubble Tea", color: "#8DA883" }, { name: "Watermelon Pop", color: "#F96784" }, { name: "Blue Lemonade", color: "#7EC5B4" }, { name: "Peach Iced Tea", color: "#FEAC7B" }, { name: "Grapefruit", color: "#FC806C" }, { name: "Gummy Bear", color: "#5C3261" }, { name: "Vanilla", color: "#D7BB91" }, { name: "Sweet Candy", color: "#E26BA8" }, { name: "Acai Mango & Topper Bundle", color: "#B77E8F" }],
    shadesReady: ["Berry (Original)"],
    name: { ar: "Lip Sleeping Mask with Vitamin C", en: "Lip Sleeping Mask with Vitamin C" },
    desc: { ar: "ماسك الشفايف الليلي من لانيج بفيتامين C، بيرطب الشفايف وبنعّمها وإنتِ نايمة.", en: "An overnight leave-on lip mask powered by Korean skincare to soften lips while delivering intense moisture and antioxidants while you sleep. Enriched with Berry Fruit Complex, Murumuru Seed, and Shea butter." }
  },
  {
    id: "dior-iconic-eye-makeup-couture-case-eyeshadow", brand: "dior", category: "eyes", badges: ["new"], stock: "ready",
    images: 2, post: "DesNsceCPo2", added: "2026-10-19",
    name: { ar: "Iconic Eye Makeup Couture Case Eyeshadow Palette", en: "Iconic Eye Makeup Couture Case Eyeshadow Palette" },
    desc: { ar: "باليت ايشادو من ديور بعلبة فخمة، فيها درجات للوك اليومي والسهرات.", en: "A couture eyeshadow palette from Dior in a collectable case, with shades for everyday and evening eye looks." }
  },
  {
    id: "dior-3-piece-diorshow-mascara-lip-oil-blush-set", brand: "dior", category: "face", badges: ["new", "set"], stock: "ready",
    images: 4, post: "DerHT3NCO2V", added: "2026-10-19",
    name: { ar: "3-Piece Diorshow Mascara, Lip Oil & Blush Set", en: "3-Piece Diorshow Mascara, Lip Oil & Blush Set" },
    desc: { ar: "سيت ديور من ٣ قطع: ماسكارا Diorshow وليب اويل Dior Addict وبلشر، للوك كامل.", en: "A three-piece Dior set with Diorshow mascara, Dior Addict lip oil and a blush for a complete everyday look." }
  },
  {
    id: "dior-3-piece-couture-lip-essentials-set", brand: "dior", category: "lips", badges: ["new", "set"], stock: "ready",
    images: 4, post: "DerGt4fCO5t", added: "2026-10-19",
    name: { ar: "3-Piece Couture Lip Essentials Set", en: "3-Piece Couture Lip Essentials Set" },
    desc: { ar: "سيت ديور للشفايف: Lip Maximizer وروج Rouge Dior وقلم تحديد، مع شنطة مكياج.", en: "Includes: Dior Addict Lip Maximizer, 0.23 oz.; Rouge Dior Lipstick, 0.12 oz.; Rouge Dior Contour Lip Liner, 0.04 oz.; Limited-Edition Makeup Pouch." }
  },
  {
    id: "charlotte-tilbury-hollywood-flawless-light", brand: "charlotte-tilbury", category: "eyes", badges: ["new"], stock: "ready",
    price: 70, images: 4, post: "DepNvz3lNnK", added: "2026-10-18",
    name: { ar: "Hollywood Flawless Light Tricks Eyeshadow Palette", en: "Hollywood Flawless Light Tricks Eyeshadow Palette" },
    desc: { ar: "باليت ايشادو من شارلوت تيلبوري بدرجات مات ولامعة لعيون ناعمة ومثالية.", en: "Charlotte Tilbury's eyeshadow palette of light-reflecting mattes and shimmers for a flawless, camera-ready eye." }
  },
  {
    id: "summer-fridays-lip-butter-balm-minis-pink-set", brand: "summer-fridays", category: "lips", badges: ["new", "set"], stock: "ready",
    images: 8, post: "Deg7-z8iJAb", added: "2026-10-15",
    name: { ar: "Lip Butter Balm Minis – Pink Set", en: "Lip Butter Balm Minis – Pink Set" },
    desc: { ar: "ميني ليب بالم من سمر فرايديز بدرجات زهرية، بترطب الشفايف وبتعطي لون خفيف.", en: "A set of mini Lip Butter Balms in pink shades that soften, hydrate and add a sheer wash of colour." }
  },
  {
    id: "charlotte-tilbury-mini-big-lip-plumpgasm-lip", brand: "charlotte-tilbury", category: "lips", badges: ["new", "set"], stock: "ready",
    price: 45, images: 5, post: "Deb6KvNFjcv", added: "2026-10-13",
    name: { ar: "Mini Big Lip Plumpgasm Lip Gloss Trio", en: "Mini Big Lip Plumpgasm Lip Gloss Trio" },
    desc: { ar: "ثلاث ميني غلوس منفّخ من شارلوت تيلبوري بدرجات Pillow Talk وStrawberry Chocolate وNudegasm.", en: "Three mini Big Lip Plumpgasm plumping glosses in Pillow Talk Fair/Medium, Strawberry Chocolate and Nudegasm Diamonds." }
  },
  {
    id: "ysl-iconic-pink-lip-gloss-blush-gift-set", brand: "ysl", category: "lips", badges: ["new", "set"], stock: "ready",
    images: 4, post: "Deb5oBoFrV_", added: "2026-10-13",
    name: { ar: "Iconic Pink Lip Gloss & Blush Gift Set", en: "Iconic Pink Lip Gloss & Blush Gift Set" },
    desc: { ar: "سيت هدية من YSL فيه بلشر بودرة وليب اويل غلوس بلون زهري نود.", en: "A YSL gift set with Make Me Blush powder blush and a Loveshine plumping lip oil gloss, both in 44 Nude Lavalliere." }
  },
  {
    id: "charlotte-tilbury-pillow-talk-everyday-icons-lip", brand: "charlotte-tilbury", category: "lips", badges: ["new", "set"], stock: "ready",
    images: 6, post: "DeT6iFzm5PC", added: "2026-10-10",
    name: { ar: "Pillow Talk Everyday Icons Lip & Cheek Gift Set", en: "Pillow Talk Everyday Icons Lip & Cheek Gift Set" },
    desc: { ar: "سيت Pillow Talk من شارلوت تيلبوري فيه بلشر ستيك وقلم شفايف وغلوس ميني مع شنطة صغيرة.", en: "A Pillow Talk gift set with an Unreal Blush glow stick, a Lip Cheat lip liner, a travel-size Big Lip Plumpgasm gloss and a makeup charm bag." }
  },
  {
    id: "rhode-pocket-pair-lip-cheek-set", brand: "rhode", category: "cheeks", badges: ["new", "limited", "set"], stock: "ready",
    images: 10, post: "DeT6HCeG1wV", added: "2026-10-10",
    shades: [{ name: "Sleepy girl + pretzel", color: "#E2A4B4" }, { name: "Sprinkle + ribbon", color: "#F4AAAF" }, { name: "Toasted teddy + espresso", color: "#BB7A78" }],
    name: { ar: "Pocket Pair Lip + Cheek Set", en: "Pocket Pair Lip + Cheek Set" },
    desc: { ar: "سيت إصدار محدود من رود فيه Pocket Blush وPeptide Lip Tint لخدود وشفايف ناعمة.", en: "A limited-edition set featuring Pocket Blush and Peptide Lip Tint, two hybrid makeup essentials for baby-soft cheeks and nourished lips." }
  },
  {
    id: "tarte-xoxo-blush-glow-macaron-set", brand: "tarte", category: "cheeks", badges: ["new", "limited", "set"], stock: "ready",
    price: 47, images: 11, post: "DeRcDY2FPYY", added: "2026-10-09",
    name: { ar: "xoxo Blush & Glow Macaron Set", en: "xoxo Blush & Glow Macaron Set" },
    desc: { ar: "إصدار محدود من تارت: ثلاث ميني بلشر ماكرون بدرجات جديدة.", en: "A limited-edition trio of mini macaron blushes in NEW gossip-worthy shades." }
  },
  {
    id: "tarte-face-card-never-declines-cc-undereye", brand: "tarte", category: "face", badges: ["new", "set"], stock: "ready",
    price: 40, images: 11, post: "DeRb0B9lOuj", added: "2026-10-09",
    shades: [{ name: "light-medium peach", color: "#EFC4BE" }, { name: "medium-tan peach", color: "#EDC3BD" }, { name: "orange", color: "#ECC1BB" }, { name: "red", color: "#EBC1BB" }],
    name: { ar: "Face Card Never Declines CC Undereye Corrector & Brush Set", en: "Face Card Never Declines CC Undereye Corrector & Brush Set" },
    desc: { ar: "كونسيلر CC من تارت بتغطية كاملة لتحت العين مع فرشاته، بيغطي الهالات وبيفتّح المنطقة.", en: "tarte's full-coverage CC undereye corrector with a matching brush to cover dark circles and brighten the eye area." }
  },
  {
    id: "make-up-ever-mini-artist-color-pencil-lip-liner", brand: "make-up-for-ever", category: "lips", badges: ["new", "limited", "set"], stock: "ready",
    price: 42, images: 11, post: "DeRbfnSFP4a", added: "2026-10-09",
    name: { ar: "Mini Artist Color Pencil Lip Liner Set", en: "Mini Artist Color Pencil Lip Liner Set" },
    desc: { ar: "إصدار محدود من ميك اب فور ايفر: خمس أقلام شفايف ميني بتركيبة عادية وثابتة.", en: "A limited-edition set of five fan-favorite mini Artist Color Pencil shades in original and transfer-proof formulas." }
  },
  {
    id: "elf-tap-blend-concealer-brush", brand: "elf", category: "tools", badges: [], stock: "ready",
    price: 12, images: 8, post: "DeHzbzNqVqc", added: "2026-10-05",
    name: { ar: "Tap & Blend Concealer Brush", en: "Tap & Blend Concealer Brush" },
    desc: { ar: "فرشاة للكونسيلر لاعطاء تغطية مثالية بدون تخطيط او تكتيل.", en: "A concealer brush that taps and blends concealer over blemishes and dark spots for an airbrushed finish." }
  },
  {
    id: "elf-cream-blush-bronzer-duo-brush", brand: "elf", category: "tools", badges: [], stock: "ready",
    price: 15, images: 9, post: "DeHzI3NFLku", added: "2026-10-05",
    name: { ar: "Cream Blush & Bronzer Duo Brush", en: "Cream Blush & Bronzer Duo Brush" },
    desc: { ar: "بديل فرشاة ميك اب باي ماريو.", en: "A dual-ended brush for blending and layering cream blush and bronzer." }
  },
  {
    id: "elf-complexion-duo-brush", brand: "elf", category: "tools", badges: [], stock: "ready",
    price: 15, images: 8, post: "DeHyyIhqisH", added: "2026-10-05",
    name: { ar: "Complexion Duo Brush", en: "Complexion Duo Brush" },
    desc: { ar: "فرشاية الفونديشن و الكونسيلر من ايلف لتغطية مثاليه بدون تكتيل او تخطيط.", en: "A dual-ended brush for applying foundation and concealer with an airbrushed finish." }
  },
  {
    id: "sephora-8h-colorful-lip-liner-trio-set", brand: "sephora", category: "lips", badges: ["limited", "set"], stock: "ready",
    images: 9, post: "DeEye2hiDWw", added: "2026-10-04",
    name: { ar: "8H Colorful Lip Liner Trio Set", en: "8H Colorful Lip Liner Trio Set" },
    desc: { ar: "ثلاث أقلام شفايف من سيفورا بحجم كامل، ثابتة وما بتنطبع.", en: "A limited-edition, full-size trio of transfer-proof Lip Liners." }
  },
  {
    id: "huda-beauty-blushed-nudes-lip-cheek-kit", brand: "huda-beauty", category: "lips", badges: ["limited", "set"], stock: "ready",
    images: 9, post: "DeExq5QCG2M", added: "2026-10-04",
    name: { ar: "Blushed Nudes Lip & Cheek Kit", en: "Blushed Nudes Lip & Cheek Kit" },
    desc: { ar: "كيت إصدار محدود من هدى بيوتي فيه أشهر منتجات الشفايف والبلشر بدرجات النود.", en: "A limited-edition makeup kit featuring HUDA BEAUTY’s lip and blush bestsellers—now in a collectable blushed nudes set." }
  },
  {
    id: "huda-beauty-mini-blush-mocktail-trio-gift-set", brand: "huda-beauty", category: "cheeks", badges: ["limited", "set"], stock: "ready",
    price: 35, images: 13, post: "DeExYMTiDuO", added: "2026-10-04",
    name: { ar: "Mini Blush Mocktail Trio Gift Set", en: "Mini Blush Mocktail Trio Gift Set" },
    desc: { ar: "إصدار محدود من هدى بيوتي: ثلاث ميني بلشر Blush Filter بحجم مناسب للسفر.", en: "A limited-edition, travel-ready set of your fave Blush Filter shades in a mini trio for foolproof blush on the go." }
  },
  {
    id: "makeup-by-mario-mini-ultra-suede-sculpting-lip", brand: "makeup-by-mario", category: "lips", badges: ["set"], stock: "ready",
    images: 11, post: "Dd7TUc1iEeT", added: "2026-09-30",
    name: { ar: "Mini Ultra Suede Sculpting Lip Pencil Trio", en: "Mini Ultra Suede Sculpting Lip Pencil Trio" },
    desc: { ar: "ثلاث أقلام شفايف ميني Ultra Suede من ميك اب باي ماريو للتحديد والتعبئة بلمسة مات.", en: "A trio of mini Ultra Suede lip pencils to line, sculpt and fill the lips with a soft matte finish." }
  },
  {
    id: "makeup-by-mario-long-wearing-cream-eyeshadow-duo", brand: "makeup-by-mario", category: "eyes", badges: ["limited", "set"], stock: "ready",
    images: 6, post: "Dd7TAFOCIqf", added: "2026-09-30",
    shades: [{ name: "Mauve + Pink Pearl", color: "#B69388" }, { name: "Espresso + Bronze Baddie", color: "#7D584B" }],
    name: { ar: "Long-Wearing Cream Eyeshadow Duo Gift Set", en: "Long-Wearing Cream Eyeshadow Duo Gift Set" },
    desc: { ar: "سيت هدية من ماريو فيه ايشادو كريمي مات وايشادو لامع، ثابتين طول اليوم.", en: "A limited-edition gift set featuring Mario’s Master Mattes & Soft Shimmer Long-Wear Cream Eyeshadows." }
  },
  {
    id: "patrick-ta-major-headlines-blush-duo-lip-balm", brand: "patrick-ta", category: "cheeks", badges: ["limited", "set"], stock: "ready",
    images: 10, post: "Dd3jHdnCFeq", added: "2026-09-29",
    shades: [{ name: "Gingerbread Latte (Soft Warm Mocha)", color: "#BC6962" }, { name: "Vanilla Chai (Soft Rosy Pink)", color: "#DF9E9C" }],
    name: { ar: "Major Headlines Blush Duo & Lip Balm Gift Set", en: "Major Headlines Blush Duo & Lip Balm Gift Set" },
    desc: { ar: "سيت إصدار محدود من باتريك تا فيه بلشر كريمي وبودرة مع ليب بالم.", en: "A limited-edition gift set with a cream and powder blush duo and a nourishing lip balm." }
  },
  {
    id: "hourglass-ambient-lighting-edit-unlocked-palette", brand: "hourglass", category: "face", badges: ["limited"], stock: "ready",
    images: 9, post: "Ddi42ruiHLG", added: "2026-09-21",
    name: { ar: "Ambient Lighting Edit Unlocked Palette", en: "Ambient Lighting Edit Unlocked Palette" },
    desc: { ar: "باليت إصدار محدود من آورغلاس بدرجات Ambient Lighting لإشراقة من داخل البشرة.", en: "A limited-edition face palette with new Ambient Lighting shades for a lit-from-within glow, featuring charms by French designer Lauren Rubinski." }
  },
  {
    id: "fenty-pro-filtr-fluid-flex-natural-matte", brand: "fenty", category: "face", badges: ["new"], stock: "ready",
    price: 45, images: 11, post: "DdXKn11CNfX", added: "2026-09-16",
    shades: [{ name: "596N", color: "#8B7B71" }, { name: "586W", color: "#8E7C72" }, { name: "576W", color: "#8F7D73" }, { name: "566N", color: "#8D7A71" }, { name: "556N", color: "#A28878" }, { name: "546N", color: "#A78A78" }, { name: "526N", color: "#A88A78" }, { name: "536W", color: "#A78A79" }, { name: "516W", color: "#AA8A78" }, { name: "506W", color: "#AA8A79" }, { name: "496W", color: "#AE9380" }, { name: "486W", color: "#B09681" }, { name: "476N", color: "#B19681" }, { name: "466W", color: "#B49781" }, { name: "456W", color: "#B39781" }, { name: "446N", color: "#B49881" }, { name: "436N", color: "#B79881" }, { name: "426W", color: "#BE9A81" }, { name: "416W", color: "#BBA293" }, { name: "406N", color: "#BAA393" }, { name: "396N", color: "#BDA493" }, { name: "386W", color: "#BEA594" }, { name: "356W", color: "#C3A494" }, { name: "376N", color: "#BEA594" }, { name: "366N", color: "#C2A594" }, { name: "346N", color: "#C5A694" }, { name: "326N", color: "#C7A695" }, { name: "336N", color: "#CAA694" }, { name: "316N", color: "#C3A795" }, { name: "306N", color: "#C8A894" }, { name: "296N", color: "#CFA996" }, { name: "286W", color: "#CDA997" }, { name: "276N", color: "#CFAA97" }, { name: "266C", color: "#CEAA98" }, { name: "256W", color: "#D0AB97" }, { name: "216N", color: "#D1AC97" }, { name: "246N", color: "#D1AA97" }, { name: "226W", color: "#D1AC97" }, { name: "236N", color: "#D0AD96" }, { name: "206W", color: "#CFAB97" }, { name: "196N", color: "#CBA998" }, { name: "186N", color: "#D3AE9A" }, { name: "166N", color: "#D6AF9A" }, { name: "176C", color: "#D5AE9B" }, { name: "156C", color: "#D6B19C" }, { name: "146N", color: "#D7B19C" }, { name: "126N", color: "#D7B29D" }, { name: "136N", color: "#D7B39B" }, { name: "116C", color: "#D7B29B" }, { name: "106N", color: "#D8B5A1" }],
    name: { ar: "Pro Filt'r Fluid Flex Natural Matte Foundation", en: "Pro Filt'r Fluid Flex Natural Matte Foundation" },
    desc: { ar: "فاونديشن فنتي بيوتي بلمسة مات طبيعية، خفيف وثابت لفترة طويلة، متوفر بخمسين درجة.", en: "A lightweight, buildable foundation with a natural matte finish and extreme long wear, in 50 shades." }
  },
  {
    id: "patrick-ta-major-sculpt-shape-shade-anywhere", brand: "patrick-ta", category: "face", badges: [], stock: "ready",
    images: 11, post: "DdRkB-KCH5O", added: "2026-09-14",
    shades: [{ name: "Spotlight (Cream)", color: "#EED6C9" }, { name: "Highlight (Light Peach)", color: "#E3BAA2" }, { name: "Beam (Golden Peach)", color: "#D1A085" }, { name: "Brighten (Deep Peach)", color: "#B26F55" }, { name: "Structure (Light Taupe)", color: "#B79284" }, { name: "Silhouette (Warm/Neutral Taupe)", color: "#9F7A71" }, { name: "Shape (Warm/Neutral Brown)", color: "#AE7C69" }, { name: "Toasted (Warm Brown)", color: "#87574F" }, { name: "Hollow (Neutral/Medium Brown)", color: "#6A4543" }, { name: "Smoked (Neutral Deep Brown)", color: "#483332" }],
    name: { ar: "Major Sculpt Shape & Shade Anywhere Artistry Stick", en: "Major Sculpt Shape & Shade Anywhere Artistry Stick" },
    desc: { ar: "ستيك كريمي متعدد الاستخدام من باتريك تا للكونتور والبرونزر، بيندمج بسهولة.", en: "A creamy multi-use stick to contour, bronze and add shade anywhere on the face, blending easily with fingers or a brush." }
  },
  {
    id: "patrick-ta-major-dimension-dream-date-eyeshadow", brand: "patrick-ta", category: "eyes", badges: [], stock: "ready",
    images: 10, post: "DdRhRXUiOkv", added: "2026-09-14",
    name: { ar: "Major Dimension Dream Date Eyeshadow Palette", en: "Major Dimension Dream Date Eyeshadow Palette" },
    desc: { ar: "باليت ايشادو من باتريك تا بدرجات نود أساسية للوك ناعم كل يوم.", en: "A talc-free eyeshadow palette of essential neutral shades curated by Patrick Ta for soft everyday eye looks." }
  },
  {
    id: "rhode-pocket-brush-double-ended-makeup-brush", brand: "rhode", category: "tools", badges: [], stock: "ready",
    price: 32, images: 6, post: "DdL-c0IiDrH", added: "2026-09-12",
    name: { ar: "Pocket Brush Double-Ended Makeup Brush", en: "Pocket Brush Double-Ended Makeup Brush" },
    desc: { ar: "فرشاة جيب بطرفين من رود للبلشر ومنتجات الشفايف، بتنحط بالشنطة بسهولة.", en: "rhode's double-ended pocket brush for blush and lip products, sized to carry in your bag." }
  },
  {
    id: "charlotte-tilbury-mini-unreal-blush-glow-trio", brand: "charlotte-tilbury", category: "cheeks", badges: ["set"], stock: "ready",
    images: 5, post: "DdL-NMHiLAo", added: "2026-09-12",
    name: { ar: "Mini Unreal Blush + Glow Trio", en: "Mini Unreal Blush + Glow Trio" },
    desc: { ar: "سيت ميني من شارلوت تيلبوري فيه هايلايتر وبلشرين Unreal بدرجات Berry Glow وRosy Glow.", en: "A ready-to-gift set featuring a mini Unreal Highlighter and two mini Unreal Blushes in Berry Glow and Rosy Glow." }
  },
  {
    id: "ysl-make-me-blush-natural-glow-cream-blush", brand: "ysl", category: "cheeks", badges: ["new"], stock: "ready",
    images: 9, post: "DdL92rNCEIP", added: "2026-09-12",
    shades: [{ name: "23 Hot Mauve", color: "#CB8980" }, { name: "37 Peachy Nude", color: "#C56357" }, { name: "44 Nude Lavalliere", color: "#C9717D" }, { name: "65 Strawberry Seduction", color: "#B23440" }, { name: "86 Raspberry Glaze", color: "#BC4E6E" }, { name: "90 Toffee Temptation", color: "#AF6856" }],
    name: { ar: "Make Me Blush Natural Glow Cream Blush", en: "Make Me Blush Natural Glow Cream Blush" },
    desc: { ar: "بلشر كريمي من YSL بيندمج مع البشرة وبيعطي لمعة طبيعية وثبات طويل.", en: "A creamy, long-wearing blush from YSL that melts into the skin for a natural glow." }
  },
  {
    id: "ysl-brewed-reflections-couture-face-palette", brand: "ysl", category: "face", badges: ["new"], stock: "ready",
    images: 2, post: "DdL9ugXiEnT", added: "2026-09-12",
    name: { ar: "Brewed Reflections Couture Face Palette", en: "Brewed Reflections Couture Face Palette" },
    desc: { ar: "باليت للوجه من YSL فيها برونزر وبلشر وهايلايتر للوك مشرق ومرتب.", en: "A YSL face palette with shades to bronze, blush and highlight for a polished, radiant look." }
  },
  {
    id: "owala-freesip-water-bottle-40-oz", brand: "owala", category: "home", badges: [], stock: "ready",
    price: 35, images: 4, post: "", added: "2026-09-11",
    name: { ar: "FreeSip Water Bottle 40 oz (Candy Coated)", en: "FreeSip Water Bottle 40 oz (Candy Coated)" },
    desc: { ar: "FreeSip Water Bottle (40 oz) الأصلية من Owala، بتحافظ على المشروب بارد لساعات. أصلية ١٠٠٪ وجايبينها من أمريكا.", en: "The original Owala FreeSip Water Bottle (40 oz), keeps drinks cold for hours. 100% authentic, brought from the US." }
  },
  {
    id: "kayali-yum-boujee-marshmallow-81-silk-souffle", brand: "kayali", category: "body", badges: [], stock: "ready",
    images: 10, post: "DdHp3JHCOOI", added: "2026-09-10",
    name: { ar: "Yum Boujee Marshmallow 81 Silk Soufflé Body Cream", en: "Yum Boujee Marshmallow 81 Silk Soufflé Body Cream" },
    desc: { ar: "كريم جسم كريمي من كيالي بالهيالورونيك اسيد بريحة Yum Boujee Marshmallow، مع Dream Elixir.", en: "A whipped body cream with hyaluronic acid in KAYALI's Yum Boujee Marshmallow scent, paired with KAYALI Dream Elixir." }
  },
  {
    id: "owala-freesip-water-bottle-24-32-oz", brand: "owala", category: "home", badges: [], stock: "ready",
    price: 30, images: 10, post: "", added: "2026-09-05",
    shades: [{ name: "Sugar High", color: "#9DCDB8" }, { name: "Pink/Purple", color: "#F7C6A5" }],
    shadesReady: ["Sugar High", "Pink/Purple"],
    name: { ar: "FreeSip Water Bottle 32 oz", en: "FreeSip Water Bottle 32 oz" },
    desc: { ar: "FreeSip Water Bottle (24 / 32 oz) الأصلية من Owala، بتحافظ على المشروب بارد لساعات. أصلية ١٠٠٪ وجايبينها من أمريكا.", en: "The original Owala FreeSip Water Bottle (24 / 32 oz), keeps drinks cold for hours. 100% authentic, brought from the US." }
  },
  {
    id: "charlotte-tilbury-airbrush-flawless-blush-blur", brand: "charlotte-tilbury", category: "cheeks", badges: ["new"], stock: "ready",
    images: 11, post: "DcwjR_6CJF1", added: "2026-09-01",
    shades: [{ name: "Ecstasty", color: "#ED9E8E" }, { name: "Loved Up", color: "#E97996" }, { name: "Naughty Talk", color: "#DE948B" }, { name: "Pillow Talk", color: "#E6AA97" }, { name: "Pillow Talk Dreams", color: "#894037" }, { name: "Pillow Talk Medium", color: "#E697A4" }, { name: "Summer Lovegasm", color: "#C76F5B" }],
    name: { ar: "Airbrush Flawless Blush Blur", en: "Airbrush Flawless Blush Blur" },
    desc: { ar: "بلشر جديد من شارلوت تيلبوري بتقنية Airtech، بيعطي لون ناعم كأنه فلتر لغاية ١٦ ساعة.", en: "A silky-smooth blush that’s powered by Airtech for a blurred filter effect that provides a veil of color for up to 16 hours." }
  },
  {
    id: "fable-mane-jaipur-rose-hair-body-mist", brand: "fable-mane", category: "fragrance", badges: [], stock: "ready",
    images: 9, post: "DcrcVsYiIOT", added: "2026-08-30",
    name: { ar: "Jaipur Rose Hair & Body Mist", en: "Jaipur Rose Hair & Body Mist" },
    desc: { ar: "مزيج من الزعفران المتبّل وجوزة الطيب الدافئة، لتمنحه إشراقة جذابة ومريحة مع أزهار رقيقة ولمسة خفيفة من البخور ، و القاعدك فتجمع بين العنبر الأسود العميق وخشب الصندل الكريمي الطابع العام: دافئ، شرقي، زهري، فاخر ومخمل.", en: "A hair and body mist that opens with spiced saffron and nutmeg, with velvety rose at the heart and black amber and sandalwood to finish." }
  },
  {
    id: "fable-mane-scalp-massager-comb", brand: "fable-mane", category: "hair", badges: [], stock: "ready",
    price: 20, images: 10, post: "DcrbyowCDfe", added: "2026-08-30",
    name: { ar: "Scalp Massager Comb", en: "Scalp Massager Comb" },
    desc: { ar: "لتنشيط الدورة الدمويه و تحفيز نمو الشعر و زيادة قوته و المساعده بفك التشابك من الشعر و اعطاءه ڤوليوم ،، و يزيل تراكمات المنتجات والقشور بلطف من فروة الرأس.", en: "A scalp massager comb that stimulates the scalp, helps detangle and gently lifts away product build-up." }
  },
  {
    id: "fable-mane-madurai-jasmine-hair-body-mist", brand: "fable-mane", category: "fragrance", badges: [], stock: "ready",
    images: 9, post: "DcrMb9mCGbk", added: "2026-08-30",
    name: { ar: "Madurai Jasmine Hair & Body Mist", en: "Madurai Jasmine Hair & Body Mist" },
    desc: { ar: "من احلى العطور اللي ممكن تستخدموها للشعر و الجسم،، مزيج مميز من زهرة الشامبا الحمراء و خشب الصندل و الارز و البرتقال ،،، ثابت لفتره طويلة لمسة خشبية ناعمة ودافئة.", en: "A hair and body mist with red champaca at the heart and creamy sandalwood and cedarwood to finish: a soft, lasting floral." }
  },
  {
    id: "loreal-true-match-hyaluron-tinted-balm", brand: "loreal", category: "cheeks", badges: [], stock: "ready",
    images: 3, post: "Dcnga-7CNoy", added: "2026-08-29",
    name: { ar: "True Match Hyaluron Tinted Balm", en: "True Match Hyaluron Tinted Balm" },
    desc: { ar: "بلشر و هايلايتر كريمي من لوريال بتركيبة مميزة خفيفة.", en: "A hydrating tinted balm that works as a buildable cream blush and highlighter for radiant skin. Lightweight and non-comedogenic." }
  },
  {
    id: "tarte-cc-color-correcting-tinted-serum", brand: "tarte", category: "face", badges: [], stock: "ready",
    images: 11, post: "DcmVa0pCAfC", added: "2026-08-28",
    shades: [{ name: "light", color: "#EDC4AE" }, { name: "medium", color: "#E2B193" }, { name: "tan", color: "#C98E6B" }, { name: "deep", color: "#9C6447" }, { name: "rich", color: "#7E4E36" }, { name: "espresso", color: "#5C3626" }],
    name: { ar: "CC Color-Correcting Tinted Serum", en: "CC Color-Correcting Tinted Serum" },
    desc: { ar: "سيروم ملوّن من تارت بيصحح لون البشرة، مش فاونديشن ولا تنت، بلمسة طبيعية.", en: "A CC color-correcting tinted serum that's not a foundation, it's not a skin tint, it’s a next-gen color-correcting tinted serum." }
  },
  {
    id: "charlotte-tilbury-airbrush-flawless-blur-loose", brand: "charlotte-tilbury", category: "face", badges: ["new"], stock: "ready",
    images: 5, post: "DcmVBqYCDaU", added: "2026-08-28",
    shades: [{ name: "Brightening Peach", color: "#FDE4D6" }, { name: "Brightening Pink", color: "#FDDBE2" }, { name: "Translucent Deep", color: "#C58F7B" }, { name: "Translucent Fair/Medium", color: "#FAF2E9" }, { name: "Translucent Medium/Tan", color: "#FDD2B7" }, { name: "Translucent Tan/Deep", color: "#D49069" }],
    name: { ar: "Airbrush Flawless Blur Loose Setting Powder", en: "Airbrush Flawless Blur Loose Setting Powder" },
    desc: { ar: "بودرة سائبة ناعمة من شارلوت تيلبوري، بتثبت المكياج وبتخفي المسام وبتمنع اللمعة.", en: "A finely milled loose setting powder that blurs, sets makeup and controls shine for a soft-focus finish." }
  },
  {
    id: "kiehls-ultra-facial-meltdown-recovery-cream", brand: "kiehls", category: "skincare", badges: [], stock: "ready",
    images: 8, post: "DcmUSbjou1f", added: "2026-08-28",
    name: { ar: "Ultra Facial Meltdown Recovery Cream", en: "Ultra Facial Meltdown Recovery Cream" },
    desc: { ar: "كريم جديد من كيلز لجميع انواع البشرة خاصة البشرة الحساسه لترطيبها و ترميمها و تقوية حاجز البشرة.", en: "A new Kiehl's cream for all skin types, especially sensitive skin, that moisturises, repairs and strengthens the skin barrier." }
  },
  {
    id: "rare-beauty-soft-pinch-lip-oil-stick", brand: "rare-beauty", category: "lips", badges: [], stock: "ready",
    images: 11, post: "DcbtYLViDM2", added: "2026-08-24",
    shades: [{ name: "Wish", color: "#F6A79B" }, { name: "Embrace", color: "#D8967D" }, { name: "Success", color: "#FA8E7A" }, { name: "Bloom", color: "#F485A8" }, { name: "Fortune", color: "#AC557C" }, { name: "Journey", color: "#9B6C69" }, { name: "Dream", color: "#DA9790" }, { name: "Muse", color: "#D88C80" }],
    name: { ar: "Soft Pinch Lip Oil Stick", en: "Soft Pinch Lip Oil Stick" },
    desc: { ar: "3 في 1 ، يمنحك إحساس الزيت، ولمعان الغلوس، ولونًا جريئًا قابلًا للبناء والتكثيف، تدوم حتى 12 ساعة منتج يجمع بين زيت الشفاه + الغلوس + لون الروج.", en: "A juicy three-in-one hybrid that treats like an oil, shines like a gloss, and delivers bold, buildable color that’s comfortable to wear for up to 12 hours." }
  },
  {
    id: "too-faced-born-this-way-brighten-color", brand: "too-faced", category: "face", badges: ["new"], stock: "ready",
    images: 9, post: "DcExlPliPhp", added: "2026-08-15",
    shades: [{ name: "Cool Peach", color: "#FCB2A1" }, { name: "Honeycomb", color: "#FBB07A" }, { name: "Pink", color: "#FFCDBF" }, { name: "Sunset", color: "#DC8F64" }, { name: "Sweet Chai", color: "#E3977C" }, { name: "Warm Peach", color: "#FFD0A5" }],
    name: { ar: "Born This Way Brighten & Color Correcting Concealer", en: "Born This Way Brighten & Color Correcting Concealer" },
    desc: { ar: "كونسيلر جديد من توفيسد بتغطية عالية، بيفتّح وبيصحح الهالات وتفاوت اللون.", en: "A brightening, colour-correcting concealer with super coverage for dark circles and discolouration." }
  },
  {
    id: "calvin-klein-mens-3-piece-wallet-set", brand: "calvin-klein", category: "men", badges: ["set"], stock: "ready",
    price: 65, images: 7, post: "", added: "2026-08-09",
    name: { ar: "Men's 3-Piece Wallet, Card Holder & Bottle Opener Gift Set", en: "Men's 3-Piece Wallet, Card Holder & Bottle Opener Gift Set" },
    desc: { ar: "هدية رجالية أصلية من Calvin Klein بعلبتها الأصلية، بتزبط كهدية للعيد أو المناسبات.", en: "An authentic Calvin Klein men's piece in its original gift box — an easy gift for Eid or any occasion." }
  },
  {
    id: "anua-collagen-retinol-gua-sha-firming-cream", brand: "anua", category: "skincare", badges: [], stock: "preorder",
    price: 35, images: 11, post: "DbTdz0DiHQ9", added: "2026-07-27",
    name: { ar: "Collagen + Retinol Gua Sha Firming Cream", en: "Collagen + Retinol Gua Sha Firming Cream" },
    desc: { ar: "بشرة مشدودة وفك محدد! كريم Anua بالكولاجين والرينينول مع رأس جواشا (Gua Sha) مدمج للمساج! بيساعد على شد البشرة والرقبة، تحسين المرونة، وتقليل الخطوط والتورم لإطلالة مشدودة وأكثر تحديداً.", en: "A firming cream with collagen and retinol and a built-in gua sha to sculpt and lift the jawline, smooth fine lines and depuff." }
  },
  {
    id: "sol-de-janeiro-brazilian-joia-milky-leave-in", brand: "sol-de-janeiro", category: "hair", badges: [], stock: "preorder",
    price: 35, images: 11, post: "DbTc7j9iDFL", added: "2026-07-27",
    name: { ar: "Brazilian Joia Milky Leave-In Conditioner", en: "Brazilian Joia Milky Leave-In Conditioner" },
    desc: { ar: "شعر ناعم، بدون نفشة، ورائحة بتجنن! بخاخ Sol de Janeiro المرطب بيفك التشابك، بيحمي من الحرارة، وبيتحكم بالنفشة برائحة الكراميل والفستق الشهيرة.", en: "A milky leave-in conditioner that hydrates, detangles and tames frizz while protecting from heat, in the Cheirosa '62 scent." }
  },
  {
    id: "panoxyl-clarifying-exfoliant-2-salicylic-acid", brand: "panoxyl", category: "skincare", badges: [], stock: "preorder",
    price: 20, images: 4, post: "DbTagJiCOfn", added: "2026-07-27",
    name: { ar: "Clarifying Exfoliant 2% Salicylic Acid", en: "Clarifying Exfoliant 2% Salicylic Acid" },
    desc: { ar: "بشرتك أصفى ومسام أصغر ،، بشرتك صحية و فيها لمعة طبيعيه! مقشر PanOxyl بتركيز 2% حمض الساليسيليك بينظف المسام من العمق، بيعالج الحبوب والرؤوس السوداء، وبيهدّي البشرة بدون احمرار.", en: "A 2% salicylic acid exfoliant that unclogs pores, clears breakouts and smooths skin texture without irritation." }
  },
  {
    id: "huda-beauty-liquid-matte-mousse-soft-blur-cream", brand: "huda-beauty", category: "lips", badges: [], stock: "preorder",
    images: 11, post: "Da8r_93iOYv", added: "2026-07-18",
    shades: [{ name: "Baby Pink", color: "#E69692" }, { name: "Honey Nude", color: "#DB8471" }, { name: "Rosy Nude", color: "#CB7371" }, { name: "Mocha Mauve", color: "#AB6B5F" }, { name: "Warm Brown", color: "#A86254" }, { name: "Berry Brown", color: "#8F4D4E" }, { name: "Bombshell Pinky Brown", color: "#B66A62" }, { name: "Rich Brown", color: "#704A40" }],
    name: { ar: "Liquid Matte Mousse Soft Blur Cream Lipstick", en: "Liquid Matte Mousse Soft Blur Cream Lipstick" },
    desc: { ar: "لب ستيك بتركيبة موس كريمية خفيفة تمنح لونًا غنيًا بلمسة مطفية ناعمة. ينساب بسهولة على الشفاه ويمنح مظهرًا مخمليًا مع إحساس مريح دون أن يسبب الجفاف. يتميز بثبات جيد وقوام قابل للبناء للحصول على لون طبيعي أو أكثر كثافة حسب الرغب.", en: "A light mousse lipstick with rich colour and a soft matte, velvety finish that stays comfortable without drying the lips." }
  },
  {
    id: "vagisil-odor-block-dry-wash-spray", brand: "vagisil", category: "body", badges: [], stock: "ready",
    price: 12, images: 4, post: "Da8rnfviJiD", added: "2026-07-18",
    name: { ar: "Odor Block Dry Wash Spray", en: "Odor Block Dry Wash Spray" },
    desc: { ar: "غسول جاف على شكل بخاخ يمنح إحساسًا بالنظافة والانتعاش دون الحاجة إلى الماء. يساعد على تقليل الروائح غير المرغوب فيها قبل ظهورها، ويوفر حماية من الروائح حتى 24 ساعة. يتميز بأنه لا يترك آثارًا بيضاء، وخالٍ من الكحول والألوان والبارابين المضاف، كما أنه مناسب للبشرة الحساسة ومختبر من قبل أطباء النساء.", en: "A waterless dry-wash spray that leaves a clean, fresh feeling and helps block odour for up to 24 hours. Alcohol-free and gentle on sensitive skin." }
  },
  {
    id: "ordinary-glycolic-acid-7-exfoliating-toner", brand: "the-ordinary", category: "skincare", badges: [], stock: "ready",
    price: 22, images: 7, post: "Dapxj7NiGmx", added: "2026-07-11",
    name: { ar: "Glycolic Acid 7% Exfoliating Toner", en: "Glycolic Acid 7% Exfoliating Toner" },
    desc: { ar: "تونر الجلايكوليك أسيد 7% من ذا اورديناري، بقشر خلايا الجلد الميتة بلطف، وبيساعد ينعّم ملمس البشرة ويخليها أوحد وأنضر مع الاستخدام المستمر. إذا بدك بشرة مشرقة وناعمة بمظهر صحي، رح يصير من المنتجات الأساسية عندك.", en: "A daily exfoliating toner with 7% glycolic acid that removes dead skin cells for a smoother, more even texture." }
  },
  {
    id: "loccitane-almond-supple-skin-oil", brand: "loccitane", category: "body", badges: [], stock: "preorder",
    images: 11, post: "Dan2gunCKL2", added: "2026-07-10",
    name: { ar: "Almond Supple Skin Oil", en: "Almond Supple Skin Oil" },
    desc: { ar: "زيت L’Occitane Soothing and Firming Almond Supple Skin Oil . بتركيبته الفاخرة الغنية بـ 50% زيت لوز، برطب البشرة بعمق وبيخليها أنعم وأملس مع كل استخدام. وكمان بيساعد يشد مظهر البشرة ويخفف من ظهور علامات التمدد الجديدة والقديمة.", en: "A luxurious, softening body oil with 50 percent almond oil that visibly firms skin and improves the appearance of new and old stretch marks." }
  },
  {
    id: "coach-beaded-shoulder-bag", brand: "on-34th", category: "bags", badges: [], stock: "preorder",
    images: 7, post: "", added: "2026-07-10",
    name: { ar: "Hand Beaded Shoulder Bag (Umbrella)", en: "Hand Beaded Shoulder Bag (Umbrella)" },
    desc: { ar: "شنتة كتف ناعمة وعملية للطلعات اليومية، أصلية من Coach وجايبينها من أمريكا مع التاغ.", en: "A soft, practical shoulder bag for everyday outings. Authentic Coach, brought from the US with tags." }
  },
  {
    id: "rhode-highlight-milk-multipurpose-luminizer", brand: "rhode", category: "face", badges: [], stock: "preorder",
    images: 9, post: "DaYe3HKiOzI", added: "2026-07-04",
    shades: [{ name: "04", color: "#795F49" }, { name: "03", color: "#A7836B" }, { name: "02", color: "#BA967F" }, { name: "01", color: "#B79BA0" }],
    name: { ar: "Highlight Milk Multipurpose Luminizer", en: "Highlight Milk Multipurpose Luminizer" },
    desc: { ar: "هايلايتر rhode Highlight Milk Multipurpose Luminizer بيعطي البشرة لمعة ناعمة وطبيعية كأنها طالعة من داخل البشرة. تركيبته الخفيفة مستوحاة من تركيبة Glazing Milk الشهيرة من Rhode، فبترطب وتعطي إشراقة حلوة بنفس الوقت. بتقدري تستخدميه لحاله على البشرة أو فوق المكياج ليضيف لمسة غلوي تدوم وتخلي اللوك منعش ومضيء بدون ما يبين مبالغ فيه.", en: "A hybrid luminizer that enhances bare skin and makeup with a shimmery, naturally radiant finish, made with rhode’s signature Glazing Milk formula." }
  },
  {
    id: "refy-gloss-highlighter", brand: "refy", category: "face", badges: [], stock: "preorder",
    images: 9, post: "DaVoemTiPO8", added: "2026-07-03",
    name: { ar: "Gloss Highlighter", en: "Gloss Highlighter" },
    desc: { ar: "هايلايتر REFY Gloss Highlighter بيعطيك لمعة زجاجية (glass skin) بطريقة طبيعية ومن دون أي إحساس لزج. تركيبته الخفيفة بتنحط فوق المكياج لتعطي إشراقة فورية، أو قبل المكياج كبرايمر يخلي البشرة تلمع من تحت الفاونديشن.", en: "A nonstick universal formula that can be used on top of makeup or as a primer base, giving you the perfect glass-like glow." }
  },
  {
    id: "ysl-skin-affair-soft-glow-cushion-foundation", brand: "ysl", category: "face", badges: [], stock: "preorder",
    images: 11, post: "DZ9nWK4CDvG", added: "2026-06-24",
    shades: [{ name: "DC5", color: "#A67349" }, { name: "DC8", color: "#8B5E44" }, { name: "DC10", color: "#6E4A35" }, { name: "DC11", color: "#7B5643" }, { name: "DC12", color: "#593D32" }, { name: "DN2", color: "#A0744F" }, { name: "DN8", color: "#8E674B" }, { name: "DW5.5", color: "#B58359" }, { name: "DW6.5", color: "#996644" }, { name: "DW8", color: "#895933" }, { name: "LC1", color: "#F6CEB2" }, { name: "LC1.5", color: "#F4C99F" }, { name: "LC2.5", color: "#ECC7AE" }, { name: "LC7", color: "#EBC09C" }, { name: "LN1", color: "#F3CAA1" }, { name: "LN4", color: "#F2C395" }, { name: "LN5", color: "#ECC6A0" }, { name: "LN10", color: "#E4C198" }, { name: "LW3", color: "#E6BE95" }, { name: "LW10", color: "#E1BF92" }, { name: "MC1.5", color: "#D5A37B" }, { name: "MC3", color: "#DCA987" }, { name: "MC6", color: "#D5A379" }, { name: "MC10", color: "#CF9970" }, { name: "MN7", color: "#D2A27A" }, { name: "MN7.5", color: "#D8A47D" }, { name: "MN11", color: "#C4905B" }, { name: "MW1", color: "#D6A37A" }, { name: "MW4", color: "#D3AE84" }, { name: "MW7.5", color: "#D7A780" }, { name: "MW8.5", color: "#D99E6A" }],
    name: { ar: "Skin Affair Soft Glow Cushion Foundation", en: "Skin Affair Soft Glow Cushion Foundation" },
    desc: { ar: "فاونديشن Yves Saint Laurent Skin Affair Soft Glow Cushion Foundation، بقوام خفيف ومريح على البشرة، بيعطي تغطية متوسطة قابلة للبناء مع لمعة ناعمة وطبيعية بتدوم طول اليوم. بيندمج بسهولة على الوجه وبيعطي مظهر موحّد ومنعش بدون ما يحسسك بثقل أو تكتّل، ليخلي بشرتك طالعة بإطلالة ناعمة ومشرقة بكل وقت.", en: "A lightweight, medium-coverage cushion foundation for a seamless, all-day, soft glow." }
  },
  {
    id: "tarte-go-faux-freckle-stamp", brand: "tarte", category: "face", badges: [], stock: "preorder",
    images: 11, post: "DZxxBpyiAM8", added: "2026-06-19",
    shades: [{ name: "starstruck gold", color: "#E9D2C1" }, { name: "starstruck blue", color: "#E9D3C1" }, { name: "starstruck green", color: "#E9D3C0" }, { name: "starstruck red", color: "#E8D3C0" }, { name: "starstruck orange", color: "#E9D3C0" }, { name: "starstruck silver", color: "#E9D3C1" }, { name: "starstruck lavender", color: "#E8D3C1" }],
    name: { ar: "Go With the Faux Freckle Stamp", en: "Go With the Faux Freckle Stamp" },
    desc: { ar: "Tarte Go With The Faux Freckle Stamp بختمة النمش المميزة اللي بتعطيك نمش طبيعي وناعم خلال ثواني. بفضل الأداة المبتكرة ذات الرؤوس المتعددة، كل اللي عليكِ تعملي ضغطة خفيفة لتحصلي على نمش موزع بشكل طبيعي وكأنه حقيقي. مثالي لإضافة لمسة حيوية ومظهر صيفي لطيف للمكياج بدون أي تعقيد.", en: "A unique pronged applicator for instant, natural-looking faux freckles with a simple press." }
  },
  {
    id: "inkey-list-tranexamic-acid-hyperpigmentation", brand: "inkey-list", category: "skincare", badges: [], stock: "preorder",
    price: 27, images: 3, post: "DZxwhFSCOwR", added: "2026-06-19",
    name: { ar: "Tranexamic Acid Hyperpigmentation Treatment", en: "Tranexamic Acid Hyperpigmentation Treatment" },
    desc: { ar: "The INKEY List Tranexamic Acid Hyperpigmentation Treatment هو علاج ليلي مصمم ليستهدف التصبغات والبقع الداكنة وآثار الحبوب، ويساعد على توحيد لون البشرة ومنحها مظهراً أكثر إشراقاً ونضارة. مع الاستخدام المنتظم، بيساعد على تحسين مظهر تفاوت لون البشرة والتقليل من وضوح البقع الغامقة، ليخلي البشرة تبدو أنعم وأكثر تجانساً وإشراقاً.", en: "A night treatment that targets hyperpigmentation, uneven patches and dark spots, for a brighter, more even-looking skin tone." }
  },
  {
    id: "zeylamum-creatine-chews-women", brand: "zeylamum", category: "wellness", badges: [], stock: "preorder",
    images: 4, post: "DZhYonhCCOE", added: "2026-06-13",
    name: { ar: "Creatine Chews for Women", en: "Creatine Chews for Women" },
    desc: { ar: "كرياتين Zeylamum للنساء, تركيبة عملية ولذيذة بتجمع بين 3 غرام كرياتين مع الكولاجين المتحلل وBCAA لدعم الأداء الرياضي والتعافي بعد التمارين. بيساعد على زيادة القوة والطاقة ودعم بناء العضلات بشكل أنحف وأكثر تحديداً، بالإضافة إلى دعم أهدافك الرياضية خلال التمرين. كمان يتميز بأنه نباتي وخالي من السكر، وبيعتبر بديل سهل ومريح عن مسحوق الكرياتين، عشان تاخديه بأي وقت وبكل سهولة.", en: "Chewable creatine for women with 3 g of creatine per serving plus collagen and BCAAs, to support strength, performance and recovery. Vegan and sugar-free." }
  },
  {
    id: "medicube-kojic-acid-turmeric-deodorant-vanilla", brand: "medicube", category: "body", badges: [], stock: "preorder",
    images: 13, post: "DZhXGybiHL4", added: "2026-06-13",
    name: { ar: "Kojic Acid & Turmeric Deodorant – Vanilla & Pistachio", en: "Kojic Acid & Turmeric Deodorant – Vanilla & Pistachio" },
    desc: { ar: "ديودرنت Medicube Kojic Acid & Turmeric، بجمع بين الحماية والعناية. تركيبته بالكوجيك أسيد والكركم بتساعد على تحسين مظهر التصبغات وتوحيد لون منطقة تحت الإبط مع الاستخدام المستمر، وخالي من الألمنيوم ولطيف على البشرة. أما ريحته المميزة بالفانيلا والفستق فبتعطيك إحساس بالانتعاش والنظافة طول اليوم، مع حماية فعالة من الروائح طول اليوم.", en: "An aluminium-free deodorant stick with kojic acid and turmeric that helps brighten the underarm, with a vanilla and pistachio scent and all-day odour protection." }
  },
  {
    id: "eucerin-baby-body-lotion", brand: "eucerin", category: "body", badges: [], stock: "preorder",
    images: 4, post: "DZSfULdCHr5", added: "2026-06-07",
    name: { ar: "Baby Body Lotion", en: "Baby Body Lotion" },
    desc: { ar: "Eucerin Baby Body Lotion , مرطب لطيف ومثالي للعناية اليومية ببشرة البيبي الحساسة. تركيبته الخالية من العطور والهيبوالرجينيك بتوفر ترطيب طويل الأمد مع Pro-Vitamin B5 وزبدة الشيا اللي بساعدوا على تغذية البشرة والحفاظ على نعومتها وراحتها. خفيف وسريع الامتصاص، وبيترك بشرة البيبي ناعمة ومرطبة بدون أي إحساس دهني، ليمنحها عناية لطيفة وفعّالة كل يوم.", en: "A fragrance-free, hypoallergenic baby lotion with pro-vitamin B5 and shea butter that keeps delicate skin soft and moisturised." }
  },
  {
    id: "inkey-list-hydro-surge-dewy-face-mist", brand: "inkey-list", category: "skincare", badges: [], stock: "preorder",
    images: 11, post: "DZSelqqiCYU", added: "2026-06-07",
    name: { ar: "Hydro-Surge Dewy Face Mist", en: "Hydro-Surge Dewy Face Mist" },
    desc: { ar: "The INKEY List Hydro-Surge Dewy Face Mist, بخة خفيفة بتعطي البشرة ترطيب فوري وبتحبس الرطوبة لغاية 12 ساعة، وبتترك الوجه بمظهر ندي وصحي بدون أي إحساس دهني. الأحلى إنه ما بخرب المكياج ولا واقي الشمس، فبتقدري تستخدميه بأي وقت خلال اليوم لتحافظي على بشرتك مرتاحة ومنتعشة.", en: "A soothing face mist that hydrates immediately and locks in moisture for up to 12 hours, leaving skin dewy—all without disrupting makeup or SPF." }
  },
  {
    id: "panoxyl-acne-banishing-body-spray", brand: "panoxyl", category: "body", badges: [], stock: "ready",
    price: 24, images: 4, post: "DZJ9op3iMrE", added: "2026-06-04",
    name: { ar: "Acne Banishing Body Spray", en: "Acne Banishing Body Spray" },
    desc: { ar: "بخاخ PanOxyl Acne Banishing Body, بتركيبته اللي فيها 2% ساليسيليك أسيد بيساعد على تنظيف المسام وتقليل الحبوب، ومع النياسيناميد وفيتامين C بيساعد على توحيد لون البشرة وتحسين مظهر آثار الحبوب. كمان يحتوي على الألوفيرا لتهدئة البشرة، ورأس البخاخ 360 درجة بوصل بسهولة لكل المناطق.", en: "A body spray with 2% salicylic acid, niacinamide, vitamin C, witch hazel and aloe that helps clear breakouts. The 360° nozzle reaches the back easily." }
  },
  {
    id: "too-faced-sun-bunny-luminous-blushing-bronzer", brand: "too-faced", category: "face", badges: [], stock: "preorder",
    images: 11, post: "DZAol4niKim", added: "2026-05-31",
    shades: [{ name: "Fuchsia Bunny", color: "#C2484F" }, { name: "Strawberry Bunny", color: "#ED8D7E" }, { name: "Sun Bunny", color: "#F1AF75" }, { name: "Sunset Bunny", color: "#CE6243" }],
    name: { ar: "Sun Bunny Luminous Blushing Bronzer", en: "Sun Bunny Luminous Blushing Bronzer" },
    desc: { ar: "برونزر Too Faced Sun Bunny رح يعطي بشرتك لوك دافي ومشرق بخطوة وحدة. تركيبته المميزة بدرجتين بتجمع بين البرونزر والبلاشر والهايلايتر بنفس العلبة، عشان تحصلي على لون صحي ولمعة ناعمة وطبيعية بسهولة. وبيعطي فينيش جلو جميل يكمّل أي ميك أب.", en: "Glowing dual-shaded blushing bronzer that delivers bronzer, blush, and highlighter all in one compact." }
  },
  {
    id: "crest-3dwhite-teeth-whitening-pen", brand: "crest", category: "wellness", badges: [], stock: "preorder",
    images: 7, post: "DYkGkm_CA9V", added: "2026-05-20",
    name: { ar: "3DWhite Teeth Whitening Pen", en: "3DWhite Teeth Whitening Pen" },
    desc: { ar: "قلم تبييض الأسنان من Crest عملي وسهل الاستخدام، بخليك تبيّضي أسنانك بأي وقت وأي مكان، بيساعد يخفف التصبغات والبقع السطحية ليعطي ابتسامتك لون أفتح ولمعة أحلى، وحجمه صغير بتقدري تاخذيه معك بالشنطة أو السفر. القلم الواحد بكفي لحد ٧٥ استخدام، يعني حل سريع ومريح لابتسامة أنظف وأبيض.", en: "A teeth-whitening pen that erases surface stains on the go, with up to 75 uses per pen." }
  },
  {
    id: "huda-beauty-easy-bake-intense-eau-de-parfum", brand: "huda-beauty", category: "fragrance", badges: [], stock: "preorder",
    images: 11, post: "DYfBUkfiLdd", added: "2026-05-18",
    name: { ar: "Easy Bake Intense Eau de Parfum", en: "Easy Bake Intense Eau de Parfum" },
    desc: { ar: "عطر Easy Bake من هدى بيوتي بنفحات الكرز البري والزهور البيضاء والقرفة والكراميل.", en: "An intense eau de parfum with notes of wild cherry, white flower, cinnamon bark and caramel milk." }
  },
  {
    id: "nutricost-omega-3-fish-oil-2500-mg", brand: "nutricost", category: "wellness", badges: [], stock: "preorder",
    images: 7, post: "DYXAkY1iLTs", added: "2026-05-15",
    name: { ar: "Omega 3 Fish Oil 2500 mg", en: "Omega 3 Fish Oil 2500 mg" },
    desc: { ar: "أوميغا ٣ زيت سمك من نيوتريكوست بتركيز ٢٥٠٠ ملغ، ١٢٠ كبسولة، خالي من الجلوتين.", en: "Omega-3 fish oil, 2500 mg per serving (1200 mg EPA, 850 mg DHA), 120 softgels. Non-GMO and gluten-free." }
  },
  {
    id: "guess-quilted-wallet-burgundy", brand: "guess", category: "wallets", badges: [], stock: "preorder",
    price: 35, images: 5, post: "", added: "2026-05-12",
    name: { ar: "Quilted Wallet (Burgundy)", en: "Quilted Wallet (Burgundy)" },
    desc: { ar: "محفظة أصلية من Guess، حجمها عملي وفيها مكان للكروت والمصاري. جايبينها من أمريكا مع التاغ.", en: "An authentic Guess wallet with room for cards and cash. Brought from the US with tags." }
  },
  {
    id: "guess-pebbled-wallet-black", brand: "guess", category: "wallets", badges: [], stock: "preorder",
    price: 40, images: 3, post: "", added: "2026-05-12",
    name: { ar: "Chiarra French Wallet (Black)", en: "Chiarra French Wallet (Black)" },
    desc: { ar: "محفظة أصلية من Guess، حجمها عملي وفيها مكان للكروت والمصاري. جايبينها من أمريكا مع التاغ.", en: "An authentic Guess wallet with room for cards and cash. Brought from the US with tags." }
  },
  {
    id: "guess-lucci-small-top-zip-tote-grey", brand: "guess", category: "bags", badges: [], stock: "preorder",
    price: 75, images: 6, post: "", added: "2026-05-12",
    name: { ar: "Lucci Small Top Zip Tote (Grey)", en: "Lucci Small Top Zip Tote (Grey)" },
    desc: { ar: "شنتة توت واسعة بتوسع كل أغراضك، أصلية من Guess وجايبينها من أمريكا مع التاغ.", en: "A roomy tote that fits all your everyday essentials. Authentic Guess, brought from the US with tags." }
  },
  {
    id: "guess-lucci-small-top-zip-tote-black", brand: "guess", category: "bags", badges: [], stock: "preorder",
    price: 75, images: 6, post: "", added: "2026-05-12",
    name: { ar: "Lucci Small Top Zip Tote (Black)", en: "Lucci Small Top Zip Tote (Black)" },
    desc: { ar: "شنتة توت واسعة بتوسع كل أغراضك، أصلية من Guess وجايبينها من أمريكا مع التاغ.", en: "A roomy tote that fits all your everyday essentials. Authentic Guess, brought from the US with tags." }
  },
  {
    id: "dkny-paula-commuter-small-tote-light-taupe", brand: "dkny", category: "bags", badges: [], stock: "preorder",
    price: 100, images: 6, post: "", added: "2026-05-12",
    name: { ar: "Paula Commuter Small Tote (Light Taupe)", en: "Paula Commuter Small Tote (Light Taupe)" },
    desc: { ar: "شنتة توت واسعة بتوسع كل أغراضك، أصلية من DKNY وجايبينها من أمريكا مع التاغ.", en: "A roomy tote that fits all your everyday essentials. Authentic DKNY, brought from the US with tags." }
  },
  {
    id: "dkny-paula-large-tote-brown", brand: "dkny", category: "bags", badges: [], stock: "preorder",
    price: 120, images: 7, post: "", added: "2026-05-12",
    name: { ar: "Paula Medium Commuter Tote (Chocolate)", en: "Paula Medium Commuter Tote (Chocolate)" },
    desc: { ar: "شنتة توت واسعة بتوسع كل أغراضك، أصلية من DKNY وجايبينها من أمريكا مع التاغ.", en: "A roomy tote that fits all your everyday essentials. Authentic DKNY, brought from the US with tags." }
  },
  {
    id: "nutrafol-womens-hair-serum", brand: "nutrafol", category: "hair", badges: [], stock: "ready",
    images: 4, post: "DYNM_34CM7L", added: "2026-05-11",
    name: { ar: "Women's Hair Serum", en: "Women's Hair Serum" },
    desc: { ar: "سيروم الشعر من Nutrafol رح يعطي شعرك عناية خفيفة من غير ما يترك أي إحساس دهني. تركيبته نباتية، سريعة الامتصاص وبتساعد الشعر يبين أكثف وأقوى مع الاستخدام، وكمان بيعطي لمعة وحيوية بتخلي الشعر شكله صحي ومرتب طول اليوم.", en: "A lightweight, fast-absorbing vegan hair serum that supports visibly thicker, stronger hair." }
  },
  {
    id: "tommy-hilfiger-espadrille-flats-cream", brand: "tommy-hilfiger", category: "shoes", badges: [], stock: "preorder",
    images: 1, post: "", added: "2026-05-09",
    name: { ar: "Espadrille Flats (Cream)", en: "Espadrille Flats (Cream)" },
    desc: { ar: "حذاء إسبادريل مريح وأنيق من Tommy Hilfiger، بيزبط مع اللبس الكاجوال والصيفي. أصلي وجايبينه من أمريكا.", en: "Comfortable, elegant Tommy Hilfiger espadrille flats for casual and summer outfits. Authentic, brought from the US." }
  },
  {
    id: "anne-klein-crossbody-bag-gift-set", brand: "anne-klein", category: "bags", badges: ["set"], stock: "ready",
    price: 60, wasPrice: 75, images: 10, post: "", added: "2026-05-07",
    shades: [{ name: "Black", color: "#1E1E1E" }, { name: "Beige", color: "#C8B49F" }],
    shadesReady: ["Black", "Beige"],
    name: { ar: "Crossbody Bag Gift Set", en: "Crossbody Bag Gift Set" },
    desc: { ar: "شنتة كروس عملية بتنلبس كروس أو على الكتف، أصلية من Anne Klein وجايبينها من أمريكا مع التاغ.", en: "A practical crossbody you can wear across the body or on the shoulder. Authentic Anne Klein, brought from the US with tags." }
  },
  {
    id: "ouai-mini-hair-body-mist-set", brand: "ouai", category: "fragrance", badges: ["set"], stock: "preorder",
    images: 11, post: "DX_cTPWiOMy", added: "2026-05-06",
    name: { ar: "Mini Hair & Body Mist Set", en: "Mini Hair & Body Mist Set" },
    desc: { ar: "مجموعة OUAI Mini Hair & Body Mist، أربع روائح مستوحاة من أماكن خرافية زي St. Barts وIbiza وSantorini وMelrose، كل وحدة فيهم تعطيك فايب مختلف ومنعش. حجمهم ميني وسهل ينحط بالشنطة.", en: "Four mini hair and body mists in OUAI's St. Barts, Ibiza, Santorini and Melrose scents." }
  },
  {
    id: "guess-quilted-wallet-in-gift-box-black", brand: "guess", category: "wallets", badges: [], stock: "preorder",
    price: 35, images: 2, post: "", added: "2026-05-06",
    name: { ar: "Quilted Wallet in Gift Box (Black)", en: "Quilted Wallet in Gift Box (Black)" },
    desc: { ar: "محفظة أصلية من Guess، حجمها عملي وفيها مكان للكروت والمصاري. جايبينها من أمريكا مع التاغ.", en: "An authentic Guess wallet with room for cards and cash. Brought from the US with tags." }
  },
  {
    id: "michael-kors-tote-bag-luggage", brand: "michael-kors", category: "bags", badges: [], stock: "ready",
    price: 95, wasPrice: 110, images: 6, post: "", added: "2026-05-06",
    name: { ar: "Marilyn Medium Saffiano Leather Tote Bag (Luggage)", en: "Marilyn Medium Saffiano Leather Tote Bag (Luggage)" },
    desc: { ar: "شنتة توت واسعة بتوسع كل أغراضك، أصلية من Michael Kors وجايبينها من أمريكا مع التاغ.", en: "A roomy tote that fits all your everyday essentials. Authentic Michael Kors, brought from the US with tags." }
  },
  {
    id: "guess-g-hardware-tote-bag-black", brand: "guess", category: "bags", badges: [], stock: "preorder",
    price: 80, images: 5, post: "", added: "2026-05-06",
    name: { ar: "G Hardware Tote Bag (Black)", en: "G Hardware Tote Bag (Black)" },
    desc: { ar: "شنتة توت واسعة بتوسع كل أغراضك، أصلية من Guess وجايبينها من أمريكا مع التاغ.", en: "A roomy tote that fits all your everyday essentials. Authentic Guess, brought from the US with tags." }
  },
  {
    id: "guess-g-hardware-tote-bag-cognac", brand: "guess", category: "bags", badges: [], stock: "ready",
    price: 65, wasPrice: 85, images: 5, post: "", added: "2026-05-06",
    name: { ar: "G Hardware Tote Bag (Cognac)", en: "G Hardware Tote Bag (Cognac)" },
    desc: { ar: "شنتة توت واسعة بتوسع كل أغراضك، أصلية من Guess وجايبينها من أمريكا مع التاغ.", en: "A roomy tote that fits all your everyday essentials. Authentic Guess, brought from the US with tags." }
  },
  {
    id: "michael-kors-passport-wallet-signature-brown", brand: "michael-kors", category: "wallets", badges: [], stock: "preorder",
    images: 4, post: "", added: "2026-05-05",
    name: { ar: "Empire Medium Signature Logo Passport Wallet (Brown)", en: "Empire Medium Signature Logo Passport Wallet (Brown)" },
    desc: { ar: "محفظة أصلية من Michael Kors، حجمها عملي وفيها مكان للكروت والمصاري. جايبينها من أمريكا مع التاغ.", en: "An authentic Michael Kors wallet with room for cards and cash. Brought from the US with tags." }
  },
  {
    id: "karma-organic-halal-breathable-nail-polish", brand: "karma-organic", category: "body", badges: [], stock: "preorder",
    images: 4, post: "DX7BWAZiChe", added: "2026-05-04",
    name: { ar: "Halal Breathable Nail Polish", en: "Halal Breathable Nail Polish" },
    desc: { ar: "مناكير حلال بيسمح بمرور الهواء والماء، نباتي وما بيتجرب على الحيوانات.", en: "A breathable, halal-certified nail polish that is vegan and cruelty-free." }
  },
  {
    id: "dior-backstage-airflash-mist-setting-spray", brand: "dior", category: "face", badges: [], stock: "preorder",
    images: 4, post: "DX7AjgJiCkI", added: "2026-05-04",
    name: { ar: "Backstage Airflash Mist Setting Spray", en: "Backstage Airflash Mist Setting Spray" },
    desc: { ar: "سبراي تثبيت المكياج من DIOR Backstage Airflash Mist Makeup Setting Spray هو السر لميكاب ثابت ومنعش طول اليوم، بيعطيكي فينيش طبيعي وناعم، وبرطب البشرة لحد 24 ساعة بدون ما يحسسِك بثقل ، كمان مقاوم للماء، فمناسب لأي طلعة طويلة أو مناسبات… بخة وحدة وميكابك بيضل flawless من الصبح لليل.", en: "A multiuse, natural-finish setting spray for fresh makeup and up to 24-hour hydration with a smoothing effect—it’s also waterproof and smudgeproof." }
  },
  {
    id: "rhode-peptide-eye-prep-depuffing-eye-patches", brand: "rhode", category: "skincare", badges: ["limited"], stock: "preorder",
    images: 11, post: "DX6_AMUCJ2X", added: "2026-05-04",
    name: { ar: "Peptide Eye Prep Depuffing Eye Patches", en: "Peptide Eye Prep Depuffing Eye Patches" },
    desc: { ar: "rhode Limited Edition Peptide Eye Prep Depuffing Eye Patches بتيجي بتركيبة هيدروجل باردة بتنعش تحت العين فورًا، بتخفف الانتفاخ وبتعطي إضاءة حلوة ونضارة من أول استخدام، مناسبة قبل المكياج أو لحالها.", en: "A limited-edition style of cooling hydrogel eye patches that visibly depuff and brighten under the eyes." }
  },
  {
    id: "calvin-klein-signature-satchel-bag", brand: "calvin-klein", category: "bags", badges: [], stock: "preorder",
    price: 85, images: 6, post: "", added: "2026-05-04",
    name: { ar: "Signature Satchel Bag", en: "Signature Satchel Bag" },
    desc: { ar: "شنتة يد أنيقة مع ستراب للكتف، أصلية من Calvin Klein وجايبينها من أمريكا مع التاغ.", en: "An elegant handbag with a shoulder strap. Authentic Calvin Klein, brought from the US with tags." }
  },
  {
    id: "michael-kors-marilyn-signature-tote-brown", brand: "michael-kors", category: "bags", badges: [], stock: "ready",
    price: 100, images: 5, post: "", added: "2026-05-04",
    name: { ar: "Marilyn Medium Signature Logo Tote Bag (Brown)", en: "Marilyn Medium Signature Logo Tote Bag (Brown)" },
    desc: { ar: "شنتة توت واسعة بتوسع كل أغراضك، أصلية من Michael Kors وجايبينها من أمريكا مع التاغ.", en: "A roomy tote that fits all your everyday essentials. Authentic Michael Kors, brought from the US with tags." }
  },
  {
    id: "greoay-5-minoxidil-foam-women", brand: "greoay", category: "hair", badges: [], stock: "preorder",
    images: 4, post: "DXuCrGACKQq", added: "2026-04-29",
    name: { ar: "5% Minoxidil Foam for Women", en: "5% Minoxidil Foam for Women" },
    desc: { ar: "فوم Greoay 5% Minoxidil للنساء هو الحل المثالي إذا شعرك خفيف أو عندك فراغات وبداية تساقط، تركيبته خفيفة وسهلة الاستخدام، بتساعد تحفّز نمو الشعر من جديد وتقوّي البصيلات عشان ترجّعلك شعر أكثف وأملى مع الوقت. مناسب لخط الشعر المتراجع ومشاكل التخفيف، ومع الاستمرار رح تلاحظي فرق واضح بكثافة وصحة شعرك.", en: "A 5% minoxidil foam for women that supports regrowth where hair is thinning or the hairline is receding." }
  },
  {
    id: "goli-pre-pro-postbiotic-gummies", brand: "goli", category: "wellness", badges: [], stock: "preorder",
    images: 5, post: "DXuB4BEiIlR", added: "2026-04-29",
    name: { ar: "Pre, Pro & Postbiotic Gummies", en: "Pre, Pro & Postbiotic Gummies" },
    desc: { ar: "Gummies من Goli بتركيبة 3 بـ 1: بروبيوتيك + بريبايوتك + بوستبايوتك، عشان تدعم صحة الجهاز الهضمي بشكل كامل، فيها مكونات فعّالة زي DE111، XOS، وMCC1849 بتساعد على راحة المعدة وتعزيز التوازن الداخلي، وكمان مميزة إنها بدون سكر نهائي، نباتية، خالية من الجلوتين وNon-GMO.", en: "Sugar-free gummies that combine prebiotics, probiotics and postbiotics for gut health. Vegan, non-GMO and gluten-free." }
  },
  {
    id: "dr-melaxin-peel-shot-glow-black-rice-peeling", brand: "dr-melaxin", category: "skincare", badges: [], stock: "preorder",
    images: 4, post: "DXuA8-CCB73", added: "2026-04-29",
    name: { ar: "Peel Shot Glow Black Rice Peeling Ampoule", en: "Peel Shot Glow Black Rice Peeling Ampoule" },
    desc: { ar: "أمبول Dr. Melaxin Peel Shot Glow Black Rice ، تركيبة تقشير كيميائي يومي بـ AHA وBHA بتشيل الجلد الميت وبتنظّف المسام بعمق، ومع ميّ الرز والنياسيناميد بيعطي إشراقة ونضارة واضحة وملمس ناعم زي الـ glass skin و مناسب للي بيعانوا من بهتان أو ملمس خشن، وبيخلّي بشرتك أصفى وأنعم مع الاستمرار.", en: "A daily AHA and BHA peeling ampoule with black rice, rice water and niacinamide that clears dead skin for a smoother, glass-skin texture." }
  },
  {
    id: "hourglass-veil-hydrating-skin-tint", brand: "hourglass", category: "face", badges: [], stock: "preorder",
    images: 11, post: "DXpLG01CC7Y", added: "2026-04-27",
    shades: [{ name: "1 - Fairest with cool undertones", color: "#EEC4A1" }, { name: "2 - Very fair with warm undertones", color: "#F0C199" }, { name: "3 - Fair with neutral undertones", color: "#E3BB9B" }, { name: "4 - Fair with cool undertones", color: "#F1BF9A" }, { name: "5 - Light with warm undertones", color: "#E7BA99" }, { name: "6 - Light with cool undertones", color: "#F1B690" }, { name: "7 - Light medium with warm undertones", color: "#C99B78" }, { name: "8 - Light medium with cool undertones", color: "#CFA17F" }, { name: "9 - Medium with warm undertones", color: "#D1A47A" }, { name: "10 - Medium with neutral undertones", color: "#C89A77" }, { name: "11 - Medium deep with warm undertones", color: "#B68861" }, { name: "12 - Medium deep with neutral undertones", color: "#AD7D58" }, { name: "13 - Medium deep with neutral undertones", color: "#BA8D66" }, { name: "14 - Medium deep with neutral warm undertones", color: "#B37853" }, { name: "15 - Medium deep with warm undertones", color: "#9D6846" }, { name: "16 - Deep with cool undertones", color: "#76492D" }, { name: "17 - Deep with warm undertones", color: "#63351D" }, { name: "18 - Deep with neutral undertones", color: "#4F3521" }],
    name: { ar: "Veil Hydrating Skin Tint", en: "Veil Hydrating Skin Tint" },
    desc: { ar: "فاونديشن Hourglass Veil Hydrating Skin Tint رح يعطي بشرتك لمسة طبيعية خفيفة مع ترطيب فوري بزيد بنسبة 52%، تركيبته خفيفة كتير على البشرة وبتخليها مبينة نضرة وطبيعية طول اليوم، بدون ما تحسي بثقل أو طبقات بس glow صحي.", en: "A lightweight skin tint that instantly boosts skin’s moisture levels by 52% and provides all-day hydration for a dewy, healthy-looking glow." }
  },
  {
    id: "hourglass-illusion-luminous-glow-foundation-spf", brand: "hourglass", category: "face", badges: [], stock: "preorder",
    images: 11, post: "DXpB1PkiGjC", added: "2026-04-27",
    shades: [{ name: "1 - Very fair with neutral undertones", color: "#EECDAD" }, { name: "1.5 - Very fair with cool pink undertones", color: "#ECC5A9" }, { name: "2 - Fair with neutral undertones", color: "#EDC7A3" }, { name: "2.5 - Fair with warm golden undertones", color: "#ECC29D" }, { name: "3 - Fair with cool pink undertones", color: "#EDC6A7" }, { name: "4 - Light with warm peach undertones", color: "#EBBC97" }, { name: "5 - Light with warm gold undertones", color: "#EDBF94" }, { name: "6 - Light with neutral undertones", color: "#E8B995" }, { name: "7 - Light with warm peach undertones", color: "#E3B997" }, { name: "7.5 - Light medium with warm olive undertones", color: "#DAB796" }, { name: "8 - Light medium with warm peach undertones", color: "#E1B894" }, { name: "8.5 - Light medium with cool rosy undertones", color: "#DDB693" }, { name: "9 - Light medium with warm peach undertones", color: "#E5B792" }, { name: "10 - Medium with neutral undertones", color: "#DAB693" }, { name: "11 - Medium with cool pink undertones", color: "#DEB694" }, { name: "12 - Medium with warm peach undertones", color: "#DCB592" }, { name: "13 - Medium with warm golden undertones", color: "#DDB692" }, { name: "14 - Medium with warm olive undertones", color: "#D6B490" }, { name: "15 - Medium with cool rosy undertones", color: "#D6B390" }, { name: "16 - Medium with warm golden undertones", color: "#DCB48F" }, { name: "17 - Medium deep with warm peach undertones", color: "#D5B38E" }, { name: "18 - Medium deep with warm golden undertones", color: "#D5B38E" }, { name: "19 - Medium deep with warm olive undertones", color: "#D8B38D" }, { name: "19.5 - Medium deep with neutral undertones", color: "#D8B38D" }, { name: "20 - Medium deep with warm golden undertones", color: "#D0B08B" }, { name: "20.5 - Medium deep with neutral undertones", color: "#CEAF8A" }, { name: "21 - Medium deep with warm peach undertones", color: "#D1B08B" }, { name: "22 - Deep with cool rosy undertones", color: "#CEAF8B" }, { name: "23 - Deep with warm olive undertones", color: "#CEAF8A" }, { name: "24 - Deep with cool rosy undertones", color: "#CEAE8B" }, { name: "25 - Very deep with neutral undertones", color: "#CBAD8A" }, { name: "26 - Very deep with neutral undertones", color: "#C8AD8A" }],
    name: { ar: "Illusion Luminous Glow Foundation SPF 30", en: "Illusion Luminous Glow Foundation SPF 30" },
    desc: { ar: "فاونديشن Hourglass بيعطيك لمعة طبيعية كتير ناعمة مع حماية SPF 30، تغطيته متوسطة وبيثبت لوقت طويل بدون ما ينقل أو يخطط أو يتكتل. بترك بشرتك مبينة أنعم وصحية أكتر، لوك مرتب ونظيف من غير ما يبين تقيل مثالي للاستخدام اليومي.", en: "A luminous SPF 30 foundation featuring medium coverage and 12-hour wear—no transfer, creasing, or caking, just smoother, healthier-looking skin." }
  },
  {
    id: "dior-diorshow-overvolume-extreme-volume-mascara", brand: "dior", category: "eyes", badges: [], stock: "preorder",
    images: 11, post: "DXjQh_miIU8", added: "2026-04-25",
    shades: [{ name: "Overblack", color: "#5D5D5F" }, { name: "Overblue", color: "#5371DA" }, { name: "Overbrown", color: "#986E69" }],
    name: { ar: "Diorshow Overvolume Extreme Volume Mascara", en: "Diorshow Overvolume Extreme Volume Mascara" },
    desc: { ar: "ماسكارا DIOR Diorshow Overvolume Extreme Volume Mascara، بتجمع بين الفوليوم القوي والتحديد شعرة شعرة، عشان يطلع شكل رموشك كثيف ومرتب بنفس الوقت. لونها الأسود قوي وثابت بدون ما يلطخ أو ينتقل، فبتضل رموشك فخمة طول اليوم بدون تعب. وفي منها لون ازرق و بني غامق.", en: "A mascara that combines extreme volume and lash-by-lash definition in a high-intensity, no-transfer shade of black." }
  },
  {
    id: "hourglass-ambient-lighting-blush", brand: "hourglass", category: "cheeks", badges: [], stock: "preorder",
    images: 10, post: "DXjOR1bCBRY", added: "2026-04-25",
    shades: [{ name: "At Night - Brick red", color: "#BB8070" }, { name: "Sublime Flush - Soft Pink with Lilac", color: "#E88D86" }, { name: "Diffused Heat - Vibrant Poppy", color: "#C6867F" }, { name: "Luminous Flush - Champagne Rose", color: "#CA7E7C" }, { name: "Radiant Magenta - Golden Fuchsia", color: "#C1777D" }, { name: "Dim Infusion - Subdued Coral", color: "#C1887B" }, { name: "Mood Exposure - Soft Plum", color: "#B9877D" }, { name: "Ethereal Glow - Cool Pink", color: "#C79491" }],
    name: { ar: "Ambient Lighting Blush", en: "Ambient Lighting Blush" },
    desc: { ar: "بلشر Hourglass Ambient Lighting Blush Collection , تركيبته مميزة لأنه بيجمع بين تأثير بودرة الإضاءة (Ambient Lighting أو Strobe) مع ألوان تريندي وناعمة، فبيعطي خدودك لمعة صحّية ولمسة لون كتير حلوة بدون ما يبين ثقيل. سهل الدمج ونتيجته بتطلع soft وglowy كأنها فلتر على بشرتك.", en: "A groundbreaking hybrid that combines the customized lighting effects of Ambient Lighting Powder or Strobe Powder with a spectrum of breathtakingly modern hues." }
  },
  {
    id: "charles-keith-crescent-shoulder-bag-brown", brand: "charles-keith", category: "bags", badges: [], stock: "ready",
    images: 9, post: "", added: "2026-04-22",
    name: { ar: "Kora Half-Moon Shoulder Bag (Brown)", en: "Kora Half-Moon Shoulder Bag (Brown)" },
    desc: { ar: "شنتة كتف ناعمة وعملية للطلعات اليومية، أصلية من Charles & Keith وجايبينها من أمريكا مع التاغ.", en: "A soft, practical shoulder bag for everyday outings. Authentic Charles & Keith, brought from the US with tags." }
  },
  {
    id: "dior-rosy-glow-blush-stick", brand: "dior", category: "cheeks", badges: [], stock: "preorder",
    images: 11, post: "DXXAohLjZSC", added: "2026-04-20",
    shades: [{ name: "001 Pink", color: "#FE8FC9" }, { name: "006 Berry", color: "#B7476B" }, { name: "012 Rosewood", color: "#D9778C" }, { name: "015 Cherry", color: "#F25E71" }, { name: "063 Pink Lilac", color: "#DD8FD5" }, { name: "077 Candy", color: "#E97B84" }, { name: "103 Toffee", color: "#E59891" }, { name: "106 Pomelo", color: "#F6ABB0" }, { name: "107 Dragonfruit", color: "#E38EA5" }, { name: "108 Guava", color: "#E96F7A" }, { name: "109 Goji", color: "#B46D70" }],
    name: { ar: "Rosy Glow Blush Stick", en: "Rosy Glow Blush Stick" },
    desc: { ar: "بلشر DIOR Rosy Glow Blush Stick بيعطيك لون طبيعي يجنن من أول سوايب تركيبته كريمية وسهلة الدمج، وبيضل ثابت لفترة طويلة، والأحلى إنه بيتفاعل مع الـ pH تبع بشرتك ليعطيك لون مخصص إلك بلمعة ديوي ناعمة وصحية مناسب لميك أب يومي سريع ولمسة فريش بدون مجهود.", en: "A creamy blush stick that reacts to your skin's pH for a personalised, dewy flush of colour that lasts." }
  },
  {
    id: "huda-beauty-baby-blush-mini-mocktail-duo-kit", brand: "huda-beauty", category: "cheeks", badges: ["set"], stock: "preorder",
    images: 11, post: "DXW_3TxDTn7", added: "2026-04-20",
    name: { ar: "Baby Blush Mini Mocktail Duo Kit", en: "Baby Blush Mini Mocktail Duo Kit" },
    desc: { ar: "ميني بلشر ديو من هدى بيوتي بحجم السفر. سيت ١: Strawberry Cream وUbe Cream. سيت ٢: Intense Guava وBlack Cherry.", en: "A travel-size duo of Blush Filter liquid blushes. Set 1: Strawberry Cream and Ube Cream. Set 2: Intense Guava and Black Cherry." }
  },
  {
    id: "huda-beauty-faux-filler-extra-shine-lip-gloss", brand: "huda-beauty", category: "lips", badges: [], stock: "preorder",
    price: 27, images: 12, post: "DXSPJXYCJxz", added: "2026-04-18",
    shades: [{ name: "LightCealer", color: "#F1C1AD" }, { name: "MidCealer", color: "#E8AE99" }, { name: "RichCealer", color: "#CC8B6E" }, { name: "Glassy", color: "#E3C2BD" }, { name: "She Glitzy", color: "#E3C3BD" }, { name: "UUU-Baby", color: "#F5A5B1" }, { name: "Sugar Baby", color: "#E28D92" }, { name: "She Flirty", color: "#DC9B9B" }, { name: "Honey", color: "#DC9072" }, { name: "Foxy", color: "#BB5E4A" }, { name: "Bombshell", color: "#B15D5C" }, { name: "Posh", color: "#8E5153" }, { name: "She Fire", color: "#895550" }, { name: "Coco", color: "#764A36" }],
    name: { ar: "Faux Filler Extra Shine Lip Gloss", en: "Faux Filler Extra Shine Lip Gloss" },
    desc: { ar: "جلوس من Huda Beauty بيعطي لمعة خرافية مع تأثير فيلر للشفايف يرطب ويكبّر الشفايف بشكل طبيعي، وبيجي بثلاث درجات تناسب الكل: Lightcealer، Midcealer، وRichcealer بيعطي جلوسي لوك من أول سوايب.", en: "A plumping, hydrating high-shine lip gloss with a lip-filler effect, in Lightcealer, Midcealer and Richcealer." }
  },
  {
    id: "huda-beauty-blush-filter-liquid-blush-berry", brand: "huda-beauty", category: "cheeks", badges: [], stock: "preorder",
    price: 30, images: 16, post: "DXSNX91iC50", added: "2026-04-18",
    shades: [{ name: "Strawberry Latte", color: "#B76163" }, { name: "Ube Berry", color: "#E293BD" }, { name: "Berry Fever", color: "#A52B40" }, { name: "Strawberry Cream", color: "#D97376" }, { name: "Cotton Candy", color: "#FAABA2" }, { name: "Bubble Gum", color: "#F793AD" }, { name: "Ube Cream", color: "#F0B4CC" }, { name: "Intense Guava", color: "#F73F77" }, { name: "Black Cherry", color: "#8A343D" }, { name: "Coco Loco", color: "#552A19" }, { name: "Latte", color: "#8D4B37" }, { name: "Sunset Lychee", color: "#FE8D86" }, { name: "Peach Sorbet", color: "#FD9079" }, { name: "Watermelon Pop", color: "#D95E51" }],
    name: { ar: "Blush Filter Liquid Blush", en: "Blush Filter Liquid Blush" },
    desc: { ar: "بلشر سائل Blush Filter من هدى بيوتي، بيعطي الخدود تورّد طبيعي. اختاري اللون من الألوان تحت.", en: "Huda Beauty Blush Filter liquid blush for a natural flush. Pick your shade below." }
  },
  {
    id: "huda-beauty-blush-filter-blurring-blushlighters", brand: "huda-beauty", category: "cheeks", badges: [], stock: "ready",
    images: 10, post: "DXSG84OCAAx", added: "2026-04-18",
    shades: [{ name: "Strawberry Latte", color: "#B9615F" }, { name: "Rose Berry", color: "#CF6872" }, { name: "Toasty Peach", color: "#E87372" }, { name: "Baby Pink", color: "#F780AB" }],
    shadesReady: ["Strawberry Latte", "Toasty Peach", "Baby Pink"],
    name: { ar: "Blush Filter Blurring Blushlighters Palette", en: "Blush Filter Blurring Blushlighters Palette" },
    desc: { ar: "باليت Huda Beauty Blush Filter بدرجة Strawberry Latte، فيها 3 ألوان بلاشر مات قوية وبيغمينتيشن عالي، مع بلاشر لايتر لامع بيعطي لمعة حلوة وصحية. تقدري تتحكمي بالدرجة للوك يومي او للمناسبات.", en: "A dreamy blush palette featuring 3 ultra-pigmented matte shades and a radiant blushlighter for buildable, soft-focus, filtered colour. Shade: strawberry latte." }
  },
  {
    id: "nyx-fat-oil-body-oil", brand: "nyx", category: "body", badges: [], stock: "preorder",
    images: 4, post: "DXPaB8CCLe7", added: "2026-04-17",
    name: { ar: "Fat Oil Body Oil", en: "Fat Oil Body Oil" },
    desc: { ar: "NYX FAT OIL BODY OIL بيجي بأربع نكهات كتير حلوين وبيعطوا جو حلو لروتين العناية بالجسم عندك فانيلا، جوز الهند، فراولة، ومانجا، يعني سواء بتحبي الروائح الحلوة أو الفروتي أو التروبيكال، أكيد رح تلاقي اشي يناسبك. بخلي البشرة ناعمة ومرطبة وفيها غلو حلو بدون إحساس دهني، وفوقها ريحتك بتضل حلوة طول اليوم.", en: "A lightweight, non-greasy body oil for a soft, hydrated glow, in Vanilla, Coconut, Strawberry and Mango scents." }
  },
  {
    id: "patrick-ta-major-dimension-essential-eyeshadow", brand: "patrick-ta", category: "eyes", badges: [], stock: "preorder",
    images: 4, post: "DXPYyt4CAv4", added: "2026-04-17",
    name: { ar: "Major Dimension Essential Eyeshadow Palette (Matte)", en: "Major Dimension Essential Eyeshadow Palette (Matte)" },
    desc: { ar: "باليت Patrick Ta Major Dimension Essential Artistry Edit Eyeshadow Palette ، فيها 6 ألوان مات بدون تالك، مزيج بين الدرجات الدافئة والباردة عشان تعملي أي لوك بدك ياه بسهولة، من ناعم وبسيط لشي أجرأ. قوامها بيندمج كتير حلو وبيعطي نتيجة مرتبة وناعمة بدون مجهود، يعني مناسبة حتى للاستخدام اليومي.", en: "A talc-free matte eyeshadow palette with six essential neutrals that blend warm and cool tones, curated by Patrick for your everyday looks." }
  },
  {
    id: "patrick-ta-major-dimension-eye-illusion", brand: "patrick-ta", category: "eyes", badges: [], stock: "preorder",
    images: 11, post: "DXNEPxVCKoc", added: "2026-04-16",
    shades: [{ name: "In Your Dreams (Diamond Sparkles)", color: "#E0C1B5" }, { name: "When The Sun Sets (Peach Sparkles)", color: "#E2BFB2" }, { name: "Always On Your Mind (Slate Sparkles)", color: "#D8BAAE" }, { name: "Slow Burn (Burgundy Sparkles)", color: "#D8B8AC" }, { name: "Do You Know Who I Am (Copper Sparkles)", color: "#D7B8AB" }, { name: "I'm With Her (Hot Pink Sparkles)", color: "#D8B7AC" }, { name: "Still At The Club (Cocoa Sparkles)", color: "#D7B7AB" }, { name: "Talk To My Team (Rose Gold Sparkles With Duo Chrome Pearl)", color: "#E3BFAF" }, { name: "We Need Better Lighting (Pearl & Golden Sparkles)", color: "#E1C1B2" }],
    name: { ar: "Major Dimension Eye Illusion Eyeshadow Duo", en: "Major Dimension Eye Illusion Eyeshadow Duo" },
    desc: { ar: "ايشادو PATRICK TA Major Dimension Eye Illusion Eyeshadow Duo بيعطيكي لمعة فخمة بفضل الجليتر الناعم، سهل الدمج وبيثبت بشكل رائع، مثالي لطلعات الليل أو حتى لو بدك تضيفي لمسة غلو لأي ميكاب لوك.", en: "A shimmering eyeshadow duo that illuminates eyes with super-fine sparkles and multidimensional pearl pigments." }
  },
  {
    id: "estee-lauder-double-wear-lightweight-matte", brand: "estee-lauder", category: "face", badges: ["new"], stock: "preorder",
    images: 11, post: "DXKm4j-iLb5", added: "2026-04-15",
    shades: [{ name: "0N1 Alabaster", color: "#F6C0A8" }, { name: "1C0 Shell", color: "#F3B9A4" }, { name: "1C1 Cool Bone", color: "#EDB69D" }, { name: "1N0 Porcelain", color: "#EDB69D" }, { name: "1N1 Ivory Nude", color: "#ECB194" }, { name: "1N2 Ecru", color: "#E3AF93" }, { name: "1W0 Warm Porcelain", color: "#EFB28C" }, { name: "1W1 Bone", color: "#F2B791" }, { name: "1W2 Sand", color: "#F2BA94" }, { name: "2C0 Cool Vanilla", color: "#F8B391" }, { name: "2C1 Pure Beige", color: "#F6B89B" }, { name: "2C3 Fresco", color: "#F1AC8F" }, { name: "2C4 Ivory Rose", color: "#EEB09A" }, { name: "2N1 Desert Beige", color: "#F3B292" }, { name: "2N2 Buff", color: "#E5A57F" }, { name: "2W0 Warm Vanilla", color: "#E8AB8D" }, { name: "2W1 Dawn", color: "#DD9E7F" }, { name: "2W2 Rattan", color: "#E7B187" }, { name: "3C1 Dusk", color: "#F5B294" }, { name: "3C2 Pebble", color: "#EAA58D" }, { name: "3C3 Sandbar", color: "#F4A681" }, { name: "3N1 Ivory Beige", color: "#E69E81" }, { name: "3N2 Wheat", color: "#E7A07B" }, { name: "3W1 Tawny", color: "#EAA277" }, { name: "3W1.5 Fawn", color: "#E9A379" }, { name: "3W2 Cashew", color: "#EAA477" }, { name: "4C1 Outdoor Beige", color: "#EA9E84" }, { name: "4C2 Auburn", color: "#E19170" }, { name: "4C3 Softan", color: "#E09879" }, { name: "4N1 Shell Beige", color: "#D8947A" }, { name: "4N2 Spiced Sand", color: "#DF9368" }, { name: "4N3 Maple Sugar", color: "#CD8E67" }, { name: "4W1 Honey Bronze", color: "#DF936A" }, { name: "4W2 Toasty Toffee", color: "#E09365" }, { name: "4W3 Henna", color: "#D69068" }, { name: "4W4 Hazel", color: "#DB8D60" }, { name: "5C1 Rich Chestnut", color: "#C57252" }, { name: "5C2 Sepia", color: "#E6885C" }, { name: "5N1 Rich Ginger", color: "#DD8F6F" }, { name: "5N1.5 Maple", color: "#DE885F" }, { name: "5N2 Amber Honey", color: "#C77146" }, { name: "5W1 Bronze", color: "#DF9169" }, { name: "5W1.5 Cinnamon", color: "#DC8959" }, { name: "5W2 Rich Caramel", color: "#CC7C56" }, { name: "6C1 Rich Cocoa", color: "#C57250" }, { name: "6C2 Pecan", color: "#C4704B" }, { name: "6N1 Mocha", color: "#C07454" }, { name: "6N2 Truffle", color: "#A96A4F" }, { name: "6W1 Sandalwood", color: "#C0714C" }, { name: "6W2 Nutmeg", color: "#C9724C" }, { name: "7C1 Rich Mahogany", color: "#A05240" }, { name: "7C2 Sienna", color: "#AC5E49" }, { name: "7N1 Deep Amber", color: "#B15F43" }, { name: "7W1 Deep Spice", color: "#A76852" }, { name: "8C1 Rich Java", color: "#85392D" }, { name: "8N1 Espresso", color: "#834A37" }, { name: "9N1 Ebony", color: "#56393A" }],
    name: { ar: "Double Wear Lightweight Matte Foundation", en: "Double Wear Lightweight Matte Foundation" },
    desc: { ar: "فاونديشن Estée Lauder الجديد Double Wear، نسخة أخف وأريح على البشرة من الفاونديشن المعروف، بتعطيكي تغطية بتقدري تبنيها حسب مزاجك بدون ما تحسيه تقيل، بيعطي فينيش مات طبيعي وحلو، وبثبت معك لساعات طويلة لحد 36 ساعة مع تحكم بالزيوت يعني مناسب للدوام، الطلعات الطويلة، وكل يوم بدك فيه ميكاب مرتب وثابت.", en: "A more buildable, breathable version of the iconic foundation you love—now with a new, full-of-life matte finish and up to 36-hour wear and oil control." }
  },
  {
    id: "anastasia-magic-touch-cream-blush-lip-trio", brand: "anastasia", category: "cheeks", badges: ["set"], stock: "preorder",
    images: 11, post: "DXKh8HkiJvb", added: "2026-04-15",
    name: { ar: "Magic Touch Cream Blush & Lip Trio", en: "Magic Touch Cream Blush & Lip Trio" },
    desc: { ar: "تريو البلاشر والليب من Anastasia Beverly Hills ، ألوانه قوية وبيغمنت عالي، بس بنفس الوقت بيندمج على البشرة بسهولة وبيعطيك لوك طبيعي مطفي ومرتب ، وكمان تركيبته خفيفة وفيها مكونات بتغذي البشرة، مناسب.", en: "A trio of high-pigment cream blushes with skin-nourishing ingredients for a natural matte flush on cheeks and lips." }
  },
  {
    id: "celimax-pore-dark-spot-brightening-cream", brand: "celimax", category: "skincare", badges: [], stock: "preorder",
    images: 6, post: "DW9QPwsiAas", added: "2026-04-10",
    name: { ar: "Pore + Dark Spot Brightening Cream", en: "Pore + Dark Spot Brightening Cream" },
    desc: { ar: "كريم Celimax Pore + Dark Spot Brightening Cream تركيبته فيها نياسيناميد وTranexamic Acid (TXA) اللي بيساعدوا يخففوا التصبغات والبقع الداكنة ويوحدوا لون البشرة، وكمان بقلل مظهر المسام بشكل ملحوظ غير هيك، قوامه خفيف ومرطّب.", en: "A brightening cream with niacinamide and tranexamic acid that targets dark spots and minimises pores. Gentle enough for sensitive skin. 35 ml." }
  },
  {
    id: "natures-bounty-berberine-500-mg", brand: "natures-bounty", category: "wellness", badges: [], stock: "preorder",
    images: 2, post: "DW80xoIiA2X", added: "2026-04-10",
    name: { ar: "Berberine 500 mg", en: "Berberine 500 mg" },
    desc: { ar: "Nature’s Bounty Berberine كبسولات بتركيز 500mg بكل كبسولة خيار ممتاز لدعم صحة القلب والدورة الدموية ، بيساعد يحافظ على مستويات الكوليسترول والدهون الثلاثية ضمن الطبيعي، وكمان بيدعم توازن السكر بالدم، فبيعطيك إحساس عام بالنشاط والراحة. مناسب للي بدهم يهتموا بصحتهم من الداخل بطريقة بسيطة وفعّالة.", en: "Berberine capsules, 500 mg each (60 capsules), to support healthy cholesterol and blood sugar levels." }
  },
  {
    id: "now-foods-psyllium-husk-500-mg-capsules", brand: "now-foods", category: "wellness", badges: [], stock: "preorder",
    images: 3, post: "DW80GOkCJNs", added: "2026-04-10",
    name: { ar: "Psyllium Husk 500 mg Capsules", en: "Psyllium Husk 500 mg Capsules" },
    desc: { ar: "كبسولات now Psyllium Husk 500mg هي مكمل ألياف طبيعي بساعد على تحسين صحة الجهاز الهضمي وتنظيم حركة الأمعاء. بتمتاز بقدرتها تمتص السوائل وتتمدّد و بتعطي شعور بالشبع ، و بتخفف الإمساك والانتفاخ وبتعطي إحساس بالراحة. مناسبة للنباتيين وخالية من الغلوتين.", en: "Psyllium husk capsules, 500 mg each: a natural fibre supplement that supports digestion and regularity. Vegetarian and gluten-free." }
  },
  {
    id: "byoma-liptide-ph-lip-oil", brand: "byoma", category: "lips", badges: [], stock: "preorder",
    images: 10, post: "DW8wuFQiDT3", added: "2026-04-10",
    name: { ar: "Liptide pH Lip Oil", en: "Liptide pH Lip Oil" },
    desc: { ar: "زيت الشفايف BYOMA Liptide pH Lip Oil بيعطيك لمعة طبيعية خفيفة مع لون ناعم بيطلع حسب لون شفايفك. قوامه خفيف كتير وما بلزّق، وبنفس الوقت بيرطب ويغذي بعمق بفضل البيبتايدز وزيوت الأفوكادو والتامانو. بيعطي شفايفك امتلاء ونعومة من أول استخدام.", en: "A glossy, lightweight lip oil with a soft tint that adapts to your lips' pH, with peptides, avocado and tamanu oils." }
  },
  {
    id: "karl-lagerfeld-espadrille-flats", brand: "karl-lagerfeld", category: "shoes", badges: [], stock: "preorder",
    price: 85, images: 3, post: "", added: "2026-04-09",
    name: { ar: "Espadrille Flats", en: "Espadrille Flats" },
    desc: { ar: "حذاء إسبادريل مريح وأنيق من Karl Lagerfeld Paris، بيزبط مع اللبس الكاجوال والصيفي. أصلي وجايبينه من أمريكا.", en: "Comfortable, elegant Karl Lagerfeld Paris espadrille flats that go with casual and summer outfits. Authentic, brought from the US." }
  },
  {
    id: "dr-melaxin-tx-kojic-acid-turmeric-toner-pads", brand: "dr-melaxin", category: "skincare", badges: [], stock: "preorder",
    images: 4, post: "DW1zlkjiPpA", added: "2026-04-07",
    name: { ar: "TX-Kojic Acid Turmeric Toner Pads", en: "TX-Kojic Acid Turmeric Toner Pads" },
    desc: { ar: "Dr. Melaxin TX-Kojic Acid Turmeric Toner Pad عبارة عن تونر بادز جاهزين للاستخدام، بيجوا بـ70 قطعة وبملمس مزدوج عشان يعطوك تقشير خفيف وتنظيف بنفس الوقت بدون ما يهيّج البشرة. تركيبتهم فيها كوجيك أسيد وكركم، فبيشتغلوا على تفتيح البقع الداكنة وتقليل التصبغات وتوحيد لون البشرة سواء للوجه أو حتى الجسم. مناسبين للاستخدام اليومي.", en: "70 dual-textured toner pads with tranexamic acid, kojic acid and turmeric that target dark spots and uneven tone on the face and body." }
  },
  {
    id: "dr-melaxin-peel-shot-kojic-acid-turmeric-serum", brand: "dr-melaxin", category: "skincare", badges: [], stock: "preorder",
    images: 4, post: "DW1ysQpCMvD", added: "2026-04-07",
    name: { ar: "Peel Shot Kojic Acid Turmeric Serum", en: "Peel Shot Kojic Acid Turmeric Serum" },
    desc: { ar: "سيروم Dr. Melaxin Peel Shot Kojic Acid Turmeric بيحتوي على حمض الكوجيك والكركم بتشتغل على تفتيح البقع الداكنة وتوحيد لون البشرة، ومع وجود الـ AHA و BHA بيساعد على تقشير لطيف ينعّم الملمس ويجدد الخلايا، غير النياسيناميد اللي بيعطي إشراقة صحية ويخفف مظهر المسام. استخدامه المنتظم بيخلي بشرتك أنقى، أفتح، ومليانة حيوية.", en: "An exfoliating serum with kojic acid, turmeric, AHA/BHA and niacinamide that brightens dark spots and evens skin tone. 80 ml." }
  },
  {
    id: "amazing-grass-super-greens-original", brand: "amazing-grass", category: "wellness", badges: [], stock: "preorder",
    images: 10, post: "DWrsyfeCNYv", added: "2026-04-03",
    name: { ar: "Super Greens – The Original", en: "Super Greens – The Original" },
    desc: { ar: "Amazing Grass Super Greens (The Original) هو مكمل غذائي عضوي مميز بيوفرلك دفعة صحة يومية بطريقة سهلة، فيه 14 نوع من السوبر فودز بسكوب واحد، ليعزز نشاطك، يدعم الهضم، ويقوي جهاز المناعة. تركيبته نباتية ونظيفة.", en: "An organic greens powder with 14 superfoods per scoop to support energy, digestion and immunity. 30 servings." }
  },
  {
    id: "charlotte-tilbury-pillow-talk-beauty-soulmates", brand: "charlotte-tilbury", category: "cheeks", badges: ["limited"], stock: "ready",
    images: 17, post: "DWrrdNoCBSr", added: "2026-04-03",
    shades: [{ name: "Pillow Talk Flawless Pink", color: "#F6D5D3" }, { name: "Pillow Talk Flawless Rosewood", color: "#F2C9B9" }],
    shadesReady: ["Pillow Talk Flawless Pink", "Pillow Talk Flawless Rosewood"],
    name: { ar: "Pillow Talk Beauty Soulmates Blush Palette", en: "Pillow Talk Beauty Soulmates Blush Palette" },
    desc: { ar: "باليت Charlotte Tilbury Pillow Talk Beauty Soulmates Airbrush Flawless Finish رح تعطي بشرتك لمسة ناعمة ومشرقة كأنها فلتر. فيها درجتين بلاشر بيشتغلوا مع بعض ليعطوك لوك طبيعي، يفتحوا البشرة ويبرزوا ملامحك بطريقة كتير حلوة. سهل الاستخدام ونتيجته مخملية وخفيفة، مناسب لكل يوم أو حتى المناسبات.", en: "A limited-edition powder blush duo to give your complexion the pillow-talk love effect by optically lifting, brightening, and blushing in one easy-to-use palette." }
  },
  {
    id: "gisou-honey-milk-active-repair-leave-in-mist", brand: "gisou", category: "hair", badges: [], stock: "preorder",
    images: 11, post: "DWmqrzZiEWx", added: "2026-04-01",
    name: { ar: "Honey Milk Active Repair Leave-In Mist", en: "Honey Milk Active Repair Leave-In Mist" },
    desc: { ar: "Gisou honey milk active repair leave in conditioner، هذا الميست خفيف على الشعر وما بيثقل، بيفك التشابك بسهولة وبيعطي نعومة ولمعة حلوة من أول استخدام. تركيبته الغنية بالعسل وبروتين الحليب والسيراميدات بتغذي الشعر وبتساعد على إصلاحه وتحميه من التقصف والحرارة، يعني شعر مرتب، ناعم وhealthy لوك بدون تعب.", en: "A leave-in conditioner mist powered by Mirsalehi Honey, hydrolyzed milk protein, and ceramides to repair, detangle, smooth, and protect hair." }
  },
  {
    id: "make-up-ever-aqua-resist-color-pencil-eyeliner", brand: "make-up-for-ever", category: "eyes", badges: [], stock: "preorder",
    images: 10, post: "DWmWC0tCBfh", added: "2026-04-01",
    shades: [{ name: "01 Whatever Black", color: "#42413E" }, { name: "02 Iron Gray", color: "#6A676A" }, { name: "03 Cool Ebony", color: "#62544F" }, { name: "04 Limitless Brown", color: "#846B5E" }, { name: "05 Desert Taupe", color: "#A08F8F" }, { name: "06 Total Bronze", color: "#7E704C" }, { name: "07 Absolute Forest", color: "#5F6761" }, { name: "08 Midnight Cobalt", color: "#475EAB" }, { name: "10 Versatile Purple", color: "#8882AE" }, { name: "11 Unlimited Ivy", color: "#856676" }, { name: "12 Deep Cranberry", color: "#C2888A" }, { name: "13 Boundless Bisque", color: "#E2C5B4" }, { name: "14 Bubbly Sandy", color: "#E5D4C3" }, { name: "16 Sparkling Graphite", color: "#33322E" }],
    name: { ar: "Aqua Resist Color Pencil Eyeliner", en: "Aqua Resist Color Pencil Eyeliner" },
    desc: { ar: "آيلاينر Makeup Forever Aqua Resist Color Pencil ،تركيبته كريمية وكتير سهل استخدامه، بيعطيك لون غني وواضح من أول تمريرة سواء بدك رسمة حادة أو لوك سموكي ناعم. وثابت 24 ساعة ومقاوم للمي، يعني لا حر ولا عرق رح يأثر عليه، مثالي لكل يوم ولكل طلعة بدون ما تخافي يسيح أو يبهت.", en: "A 24-hour waterproof eyeliner pencil with a smooth glide and creamy pigment for crisp lines or a smoky eye." }
  },
  {
    id: "scaraway-advanced-clear-silicone-scar-sheets", brand: "scaraway", category: "skincare", badges: [], stock: "preorder",
    images: 4, post: "DWg7jsmiJ9x", added: "2026-03-30",
    name: { ar: "Advanced Clear Silicone Scar Sheets", en: "Advanced Clear Silicone Scar Sheets" },
    desc: { ar: "لاصقات ScarAway Advanced Clear Silicone Scar Sheets حل عملي وفعّال للتخفيف من شكل الندبات وآثار الجروح. مصنوعة من سيليكون طبي عالي الجودة، بتساعد تطرّي وتخفف لون وملمس الندبات سواء كانت من عمليات، حروق أو حتى كيلوييد. شفافة ومريحة على البشرة وبتنحط بسهولة، وبتشتغل على ترطيب المنطقة وتحسين مظهرها مع الاستخدام المستمر و مناسبة للجسم كله.", en: "Six medical-grade silicone scar sheets (1.5\" × 3\") that help flatten and fade surgical, burn and keloid scars." }
  },
  {
    id: "stila-heavens-hue-highlighter", brand: "stila", category: "face", badges: [], stock: "preorder",
    images: 11, post: "DWfBZq1CAYO", added: "2026-03-29",
    shades: [{ name: "Kitten (Shimmering Nude Pink)", color: "#BA986F" }, { name: "Transcendence", color: "#BBA16F" }, { name: "Bronze (Sun-Kissed Radiance)", color: "#BE9A6B" }, { name: "Opulence (White Pearl)", color: "#BCA36F" }],
    name: { ar: "Heaven's Hue Highlighter", en: "Heaven's Hue Highlighter" },
    desc: { ar: "هاي الهايلايتر Stila Heaven’s Hue Highlighter رح تعطيك لمعة خيااالية وطبيعية بنفس الوقت قوامها خفيف بيدوب بسهولة وبيعطي glow ناعم بدون ما يبين تقيل أو مبالغ فيه. إذا بدك إطلالة صحية ومشرقة كأنها من جوّا البشرة، هاد الخيار رح يعجبك كتير.", en: "A lightweight highlighter with a bouncy texture that melts into skin for a radiant, barely-there glow." }
  },
  {
    id: "medicube-glutathione-glow-serum", brand: "medicube", category: "skincare", badges: [], stock: "preorder",
    images: 10, post: "DWe-FXDiBkY", added: "2026-03-29",
    name: { ar: "Glutathione Glow Serum", en: "Glutathione Glow Serum" },
    desc: { ar: "سيروم Medicube Glutathione Glow، بيساعد يخفف البقع والتصبغات وآثار الحبوب، وبيعطي بشرتك إشراقة حلوة وطبيعية من أول استخدام، غير إنه بيملي الخطوط الرفيعة زي خطوط الابتسامة والجبهة وبيعطيك مظهر ممتلئ وأنعم… باختصار بشرة صحية و glowy.", en: "A glutathione serum that helps fade blemishes, spots and pigmentation for brighter, more radiant skin." }
  },
  {
    id: "kayali-eden-mini-replica-set", brand: "kayali", category: "fragrance", badges: ["limited", "set"], stock: "preorder",
    images: 10, post: "DWb3U8RCJ9R", added: "2026-03-28",
    name: { ar: "EDEN Mini Replica Set", en: "EDEN Mini Replica Set" },
    desc: { ar: "سيت إصدار محدود من كيالي فيه أربع عطور EDEN ميني بحجم ١٠ مل: تفاح، إجاص، دراق وليتشي.", en: "A limited-edition set of four 10 ml KAYALI Eden minis: Juicy Apple, Plush Pear, Sweet Peach and Sparkling Lychee." }
  },
  {
    id: "makeup-by-mario-ethereal-eyes-eyeshadow-palette", brand: "makeup-by-mario", category: "eyes", badges: [], stock: "preorder",
    images: 6, post: "DWbnC_YiKyK", added: "2026-03-28",
    name: { ar: "Ethereal Eyes Eyeshadow Palette", en: "Ethereal Eyes Eyeshadow Palette" },
    desc: { ar: "باليت MAKEUP BY MARIO Ethereal Eyes Eyeshadow Palette رح تعطيكي لوكات فخمة وناعمة بنفس الوقت فيها 12 لون مميز بين المات المخملي، الشيمر اللامع، والميتالك الطبيعي، يعني بتقدري تعملي لوك يومي هادي أو سهرة قوية بكل سهولة ألوانها بتندمج بسهوله وثباتها حلو، اختيار مثالي إذا بدك نتيجة مرتبة واحترافية بدون تعب.", en: "An iconic eye palette with 12 signature shades in glossy shimmer, sueded matte, and natural metallic finishes." }
  },
  {
    id: "guess-crossbody-bag", brand: "guess", category: "bags", badges: [], stock: "preorder",
    price: 70, images: 4, post: "", added: "2026-03-27",
    name: { ar: "Trixy Camera Crossbody (Black)", en: "Trixy Camera Crossbody (Black)" },
    desc: { ar: "شنتة كروس عملية بتنلبس كروس أو على الكتف، أصلية من Guess وجايبينها من أمريكا مع التاغ.", en: "A practical crossbody you can wear across the body or on the shoulder. Authentic Guess, brought from the US with tags." }
  },
  {
    id: "benefit-24-hr-brow-setter-gold-edition", brand: "benefit", category: "eyes", badges: ["limited"], stock: "preorder",
    price: 32, images: 10, post: "DWWvBF0CKaF", added: "2026-03-26",
    name: { ar: "24-HR Brow Setter Gold Edition", en: "24-HR Brow Setter Gold Edition" },
    desc: { ar: "جل تثبيت الحواجب من Benefit 24-HR Brow Setter بإصدار ذهبي مميز بيعطي حواجبك شكل مرتب وثابت طول اليوم، بيثبت كل شعرة بمكانها بدون ما يترك لون لأنه شفاف، وكمان بيعطيك لوك نظيف ومرتب لمده 24 ساعة.", en: "A limited-edition gold brow setter gel that shapes, tames and holds every hair for 24 hours." }
  },
  {
    id: "mary-may-niacinamide-vitamin-c-sheet-masks-30", brand: "mary-may", category: "skincare", badges: [], stock: "preorder",
    images: 11, post: "DWWuJ5OCMWy", added: "2026-03-26",
    name: { ar: "Niacinamide Vitamin C Sheet Masks (30)", en: "Niacinamide Vitamin C Sheet Masks (30)" },
    desc: { ar: "ماسك Mary & May Niacinamide + Vitamin C هو الحل السريع لبشرة أفتح وأنضر بيعطي إشراقة فورية وبيساعد يخفف التصبغات والبقع مع الاستخدام، وكمان مناسب للاستخدام اليومي لأنه لطيف وخالي من العطور إذا بشرتك باهتة وبدك glow طبيعي بدون تعب، هذا الماسك رح يصير من أساسياتك.", en: "Thirty Korean sheet masks with niacinamide and vitamin C for brighter, more even-looking skin." }
  },
  {
    id: "dkny-satchel-bag", brand: "dkny", category: "bags", badges: [], stock: "preorder",
    price: 120, images: 6, post: "", added: "2026-03-26",
    name: { ar: "Willa Tote (Camel)", en: "Willa Tote (Camel)" },
    desc: { ar: "شنتة يد أنيقة مع ستراب للكتف، أصلية من DKNY وجايبينها من أمريكا مع التاغ.", en: "An elegant handbag with a shoulder strap. Authentic DKNY, brought from the US with tags." }
  },
  {
    id: "eucerin-radiant-tone-dual-serum", brand: "eucerin", category: "skincare", badges: [], stock: "preorder",
    images: 4, post: "DV6er_RCCX5", added: "2026-03-15",
    name: { ar: "Radiant Tone Dual Serum", en: "Radiant Tone Dual Serum" },
    desc: { ar: "سيروم Eucerin Radiant Tone Dual Serum خيار ممتاز إذا بتعاني من البقع الداكنة وعدم توحّد لون البشرة. تركيبته فيها Thiamidol اللي بيساعد يخفف مظهر التصبغات الناتجة عن الشمس، التقدم بالعمر أو آثار الحبوب، ومع الاستخدام المنتظم بيساعد يعطيك بشرة أفتح وأنقى. كمان تركيبته لطيفة وبتناسب كل أنواع البشرة حتى الحساسة، فبتقدري تضيفيه لروتينك اليومي لبشرة أصفى ومشرقة اكتر.", en: "Formulated with Thiamidol, this serum helps visibly reduce the look of persistant dark spots due to sun exposure, aging, and imperfections and it’s suitable for all skin types, even sensitive skin." }
  },
  {
    id: "dkny-willa-satchel-burgundy", brand: "dkny", category: "bags", badges: [], stock: "preorder",
    price: 110, images: 10, post: "", added: "2026-03-14",
    name: { ar: "Willa Satchel (Burgundy)", en: "Willa Satchel (Burgundy)" },
    desc: { ar: "شنتة يد أنيقة مع ستراب للكتف، أصلية من DKNY وجايبينها من أمريكا مع التاغ.", en: "An elegant handbag with a shoulder strap. Authentic DKNY, brought from the US with tags." }
  },
  {
    id: "guess-embossed-logo-wallet-beige", brand: "guess", category: "wallets", badges: [], stock: "preorder",
    price: 35, images: 6, post: "", added: "2026-03-14",
    name: { ar: "Lorelei Zip Around Card Case (Cream White Logo)", en: "Lorelei Zip Around Card Case (Cream White Logo)" },
    desc: { ar: "محفظة نسائية أصلية من Guess، حجمها عملي وفيها مكان للكروت والمصاري. جايبينها من أمريكا مع التاغ.", en: "An authentic Guess women's wallet with room for cards and cash. Brought from the US with tags." }
  },
  {
    id: "nike-flex-train-sneakers-taupe", brand: "nike", category: "shoes", badges: [], stock: "preorder",
    price: 85, images: 2, post: "", added: "2026-03-14",
    name: { ar: "Flex Train Sneakers (Taupe)", en: "Flex Train Sneakers (Taupe)" },
    desc: { ar: "سنيكرز أصلي من Nike، خفيف ومريح للمشي والرياضة واللبس اليومي. جايبينه من أمريكا مع العلبة.", en: "Authentic Nike sneakers, light and comfortable for walking, workouts and everyday wear. Brought from the US in the box." }
  },
  {
    id: "inc-metal-chain-belt", brand: "inc", category: "accessories", badges: [], stock: "ready",
    price: 35, images: 4, post: "", added: "2026-03-13",
    name: { ar: "Metal Chain Belt", en: "Metal Chain Belt" },
    desc: { ar: "حزام نسائي أصلي من INC International Concepts، بيكمّل اللوك ببساطة. جايبينه من أمريكا مع التاغ.", en: "An authentic INC International Concepts women's belt that finishes any outfit. Brought from the US with tags." }
  },
  {
    id: "michael-kors-reversible-logo-belt", brand: "michael-kors", category: "accessories", badges: [], stock: "preorder",
    price: 55, images: 2, post: "", added: "2026-03-13",
    name: { ar: "Reversible Logo Belt with Logo Buckle", en: "Reversible Logo Belt with Logo Buckle" },
    desc: { ar: "حزام نسائي أصلي من Michael Kors، بيكمّل اللوك ببساطة. جايبينه من أمريكا مع التاغ.", en: "An authentic Michael Kors women's belt that finishes any outfit. Brought from the US with tags." }
  },
  {
    id: "calvin-klein-womens-logo-belt", brand: "calvin-klein", category: "accessories", badges: [], stock: "preorder",
    price: 55, images: 3, post: "", added: "2026-03-13",
    name: { ar: "Monogram Buckle Reversible Leather Belt", en: "Monogram Buckle Reversible Leather Belt" },
    desc: { ar: "حزام نسائي أصلي من Calvin Klein، بيكمّل اللوك ببساطة. جايبينه من أمريكا مع التاغ.", en: "An authentic Calvin Klein women's belt that finishes any outfit. Brought from the US with tags." }
  },
  {
    id: "guess-card-holder-burgundy", brand: "guess", category: "wallets", badges: [], stock: "preorder",
    price: 30, images: 5, post: "", added: "2026-03-13",
    name: { ar: "Card Holder (Burgundy)", en: "Card Holder (Burgundy)" },
    desc: { ar: "محفظة نسائية أصلية من Guess، حجمها عملي وفيها مكان للكروت والمصاري. جايبينها من أمريكا مع التاغ.", en: "An authentic Guess women's wallet with room for cards and cash. Brought from the US with tags." }
  },
  {
    id: "michael-kors-wallet-phone-case", brand: "michael-kors", category: "wallets", badges: [], stock: "ready",
    price: 65, images: 4, post: "", added: "2026-03-13",
    name: { ar: "Jet Set Large Nylon Smartphone Wristlet (Black)", en: "Jet Set Large Nylon Smartphone Wristlet (Black)" },
    desc: { ar: "محفظة نسائية أصلية من Michael Kors، حجمها عملي وفيها مكان للكروت والمصاري. جايبينها من أمريكا مع التاغ.", en: "An authentic Michael Kors women's wallet with room for cards and cash. Brought from the US with tags." }
  },
  {
    id: "calvin-klein-crossbody-bag", brand: "calvin-klein", category: "bags", badges: [], stock: "preorder",
    price: 85, images: 6, post: "", added: "2026-03-13",
    name: { ar: "Crossbody Bag", en: "Crossbody Bag" },
    desc: { ar: "شنتة كروس عملية بتنلبس كروس أو على الكتف، أصلية من Calvin Klein وجايبينها من أمريكا مع التاغ.", en: "A practical crossbody you can wear across the body or on the shoulder. Authentic Calvin Klein, brought from the US with tags." }
  },
  {
    id: "dkny-medium-satchel-bag", brand: "dkny", category: "bags", badges: [], stock: "preorder",
    price: 90, images: 7, post: "", added: "2026-03-13",
    name: { ar: "Paula Medium Faux Fur Tote (Black)", en: "Paula Medium Faux Fur Tote (Black)" },
    desc: { ar: "شنتة يد أنيقة مع ستراب للكتف، أصلية من DKNY وجايبينها من أمريكا مع التاغ.", en: "An elegant handbag with a shoulder strap. Authentic DKNY, brought from the US with tags." }
  },
  {
    id: "guess-shoulder-crossbody-bag-tan", brand: "guess", category: "bags", badges: [], stock: "preorder",
    price: 85, images: 7, post: "", added: "2026-03-13",
    name: { ar: "Noelle II Shoulder Bag (Tan)", en: "Noelle II Shoulder Bag (Tan)" },
    desc: { ar: "شنتة كروس عملية بتنلبس كروس أو على الكتف، أصلية من Guess وجايبينها من أمريكا مع التاغ.", en: "A practical crossbody you can wear across the body or on the shoulder. Authentic Guess, brought from the US with tags." }
  },
  {
    id: "guess-g-logo-canvas-tote-bag-beige-and-camel", brand: "guess", category: "bags", badges: [], stock: "ready",
    price: 85, images: 9, post: "", added: "2026-03-13",
    name: { ar: "G Status Canvas Tote (Natural/Cognac)", en: "G Status Canvas Tote (Natural/Cognac)" },
    desc: { ar: "شنتة توت واسعة بتوسع كل أغراضك، أصلية من Guess وجايبينها من أمريكا مع التاغ.", en: "A roomy tote that fits all your everyday essentials. Authentic Guess, brought from the US with tags." }
  },
  {
    id: "guess-g-logo-canvas-tote-bag-white", brand: "guess", category: "bags", badges: [], stock: "ready",
    price: 79, wasPrice: 85, images: 9, post: "", added: "2026-03-13",
    name: { ar: "G Status Canvas Tote (Off White)", en: "G Status Canvas Tote (Off White)" },
    desc: { ar: "شنتة توت واسعة بتوسع كل أغراضك، أصلية من Guess وجايبينها من أمريكا مع التاغ.", en: "A roomy tote that fits all your everyday essentials. Authentic Guess, brought from the US with tags." }
  },
  {
    id: "michael-kors-womens-bifold-wallet-signature-brow", brand: "michael-kors", category: "wallets", badges: [], stock: "preorder",
    price: 65, images: 4, post: "", added: "2026-03-13",
    name: { ar: "Medium Signature Logo Wallet (Brown)", en: "Medium Signature Logo Wallet (Brown)" },
    desc: { ar: "محفظة نسائية أصلية من Michael Kors، حجمها عملي وفيها مكان للكروت والمصاري. جايبينها من أمريكا مع التاغ.", en: "An authentic Michael Kors women's wallet with room for cards and cash. Brought from the US with tags." }
  },
  {
    id: "guess-wallet-and-phone-case-black", brand: "guess", category: "wallets", badges: [], stock: "preorder",
    price: 45, images: 4, post: "", added: "2026-03-13",
    name: { ar: "Laurel Large Zip Around Wallet (Black Logo)", en: "Laurel Large Zip Around Wallet (Black Logo)" },
    desc: { ar: "محفظة نسائية أصلية من Guess، حجمها عملي وفيها مكان للكروت والمصاري. جايبينها من أمريكا مع التاغ.", en: "An authentic Guess women's wallet with room for cards and cash. Brought from the US with tags." }
  },
  {
    id: "brumate-era-tumbler-30-oz", brand: "brumate", category: "home", badges: [], stock: "preorder",
    price: 50, images: 4, post: "", added: "2026-03-10",
    name: { ar: "Era Tumbler 30 oz (Mocha)", en: "Era Tumbler 30 oz (Mocha)" },
    desc: { ar: "Era Tumbler 30 oz الأصلية من BrüMate، بتحافظ على المشروب بارد لساعات. أصلية ١٠٠٪ وجايبينها من أمريكا.", en: "The original BrüMate Era Tumbler 30 oz, keeps drinks cold for hours. 100% authentic, brought from the US." }
  },
  {
    id: "tarte-cc-full-coverage-undereye-color-corrector", brand: "tarte", category: "face", badges: [], stock: "ready",
    price: 32, images: 14, post: "DVrlC0hiKIY", added: "2026-03-09",
    shades: [{ name: "Light-Medium Peach", color: "#DDA994" }, { name: "Medium-Tan Peach", color: "#B47F60" }, { name: "Orange", color: "#B85D42" }, { name: "Red", color: "#A53E35" }],
    name: { ar: "CC Full Coverage Undereye Color Corrector", en: "CC Full Coverage Undereye Color Corrector" },
    desc: { ar: "كونسيلر Tarte CC Full Coverage Undereye Color Corrector الحل المثالي للهالات والتصبغات تحت العين تركيبته كـ CC كونسيلر بتعطي تغطية عالية وبتوحد لون المنطقة تحت العين، فبتخفي الهالات واللون الغامق فوراً وبتعطي مظهر أفتح وأنعم. خفيف على البشرة وسهل الدمج.", en: "A multitasking, full coverage CC that supports the coverage of under-eye discolorations and dark circles." }
  },
  {
    id: "almond-clear-level-2-mandelic-acid-body-serum", brand: "almond-clear", category: "body", badges: [], stock: "ready",
    price: 35, images: 11, post: "DVpFOXoCNHn", added: "2026-03-08",
    name: { ar: "Level 2 Mandelic Acid Body Serum", en: "Level 2 Mandelic Acid Body Serum" },
    desc: { ar: "سيروم Almond Clear Level 2 الحل المثالي لمشاكل حبوب الجسم والـ folliculitis! تركيبته المتطورة مع حمض الماندليك بتساعد تقشر البشرة بلطف، تقلل الحبوب والالتهابات، وتوحد مظهر الجلد. مناسب لمناطق الظهر، الصدر، المؤخرة، الفخذين والكتفين، وبيشتغل على تنظيف المسام وتهدئة البشرة بدون ما يسبب جفاف.", en: "A body serum with mandelic acid for body acne and folliculitis on the back, chest, shoulders and thighs." }
  },
  {
    id: "almond-clear-face-body-wash", brand: "almond-clear", category: "body", badges: [], stock: "preorder",
    images: 9, post: "DVokFFKiJ9i", added: "2026-03-08",
    name: { ar: "Face & Body Wash", en: "Face & Body Wash" },
    desc: { ar: "غسول Almond Clear للوجه والجسم خيار رائع للي بشرتهم بتعاني من الحبوب أو التهاب بصيلات الشعر. تركيبته فيها حمض الماندليك اللي بيقشر البشرة بلطف وبيساعد يفتح المسام ويخفف الحبوب بدون ما ينشف البشرة، ومعاه مكونات نباتية مهدئة بتخلي البشرة أنظف وأنعم مع الاستخدام اليومي. مناسب للاستخدام اليومي على الوجه والجسم، وبيعطي إحساس بالنظافة والانتعاش مع تقليل ظهور الحبوب تدريجياً.", en: "A gentle everyday exfoliating wash with mandelic acid and botanicals for acne- and folliculitis-prone skin." }
  },
  {
    id: "sol-de-janeiro-jelly-perfume-balm-cheirosa-62", brand: "sol-de-janeiro", category: "fragrance", badges: ["new"], stock: "preorder",
    price: 25, wasPrice: 28, images: 19, post: "DVj88WrCFql", added: "2026-03-06",
    shades: [{ name: "Cheirosa 48", color: "#F076A2" }, { name: "Cheirosa 62", color: "#F8CB58" }, { name: "Cheirosa 68", color: "#F6A0AD" }, { name: "Cheirosa 40", color: "#EF7569" }],
    name: { ar: "Jelly Perfume Balm", en: "Jelly Perfume Balm" },
    desc: { ar: "عطر Jelly Perfume Balm من Sol de Janeiro، بلسم عطر صغير بيدخل بالجيب. اختاري الريحة من تحت.", en: "Sol de Janeiro Jelly Perfume Balm, a pocket-size solid perfume. Pick your scent below." }
  },
  {
    id: "tarte-macaron-blush-glow-duo", brand: "tarte", category: "cheeks", badges: [], stock: "preorder",
    images: 11, post: "DVj7Oy9iHlt", added: "2026-03-06",
    shades: [{ name: "honey blossom", color: "#F28C91" }, { name: "toasted coconut", color: "#CF9193" }, { name: "strawberry bliss", color: "#DA94A0" }, { name: "pink champagne", color: "#E884AA" }, { name: "birthday cake", color: "#CC6C89" }, { name: "red velvet", color: "#B93D51" }, { name: "raspberry jam", color: "#9B2C4A" }],
    name: { ar: "Macaron Blush & Glow Duo", en: "Macaron Blush & Glow Duo" },
    desc: { ar: "بلاشر Tarte Macaron Blush & Glow هو سر اللمعة واللون الحلو لخدودك تركيبة 2-in-1 بتجمع بين كريم ناعم وبودرة مضغوطة تقدري تستخدميهم لحالهم أو فوق بعض عشان تعطيكي لون مورّد طبيعي ولمعة ناعمة. غني بالبيبتايدز، الهيالورونيك أسيد وماراكوجا اللي بيساعدوا يرطبوا البشرة ويعطوها مظهر ممتلئ وصحي.", en: "A 2-in-1 blush duo of dreamy cream and baked radiant powder, with peptides and hyaluronic acid. Wear each alone or layered." }
  },
  {
    id: "chanel-lip-cheek-balm", brand: "chanel", category: "cheeks", badges: [], stock: "preorder",
    images: 4, post: "DVhX8ExCJ4z", added: "2026-03-05",
    name: { ar: "Lip & Cheek Balm", en: "Lip & Cheek Balm" },
    desc: { ar: "بلسم Chanel Lip & Cheek متعدد الاستخدامات، غني بزيت الكاميليا الحمراء تركيبته المغذية بتذوب على البشرة وبتعطي لون ناعم وطبيعي مناسب للشفايف والخدود، بخلي الشفايف تبين ممتلئة ولونها حيوي بطريقة أنيقة وبسيطة.", en: "A multi-use balm with red camellia oil that melts into lips and cheeks with a touch of colour." }
  },
  {
    id: "ordinary-volufiline-92-pal-isoleucine-1", brand: "the-ordinary", category: "skincare", badges: [], stock: "preorder",
    price: 28, images: 9, post: "DVblveGCJrq", added: "2026-03-03",
    name: { ar: "Volufiline 92% + Pal-Isoleucine 1%", en: "Volufiline 92% + Pal-Isoleucine 1%" },
    desc: { ar: "سيروم بيساعد يبين البشرة ممتلئة ومشدودة أكتر مصمم ليستهدف فقدان الحجم بالبشرة ويحسّن كثافتها، خصوصاً بالمناطق اللي بتبين فيها الفراغات مثل تحت العين، حوالين الخدود وخطوط الابتسامة بعطي مظهر ممتلئ وطبيعي للبشرة بدون تعقيد طريقة استخدامه سهلة: بتحطيه مباشرة على البشرة بعد المرطب، وما بدّه خلط مع زيوت أو منتجات تانية.", en: "A serum with 92% Volufiline and 1% Pal-Isoleucine that visibly plumps areas prone to volume loss, such as under the eyes and the cheeks." }
  },
  {
    id: "huda-beauty-power-pink-vanity-case", brand: "huda-beauty", category: "tools", badges: [], stock: "preorder",
    images: 4, post: "DVZiS63iFYC", added: "2026-03-02",
    name: { ar: "Power Pink Vanity Case", en: "Power Pink Vanity Case" },
    desc: { ar: "شنطة مكياج من هدى بيوتي باللون الزهري اللامع، واسعة وفيها أقسام قابلة للتعديل.", en: "Huda Beauty's roomy vanity case in glossy Power Pink, with compartments and a removable insert for all your makeup." }
  },
  {
    id: "huda-beauty-easy-bake-pressed-powder-phone-grip", brand: "huda-beauty", category: "face", badges: ["limited"], stock: "preorder",
    images: 5, post: "DVY-DGNiOCi", added: "2026-03-02",
    name: { ar: "Easy Bake Pressed Powder Phone Grip", en: "Easy Bake Pressed Powder Phone Grip" },
    desc: { ar: "بودرة Easy Bake المضغوطة من هدى بيوتي على شكل ماسكة جوال، للتلميع بأي وقت. خالية من التالك والعطور.", en: "A phone grip with Huda Beauty's Easy Bake pressed powder inside, for matte, shine-free touch-ups on the go. Talc and fragrance-free." }
  },
  {
    id: "tarte-shape-tape-hydrating-color-corrector", brand: "tarte", category: "face", badges: [], stock: "preorder",
    price: 35, images: 11, post: "DVYxgJIiB4X", added: "2026-03-02",
    shades: [{ name: "black", color: "#A957A7" }, { name: "red", color: "#AC5460" }, { name: "orange", color: "#C3737F" }, { name: "peach", color: "#DCA39F" }, { name: "blue", color: "#7F65C5" }, { name: "green", color: "#B6BFA1" }, { name: "pink", color: "#E7B4B4" }, { name: "yellow", color: "#E1BEA7" }, { name: "lavender", color: "#B37AB6" }, { name: "white", color: "#B774BA" }],
    name: { ar: "Shape Tape Hydrating Color Corrector", en: "Shape Tape Hydrating Color Corrector" },
    desc: { ar: "تارت كوريكتور بعمل تغطية قوية بس بنفس الوقت مرطّبة وما تنشف تحت العين، هاد هو الخيار الصح! بيوحّد لون البشرة، بفتح المنطقة، وبيعالج مظهر الهالات، التصبغات والاحمرار بطريقة طبيعية ومن غير ما يبين تقيل على البشرة. قوامه كريمي وناعم.", en: "A moisturising, full-coverage colour corrector that evens skin tone and neutralises dark spots and redness." }
  },
  {
    id: "hourglass-vanish-airbrush-concealer", brand: "hourglass", category: "face", badges: [], stock: "ready",
    price: 35, images: 11, post: "DVXEmFEiOgu", added: "2026-03-01",
    shades: [{ name: "Birch 1 - Very Fair - Neutral", color: "#C0A48C" }, { name: "Stone 1.3 - Very Fair - Cool Pink", color: "#C19F91" }, { name: "Sand 1.45 - Fair - Neutral", color: "#C9A28F" }, { name: "Creme 1.5 - Fair - Cool Pink", color: "#BF9981" }, { name: "Bisque 1.8 - Fair - Neutral", color: "#B58B77" }, { name: "Cotton 2 - Fair - Warm Golden", color: "#BA9E80" }, { name: "Willow 2.3 - Fair - Neutral", color: "#BF8974" }, { name: "Silk 2.5 - Light - Cool Pink", color: "#B68573" }, { name: "Oat 3 - Light - Warm Olive", color: "#C3A280" }, { name: "Ecru 3.3 - Light - Cool Rosy", color: "#C59A7D" }, { name: "Cedar 3.5 - Light - Neutral", color: "#BE9577" }, { name: "Drift 3.8 - Light - Warm Peach", color: "#B58170" }, { name: "Pearl 4 - Light Medium - Warm Rosy", color: "#B58474" }, { name: "Fawn 4.5 - Light Medium - Warm Golden", color: "#BC8E73" }, { name: "Sepia 5 - Light Medium - Warm Neutral", color: "#AE806F" }, { name: "Apricot 5.5 - Medium - Warm Rosy", color: "#B07F6F" }, { name: "Beech 6 - Medium - Warm Golden", color: "#AC7D6B" }, { name: "Khaki 6.25 - Medium - Warm Peach", color: "#B77F69" }, { name: "Sienna 6.5 - Medium - Cool Rosy", color: "#A57562" }, { name: "Suede 6.6 - Medium - Neutral", color: "#B07C6C" }, { name: "Topaz 7 - Medium - Warm Peach", color: "#AA7966" }, { name: "Dune 7.5 - Medium - Warm Golden", color: "#A97962" }, { name: "Flax 8 - Medium - Warm Olive", color: "#A47359" }, { name: "Valley 8.25 - Medium Deep - Warm Golden", color: "#B27D5F" }, { name: "Maple 8.5 - Medium Deep - Warm Peach", color: "#A17257" }, { name: "Umber 9 - Medium Deep - Warm Peach", color: "#996C53" }, { name: "Teak 9.5 - Medium Deep - Neutral", color: "#9C6E54" }, { name: "Brandy 10 - Medium Deep - Cool Pink", color: "#95644C" }, { name: "Velvet 10.5 - Deep - Cool Rosy", color: "#956049" }, { name: "Mocha 11 - Deep - Warm Olive", color: "#976245" }, { name: "Clove 11.4 - Rich Deep - Neutral", color: "#70453E" }, { name: "Anise 11.5 - Deep - Neutral Rosy", color: "#6C433D" }],
    shadesReady: ["Birch 1 - Very Fair - Neutral", "Stone 1.3 - Very Fair - Cool Pink", "Sand 1.45 - Fair - Neutral", "Creme 1.5 - Fair - Cool Pink", "Bisque 1.8 - Fair - Neutral", "Cotton 2 - Fair - Warm Golden", "Willow 2.3 - Fair - Neutral", "Silk 2.5 - Light - Cool Pink", "Oat 3 - Light - Warm Olive", "Ecru 3.3 - Light - Cool Rosy", "Cedar 3.5 - Light - Neutral", "Drift 3.8 - Light - Warm Peach", "Pearl 4 - Light Medium - Warm Rosy", "Fawn 4.5 - Light Medium - Warm Golden", "Sepia 5 - Light Medium - Warm Neutral", "Apricot 5.5 - Medium - Warm Rosy", "Beech 6 - Medium - Warm Golden", "Khaki 6.25 - Medium - Warm Peach", "Sienna 6.5 - Medium - Cool Rosy", "Suede 6.6 - Medium - Neutral", "Topaz 7 - Medium - Warm Peach", "Dune 7.5 - Medium - Warm Golden", "Flax 8 - Medium - Warm Olive", "Valley 8.25 - Medium Deep - Warm Golden", "Maple 8.5 - Medium Deep - Warm Peach", "Umber 9 - Medium Deep - Warm Peach", "Teak 9.5 - Medium Deep - Neutral", "Brandy 10 - Medium Deep - Cool Pink", "Velvet 10.5 - Deep - Cool Rosy", "Mocha 11 - Deep - Warm Olive", "Clove 11.4 - Rich Deep - Neutral", "Anise 11.5 - Deep - Neutral Rosy"],
    name: { ar: "Vanish Airbrush Concealer", en: "Vanish Airbrush Concealer" },
    desc: { ar: "كونسيلر Hourglass Vanish Airbrush بيعطيك تغطية كاملة من أول لمسة بدون ما يبين على البشرة، قوامه خفيف كتير بس بنفس الوقت بخبّي الهالات والعيوب بطريقة طبيعية وفينيش ايربرش ناعم كأنه فلتر. بثبت لحد 16 ساعة، ما بكتّل ولا بنشف تحت العين.", en: "A weightless liquid concealer that instantly delivers full, undetectable coverage with an airbrushed finish for up to 16-hour wear." }
  },
  {
    id: "medik8-crystal-retinal-6-night-serum", brand: "medik8", category: "skincare", badges: [], stock: "preorder",
    images: 11, post: "DVPNwMGCIvg", added: "2026-02-26",
    name: { ar: "Crystal Retinal 6 Night Serum", en: "Crystal Retinal 6 Night Serum" },
    desc: { ar: "سيروم Medik8 Crystal Retinal 6 بتركيبة بريتينالديهيد بتركيز فعّال تساعد على شدّ البشرة، تنعيم الملمس، وتقليل مظهر الخطوط الرفيعة والتجاعيد. غني بحمض الهيالورونيك لترطيب عميق يدوم طول الليل، وفيتامين E ليحمي البشرة ويعزز إشراقتها. خفيف على البشرة، سريع الامتصاص، ومثالي للاستخدام المسائي عشان تصحي وبشرتك أنعم، أصفى، ومشدودة أكتر.", en: "A firming night serum with retinaldehyde, hyaluronic acid and vitamin E. 30 ml." }
  },
  {
    id: "nyx-cant-stop-wont-stop-mattifying-powder", brand: "nyx", category: "face", badges: [], stock: "preorder",
    images: 7, post: "DVMGIcUCLIz", added: "2026-02-25",
    shades: [{ name: "Fair", color: "#FAD8B6" }, { name: "Light", color: "#F9D2AF" }, { name: "Light Medium", color: "#E9BDA0" }, { name: "Medium", color: "#E6B9A0" }, { name: "Golden", color: "#DEAC7E" }, { name: "Tan", color: "#D4A27E" }, { name: "Caramel", color: "#C38E6C" }, { name: "Mocha", color: "#B17651" }, { name: "Deep", color: "#895E42" }, { name: "Rich", color: "#5E3F35" }, { name: "Bright Translucent", color: "#E9E9EA" }, { name: "Bright Peach", color: "#EEAD90" }],
    name: { ar: "Can't Stop Won't Stop Mattifying Powder", en: "Can't Stop Won't Stop Mattifying Powder" },
    desc: { ar: "نيكس باودر هي الخيار المثالي إذا بدك لوك مطفي وناعم طول اليوم بدون ما تخرب الميكاب تركيبتها فيها بودرة الأرز اللي بتمتص الزيوت وبتخفف اللمعة، وبتعطي تغطية خفيفة بشكل طبيعي من غير ما تنشف البشرة أو تعطي لون.", en: "An all-day mattifying powder with oil-absorbing rice powder: no transfer, no smudging and a non-ashy finish." }
  },
  {
    id: "kiehls-hydrating-eye-cream-avocado", brand: "kiehls", category: "skincare", badges: [], stock: "preorder",
    price: 30, images: 11, post: "DVJjpQsiAMp", added: "2026-02-24",
    name: { ar: "Hydrating Eye Cream with Avocado", en: "Hydrating Eye Cream with Avocado" },
    desc: { ar: "كيلز كريم ترطيب المنطقه المحيطة بالعين يحتوي على زيت الأفوكادو اللي بيساعد على تجديد البشرة و بيعطي ترطيب فوري وبيدوم لفترة طويلة وبحسّن ملمس المنطقة تحت العين من أول استخدام.", en: "A hydrating eye cream with avocado oil that smooths, de-puffs and brightens under the eyes. Paraben- and fragrance-free." }
  },
  {
    id: "stanley-quencher-h2-0-flowstate-tumbler-40-oz", brand: "stanley", category: "home", badges: [], stock: "preorder",
    price: 55, images: 9, post: "", added: "2026-02-23",
    shades: [{ name: "Salt Ribbon", color: "#424C51" }, { name: "Shadow Green Ribbon", color: "#115D5B" }, { name: "Soft Pink Ribbon", color: "#D87581" }, { name: "Salt Gingerbread", color: "#9E9277" }, { name: "Shadow Green Plaid", color: "#154643" }, { name: "Shadow Green Bows", color: "#114F48" }, { name: "Popsicle Peppermint Stripe", color: "#D8618A" }],
    name: { ar: "Quencher H2.0 FlowState Tumbler 40 oz", en: "Quencher H2.0 FlowState Tumbler 40 oz" },
    desc: { ar: "Quencher H2.0 FlowState Tumbler 40 oz الأصلية من Stanley، بتحافظ على المشروب بارد لساعات. أصلية ١٠٠٪ وجايبينها من أمريكا.", en: "The original Stanley Quencher H2.0 FlowState Tumbler 40 oz, keeps drinks cold for hours. 100% authentic, brought from the US." }
  },
  {
    id: "stanley-quencher-protour-tumbler-40-oz", brand: "stanley", category: "home", badges: [], stock: "preorder",
    price: 50, images: 9, post: "", added: "2026-02-23",
    shades: [{ name: "Bedrock Gloss", color: "#AE998C" }, { name: "Blossom Gloss", color: "#EACCCC" }, { name: "Blossom Plaid", color: "#D0B1B5" }, { name: "Fig Gloss", color: "#553E43" }, { name: "Fig Pinstripe", color: "#604D56" }, { name: "Moab Pinstripe", color: "#B48785" }, { name: "Peat Moss Plaid", color: "#53503A" }],
    name: { ar: "Quencher ProTour Tumbler 40 oz", en: "Quencher ProTour Tumbler 40 oz" },
    desc: { ar: "Quencher ProTour Tumbler 40 oz الأصلية من Stanley، بتحافظ على المشروب بارد لساعات. أصلية ١٠٠٪ وجايبينها من أمريكا.", en: "The original Stanley Quencher ProTour Tumbler 40 oz, keeps drinks cold for hours. 100% authentic, brought from the US." }
  },
  {
    id: "calvin-klein-logo-slides-pink", brand: "calvin-klein", category: "shoes", badges: [], stock: "preorder",
    images: 6, post: "", added: "2026-02-23",
    name: { ar: "Arin Logo Beach Slides (Pink)", en: "Arin Logo Beach Slides (Pink)" },
    desc: { ar: "شبشب سلايد أصلي من Calvin Klein، مريح للبيت والبحر والطلعات. جايبينه من أمريكا مع التاغ.", en: "Authentic Calvin Klein slides, comfy for home, the beach and quick outings. Brought from the US with tags." }
  },
  {
    id: "laneige-juicepop-lip-oil-stain", brand: "laneige", category: "lips", badges: [], stock: "preorder",
    images: 4, post: "DVBEmyeCFX5", added: "2026-02-21",
    name: { ar: "JuicePop Lip Oil Stain", en: "JuicePop Lip Oil Stain" },
    desc: { ar: "لانيج ليب اويل وليب تينت، بيعطي ترطيب الليب اويل. وثبات لون التينت لمدة ١٢ ساعة.", en: "A lightweight lip tint with a water-to-oil formula that glides on smooth, nourishes lips, and gives juicy, buildable color that lasts up to 12 hours." }
  },
  {
    id: "michael-kors-logo-strap-camera-bag-luggage", brand: "michael-kors", category: "bags", badges: [], stock: "preorder",
    price: 100, images: 6, post: "", added: "2026-02-20",
    name: { ar: "Maeve Large Canvas Crossbody Bag (Luggage)", en: "Maeve Large Canvas Crossbody Bag (Luggage)" },
    desc: { ar: "شنتة كروس عملية بتنلبس كروس أو على الكتف، أصلية من Michael Kors وجايبينها من أمريكا مع التاغ.", en: "A practical crossbody you can wear across the body or on the shoulder. Authentic Michael Kors, brought from the US with tags." }
  },
  {
    id: "guess-quilted-mini-crossbody-bag-black", brand: "guess", category: "bags", badges: [], stock: "preorder",
    price: 75, images: 6, post: "", added: "2026-02-14",
    name: { ar: "Giully II Crossbody Bag (Black)", en: "Giully II Crossbody Bag (Black)" },
    desc: { ar: "شنتة كروس عملية بتنلبس كروس أو على الكتف، أصلية من Guess وجايبينها من أمريكا مع التاغ.", en: "A practical crossbody you can wear across the body or on the shoulder. Authentic Guess, brought from the US with tags." }
  },
  {
    id: "makeup-by-mario-jelly-jar-lip-cheek-balm", brand: "makeup-by-mario", category: "lips", badges: [], stock: "preorder",
    images: 8, post: "DUqZglniNFB", added: "2026-02-12",
    shades: [{ name: "Pink Sugar (Soft Pop of Pink)", color: "#EA4354" }, { name: "Pink Chai (Warm Pink Beige)", color: "#D2766B" }, { name: "Mauve Latte (Rosey Mauve)", color: "#A24C53" }, { name: "Berry Toasty (Rich Berry)", color: "#652821" }, { name: "Cherry Pie (Bright Neutral Red)", color: "#BB081B" }, { name: "Rose Crush (Warm Rosey Pink)", color: "#BC5553" }],
    name: { ar: "Jelly Jar Lip & Cheek Balm", en: "Jelly Jar Lip & Cheek Balm" },
    desc: { ar: "بلسم متعدد الاستخدام للشفايف والخدود، بتركيبة تذوب بسهولة على البشرة، مثالي للاستخدام السريع وأنتِ برا البيت ، فيكِ تحطيه فوق المكياج أو على بشرة نظيفة ليعطيك لوك طبيعي بأسلوب “no makeup”.", en: "A multi-use lip and cheek balm with a melting texture, for a no-makeup makeup look on its own or over makeup." }
  },
  {
    id: "makeup-by-mario-master-mattes-cream-eyeshadow", brand: "makeup-by-mario", category: "eyes", badges: [], stock: "preorder",
    images: 7, post: "DUoJx0piHf4", added: "2026-02-11",
    shades: [{ name: "Sandstone (Nude Pink)", color: "#C1927C" }, { name: "Mauve (Muted Mauve)", color: "#A67668" }, { name: "Taupe (Neutral Brownish)", color: "#946E51" }, { name: "Chestnut (Midtone Brown)", color: "#936148" }, { name: "Bisque (Peachy Creme)", color: "#DFB694" }, { name: "Espresso (Deep Neutral Brown)", color: "#5B3B2D" }, { name: "Sienna (Warm Brown)", color: "#8D5339" }, { name: "Blush (Rosy Pink)", color: "#C37F77" }, { name: "Black (Super Black)", color: "#E0E0E0" }, { name: "Slate (Blue Gray)", color: "#332D34" }],
    name: { ar: "Master Mattes Cream Eyeshadow", en: "Master Mattes Cream Eyeshadow" },
    desc: { ar: "ماريو ايشادو كريمي بتركيبة خفيفة جداً وسهلة الدمج، بتعطيكِ لمسة مطفية ناعمة، ثابتة طول اليوم، ما بتتجمع بخطوط الجفن، ومقاومة للتعرّق والرطوبة. ممتاز لللوك اليومي الناعم او سموكي لوك.", en: "A weightless cream eyeshadow with a soft matte finish that's crease-proof and resists sweat and humidity all day." }
  },
  {
    id: "too-faced-fairytale-crush-blush-highlighter", brand: "too-faced", category: "cheeks", badges: ["limited"], stock: "ready",
    price: 28, wasPrice: 38, images: 8, post: "DUoGTu8iDX2", added: "2026-02-11",
    name: { ar: "Fairytale Crush Blush & Highlighter Palette", en: "Fairytale Crush Blush & Highlighter Palette" },
    desc: { ar: "باليت توفيسد اصدار محدود يحتوي على هايلايتر و بلشر كريمي ، وباودر بلش، الوانه ناعمه وبيعطي جلو ناعمة.", en: "A limited-edition face palette with Moon Crush highlighter, a cream blush and two Cloud Crush blushes." }
  },
  {
    id: "too-faced-dream-little-dream-blush-lip-gloss-set", brand: "too-faced", category: "cheeks", badges: ["limited", "set"], stock: "ready",
    price: 40, images: 8, post: "DUoFPqiCJ1g", added: "2026-02-11",
    name: { ar: "Dream a Little Dream Blush & Lip Gloss Set", en: "Dream a Little Dream Blush & Lip Gloss Set" },
    desc: { ar: "سيت توفيسد تحتوي على باورد بلش بدرجة candy clouds ، و ليب اويل بدرجة pink sherbet بيعطي ترطيب ولمعه خفيفه.", en: "Includes: Full Size Cloud Crush Blurring Blush in Candy Clouds and Full Size Kissing Jelly Lip Oil Gloss in Limited Edition Shade Pink Sherbet." }
  },
  {
    id: "laura-mercier-translucent-loose-setting-powder", brand: "laura-mercier", category: "face", badges: [], stock: "preorder",
    images: 11, post: "DUoAs1aiA38", added: "2026-02-11",
    shades: [{ name: "Translucent", color: "#CDAF96" }, { name: "Translucent Honey", color: "#D3B18C" }, { name: "Translucent Medium Deep", color: "#C8916C" }, { name: "Tone-Up", color: "#DDBBB7" }],
    name: { ar: "Translucent Loose Setting Powder", en: "Translucent Loose Setting Powder" },
    desc: { ar: "بودرة Laura Mercier ، تثبت المكياج بكل خفة ونعومة، تندمج بسهولة وتعطيك ثبات يوصل لحد 16 ساعة وتحكم باللمعان لغاية 24 ساعة، ممتازة للبشرة الدهنية والعادية، بدون ما تحسّيها تقيلة أو تبين على الوجه، وبتعطي لوك ثابت، مطفي، ومرتب طول اليوم.", en: "Easy-to-apply, loose powder that blends effortlessly to set makeup for up to 16 hours of wear and 24-hour shine control that is best for oily to normal skin types." }
  },
  {
    id: "adidas-womens-running-shoes-white", brand: "adidas", category: "shoes", badges: [], stock: "preorder",
    price: 55, images: 8, post: "", added: "2026-02-09",
    name: { ar: "Galaxy 7 Running Shoes (White)", en: "Galaxy 7 Running Shoes (White)" },
    desc: { ar: "سنيكرز أصلي من adidas، خفيف ومريح للمشي والرياضة واللبس اليومي. جايبينه من أمريكا مع العلبة.", en: "Authentic adidas sneakers, light and comfortable for walking, workouts and everyday wear. Brought from the US in the box." }
  },
  {
    id: "charlotte-tilbury-iconic-magic-mini-skin-set", brand: "charlotte-tilbury", category: "skincare", badges: ["limited", "set"], stock: "preorder",
    images: 5, post: "DUbI4o8CMhm", added: "2026-02-06",
    name: { ar: "Iconic Magic Mini Skin Set", en: "Iconic Magic Mini Skin Set" },
    desc: { ar: "مجموعه من تشارلوت تيلبري فيها مرطب وسيروم و جواشا، لترطيب عميق واعطاء نضاره للبشرة.", en: "Includes: 2 mini skincare icons: Charlotte’s Magic Cream, Charlotte’s Magic Serum Crystal Elixir. Plus, the limited-edition white quartz gua sha." }
  },
  {
    id: "clarins-lip-comfort-hydrating-oil", brand: "clarins", category: "lips", badges: [], stock: "preorder",
    images: 11, post: "DUbHgRoiLBN", added: "2026-02-06",
    shades: [{ name: "01 Honey", color: "#F09319" }, { name: "02 Raspberry", color: "#DC296C" }, { name: "03 Cherry", color: "#98000A" }, { name: "04 Pitaya", color: "#F5699D" }, { name: "08 Strawberry", color: "#DF2A3F" }, { name: "10 Plum", color: "#700338" }],
    name: { ar: "Lip Comfort Hydrating Oil", en: "Lip Comfort Hydrating Oil" },
    desc: { ar: "كلارنس ليب اويل ، بيعطي ترطيب قوي للشفايف مع لمعه حلوه و لون كتير حلو.", en: "A hydrating lip oil that nourishes, protects and visibly repairs lips with a glossy tint." }
  },
  {
    id: "nyx-smushy-matte-lip-balm", brand: "nyx", category: "lips", badges: [], stock: "preorder",
    price: 14, images: 11, post: "DUXZMYlCBiR", added: "2026-02-05",
    shades: [{ name: "Sugar Smush", color: "#A88FD3" }, { name: "Swipe Sesh", color: "#D65376" }, { name: "Sweet Smack", color: "#FB4C75" }, { name: "She's Serving", color: "#D72478" }, { name: "Snuggle Szn", color: "#BB5D60" }, { name: "Soft Smile", color: "#A16A48" }, { name: "Swipe 2 Smooth", color: "#841821" }, { name: "Smudge Fudge", color: "#762B2B" }, { name: "Soft Sorbe", color: "#ED1D25" }, { name: "Sassy Stuff", color: "#C71547" }, { name: "Squeeze N Sizzle", color: "#9C1540" }, { name: "Silly Sippin", color: "#A6224F" }],
    name: { ar: "Smushy Matte Lip Balm", en: "Smushy Matte Lip Balm" },
    desc: { ar: "مات ليب بالم من نيكس، بيعطي ترطيب قوي ولون طبيعي وبيجي مات، بدون ما ينشف الشفايف.", en: "Soft-matte buildable lip color infused with mochi rice powder and sugar ceramides." }
  },
  {
    id: "nyx-buttermelt-highlighter", brand: "nyx", category: "face", badges: [], stock: "ready",
    price: 14, images: 11, post: "DUXYNAQCChW", added: "2026-02-05",
    shades: [{ name: "05 Bright Butta", color: "#E4D2BD" }, { name: "10 Glaze it Butta", color: "#EEC3A7" }, { name: "15 U Butta Werk", color: "#F8B7CF" }, { name: "20 Butta Mint", color: "#B5D2C3" }, { name: "25 Butta Than Gold", color: "#E9D0A2" }, { name: "30 Butta Bling", color: "#EDB275" }, { name: "35 Butta in Bronze", color: "#DE9C80" }, { name: "40 No 1 Butta", color: "#D2BADD" }, { name: "45 Butta In Black", color: "#967D7A" }],
    shadesReady: ["15 U Butta Werk"],
    name: { ar: "Buttermelt Highlighter", en: "Buttermelt Highlighter" },
    desc: { ar: "هايلايتر نيكس بتر ملت، بيندمج بسهوله على البشرة زي الكريم بيعطي لمعه قوية وناعمة.", en: "A shimmer highlighter that blends like a powder and glides like butter for a high-impact glow." }
  },
  {
    id: "caudalie-pore-minimizing-instant-detox-mask", brand: "caudalie", category: "skincare", badges: [], stock: "preorder",
    price: 45, images: 11, post: "DUWGDqXCIn3", added: "2026-02-04",
    name: { ar: "Pore Minimizing Instant Detox Mask", en: "Pore Minimizing Instant Detox Mask" },
    desc: { ar: "كودالي ماسك للتنظيف العميق، طين بينقّي البشرة وبسحب الاوساخ منها، وبيشد المسام خلال 10 دقايقى بصقر المسام مع الوقت، وبيعطي نضارة من أول استعمال.", en: "A clay mask that cleanses and visibly tightens pores in as little as 10 minutes for clear-looking, more luminous skin 75 ml / 45 jds 35 ml / 32 jds." }
  },
  {
    id: "michael-kors-logo-jet-set-crossbody-bag", brand: "michael-kors", category: "bags", badges: [], stock: "preorder",
    price: 85, images: 8, post: "", added: "2026-02-04",
    name: { ar: "Jet Set Small Logo Smartphone Convertible Crossbody Bag (Brown/Acorn)", en: "Jet Set Small Logo Smartphone Convertible Crossbody Bag (Brown/Acorn)" },
    desc: { ar: "شنتة كروس عملية بتنلبس كروس أو على الكتف، أصلية من Michael Kors وجايبينها من أمريكا مع التاغ.", en: "A practical crossbody you can wear across the body or on the shoulder. Authentic Michael Kors, brought from the US with tags." }
  },
  {
    id: "dkny-mini-tote-bag-burgundy", brand: "dkny", category: "bags", badges: [], stock: "ready",
    price: 70, wasPrice: 78, images: 8, post: "", added: "2026-02-04",
    name: { ar: "Mini Handle Logo-Debossed Tote Bag (Burgundy)", en: "Mini Handle Logo-Debossed Tote Bag (Burgundy)" },
    desc: { ar: "شنتة توت واسعة بتوسع كل أغراضك، أصلية من DKNY وجايبينها من أمريكا مع التاغ.", en: "A roomy tote that fits all your everyday essentials. Authentic DKNY, brought from the US with tags." }
  },
  {
    id: "clarins-tinted-oleo-serum-foundation", brand: "clarins", category: "face", badges: [], stock: "preorder",
    price: 50, images: 4, post: "DUTZ4dTCDIS", added: "2026-02-03",
    name: { ar: "Tinted Oleo-Serum Foundation", en: "Tinted Oleo-Serum Foundation" },
    desc: { ar: "فاونديشن سيروم خفيف كتير من كلارنس، بيرطّب وبيغذّي البشرة و بيعطي تغطية ناعمة ولمعة حلوة بدون ما يدهّن الوجه ثابت وفينيشه ساتان، كأنك حاطة ميكب خفيف طبيعي جداً.", en: "A tinted serum foundation infused with oils for a long-wearing satin finish and a luminous, bare-skin glow." }
  },
  {
    id: "dr-melaxin-peel-shot-kojic-acid-turmeric-body", brand: "dr-melaxin", category: "body", badges: [], stock: "preorder",
    price: 32, images: 4, post: "DUQELIrCIrL", added: "2026-02-02",
    name: { ar: "Peel Shot Kojic Acid Turmeric Body Spray", en: "Peel Shot Kojic Acid Turmeric Body Spray" },
    desc: { ar: "سبراي تقشير للجسم بيشيل الخلايا الميتة بلطف ويخلي الملمس أنعم من أول استخدام غني بالكوجيك أسيد والكركم للتفتيح، ومع فيتامينات B,C,E بيعطي لمعة صحّية و ممتاز للجلد المحبّب وتوحيد اللون.", en: "A body exfoliating spray with AHA, PHA, turmeric and kojic acid that smooths bumpy skin and evens tone." }
  },
  {
    id: "charlotte-tilbury-airbrush-flawless-blur", brand: "charlotte-tilbury", category: "face", badges: [], stock: "preorder",
    price: 40, images: 11, post: "DUC4ksqCM5v", added: "2026-01-28",
    shades: [{ name: "1 Fair", color: "#F8E1D9" }, { name: "1.5 Fair", color: "#F0E0D2" }, { name: "2 Fair", color: "#F1D8CC" }, { name: "2.5 Fair", color: "#EFD8C9" }, { name: "3 Fair", color: "#EDD0C0" }, { name: "3.5 Fair", color: "#EACCB4" }, { name: "4 Fair-Medium", color: "#EEC7B4" }, { name: "4.5 Fair-Medium", color: "#EECCA3" }, { name: "5 Medium", color: "#F1C7A7" }, { name: "5.5 Medium", color: "#E0B48E" }, { name: "6 Medium", color: "#EFC097" }, { name: "6.5 Medium", color: "#DFB58A" }, { name: "7 Medium", color: "#EEBF9A" }, { name: "7.5 Medium", color: "#EABA8A" }, { name: "8 Medium-Tan", color: "#E5BA8B" }, { name: "8.5 Medium-Tan", color: "#EBB77E" }, { name: "9 Tan", color: "#DEA380" }, { name: "9.5 Tan", color: "#E0AC70" }, { name: "10 Tan", color: "#DCA270" }, { name: "10.5 Tan", color: "#DAA46E" }, { name: "11 Tan", color: "#CB9265" }, { name: "11.5 Tan", color: "#E29F63" }, { name: "12 Tan-Deep", color: "#DE975B" }, { name: "12.5 Tan-Deep", color: "#B9855A" }, { name: "13 Deep", color: "#BE805A" }, { name: "13.5 Deep", color: "#C08248" }, { name: "14 Deep", color: "#B37454" }, { name: "14.5 Deep", color: "#B16F42" }, { name: "15 Deep", color: "#956147" }, { name: "15.5 Deep", color: "#855B42" }, { name: "16 Deep", color: "#7B503D" }, { name: "16.5 Deep", color: "#644730" }, { name: "17 Deep", color: "#624632" }, { name: "17.5 Deep", color: "#442E23" }],
    name: { ar: "Airbrush Flawless Blur Concealer", en: "Airbrush Flawless Blur Concealer" },
    desc: { ar: "تشارلوت تيلبري كونسيلر، تغطيته جداً عالية، ما بخطط تحت العين ابداً، و بيعطي مات فينيش وترطيبه عالي.", en: "A full-coverage, natural-matte concealer with up to 24 hours of crease-free wear." }
  },
  {
    id: "sephora-hot-plumping-lip-gloss-tabasco-edition", brand: "sephora", category: "lips", badges: ["limited"], stock: "preorder",
    price: 22, images: 4, post: "DT-wjkUCI-6", added: "2026-01-26",
    name: { ar: "Hot Plumping Lip Gloss – Tabasco Edition", en: "Hot Plumping Lip Gloss – Tabasco Edition" },
    desc: { ar: "سيفورا ليب جلوس بيعطي نفخه ولمعة للشفايف، مستوحى من صوصات تاباسكو الحارة.", en: "A plumping lip gloss inspired by Tabasco hot sauces, for fuller-looking, shiny lips." }
  },
  {
    id: "michael-kors-crossbody-handbag", brand: "michael-kors", category: "bags", badges: [], stock: "ready",
    price: 78, wasPrice: 90, images: 6, post: "", added: "2026-01-25",
    name: { ar: "Jet Set Large Printed Logo Crossbody Bag (Vanilla)", en: "Jet Set Large Printed Logo Crossbody Bag (Vanilla)" },
    desc: { ar: "شنتة كروس عملية بتنلبس كروس أو على الكتف، أصلية من Michael Kors وجايبينها من أمريكا مع التاغ.", en: "A practical crossbody you can wear across the body or on the shoulder. Authentic Michael Kors, brought from the US with tags." }
  },
  {
    id: "michael-kors-crossbody-bag", brand: "michael-kors", category: "bags", badges: [], stock: "preorder",
    price: 100, images: 6, post: "", added: "2026-01-25",
    name: { ar: "Jet Set Travel Large Signature Logo Camera Crossbody Bag (Brown)", en: "Jet Set Travel Large Signature Logo Camera Crossbody Bag (Brown)" },
    desc: { ar: "شنتة كروس عملية بتنلبس كروس أو على الكتف، أصلية من Michael Kors وجايبينها من أمريكا مع التاغ.", en: "A practical crossbody you can wear across the body or on the shoulder. Authentic Michael Kors, brought from the US with tags." }
  },
  {
    id: "tommy-hilfiger-mens-sport-watch-black", brand: "tommy-hilfiger", category: "men", badges: [], stock: "preorder",
    price: 75, images: 3, post: "", added: "2026-01-25",
    name: { ar: "Men's Sport Watch (Black)", en: "Men's Sport Watch (Black)" },
    desc: { ar: "هدية رجالية أصلية من Tommy Hilfiger بعلبتها الأصلية، بتزبط كهدية للعيد أو المناسبات.", en: "An authentic Tommy Hilfiger men's piece in its original gift box — an easy gift for Eid or any occasion." }
  },
  {
    id: "tommy-hilfiger-mens-leather-bracelet", brand: "tommy-hilfiger", category: "men", badges: [], stock: "preorder",
    price: 50, images: 6, post: "", added: "2026-01-25",
    shades: [{ name: "Brown", color: "#DBD7D8" }, { name: "Blue", color: "#DAD6D9" }],
    shadesReady: [],
    name: { ar: "Men's Leather Bracelet", en: "Men's Leather Bracelet" },
    desc: { ar: "هدية رجالية أصلية من Tommy Hilfiger بعلبتها الأصلية، بتزبط كهدية للعيد أو المناسبات.", en: "An authentic Tommy Hilfiger men's piece in its original gift box — an easy gift for Eid or any occasion." }
  },
  {
    id: "tommy-hilfiger-mens-crossbody-bag", brand: "tommy-hilfiger", category: "men", badges: [], stock: "ready",
    price: 70, images: 7, post: "", added: "2026-01-25",
    name: { ar: "Pebble Grain Logo Crossbody Reporter Bag (Black)", en: "Pebble Grain Logo Crossbody Reporter Bag (Black)" },
    desc: { ar: "هدية رجالية أصلية من Tommy Hilfiger بعلبتها الأصلية، بتزبط كهدية للعيد أو المناسبات.", en: "An authentic Tommy Hilfiger men's piece in its original gift box — an easy gift for Eid or any occasion." }
  },
  {
    id: "tommy-hilfiger-mens-knit-scarf", brand: "tommy-hilfiger", category: "men", badges: [], stock: "preorder",
    price: 35, images: 4, post: "", added: "2026-01-25",
    name: { ar: "Men's Knit Scarf", en: "Men's Knit Scarf" },
    desc: { ar: "هدية رجالية أصلية من Tommy Hilfiger بعلبتها الأصلية، بتزبط كهدية للعيد أو المناسبات.", en: "An authentic Tommy Hilfiger men's piece in its original gift box — an easy gift for Eid or any occasion." }
  },
  {
    id: "guess-mens-leather-wallet-rfid", brand: "guess", category: "men", badges: [], stock: "preorder",
    price: 45, images: 8, post: "", added: "2026-01-25",
    name: { ar: "Men's Logo Leather Wallet with Coin Pocket (RFID, Charcoal)", en: "Men's Logo Leather Wallet with Coin Pocket (RFID, Charcoal)" },
    desc: { ar: "هدية رجالية أصلية من Guess بعلبتها الأصلية، بتزبط كهدية للعيد أو المناسبات.", en: "An authentic Guess men's piece in its original gift box — an easy gift for Eid or any occasion." }
  },
  {
    id: "michael-kors-mens-slim-billfold-wallet", brand: "michael-kors", category: "men", badges: [], stock: "preorder",
    price: 50, images: 3, post: "", added: "2026-01-25",
    name: { ar: "Men's Signature Slim Logo Billfold Wallet (Black)", en: "Men's Signature Slim Logo Billfold Wallet (Black)" },
    desc: { ar: "هدية رجالية أصلية من Michael Kors بعلبتها الأصلية، بتزبط كهدية للعيد أو المناسبات.", en: "An authentic Michael Kors men's piece in its original gift box — an easy gift for Eid or any occasion." }
  },
  {
    id: "guess-logo-jacquard-hobo-bag", brand: "guess", category: "bags", badges: [], stock: "ready",
    price: 45, images: 8, post: "", added: "2026-01-25",
    shades: [{ name: "Brown Logo", color: "#B79078" }, { name: "Black Logo", color: "#7C7C7C" }],
    shadesReady: [],
    name: { ar: "Whitney Mini Hobo", en: "Whitney Mini Hobo" },
    desc: { ar: "شنتة كتف ناعمة وعملية للطلعات اليومية، أصلية من Guess وجايبينها من أمريكا مع التاغ.", en: "A soft, practical shoulder bag for everyday outings. Authentic Guess, brought from the US with tags." }
  },
  {
    id: "guess-womens-quilted-sneakers-white-and-gold", brand: "guess", category: "shoes", badges: [], stock: "preorder",
    price: 75, images: 2, post: "", added: "2026-01-25",
    name: { ar: "Women's Quilted Sneakers (White & Gold)", en: "Women's Quilted Sneakers (White & Gold)" },
    desc: { ar: "سنيكرز أصلي من Guess، خفيف ومريح للمشي والرياضة واللبس اليومي. جايبينه من أمريكا مع العلبة.", en: "Authentic Guess sneakers, light and comfortable for walking, workouts and everyday wear. Brought from the US in the box." }
  },
  {
    id: "ordinary-rice-lipids-ectoin-moisturizer", brand: "the-ordinary", category: "skincare", badges: [], stock: "preorder",
    price: 20, images: 4, post: "DT5kDFDiC31", added: "2026-01-24",
    name: { ar: "Rice Lipids + Ectoin Moisturizer", en: "Rice Lipids + Ectoin Moisturizer" },
    desc: { ar: "مرطب من ذا اورديناري ، بيعطي ترطيب عميق وبهدي البشرة، خصوصًا الحساسة والمتهيّجة و بساعد على تقليل الاحمرار وتقوية حاجز البشرة بقوام خفيف وسريع الامتصاص.", en: "An ultra-light moisturiser with rice lipids and ectoin that soothes redness and hydrates dry skin for 24 hours." }
  },
  {
    id: "madden-girl-crossbody-phone-bag-magenta", brand: "madden-girl", category: "bags", badges: [], stock: "preorder",
    price: 45, wasPrice: 55, images: 10, post: "", added: "2026-01-23",
    name: { ar: "Crossbody Phone Bag (Magenta)", en: "Crossbody Phone Bag (Magenta)" },
    desc: { ar: "شنتة كروس عملية بتنلبس كروس أو على الكتف، أصلية من Madden Girl وجايبينها من أمريكا مع التاغ.", en: "A practical crossbody you can wear across the body or on the shoulder. Authentic Madden Girl, brought from the US with tags." }
  },
  {
    id: "coach-signature-corner-zip-wristlet", brand: "coach", category: "wallets", badges: [], stock: "preorder",
    price: 40, wasPrice: 60, images: 6, post: "", added: "2026-01-23",
    name: { ar: "Corner Zip Wristlet in Signature Canvas (Light Brown/Brown)", en: "Corner Zip Wristlet in Signature Canvas (Light Brown/Brown)" },
    desc: { ar: "محفظة نسائية أصلية من Coach، حجمها عملي وفيها مكان للكروت والمصاري. جايبينها من أمريكا مع التاغ.", en: "An authentic Coach women's wallet with room for cards and cash. Brought from the US with tags." }
  },
  {
    id: "michael-kors-zip-wallet-red", brand: "michael-kors", category: "wallets", badges: [], stock: "ready",
    price: 65, images: 3, post: "", added: "2026-01-23",
    name: { ar: "Medium Crossgrain Leather Wallet (Bright Red)", en: "Medium Crossgrain Leather Wallet (Bright Red)" },
    desc: { ar: "محفظة نسائية أصلية من Michael Kors، حجمها عملي وفيها مكان للكروت والمصاري. جايبينها من أمريكا مع التاغ.", en: "An authentic Michael Kors women's wallet with room for cards and cash. Brought from the US with tags." }
  },
  {
    id: "tommy-hilfiger-mens-leather-wallet-gift-set", brand: "tommy-hilfiger", category: "men", badges: ["set"], stock: "preorder",
    price: 50, images: 5, post: "", added: "2026-01-23",
    name: { ar: "Pebbled Leather Wallet & Keychain Set (Black)", en: "Pebbled Leather Wallet & Keychain Set (Black)" },
    desc: { ar: "هدية رجالية أصلية من Tommy Hilfiger بعلبتها الأصلية، بتزبط كهدية للعيد أو المناسبات.", en: "An authentic Tommy Hilfiger men's piece in its original gift box — an easy gift for Eid or any occasion." }
  },
  {
    id: "calvin-klein-mens-wallet-key-fob-gift-set", brand: "calvin-klein", category: "men", badges: ["set"], stock: "preorder",
    price: 50, images: 2, post: "", added: "2026-01-23",
    name: { ar: "Men's RFID Slimfold Wallet & Key Fob Set", en: "Men's RFID Slimfold Wallet & Key Fob Set" },
    desc: { ar: "هدية رجالية أصلية من Calvin Klein بعلبتها الأصلية، بتزبط كهدية للعيد أو المناسبات.", en: "An authentic Calvin Klein men's piece in its original gift box — an easy gift for Eid or any occasion." }
  },
  {
    id: "dior-forever-skin-bronze", brand: "dior", category: "face", badges: [], stock: "preorder",
    price: 55, images: 11, post: "DTv1Q44CN5Y", added: "2026-01-20",
    shades: [{ name: "01", color: "#C1785C" }, { name: "02", color: "#996046" }, { name: "03", color: "#A25F45" }, { name: "04", color: "#AA592F" }, { name: "05", color: "#89401D" }, { name: "06", color: "#833925" }],
    name: { ar: "Forever Skin Bronze", en: "Forever Skin Bronze" },
    desc: { ar: "برونزر جديد من ديور يندمج مع البشرة بكل نعومة، وبيعطيك لمسة برونزية طبيعية وكأنها تان خفيف بتقدري تبني اللون على راحتك، ثابت لفترة طويلة، وبحافظ على ترطيب وراحة البشرة طول اليوم.", en: "A bronzer that melts into the skin for a natural, buildable sun-kissed finish, with all-day comfort." }
  },
  {
    id: "euthymol-whitening-toothpaste", brand: "euthymol", category: "wellness", badges: [], stock: "preorder",
    images: 4, post: "DTlEjDXiPyj", added: "2026-01-16",
    name: { ar: "Whitening Toothpaste", en: "Whitening Toothpaste" },
    desc: { ar: "معجون الاسنان للتبيض من يوثيمول, يزيل البقع الموجودة على الاسنان ويمنع ظهور بقع جديدة، ينعش النفس لمدة ١٢ ساعة، ويقي الاسنان من التسوس والتهاب اللثة.", en: "A whitening toothpaste that removes stains, freshens breath for 12 hours and brightens teeth, with vitamin E and fluoride." }
  },
  {
    id: "nyx-brow-glue-crazy-lift", brand: "nyx", category: "eyes", badges: [], stock: "ready",
    price: 12, images: 12, post: "DTk-9R3CL19", added: "2026-01-16",
    name: { ar: "The Brow Glue Crazy Lift", en: "The Brow Glue Crazy Lift" },
    desc: { ar: "كريزي ليفت جل الحواجب من NYX، جل حواجب شفاف يرفع ويثبت الحواجب حتى ١٦ ساعه، بدون تكتل او ملمس قاسي، ومعه مشط مدمج.", en: "A clear brow gel with a built-in comb that lifts and locks every brow hair with a flake-proof, sweat-resistant hold." }
  },
  {
    id: "hairtamin-advanced-formula-biotin-capsules", brand: "hairtamin", category: "hair", badges: [], stock: "ready",
    price: 30, images: 12, post: "DTk-ZR_iPJs", added: "2026-01-16",
    name: { ar: "Advanced Formula Biotin Capsules", en: "Advanced Formula Biotin Capsules" },
    desc: { ar: "هيرتامين، يساعد في الحفاظ على شعر أقوى وأطول وأكثر سمكًا. يوقف التساقط و ينبت شعر جديد و يحسن من كوالتي الشعر و صحته.", en: "A daily capsule with 5000 mcg of biotin plus antioxidants and nutrients to support hair growth and strength." }
  },
  {
    id: "nyx-buttermelt-glaze-skin-tint-spf-30", brand: "nyx", category: "face", badges: [], stock: "preorder",
    price: 18, images: 11, post: "DTgHhayiGAw", added: "2026-01-14",
    shades: [{ name: "01 Whipped Butta", color: "#FBB381" }, { name: "02 Vanilla Bean Butta", color: "#E19A68" }, { name: "03 Cashew Butta", color: "#D38455" }, { name: "04 Almond Butta", color: "#D08149" }, { name: "05 Chai Butta", color: "#AB6234" }, { name: "06 Praline Butta", color: "#B36635" }, { name: "07 Toffee Butta", color: "#9B532A" }, { name: "08 Nutmeg Butta", color: "#7A3E1F" }, { name: "09 Hazelnut Butta", color: "#582914" }, { name: "10 Chocolate Butta", color: "#4E2E21" }],
    name: { ar: "Buttermelt Glaze Skin Tint SPF 30", en: "Buttermelt Glaze Skin Tint SPF 30" },
    desc: { ar: "بتر ميلت جليز من NYX, تنت يعطي تغطية متوسطة، يرطب البشرة و مناسب للإستخدام اليومي، مع واقي شمس SPF 30, يعطي البشرة لمعة صحية، متوفر بعده درجات.", en: "A glazed skin tint with SPF 30 and medium coverage that hydrates and wears for up to 12 hours." }
  },
  {
    id: "nyx-jumbo-eye-pencil", brand: "nyx", category: "eyes", badges: [], stock: "preorder",
    price: 12, images: 10, post: "DTgGmiGCMcj", added: "2026-01-14",
    shades: [{ name: "Yogurt", color: "#CF9E8B" }, { name: "French Fries", color: "#784E2E" }, { name: "Iced Mocha", color: "#8F6D51" }, { name: "Cottage Cheese", color: "#DBDCD9" }, { name: "Milk", color: "#D5D5D5" }, { name: "Black Bean", color: "#1E1E1E" }, { name: "Iced Latte", color: "#CC9A8F" }, { name: "Frosting", color: "#D9B6A2" }, { name: "Sherbert", color: "#FEAEB7" }, { name: "Donut", color: "#8786C1" }, { name: "Macaroon", color: "#99D4C8" }, { name: "Matcha", color: "#BCD578" }, { name: "Cupcake", color: "#F49CC0" }, { name: "Frappe", color: "#584238" }, { name: "Blueberry Pop", color: "#02496F" }, { name: "Eggplant", color: "#705076" }],
    name: { ar: "Jumbo Eye Pencil", en: "Jumbo Eye Pencil" },
    desc: { ar: "قلم كحل كريمي يمكن استخدامه كقلم كحلة ، ايشادو ، هايلايتر.", en: "An ultra-creamy, multi-use pencil to wear as eyeliner, eyeshadow or highlighter. Available in many shades." }
  },
  {
    id: "huda-beauty-easy-bake-airbrush-pressed-setting", brand: "huda-beauty", category: "face", badges: [], stock: "preorder",
    price: 40, images: 7, post: "DTNyrP4iKfN", added: "2026-01-07",
    shades: [{ name: "Ube Birthday Cake", color: "#F6C8D3" }, { name: "Pink Velvet Cookie", color: "#F6B5B4" }, { name: "Sugar Cookie Translucent", color: "#453F3F" }, { name: "Cherry Blossom Cake", color: "#FBD1D0" }, { name: "Pound Cake", color: "#FBE2C9" }, { name: "Peach Cupcake", color: "#FBD4C2" }, { name: "Banana Bread", color: "#FBCFA3" }, { name: "Kunafa Blondie", color: "#FBCD91" }, { name: "Cinnamon Bun", color: "#D99E72" }, { name: "Coco Truffle", color: "#B67D63" }],
    name: { ar: "Easy Bake Airbrush Pressed Setting Powder", en: "Easy Bake Airbrush Pressed Setting Powder" },
    desc: { ar: "بودرة مضغوطة فائقة النعومة، غير مسببة لانسداد المسام، خالية من التالك والعطور، توفر تحكمًا باللمعان لمدة تصل إلى 12 ساعة، وتمنح لمسة نهائية مطفية ناعمة دون تكتل على البشرة.", en: "An ultra-fine pressed setting powder that controls shine for a smooth airbrushed matte finish. Talc and fragrance-free." }
  },
  {
    id: "ordinary-uv-filters-spf-45-serum", brand: "the-ordinary", category: "skincare", badges: [], stock: "preorder",
    price: 27, images: 2, post: "DTLUYoKCEU7", added: "2026-01-06",
    name: { ar: "UV Filters SPF 45 Serum", en: "UV Filters SPF 45 Serum" },
    desc: { ar: "واقي شمس يرطّب البشرة، ويحميها من أضرار أشعة الشمس، ويمنحها مظهراً صحياً ومشرقاً، من دون أن يسبّب انسداد المسام • مناسب لجميع أنواع البشرة: العادية، الجافة، المختلطة، والدهنية.", en: "A lightweight serum sunscreen with SPF 45 and PA++++ that hydrates and protects without clogging pores." }
  },
  {
    id: "sephora-glossed-hydrating-lip-gloss", brand: "sephora", category: "lips", badges: [], stock: "preorder",
    images: 11, post: "DTIhzVZCL83", added: "2026-01-05",
    shades: [{ name: "01 Boss", color: "#EDEEF0" }, { name: "02 Lover", color: "#FAD0DE" }, { name: "03 Wild", color: "#EFC6E4" }, { name: "04 Unstoppable", color: "#D07362" }, { name: "05 Muse", color: "#FF9E97" }, { name: "06 Empowered", color: "#FE8E8A" }, { name: "07 Fearless", color: "#E98A8B" }, { name: "08 Trendsetter", color: "#FF75B1" }, { name: "09 Heartbreaker", color: "#EF4268" }, { name: "10 Self Made", color: "#FF5335" }, { name: "11 Limitless", color: "#F42130" }, { name: "12 Daring", color: "#C10C26" }, { name: "13 Invincible", color: "#F6886D" }, { name: "14 Powerful", color: "#843C39" }],
    name: { ar: "Glossed Hydrating Lip Gloss", en: "Glossed Hydrating Lip Gloss" },
    desc: { ar: "ليب غلوس من سيفورا بيرطب الشفايف وبيعطي لمعة ثابتة.", en: "A hydrating, long-wear lip gloss from Sephora Collection." }
  },
  {
    id: "sephora-blur-it-loose-setting-powder", brand: "sephora", category: "face", badges: [], stock: "preorder",
    price: 22, images: 12, post: "DTIhwAZiDon", added: "2026-01-05",
    shades: [{ name: "01 Brightening Pink", color: "#FDD7D7" }, { name: "02 Brightening Peach", color: "#FDCCB5" }, { name: "03 Brightening Banana", color: "#FDE1C0" }, { name: "04 Brightening Lilac", color: "#E6ABE3" }],
    name: { ar: "Blur It Loose Setting Powder", en: "Blur It Loose Setting Powder" },
    desc: { ar: "بودرة سائبة من سيفورا بتثبت المكياج وبتخفي المسام بلمسة ناعمة.", en: "A loose setting powder from Sephora Collection that blurs and sets makeup." }
  },
  {
    id: "huda-beauty-easy-bake-duo-loose-powder-cherry", brand: "huda-beauty", category: "face", badges: [], stock: "preorder",
    images: 9, post: "DS-cZK0iKkH", added: "2026-01-01",
    shades: [{ name: "Cherry Peach", color: "#F6D0C1" }, { name: "Pink Pumpkin", color: "#DE9170" }],
    name: { ar: "Easy Bake Duo Loose Powder", en: "Easy Bake Duo Loose Powder" },
    desc: { ar: "بودرة سائبة بلونين من هدى بيوتي، بتثبت وبتفتّح. اختاري اللون من تحت.", en: "A two-tone loose setting powder from Huda Beauty that sets, blurs and brightens. Pick your shade below." }
  },
  {
    id: "nyx-bridgerton-blush-duo-wallflower", brand: "nyx", category: "cheeks", badges: ["limited"], stock: "preorder",
    images: 4, post: "DS-cUx9iOoI", added: "2026-01-01",
    name: { ar: "Bridgerton Blush Duo – Wallflower", en: "Bridgerton Blush Duo – Wallflower" },
    desc: { ar: "بلشر ديو من نيكس من مجموعة Bridgerton بدرجة Wallflower.", en: "A two-shade powder blush from NYX's Bridgerton collection, in 01 Wallflower." }
  },
  {
    id: "laneige-midnight-minis-lip-gift-set", brand: "laneige", category: "lips", badges: ["limited", "set"], stock: "preorder",
    price: 27, images: 8, post: "DSxBN6fCICg", added: "2025-12-27",
    name: { ar: "Midnight Minis Lip Gift Set", en: "Midnight Minis Lip Gift Set" },
    desc: { ar: "سيت ميني من لانيج فيه ٣ ماسكات شفايف ليلية و٢ ليب بالم Glowy.", en: "A mini lip set with three Lip Sleeping Masks (Eggnog Latte, Chocolate, Caramel) and two Lip Glowy Balms (Vanilla, Sweet Candy)." }
  },
  {
    id: "nutrafol-womens-hair-growth-supplement", brand: "nutrafol", category: "hair", badges: [], stock: "preorder",
    images: 1, post: "DSseLl9iEjn", added: "2025-12-25",
    name: { ar: "Women's Hair Growth Supplement", en: "Women's Hair Growth Supplement" },
    desc: { ar: "مكمل غذائي مصمّم للنساء، يدعم نمو الشعر ويقلّل التساقط من الداخل بتركيبة غذائية متوازنة تساعد على تقوية الشعر وتحسين كثافته طريقة الاستخدام: 4 كبسولات يوميًا مع وجبة الطعام، ويُفضّل الاستمرار لعدة أشهر للحصول على أفضل النتائج.", en: "A hair growth supplement made for women that supports thicker, stronger hair and less shedding from within." }
  },
  {
    id: "homeoplasmine-multi-purpose-balm", brand: "homeoplasmine", category: "skincare", badges: [], stock: "preorder",
    images: 1, post: "DSseN36iCag", added: "2025-12-25",
    name: { ar: "Multi-Purpose Balm", en: "Multi-Purpose Balm" },
    desc: { ar: "مرهم متعدد الاستخدامات يساعد على تهدئة تهيّج البشرة، الجفاف، الاكزيما و التشققات والخدوش الخفيفة، كما يرطّب الشفاه و يعبي الخطوط و يورد الشفاه ويحافظ على نعومة الجلد لفترة أطول طريقة الاستخدام: تُوضع طبقة رقيقة على المنطقة المتضرّرة 1–2 مرة يوميًا أو عند الحاجة.", en: "A multi-purpose balm that soothes irritation, dryness and small cracks or scratches, and moisturises the lips." }
  },
  {
    id: "celimax-retinal-shot-tightening-booster", brand: "celimax", category: "skincare", badges: [], stock: "preorder",
    images: 4, post: "DSAjyu7iM67", added: "2025-12-08",
    name: { ar: "Retinal Shot Tightening Booster", en: "Retinal Shot Tightening Booster" },
    desc: { ar: "الريتنال شوت يحتوي على نسبة مركّزة من الريتنال، وهو شكل متطور من فيتامين A بيساعد يسرّع تجديد الخلايا ويشد البشرة بشكل واضح دوره يقلل الخطوط الرفيعة ويعزز نعومة البشرة ويعطيها مظهر مشدود وصحي تركيبته خفيفة وسريعة الامتصاص، ومناسبة للاستخدام الليلي لنتائج أوضح على مرونة البشرة ونضارتها.", en: "A concentrated retinal booster that speeds up skin renewal and helps firm and smooth the skin." }
  },
  {
    id: "eqqualberry-nad-peptide-boosting-serum", brand: "eqqualberry", category: "skincare", badges: [], stock: "ready",
    price: 20, wasPrice: 25, images: 1, post: "DSAiF69CPLz", added: "2025-12-08",
    name: { ar: "NAD+ Peptide Boosting Serum", en: "NAD+ Peptide Boosting Serum" },
    desc: { ar: "سيروم NAD+ يحفّز الطاقة داخل الخلايا ويعيد تجددها لتبدو أصغر سناً وأكثر حيوية الببتيدات النشطة: تقوي ألياف الكولاجين والإيلاستين، تستعيد البشرة شدها ومرونتها مضادات الأكسدة والمستخلصات النباتية المهدئة: تحمي البشرة وتمنحها شعورًا بالراحة والنعومة.", en: "A Korean skincare product focusing on anti-aging by boosting cellular energy (NAD+), collagen (peptides), hydration (ceramides, hyaluronic acid), and antioxidants for firmer, plumper, brighter skin, suitable for mature or tired skin." }
  },
  {
    id: "scaraway-silicone-scar-gel", brand: "scaraway", category: "skincare", badges: [], stock: "preorder",
    price: 20, images: 2, post: "DR-UqNCCPUo", added: "2025-12-07",
    name: { ar: "Silicone Scar Gel", en: "Silicone Scar Gel" },
    desc: { ar: "من اشهر المنتجات ب اميركا لمنع تكون ندب للجروح الجديدة و معالجة الندب القديمة و التخلص من اثار الجروح و العمليات ،يمكن استخدامه للوجه او الجسم ١٠ غرام.", en: "A silicone scar gel that helps prevent new scars and fades old scars and surgical marks." }
  },
  {
    id: "kosas-mini-blush-is-life-trio", brand: "kosas", category: "cheeks", badges: ["set"], stock: "preorder",
    images: 6, post: "DR94xa2iKBC", added: "2025-12-07",
    shades: [{ name: "Euphoria", color: "#CB84AC" }, { name: "Butterflies", color: "#E08DBF" }],
    name: { ar: "Mini Blush Is Life Trio", en: "Mini Blush Is Life Trio" },
    desc: { ar: "سيت هدية من كوساس فيه ثلاث بلشر ميني.", en: "A trio of mini Kosas blushes in a ready-to-gift set." }
  },
  {
    id: "rigenforte-intensive-anti-hair-loss-lotion", brand: "rigenforte", category: "hair", badges: [], stock: "preorder",
    price: 38, images: 2, post: "DR1o0yBiGdR", added: "2025-12-04",
    name: { ar: "Intensive Anti-Hair Loss Lotion", en: "Intensive Anti-Hair Loss Lotion" },
    desc: { ar: "Biotinax محلول علاجي مُركّز مضاد لتساقط الشعر بتقنية يساعد على تقوية الجذور، تقليل التساقط، وتحفيز نمو شعر جديد طريقة الاستعمال: استخدمي أمبولة واحدة او نصف امبولة يوم بعد يوم على فروة الرأس، وزّعيها ودلّكي بلطف دون غسيل العبوة تحتوي على 12 أمبولة تكفي من شهر ل شهر ونصف.", en: "A concentrated anti-hair-loss lotion that strengthens the roots, reduces shedding and supports new growth." }
  },
  {
    id: "rigenforte-biotinax-hair-vitamins", brand: "rigenforte", category: "hair", badges: [], stock: "preorder",
    price: 24, images: 2, post: "DRxaPi1iJEA", added: "2025-12-02",
    name: { ar: "Biotinax Hair Vitamins", en: "Biotinax Hair Vitamins" },
    desc: { ar: "هو مكمّل لدعم صحّة الشعر بيساعد يقوّي الشعر من الجذور، يقلّل التساقط، ويدعم النمو بشكل أفضل تركيبته فيها بيوتين وأحماض أمينية ومعادن بتغذّي الشعر ويحميه من التلف المنتج حاصل على براءة اختراع، ونتائجه مضمونة طريقة الاستخدام: كبسولة واحدة يومياً مع كاسة مي ٣٠ كبسوله.", en: "A hair supplement with biotin that strengthens hair from the roots, reduces shedding and supports healthy growth." }
  },
  {
    id: "natures-way-organic-mct-oil", brand: "natures-way", category: "wellness", badges: [], stock: "ready",
    price: 30, images: 10, post: "DRu7IWnCPkm", added: "2025-12-01",
    name: { ar: "Organic MCT Oil", en: "Organic MCT Oil" },
    desc: { ar: "زيت MCT Oil هو نوع من الزيوت مُستخلَص من زيت جوز الهند • يعطي طاقة سريعة خصوصاً للرياضيين • يساعد على التركيز لأنه يتحول لكيتونات بسرعة • يستخدم بكثرة عند متّبعي نظام الكيتو • يساعد على الشبع لفترة أطول يساعد على حرق الدهون ** يؤخد ملعقه يوميا صباحا مع القهوة او السموذي او لوحده الحجم 480 مل.", en: "Organic MCT oil from coconut oil for quick energy and focus." }
  },
  {
    id: "michael-kors-jet-set-chain-camera-bag", brand: "michael-kors", category: "bags", badges: [], stock: "preorder",
    price: 100, images: 9, post: "", added: "2025-11-26",
    shades: [{ name: "Brown", color: "#5B483D" }, { name: "Vanilla", color: "#D7CEB9" }],
    shadesReady: [],
    name: { ar: "Jet Set Large Logo Crossbody Bag", en: "Jet Set Large Logo Crossbody Bag" },
    desc: { ar: "شنتة كروس عملية بتنلبس كروس أو على الكتف، أصلية من Michael Kors وجايبينها من أمريكا مع التاغ.", en: "A practical crossbody you can wear across the body or on the shoulder. Authentic Michael Kors, brought from the US with tags." }
  },
  {
    id: "dkny-logo-crossbody-bag-brown", brand: "dkny", category: "bags", badges: [], stock: "preorder",
    price: 85, images: 8, post: "", added: "2025-11-26",
    name: { ar: "Logo Crossbody Bag (Brown)", en: "Logo Crossbody Bag (Brown)" },
    desc: { ar: "شنتة كروس عملية بتنلبس كروس أو على الكتف، أصلية من DKNY وجايبينها من أمريكا مع التاغ.", en: "A practical crossbody you can wear across the body or on the shoulder. Authentic DKNY, brought from the US with tags." }
  },
  {
    id: "michael-kors-signature-crossbody-shoulder-bag", brand: "michael-kors", category: "bags", badges: [], stock: "preorder",
    price: 90, images: 7, post: "", added: "2025-11-26",
    name: { ar: "Medium Logo Convertible Crossbody Bag (Black)", en: "Medium Logo Convertible Crossbody Bag (Black)" },
    desc: { ar: "شنتة كروس عملية بتنلبس كروس أو على الكتف، أصلية من Michael Kors وجايبينها من أمريكا مع التاغ.", en: "A practical crossbody you can wear across the body or on the shoulder. Authentic Michael Kors, brought from the US with tags." }
  },
  {
    id: "dkny-logo-jacquard-crossbody-bag-black", brand: "dkny", category: "bags", badges: [], stock: "preorder",
    price: 78, images: 7, post: "", added: "2025-11-26",
    name: { ar: "Logo Jacquard Crossbody Bag (Black)", en: "Logo Jacquard Crossbody Bag (Black)" },
    desc: { ar: "شنتة كروس عملية بتنلبس كروس أو على الكتف، أصلية من DKNY وجايبينها من أمريكا مع التاغ.", en: "A practical crossbody you can wear across the body or on the shoulder. Authentic DKNY, brought from the US with tags." }
  },
  {
    id: "michael-kors-jet-set-crossbody-bag-red", brand: "michael-kors", category: "bags", badges: [], stock: "ready",
    price: 85, images: 11, post: "", added: "2025-11-25",
    name: { ar: "Jet Set Crossbody Bag (Red)", en: "Jet Set Crossbody Bag (Red)" },
    desc: { ar: "شنتة كروس عملية بتنلبس كروس أو على الكتف، أصلية من Michael Kors وجايبينها من أمريكا مع التاغ.", en: "A practical crossbody you can wear across the body or on the shoulder. Authentic Michael Kors, brought from the US with tags." }
  },
  {
    id: "guess-tweed-chain-shoulder-bag-cream", brand: "guess", category: "bags", badges: [], stock: "preorder",
    price: 50, images: 4, post: "", added: "2025-11-25",
    name: { ar: "Tweed Chain Shoulder Bag (Cream)", en: "Tweed Chain Shoulder Bag (Cream)" },
    desc: { ar: "شنتة كروس عملية بتنلبس كروس أو على الكتف، أصلية من Guess وجايبينها من أمريكا مع التاغ.", en: "A practical crossbody you can wear across the body or on the shoulder. Authentic Guess, brought from the US with tags." }
  },
  {
    id: "guess-tweed-chain-shoulder-bag-burgundy", brand: "guess", category: "bags", badges: [], stock: "preorder",
    price: 50, images: 7, post: "", added: "2025-11-25",
    name: { ar: "Tweed Chain Shoulder Bag (Burgundy)", en: "Tweed Chain Shoulder Bag (Burgundy)" },
    desc: { ar: "شنتة كروس عملية بتنلبس كروس أو على الكتف، أصلية من Guess وجايبينها من أمريكا مع التاغ.", en: "A practical crossbody you can wear across the body or on the shoulder. Authentic Guess, brought from the US with tags." }
  },
  {
    id: "michael-kors-jet-set-travel-tote-black", brand: "michael-kors", category: "bags", badges: [], stock: "preorder",
    price: 110, images: 6, post: "", added: "2025-11-25",
    name: { ar: "Jet Set Travel Small Saffiano Leather Top-Zip Tote Bag (Black)", en: "Jet Set Travel Small Saffiano Leather Top-Zip Tote Bag (Black)" },
    desc: { ar: "شنتة توت واسعة بتوسع كل أغراضك، أصلية من Michael Kors وجايبينها من أمريكا مع التاغ.", en: "A roomy tote that fits all your everyday essentials. Authentic Michael Kors, brought from the US with tags." }
  },
  {
    id: "michael-kors-tote-bag-black", brand: "michael-kors", category: "bags", badges: [], stock: "preorder",
    price: 120, images: 5, post: "", added: "2025-11-25",
    name: { ar: "Jet Set Travel Small Saffiano Leather Top-Zip Tote Bag (Black)", en: "Jet Set Travel Small Saffiano Leather Top-Zip Tote Bag (Black)" },
    desc: { ar: "شنتة توت واسعة بتوسع كل أغراضك، أصلية من Michael Kors وجايبينها من أمريكا مع التاغ.", en: "A roomy tote that fits all your everyday essentials. Authentic Michael Kors, brought from the US with tags." }
  },
  {
    id: "guess-faux-fur-shoulder-bag", brand: "guess", category: "bags", badges: [], stock: "preorder",
    price: 70, images: 5, post: "", added: "2025-11-25",
    name: { ar: "Faux Fur Shoulder Bag", en: "Faux Fur Shoulder Bag" },
    desc: { ar: "شنتة كروس عملية بتنلبس كروس أو على الكتف، أصلية من Guess وجايبينها من أمريكا مع التاغ.", en: "A practical crossbody you can wear across the body or on the shoulder. Authentic Guess, brought from the US with tags." }
  },
  {
    id: "dkny-winter-collection-sherpa-tote", brand: "dkny", category: "bags", badges: [], stock: "preorder",
    price: 100, images: 6, post: "", added: "2025-11-25",
    name: { ar: "Winter Collection Sherpa Tote", en: "Winter Collection Sherpa Tote" },
    desc: { ar: "شنتة توت واسعة بتوسع كل أغراضك، أصلية من DKNY وجايبينها من أمريكا مع التاغ.", en: "A roomy tote that fits all your everyday essentials. Authentic DKNY, brought from the US with tags." }
  },
  {
    id: "guess-logo-tote-bag-black", brand: "guess", category: "bags", badges: [], stock: "preorder",
    price: 110, images: 7, post: "", added: "2025-11-25",
    name: { ar: "Noelle Shopper Bag with 4G Logo Print (Coal)", en: "Noelle Shopper Bag with 4G Logo Print (Coal)" },
    desc: { ar: "شنتة توت واسعة بتوسع كل أغراضك، أصلية من Guess وجايبينها من أمريكا مع التاغ.", en: "A roomy tote that fits all your everyday essentials. Authentic Guess, brought from the US with tags." }
  },
  {
    id: "michael-kors-crossbody-bag-signature-brown", brand: "michael-kors", category: "bags", badges: [], stock: "preorder",
    price: 110, images: 8, post: "", added: "2025-11-25",
    name: { ar: "Jet Set Large Two-Tone Camera Bag (Brown/Acorn)", en: "Jet Set Large Two-Tone Camera Bag (Brown/Acorn)" },
    desc: { ar: "شنتة كروس عملية بتنلبس كروس أو على الكتف، أصلية من Michael Kors وجايبينها من أمريكا مع التاغ.", en: "A practical crossbody you can wear across the body or on the shoulder. Authentic Michael Kors, brought from the US with tags." }
  },
  {
    id: "guess-mini-crossbody-shoulder-bag-black", brand: "guess", category: "bags", badges: [], stock: "ready",
    price: 65, images: 5, post: "", added: "2025-11-25",
    name: { ar: "Mini Crossbody Shoulder Bag (Black)", en: "Mini Crossbody Shoulder Bag (Black)" },
    desc: { ar: "شنتة كروس عملية بتنلبس كروس أو على الكتف، أصلية من Guess وجايبينها من أمريكا مع التاغ.", en: "A practical crossbody you can wear across the body or on the shoulder. Authentic Guess, brought from the US with tags." }
  },
  {
    id: "calvin-klein-audrey-signature-medium-tote", brand: "calvin-klein", category: "bags", badges: [], stock: "ready",
    price: 90, images: 9, post: "", added: "2025-11-25",
    name: { ar: "Audrey Signature Medium Tote", en: "Audrey Signature Medium Tote" },
    desc: { ar: "شنتة توت واسعة بتوسع كل أغراضك، أصلية من Calvin Klein وجايبينها من أمريكا مع التاغ.", en: "A roomy tote that fits all your everyday essentials. Authentic Calvin Klein, brought from the US with tags." }
  },
  {
    id: "dkny-sherpa-logo-handbag", brand: "dkny", category: "bags", badges: [], stock: "preorder",
    price: 80, images: 3, post: "", added: "2025-11-25",
    name: { ar: "Hadlee Medium Sherpa Tote", en: "Hadlee Medium Sherpa Tote" },
    desc: { ar: "شنتة كروس عملية بتنلبس كروس أو على الكتف، أصلية من DKNY وجايبينها من أمريكا مع التاغ.", en: "A practical crossbody you can wear across the body or on the shoulder. Authentic DKNY, brought from the US with tags." }
  },
  {
    id: "michael-kors-canvas-crossbody-camera-bag", brand: "michael-kors", category: "bags", badges: [], stock: "preorder",
    price: 95, images: 8, post: "", added: "2025-11-25",
    shades: [{ name: "Luggage", color: "#915238" }, { name: "Black", color: "#252525" }],
    shadesReady: [],
    name: { ar: "Maeve Large Canvas Crossbody Bag", en: "Maeve Large Canvas Crossbody Bag" },
    desc: { ar: "شنتة كروس عملية بتنلبس كروس أو على الكتف، أصلية من Michael Kors وجايبينها من أمريكا مع التاغ.", en: "A practical crossbody you can wear across the body or on the shoulder. Authentic Michael Kors, brought from the US with tags." }
  },
  {
    id: "nine-west-logo-tote-bag", brand: "nine-west", category: "bags", badges: [], stock: "preorder",
    price: 70, images: 8, post: "", added: "2025-11-25",
    name: { ar: "Logo Tote Bag", en: "Logo Tote Bag" },
    desc: { ar: "شنتة توت واسعة بتوسع كل أغراضك، أصلية من Nine West وجايبينها من أمريكا مع التاغ.", en: "A roomy tote that fits all your everyday essentials. Authentic Nine West, brought from the US with tags." }
  },
  {
    id: "michael-kors-signature-tote-bag-vanilla", brand: "michael-kors", category: "bags", badges: [], stock: "preorder",
    price: 99, images: 6, post: "", added: "2025-11-25",
    name: { ar: "Marilyn Medium Logo Tote Bag (Vanilla/Acorn)", en: "Marilyn Medium Logo Tote Bag (Vanilla/Acorn)" },
    desc: { ar: "شنتة توت واسعة بتوسع كل أغراضك، أصلية من Michael Kors وجايبينها من أمريكا مع التاغ.", en: "A roomy tote that fits all your everyday essentials. Authentic Michael Kors, brought from the US with tags." }
  },
  {
    id: "guess-zip-wallet-cognac", brand: "guess", category: "wallets", badges: [], stock: "preorder",
    price: 35, images: 6, post: "", added: "2025-10-12",
    name: { ar: "Laurel II Small Zip Around Wallet (Cognac)", en: "Laurel II Small Zip Around Wallet (Cognac)" },
    desc: { ar: "محفظة نسائية أصلية من Guess، حجمها عملي وفيها مكان للكروت والمصاري. جايبينها من أمريكا مع التاغ.", en: "An authentic Guess women's wallet with room for cards and cash. Brought from the US with tags." }
  },
  {
    id: "on-34th-wallet-card-holder-set", brand: "on-34th", category: "wallets", badges: ["set"], stock: "preorder",
    price: 40, images: 3, post: "", added: "2025-10-12",
    name: { ar: "Wallet & Card Holder Set", en: "Wallet & Card Holder Set" },
    desc: { ar: "محفظة نسائية أصلية من On 34th، حجمها عملي وفيها مكان للكروت والمصاري. جايبينها من أمريكا مع التاغ.", en: "An authentic On 34th women's wallet with room for cards and cash. Brought from the US with tags." }
  },
  {
    id: "guess-mini-logo-wallet-with-chain-strap", brand: "guess", category: "wallets", badges: [], stock: "preorder",
    price: 35, images: 3, post: "", added: "2025-10-12",
    name: { ar: "Mini Logo Wallet with Chain Strap", en: "Mini Logo Wallet with Chain Strap" },
    desc: { ar: "محفظة نسائية أصلية من Guess، حجمها عملي وفيها مكان للكروت والمصاري. جايبينها من أمريكا مع التاغ.", en: "An authentic Guess women's wallet with room for cards and cash. Brought from the US with tags." }
  },
  {
    id: "dkny-envelope-wallet-blush", brand: "dkny", category: "wallets", badges: [], stock: "preorder",
    price: 30, wasPrice: 45, images: 4, post: "", added: "2025-10-12",
    name: { ar: "Envelope Wallet (Blush)", en: "Envelope Wallet (Blush)" },
    desc: { ar: "محفظة نسائية أصلية من DKNY، حجمها عملي وفيها مكان للكروت والمصاري. جايبينها من أمريكا مع التاغ.", en: "An authentic DKNY women's wallet with room for cards and cash. Brought from the US with tags." }
  },
  {
    id: "nine-west-zip-wallet-cognac", brand: "nine-west", category: "wallets", badges: [], stock: "preorder",
    price: 38, images: 4, post: "", added: "2025-10-12",
    name: { ar: "Lockup 9 Small Zip Around Wallet (Clay)", en: "Lockup 9 Small Zip Around Wallet (Clay)" },
    desc: { ar: "محفظة نسائية أصلية من Nine West، حجمها عملي وفيها مكان للكروت والمصاري. جايبينها من أمريكا مع التاغ.", en: "An authentic Nine West women's wallet with room for cards and cash. Brought from the US with tags." }
  },
  {
    id: "guess-zip-pouch-black", brand: "guess", category: "wallets", badges: [], stock: "preorder",
    price: 25, images: 5, post: "", added: "2025-10-11",
    name: { ar: "Zip Pouch (Black)", en: "Zip Pouch (Black)" },
    desc: { ar: "محفظة نسائية أصلية من Guess، حجمها عملي وفيها مكان للكروت والمصاري. جايبينها من أمريكا مع التاغ.", en: "An authentic Guess women's wallet with room for cards and cash. Brought from the US with tags." }
  },
  {
    id: "guess-logo-wallet-cream-cognac", brand: "guess", category: "wallets", badges: [], stock: "preorder",
    price: 33, images: 5, post: "", added: "2025-10-11",
    name: { ar: "Logo Wallet (Cream & Cognac)", en: "Logo Wallet (Cream & Cognac)" },
    desc: { ar: "محفظة نسائية أصلية من Guess، حجمها عملي وفيها مكان للكروت والمصاري. جايبينها من أمريكا مع التاغ.", en: "An authentic Guess women's wallet with room for cards and cash. Brought from the US with tags." }
  },
  {
    id: "coach-signature-wristlet-pouch", brand: "coach", category: "wallets", badges: [], stock: "preorder",
    price: 60, images: 8, post: "", added: "2025-10-11",
    name: { ar: "Corner Zip Wristlet in Signature Canvas with Stripe", en: "Corner Zip Wristlet in Signature Canvas with Stripe" },
    desc: { ar: "محفظة نسائية أصلية من Coach، حجمها عملي وفيها مكان للكروت والمصاري. جايبينها من أمريكا مع التاغ.", en: "An authentic Coach women's wallet with room for cards and cash. Brought from the US with tags." }
  },
  {
    id: "dkny-zip-card-holder-blush", brand: "dkny", category: "wallets", badges: [], stock: "preorder",
    price: 40, images: 4, post: "", added: "2025-10-11",
    name: { ar: "Perri Zip Card Holder (Blush)", en: "Perri Zip Card Holder (Blush)" },
    desc: { ar: "محفظة نسائية أصلية من DKNY، حجمها عملي وفيها مكان للكروت والمصاري. جايبينها من أمريكا مع التاغ.", en: "An authentic DKNY women's wallet with room for cards and cash. Brought from the US with tags." }
  },
  {
    id: "nine-west-monogram-womens-wallet", brand: "nine-west", category: "wallets", badges: [], stock: "preorder",
    price: 35, images: 4, post: "", added: "2025-10-11",
    name: { ar: "Monogram Women's Wallet", en: "Monogram Women's Wallet" },
    desc: { ar: "محفظة نسائية أصلية من Nine West، حجمها عملي وفيها مكان للكروت والمصاري. جايبينها من أمريكا مع التاغ.", en: "An authentic Nine West women's wallet with room for cards and cash. Brought from the US with tags." }
  },
  {
    id: "guess-croc-texture-wallet", brand: "guess", category: "wallets", badges: [], stock: "preorder",
    price: 40, images: 8, post: "", added: "2025-10-11",
    shades: [{ name: "Black", color: "#292526" }, { name: "Cognac/Black", color: "#76523C" }],
    shadesReady: [],
    name: { ar: "Lyndi Slim Clutch Wallet", en: "Lyndi Slim Clutch Wallet" },
    desc: { ar: "محفظة نسائية أصلية من Guess، حجمها عملي وفيها مكان للكروت والمصاري. جايبينها من أمريكا مع التاغ.", en: "An authentic Guess women's wallet with room for cards and cash. Brought from the US with tags." }
  },
  {
    id: "guess-zip-wallet-burgundy", brand: "guess", category: "wallets", badges: [], stock: "preorder",
    price: 35, wasPrice: 40, images: 6, post: "", added: "2025-10-11",
    name: { ar: "Laurel Saffiano Card Holder (Red)", en: "Laurel Saffiano Card Holder (Red)" },
    desc: { ar: "محفظة نسائية أصلية من Guess، حجمها عملي وفيها مكان للكروت والمصاري. جايبينها من أمريكا مع التاغ.", en: "An authentic Guess women's wallet with room for cards and cash. Brought from the US with tags." }
  },
  {
    id: "guess-zip-wallet-red", brand: "guess", category: "wallets", badges: [], stock: "preorder",
    price: 30, images: 3, post: "", added: "2025-10-11",
    name: { ar: "Zip Wallet (Red)", en: "Zip Wallet (Red)" },
    desc: { ar: "محفظة نسائية أصلية من Guess، حجمها عملي وفيها مكان للكروت والمصاري. جايبينها من أمريكا مع التاغ.", en: "An authentic Guess women's wallet with room for cards and cash. Brought from the US with tags." }
  },
  {
    id: "michael-kors-signature-zip-wallet-vanilla", brand: "michael-kors", category: "wallets", badges: [], stock: "preorder",
    price: 55, images: 4, post: "", added: "2025-10-11",
    name: { ar: "Bryant Medium Signature Logo Wallet (Vanilla/Soft Pink)", en: "Bryant Medium Signature Logo Wallet (Vanilla/Soft Pink)" },
    desc: { ar: "محفظة نسائية أصلية من Michael Kors، حجمها عملي وفيها مكان للكروت والمصاري. جايبينها من أمريكا مع التاغ.", en: "An authentic Michael Kors women's wallet with room for cards and cash. Brought from the US with tags." }
  },
  {
    id: "guess-logo-trifold-wallet-blush", brand: "guess", category: "wallets", badges: [], stock: "preorder",
    price: 32, images: 4, post: "", added: "2025-10-11",
    name: { ar: "Kolt Trifold Wallet (Pink)", en: "Kolt Trifold Wallet (Pink)" },
    desc: { ar: "محفظة نسائية أصلية من Guess، حجمها عملي وفيها مكان للكروت والمصاري. جايبينها من أمريكا مع التاغ.", en: "An authentic Guess women's wallet with room for cards and cash. Brought from the US with tags." }
  },
  {
    id: "madden-girl-chain-card-holder", brand: "madden-girl", category: "wallets", badges: [], stock: "preorder", hidden: true,
    price: 15, images: 6, post: "", added: "2025-10-11",
    name: { ar: "Chain Card Holder", en: "Chain Card Holder" },
    desc: { ar: "محفظة نسائية أصلية من Madden Girl، حجمها عملي وفيها مكان للكروت والمصاري. جايبينها من أمريكا مع التاغ.", en: "An authentic Madden Girl women's wallet with room for cards and cash. Brought from the US with tags." }
  },
  {
    id: "guess-triangle-logo-zip-wallet-black", brand: "guess", category: "wallets", badges: [], stock: "preorder",
    price: 40, images: 8, post: "", added: "2025-10-11",
    name: { ar: "Laurel Zip Around Wallet (Black)", en: "Laurel Zip Around Wallet (Black)" },
    desc: { ar: "محفظة نسائية أصلية من Guess، حجمها عملي وفيها مكان للكروت والمصاري. جايبينها من أمريكا مع التاغ.", en: "An authentic Guess women's wallet with room for cards and cash. Brought from the US with tags." }
  },
  {
    id: "guess-logo-plaque-zip-wallet", brand: "guess", category: "wallets", badges: [], stock: "ready",
    price: 35, images: 5, post: "", added: "2025-10-11",
    name: { ar: "Abre Zip Around Wallet (Charcoal)", en: "Abre Zip Around Wallet (Charcoal)" },
    desc: { ar: "محفظة نسائية أصلية من Guess، حجمها عملي وفيها مكان للكروت والمصاري. جايبينها من أمريكا مع التاغ.", en: "An authentic Guess women's wallet with room for cards and cash. Brought from the US with tags." }
  },
  {
    id: "guess-small-zip-wallet-black", brand: "guess", category: "wallets", badges: [], stock: "ready", hidden: true,
    price: 35, images: 1, post: "", added: "2025-10-11",
    name: { ar: "Small Zip Wallet (Black)", en: "Small Zip Wallet (Black)" },
    desc: { ar: "محفظة صغيرة سوداء من Guess بسحّاب وشعار G محفور.", en: "A small black Guess zip wallet with an embossed G logo." }
  },
  {
    id: "guess-logo-card-holder-black", brand: "guess", category: "wallets", badges: [], stock: "preorder",
    price: 32, images: 1, post: "", added: "2025-10-11",
    name: { ar: "Logo Card Holder (Black)", en: "Logo Card Holder (Black)" },
    desc: { ar: "محفظة نسائية أصلية من Guess، حجمها عملي وفيها مكان للكروت والمصاري. جايبينها من أمريكا مع التاغ.", en: "An authentic Guess women's wallet with room for cards and cash. Brought from the US with tags." }
  },
  {
    id: "guess-envelope-flap-wallet-black", brand: "guess", category: "wallets", badges: [], stock: "preorder",
    price: 35, images: 4, post: "", added: "2025-10-10",
    name: { ar: "Aine Slim Trifold Wallet (Black)", en: "Aine Slim Trifold Wallet (Black)" },
    desc: { ar: "محفظة نسائية أصلية من Guess، حجمها عملي وفيها مكان للكروت والمصاري. جايبينها من أمريكا مع التاغ.", en: "An authentic Guess women's wallet with room for cards and cash. Brought from the US with tags." }
  },
  {
    id: "guess-logo-zip-around-wallet-black", brand: "guess", category: "wallets", badges: [], stock: "preorder",
    price: 35, images: 3, post: "", added: "2025-10-10",
    name: { ar: "Saffron French Wallet (Coal)", en: "Saffron French Wallet (Coal)" },
    desc: { ar: "محفظة نسائية أصلية من Guess، حجمها عملي وفيها مكان للكروت والمصاري. جايبينها من أمريكا مع التاغ.", en: "An authentic Guess women's wallet with room for cards and cash. Brought from the US with tags." }
  },
  {
    id: "guess-womens-flap-wallet-black", brand: "guess", category: "wallets", badges: [], stock: "preorder",
    price: 35, images: 4, post: "", added: "2025-10-10",
    name: { ar: "Aine Slim Trifold Wallet (Black)", en: "Aine Slim Trifold Wallet (Black)" },
    desc: { ar: "محفظة نسائية أصلية من Guess، حجمها عملي وفيها مكان للكروت والمصاري. جايبينها من أمريكا مع التاغ.", en: "An authentic Guess women's wallet with room for cards and cash. Brought from the US with tags." }
  },
  {
    id: "guess-womens-card-holder", brand: "guess", category: "wallets", badges: [], stock: "preorder",
    price: 25, images: 8, post: "", added: "2025-10-10",
    shades: [{ name: "Cream", color: "#EEE5D7" }, { name: "Black", color: "#313131" }],
    shadesReady: [],
    name: { ar: "Bowie Embossed Logo Card Case", en: "Bowie Embossed Logo Card Case" },
    desc: { ar: "محفظة نسائية أصلية من Guess، حجمها عملي وفيها مكان للكروت والمصاري. جايبينها من أمريكا مع التاغ.", en: "An authentic Guess women's wallet with room for cards and cash. Brought from the US with tags." }
  },
  {
    id: "tommy-hilfiger-camera-crossbody-bag-tan", brand: "tommy-hilfiger", category: "bags", badges: [], stock: "preorder",
    price: 69, images: 3, post: "", added: "2025-05-22",
    name: { ar: "Camera Crossbody Bag (Tan)", en: "Camera Crossbody Bag (Tan)" },
    desc: { ar: "شنتة كروس عملية بتنلبس كروس أو على الكتف، أصلية من Tommy Hilfiger وجايبينها من أمريكا مع التاغ.", en: "A practical crossbody you can wear across the body or on the shoulder. Authentic Tommy Hilfiger, brought from the US with tags." }
  },
  {
    id: "guess-monogram-logo-crossbody-bag-black", brand: "guess", category: "bags", badges: [], stock: "preorder",
    price: 75, images: 6, post: "", added: "2025-05-22",
    name: { ar: "Monogram Logo Crossbody Bag (Black)", en: "Monogram Logo Crossbody Bag (Black)" },
    desc: { ar: "شنتة كروس عملية بتنلبس كروس أو على الكتف، أصلية من Guess وجايبينها من أمريكا مع التاغ.", en: "A practical crossbody you can wear across the body or on the shoulder. Authentic Guess, brought from the US with tags." }
  },
  {
    id: "guess-quilted-shoulder-clutch-bag-black", brand: "guess", category: "bags", badges: [], stock: "preorder",
    price: 75, images: 7, post: "", added: "2025-05-22",
    name: { ar: "Alanna Convertible Xbody Flap (Black)", en: "Alanna Convertible Xbody Flap (Black)" },
    desc: { ar: "شنتة كلتش ناعمة مع سلسلة طويلة، أصلية من Guess وجايبينها من أمريكا مع التاغ.", en: "A sleek clutch with a long chain strap. Authentic Guess, brought from the US with tags." }
  },
  {
    id: "guess-embossed-logo-crossbody-bag-beige", brand: "guess", category: "bags", badges: [], stock: "ready",
    price: 75, wasPrice: 80, images: 7, post: "", added: "2025-05-22",
    name: { ar: "Embossed Logo Crossbody Bag (Beige)", en: "Embossed Logo Crossbody Bag (Beige)" },
    desc: { ar: "شنتة كروس عملية بتنلبس كروس أو على الكتف، أصلية من Guess وجايبينها من أمريكا مع التاغ.", en: "A practical crossbody you can wear across the body or on the shoulder. Authentic Guess, brought from the US with tags." }
  },
  {
    id: "coach-mini-jamie-camera-bag-in-signature-canvas", brand: "coach", category: "bags", badges: [], stock: "preorder",
    price: 120, images: 4, post: "", added: "2025-05-22",
    name: { ar: "Mini Jamie Camera Bag in Signature Canvas (Brown/Black)", en: "Mini Jamie Camera Bag in Signature Canvas (Brown/Black)" },
    desc: { ar: "شنتة كروس عملية بتنلبس كروس أو على الكتف، أصلية من Coach وجايبينها من أمريكا مع التاغ.", en: "A practical crossbody you can wear across the body or on the shoulder. Authentic Coach, brought from the US with tags." }
  },
  {
    id: "guess-double-pocket-crossbody-bag-taupe", brand: "guess", category: "bags", badges: [], stock: "preorder",
    price: 75, images: 4, post: "", added: "2025-05-22",
    name: { ar: "Double-Pocket Crossbody Bag (Taupe)", en: "Double-Pocket Crossbody Bag (Taupe)" },
    desc: { ar: "شنتة كروس عملية بتنلبس كروس أو على الكتف، أصلية من Guess وجايبينها من أمريكا مع التاغ.", en: "A practical crossbody you can wear across the body or on the shoulder. Authentic Guess, brought from the US with tags." }
  },
  {
    id: "guess-velvet-chain-clutch-burgundy", brand: "guess", category: "bags", badges: [], stock: "preorder",
    price: 75, images: 7, post: "", added: "2025-05-22",
    name: { ar: "Velvet Chain Clutch (Burgundy)", en: "Velvet Chain Clutch (Burgundy)" },
    desc: { ar: "شنتة كلتش ناعمة مع سلسلة طويلة، أصلية من Guess وجايبينها من أمريكا مع التاغ.", en: "A sleek clutch with a long chain strap. Authentic Guess, brought from the US with tags." }
  },
  {
    id: "stanley-straw-cover-charm", brand: "stanley", category: "home", badges: [], stock: "preorder", hidden: true,
    price: 3, images: 2, post: "", added: "2024-08-12",
    name: { ar: "Straw Cover Charm", en: "Straw Cover Charm" },
    desc: { ar: "غطاء ستراو بأشكال ملوّنة لكاسات ستانلي، بيحمي الستراو وبيعطي الكاسة لمسة حلوة.", en: "A colourful straw cover for Stanley tumblers that keeps the straw clean and adds a cute touch." }
  },
  {
    id: "michael-kors-luisa-medium-canvas-satchel", brand: "michael-kors", category: "bags", badges: [], stock: "preorder",
    price: 130, images: 2, post: "", added: "2024-07-21",
    name: { ar: "Luisa Medium Canvas Satchel", en: "Luisa Medium Canvas Satchel" },
    desc: { ar: "شنتة يد أنيقة مع ستراب للكتف، أصلية من Michael Kors وجايبينها من أمريكا مع التاغ.", en: "An elegant handbag with a shoulder strap. Authentic Michael Kors, brought from the US with tags." }
  },
  {
    id: "michael-kors-mirella-medium-pebbled-leather-tote", brand: "michael-kors", category: "bags", badges: [], stock: "preorder",
    price: 130, images: 3, post: "", added: "2024-07-20",
    name: { ar: "Mirella Medium Pebbled Leather Tote", en: "Mirella Medium Pebbled Leather Tote" },
    desc: { ar: "شنتة توت واسعة بتوسع كل أغراضك، أصلية من Michael Kors وجايبينها من أمريكا مع التاغ.", en: "A roomy tote that fits all your everyday essentials. Authentic Michael Kors, brought from the US with tags." }
  },
  {
    id: "stanley-go-quick-flip-bottle", brand: "stanley", category: "home", badges: [], stock: "preorder",
    price: 40, images: 8, post: "", added: "2024-07-09",
    shades: [{ name: "Frost", color: "#D2D3D2" }, { name: "Rose Quartz", color: "#B49593" }, { name: "Black", color: "#222324" }],
    name: { ar: "Go Quick Flip Bottle", en: "Go Quick Flip Bottle" },
    desc: { ar: "Go Quick Flip Bottle الأصلية من Stanley، بتحافظ على المشروب بارد لساعات. أصلية ١٠٠٪ وجايبينها من أمريكا.", en: "The original Stanley Go Quick Flip Bottle, keeps drinks cold for hours. 100% authentic, brought from the US." }
  },
  {
    id: "madden-girl-lizaa-rhinestone-platform-slides", brand: "madden-girl", category: "shoes", badges: [], stock: "preorder",
    price: 60, images: 3, post: "", added: "2024-06-26",
    name: { ar: "Lizaa Rhinestone Platform Slides", en: "Lizaa Rhinestone Platform Slides" },
    desc: { ar: "شبشب سلايد أصلي من Madden Girl، مريح للبيت والبحر والطلعات. جايبينه من أمريكا.", en: "Authentic Madden Girl slides, comfy for home, the beach and quick outings. Brought from the US." }
  },
  {
    id: "stanley-quencher-h2-0-flowstate-tumbler-14-oz", brand: "stanley", category: "home", badges: [], stock: "preorder",
    price: 35, images: 10, post: "", added: "2024-06-12",
    name: { ar: "Quencher H2.0 FlowState Tumbler 14 oz", en: "Quencher H2.0 FlowState Tumbler 14 oz" },
    desc: { ar: "Quencher H2.0 FlowState Tumbler 14 oz الأصلية من Stanley، بتحافظ على المشروب بارد لساعات. أصلية ١٠٠٪ وجايبينها من أمريكا.", en: "The original Stanley Quencher H2.0 FlowState Tumbler 14 oz, keeps drinks cold for hours. 100% authentic, brought from the US." }
  },
  {
    id: "stanley-quencher-h2-0-flowstate-tumbler-30-oz", brand: "stanley", category: "home", badges: [], stock: "preorder",
    price: 45, images: 6, post: "", added: "2024-06-12",
    shades: [{ name: "Salt Ribbon", color: "#313738" }, { name: "Shadow Green Ribbon", color: "#14615E" }, { name: "Soft Pink Ribbon", color: "#D88790" }, { name: "Shadow Green Plaid", color: "#154542" }, { name: "Shadow Green Bows", color: "#014B45" }],
    name: { ar: "Quencher H2.0 FlowState Tumbler 30 oz", en: "Quencher H2.0 FlowState Tumbler 30 oz" },
    desc: { ar: "Quencher H2.0 FlowState Tumbler 30 oz الأصلية من Stanley، بتحافظ على المشروب بارد لساعات. أصلية ١٠٠٪ وجايبينها من أمريكا.", en: "The original Stanley Quencher H2.0 FlowState Tumbler 30 oz, keeps drinks cold for hours. 100% authentic, brought from the US." }
  },
  {
    id: "stanley-quencher-h2-0-tumbler-20-oz-black", brand: "stanley", category: "home", badges: [], stock: "preorder",
    price: 40, images: 5, post: "", added: "2024-06-04",
    shades: [{ name: "Salt Ribbon", color: "#303736" }, { name: "Shadow Green Ribbon", color: "#09585D" }, { name: "Soft Pink Ribbon", color: "#D98A96" }, { name: "Popsicle Peppermint Stripe", color: "#D66493" }],
    name: { ar: "Quencher H2.0 FlowState Tumbler 20 oz (Black)", en: "Quencher H2.0 FlowState Tumbler 20 oz (Black)" },
    desc: { ar: "Quencher H2.0 FlowState Tumbler 20 oz (Black) الأصلية من Stanley، بتحافظ على المشروب بارد لساعات. أصلية ١٠٠٪ وجايبينها من أمريكا.", en: "The original Stanley Quencher H2.0 FlowState Tumbler 20 oz (Black), keeps drinks cold for hours. 100% authentic, brought from the US." }
  },
  {
    id: "michael-kors-alina-flex-pumps", brand: "michael-kors", category: "shoes", badges: [], stock: "preorder",
    price: 100, images: 3, post: "", added: "2022-11-11",
    name: { ar: "Alina Flex Pumps", en: "Alina Flex Pumps" },
    desc: { ar: "كعب أنيق أصلي من Michael Kors، بيزبط للدوام والمناسبات. جايبينه من أمريكا.", en: "Elegant authentic Michael Kors pumps for work and occasions. Brought from the US." }
  },
  {
    id: "calvin-klein-mini-bucket-bag", brand: "calvin-klein", category: "bags", badges: [], stock: "preorder",
    price: 120, images: 3, post: "", added: "2022-11-11",
    name: { ar: "Mini Bucket Bag", en: "Mini Bucket Bag" },
    desc: { ar: "شنتة يد أنيقة مع ستراب للكتف، أصلية من Calvin Klein وجايبينها من أمريكا مع التاغ.", en: "An elegant handbag with a shoulder strap. Authentic Calvin Klein, brought from the US with tags." }
  },
  {
    id: "dkny-flap-crossbody-bag-cognac", brand: "dkny", category: "bags", badges: [], stock: "preorder",
    price: 130, images: 1, post: "", added: "2022-11-11",
    name: { ar: "Flap Crossbody Bag (Cognac)", en: "Flap Crossbody Bag (Cognac)" },
    desc: { ar: "شنتة كروس عملية بتنلبس كروس أو على الكتف، أصلية من DKNY وجايبينها من أمريكا مع التاغ.", en: "A practical crossbody you can wear across the body or on the shoulder. Authentic DKNY, brought from the US with tags." }
  },
  {
    id: "dkny-convertible-strap-dome-handbag", brand: "dkny", category: "bags", badges: [], stock: "preorder",
    price: 170, images: 3, post: "", added: "2022-11-11",
    name: { ar: "Convertible Strap Dome Handbag", en: "Convertible Strap Dome Handbag" },
    desc: { ar: "شنتة يد أنيقة مع ستراب للكتف، أصلية من DKNY وجايبينها من أمريكا مع التاغ.", en: "An elegant handbag with a shoulder strap. Authentic DKNY, brought from the US with tags." }
  },
  {
    id: "michael-kors-logo-trainer-sneakers-silver", brand: "michael-kors", category: "shoes", badges: [], stock: "preorder",
    images: 3, post: "", added: "2022-11-11",
    name: { ar: "Logo Trainer Sneakers (Silver)", en: "Logo Trainer Sneakers (Silver)" },
    desc: { ar: "سنيكرز أصلي من Michael Kors، خفيف ومريح للمشي والرياضة واللبس اليومي. جايبينه من أمريكا مع العلبة.", en: "Authentic Michael Kors sneakers, light and comfortable for walking, workouts and everyday wear. Brought from the US in the box." }
  },
  {
    id: "calvin-klein-mens-logo-slides", brand: "calvin-klein", category: "men", badges: [], stock: "preorder",
    price: 35, images: 3, post: "", added: "2022-06-30",
    name: { ar: "Men's Logo Slides", en: "Men's Logo Slides" },
    desc: { ar: "شبشب سلايد رجالي أصلي من Calvin Klein، مريح وعملي. جايبينه من أمريكا.", en: "Authentic Calvin Klein men's slides, comfortable and practical. Brought from the US." }
  },
  {
    id: "calvin-klein-monogram-crossbody-bag", brand: "calvin-klein", category: "bags", badges: [], stock: "preorder",
    price: 130, images: 3, post: "", added: "2022-06-21",
    name: { ar: "Monogram Crossbody Bag", en: "Monogram Crossbody Bag" },
    desc: { ar: "شنتة كروس عملية بتنلبس كروس أو على الكتف، أصلية من Calvin Klein وجايبينها من أمريكا مع التاغ.", en: "A practical crossbody you can wear across the body or on the shoulder. Authentic Calvin Klein, brought from the US with tags." }
  },
  {
    id: "tommy-hilfiger-womens-watch-blush", brand: "tommy-hilfiger", category: "accessories", badges: [], stock: "preorder",
    price: 130, images: 2, post: "", added: "2022-03-12",
    name: { ar: "Women's Watch (Blush)", en: "Women's Watch (Blush)" },
    desc: { ar: "ساعة نسائية أصلية من Tommy Hilfiger، ناعمة وبتزبط للاستخدام اليومي. جايبينها من أمريكا.", en: "An authentic Tommy Hilfiger women's watch, soft and easy to wear every day. Brought from the US." }
  },
  {
    id: "tommy-hilfiger-mens-braided-leather-bracelet", brand: "tommy-hilfiger", category: "men", badges: [], stock: "preorder",
    price: 60, images: 2, post: "", added: "2022-03-12",
    name: { ar: "Men's Braided Leather Bracelet", en: "Men's Braided Leather Bracelet" },
    desc: { ar: "هدية رجالية أصلية من Tommy Hilfiger، بتزبط كهدية للعيد أو المناسبات.", en: "An authentic Tommy Hilfiger men's piece — an easy gift for Eid or any occasion." }
  },
  {
    id: "adidas-racer-tr21-shoes", brand: "adidas", category: "shoes", badges: [], stock: "preorder",
    price: 50, images: 3, post: "", added: "2022-02-04",
    name: { ar: "Racer TR21 Shoes", en: "Racer TR21 Shoes" },
    desc: { ar: "سنيكرز أصلي من adidas، خفيف ومريح للمشي والرياضة واللبس اليومي. جايبينه من أمريكا مع العلبة.", en: "Authentic adidas sneakers, light and comfortable for walking, workouts and everyday wear. Brought from the US in the box." }
  },
  {
    id: "adidas-puremotion-shoes-grey", brand: "adidas", category: "shoes", badges: [], stock: "preorder",
    price: 50, images: 3, post: "", added: "2022-02-04",
    name: { ar: "Puremotion Shoes (Grey)", en: "Puremotion Shoes (Grey)" },
    desc: { ar: "سنيكرز أصلي من adidas، خفيف ومريح للمشي والرياضة واللبس اليومي. جايبينه من أمريكا مع العلبة.", en: "Authentic adidas sneakers, light and comfortable for walking, workouts and everyday wear. Brought from the US in the box." }
  },
  {
    id: "adidas-grand-court-se-shoes", brand: "adidas", category: "shoes", badges: [], stock: "preorder",
    price: 50, images: 5, post: "", added: "2022-02-04",
    name: { ar: "Grand Court SE Shoes", en: "Grand Court SE Shoes" },
    desc: { ar: "سنيكرز أصلي من adidas، خفيف ومريح للمشي والرياضة واللبس اليومي. جايبينه من أمريكا مع العلبة.", en: "Authentic adidas sneakers, light and comfortable for walking, workouts and everyday wear. Brought from the US in the box." }
  },
  {
    id: "adidas-adilette-shower-slides-black-and-white", brand: "adidas", category: "shoes", badges: [], stock: "preorder",
    price: 20, images: 3, post: "", added: "2022-02-04",
    name: { ar: "Adilette Shower Slides (Black & White)", en: "Adilette Shower Slides (Black & White)" },
    desc: { ar: "شبشب سلايد أصلي من adidas، مريح للبيت والبحر والطلعات. جايبينه من أمريكا.", en: "Authentic adidas slides, comfy for home, the beach and quick outings. Brought from the US." }
  },
  {
    id: "adidas-adilette-shower-slides-leopard", brand: "adidas", category: "shoes", badges: [], stock: "preorder",
    price: 20, images: 3, post: "", added: "2022-02-04",
    name: { ar: "Adilette Shower Slides (Leopard)", en: "Adilette Shower Slides (Leopard)" },
    desc: { ar: "شبشب سلايد أصلي من adidas، مريح للبيت والبحر والطلعات. جايبينه من أمريكا.", en: "Authentic adidas slides, comfy for home, the beach and quick outings. Brought from the US." }
  },
  {
    id: "adidas-adilette-aqua-slides", brand: "adidas", category: "shoes", badges: [], stock: "preorder",
    price: 18, images: 3, post: "", added: "2022-02-04",
    name: { ar: "Adilette Aqua Slides", en: "Adilette Aqua Slides" },
    desc: { ar: "شبشب سلايد أصلي من adidas، مريح للبيت والبحر والطلعات. جايبينه من أمريكا.", en: "Authentic adidas slides, comfy for home, the beach and quick outings. Brought from the US." }
  },
  {
    id: "michael-kors-signature-dome-crossbody-bag", brand: "michael-kors", category: "bags", badges: [], stock: "preorder",
    images: 1, post: "", added: "2021-10-11",
    name: { ar: "Signature Dome Crossbody Bag", en: "Signature Dome Crossbody Bag" },
    desc: { ar: "شنتة كروس عملية بتنلبس كروس أو على الكتف، أصلية من Michael Kors وجايبينها من أمريكا مع التاغ.", en: "A practical crossbody you can wear across the body or on the shoulder. Authentic Michael Kors, brought from the US with tags." }
  },
  {
    id: "adidas-hoops-2-0-shoes-white", brand: "adidas", category: "shoes", badges: [], stock: "preorder",
    price: 50, images: 2, post: "", added: "2021-04-04",
    name: { ar: "Hoops 2.0 Shoes (White)", en: "Hoops 2.0 Shoes (White)" },
    desc: { ar: "سنيكرز أصلي من adidas، خفيف ومريح للمشي والرياضة واللبس اليومي. جايبينه من أمريكا مع العلبة.", en: "Authentic adidas sneakers, light and comfortable for walking, workouts and everyday wear. Brought from the US in the box." }
  },
  {
    id: "adidas-puremotion-shoes-cloud-white", brand: "adidas", category: "shoes", badges: [], stock: "preorder",
    price: 50, images: 3, post: "", added: "2021-04-04",
    name: { ar: "Puremotion Shoes (Cloud White)", en: "Puremotion Shoes (Cloud White)" },
    desc: { ar: "سنيكرز أصلي من adidas، خفيف ومريح للمشي والرياضة واللبس اليومي. جايبينه من أمريكا مع العلبة.", en: "Authentic adidas sneakers, light and comfortable for walking, workouts and everyday wear. Brought from the US in the box." }
  },
  {
    id: "adidas-lite-racer-slip-on-shoes-purple", brand: "adidas", category: "shoes", badges: [], stock: "preorder",
    price: 50, images: 3, post: "", added: "2021-04-04",
    name: { ar: "Lite Racer Slip-On Shoes (Purple)", en: "Lite Racer Slip-On Shoes (Purple)" },
    desc: { ar: "سنيكرز أصلي من adidas، خفيف ومريح للمشي والرياضة واللبس اليومي. جايبينه من أمريكا مع العلبة.", en: "Authentic adidas sneakers, light and comfortable for walking, workouts and everyday wear. Brought from the US in the box." }
  },
  {
    id: "tommy-hilfiger-mens-leather-wallet-with-gift-box", brand: "tommy-hilfiger", category: "men", badges: [], stock: "ready",
    price: 45, images: 10, post: "", added: "2021-04-02",
    shades: [{ name: "Brown", color: "#817878" }, { name: "Black (Eton)", color: "#38383A" }, { name: "Black (Cambridge)", color: "#19191C" }],
    shadesReady: ["Brown"],
    name: { ar: "Men's Leather Wallet with Gift Box", en: "Men's Leather Wallet with Gift Box" },
    desc: { ar: "هدية رجالية أصلية من Tommy Hilfiger، بتزبط كهدية للعيد أو المناسبات.", en: "An authentic Tommy Hilfiger men's piece — an easy gift for Eid or any occasion." }
  },
  {
    id: "tommy-hilfiger-mens-leather-wallet-cognac", brand: "tommy-hilfiger", category: "men", badges: [], stock: "ready", hidden: true,
    price: 45, images: 1, post: "", added: "2021-04-02",
    name: { ar: "Men's Leather Wallet with Gift Box (Cognac)", en: "Men's Leather Wallet with Gift Box (Cognac)" },
    desc: { ar: "محفظة رجالية جلد من Tommy Hilfiger بلون كونياك، بتيجي بعلبة هدية.", en: "A cognac Tommy Hilfiger men's leather wallet that comes in a gift box." }
  },
  {
    id: "tommy-hilfiger-mens-reversible-belt-gift-box", brand: "tommy-hilfiger", category: "men", badges: [], stock: "preorder",
    price: 70, images: 1, post: "", added: "2021-04-02",
    name: { ar: "Men's Reversible Belt Gift Box", en: "Men's Reversible Belt Gift Box" },
    desc: { ar: "هدية رجالية أصلية من Tommy Hilfiger، بتزبط كهدية للعيد أو المناسبات.", en: "An authentic Tommy Hilfiger men's piece — an easy gift for Eid or any occasion." }
  },
  {
    id: "guess-noelle-double-zip-organizer", brand: "guess", category: "wallets", badges: [], stock: "preorder",
    price: 45, images: 3, post: "", added: "2021-03-09",
    name: { ar: "Noelle Double-Zip Organizer", en: "Noelle Double-Zip Organizer" },
    desc: { ar: "محفظة أصلية من Guess، حجمها عملي وفيها مكان للكروت والمصاري. جايبينها من أمريكا مع التاغ.", en: "An authentic Guess wallet with room for cards and cash. Brought from the US with tags." }
  },
  {
    id: "guess-logo-large-zip-wallet", brand: "guess", category: "wallets", badges: [], stock: "preorder",
    price: 40, images: 3, post: "", added: "2021-03-09",
    name: { ar: "Logo Large Zip Wallet", en: "Logo Large Zip Wallet" },
    desc: { ar: "محفظة أصلية من Guess، حجمها عملي وفيها مكان للكروت والمصاري. جايبينها من أمريكا مع التاغ.", en: "An authentic Guess wallet with room for cards and cash. Brought from the US with tags." }
  }
];

/* Home page content — which photos and links each section uses (file stems in assets/products/) */
LP.home = {
  // Her products floating beside the hero headline (official photos on white)
  heroProducts: [
    "charlotte-tilbury-pillow-talk-beauty-soulmates",
    "dior-rosy-glow-blush-stick",
    "laneige-lip-sleeping-mask-vitamin-c",
    "kosas-revealer-super-creamy-brightening-concealer",
    "ysl-make-me-blush-natural-glow-cream-blush"
  ],
  // Her own photos of her stock, beside the About section (assets/brand/; the first three show)
  instagram: [
    "assets/brand/about-shelf.webp",
    "assets/brand/about-bag.webp",
    "assets/brand/about-olaplex.webp",
    "assets/brand/about-haul.webp",
    "assets/brand/about-jwpei.webp",
    "assets/brand/about-novaclear.webp"
  ]
};
