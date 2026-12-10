/* =========================================================
   Dar Zine — Catalogue produits (exemples v1)
   Ajoutez, modifiez ou supprimez vos pièces ici facilement.
   ========================================================= */
window.DAR_ZINE = window.DAR_ZINE || {};

window.DAR_ZINE.products = [
  {
    id: "tamegroute-set",
    ref: "DZ-CER-01",
    category: "ceramics",
    priceMAD: 690,
    image: "./images/pottery.jpg",
    fr: {
      name: "Trio Amphore & Bols Tamegroute",
      shortOrigin: "Terre cuite & émail vert · Tamegroute",
      description:
        "Un dialogue entre l'argile brute tournée à la main et la célèbre glaçure émeraude nuancée de Tamegroute. Chaque cuisson au four traditionnel révèle des variations minérales uniques.",
      origin: "Tamegroute & Fès",
      material: "Argile locale naturelle, émail minéral",
      dimensions: "Vase H 34 cm · Bols Ø 16 & 20 cm",
      leadTime: "En stock · Expédition sous 48h",
      care: "Lavage doux à la main",
      alt: "Vase amphore en terre cuite brute accompagné de deux bols émaillés vert émeraude"
    },
    ar: {
      name: "طقم جرة وصحون تامكروت",
      shortOrigin: "طين طبيعي وتزجيج أخضر · تامكروت",
      description:
        "تناغم هادئ بين الفخار الخام المشكّل يدوياً والتزجيج الأخضر الزمردي العريق لقرية تامكروت. تمنح كل عملية شيّ في الفرن التقليدي تدرجات لونية فريدة لا تتكرر.",
      origin: "تامكروت وفاس",
      material: "طين محلي طبيعي وطلاء معدني",
      dimensions: "المزهرية: ارتفاع 34 سم · الصحون: قطر 16 و20 سم",
      leadTime: "متوفر · الشحن خلال 48 ساعة",
      care: "غسل يدوي لطيف بماء فاتر",
      alt: "مزهرية فخارية طبيعية مع صحنين من خزف تامكروت الأخضر المزجج"
    },
    en: {
      name: "Tamegroute Amphora & Bowl Trio",
      shortOrigin: "Raw clay & emerald glaze · Tamegroute",
      description:
        "A quiet pairing of hand-thrown unglazed terracotta and Tamegroute's signature mottled emerald glaze. Traditional kiln firing creates nuanced mineral depth on every piece.",
      origin: "Tamegroute & Fès",
      material: "Natural local clay, mineral glaze",
      dimensions: "Vase H 34 cm · Bowls Ø 16 & 20 cm",
      leadTime: "In stock · Ships in 48h",
      care: "Gentle hand wash",
      alt: "Hand-thrown raw terracotta amphora vase beside two emerald green glazed Tamegroute bowls"
    }
  },
  {
    id: "beni-ourain-rug",
    ref: "DZ-TAP-02",
    category: "rugs",
    priceMAD: 3400,
    image: "./images/rug.jpg",
    fr: {
      name: "Tapis Amazigh Écru Atlas",
      shortOrigin: "Laine vierge tissée main · Moyen Atlas",
      description:
        "Noué à la main pendant plusieurs semaines sur métier traditionnel. Sa laine épaisse non blanchie offre une douceur enveloppante, soulignée de losanges discrets brun charbon et ocre.",
      origin: "Moyen Atlas, Maroc",
      material: "100% laine vierge de mouton non teinte",
      dimensions: "160 × 240 cm (sur-mesure possible)",
      leadTime: "Pièce unique · 3 à 5 jours",
      care: "Aspiration douce et aération naturelle",
      alt: "Tapis amazigh en laine vierge ivoire aux motifs losanges minimalistes posé sur un banc en bois"
    },
    ar: {
      name: "زربية أمازيغية من صوف الأطلس",
      shortOrigin: "صوف خام منسوج يدوياً · الأطلس المتوسط",
      description:
        "تُنسج عقدةً بعقدة على المنسج التقليدي على مدى عدة أسابيع. صوف طبيعي كثيف غير مبيّض يمنح دفئاً وملمساً ناعماً، تتخلله خطوط معيّنات هادئة بالبني الداكن والمغرة.",
      origin: "الأطلس المتوسط، المغرب",
      material: "صوف غنم خام 100% غير مصبوغ",
      dimensions: "160 × 240 سم (يتوفر التفصيل الخاص)",
      leadTime: "قطعة وحيدة · 3 إلى 5 أيام",
      care: "تنظيف لطيف وتهوية طبيعية",
      alt: "زربية أمازيغية من الصوف الطبيعي العاجي بخطوط هندسية بسيطة فوق مقعد خشبي"
    },
    en: {
      name: "Atlas Ivory Amazigh Rug",
      shortOrigin: "Hand-knotted wool · Middle Atlas",
      description:
        "Knotted by hand over several weeks on a traditional loom. Plush, undyed ivory wool brings calm warmth underfoot, traced with restrained charcoal and ochre diamond geometry.",
      origin: "Middle Atlas, Morocco",
      material: "100% undyed virgin sheep wool",
      dimensions: "160 × 240 cm (custom sizes available)",
      leadTime: "One of a kind · 3–5 days",
      care: "Gentle vacuuming and occasional airing",
      alt: "Handwoven ivory Moroccan Amazigh wool rug with minimal charcoal and ochre diamond lines on an olive wood bench"
    }
  },
  {
    id: "seffarine-lantern",
    ref: "DZ-LUM-03",
    category: "lighting",
    priceMAD: 1250,
    image: "./images/lantern.jpg",
    fr: {
      name: "Lanterne Seffarine en Laiton",
      shortOrigin: "Laiton martelé & ajouré · Fès",
      description:
        "Ciselée entièrement à la main par les dinandiers de la place Seffarine. À la tombée du jour, ses fines perforations géométriques projettent une dentelle d'ombres apaisantes sur les murs.",
      origin: "Place Seffarine, Fès",
      material: "Laiton massif finition patinée",
      dimensions: "H 46 cm × Ø 22 cm",
      leadTime: "En stock · Kit électrique inclus",
      care: "Chiffon sec doux sans produit abrasif",
      alt: "Lanterne marocaine en laiton martelé et ajouré projetant de fines ombres géométriques sur un mur beige"
    },
    ar: {
      name: "فانوس الصفارين من النحاس المطروق",
      shortOrigin: "نحاس أصيل ومخرّم يدوياً · فاس",
      description:
        "مخرّم ومنقوش بالكامل يدوياً على أيدي معلّمي النحاس بساحة الصفارين. ينشر عند المساء ظلالاً هندسية رقيقة تضفي سكينة ودفئاً راقياً على الجدران.",
      origin: "ساحة الصفارين، فاس",
      material: "نحاس صلب بتشطيب عتيق دافئ",
      dimensions: "الارتفاع 46 سم × القطر 22 سم",
      leadTime: "متوفر · مرفق بتجهيز كهربائي",
      care: "المسح بقطعة قماش جافة وناعمة",
      alt: "فانوس مغربي من النحاس المطروق والمخرّم يعكس ظلالاً هندسية ناعمة على جدار رملي"
    },
    en: {
      name: "Seffarine Pierced Brass Lantern",
      shortOrigin: "Hammered brass · Fès",
      description:
        "Hand-hammered and finely chiseled by metalsmiths of Fès's historic Seffarine square. At dusk, delicate perforations cast serene lace-like shadows across plaster walls.",
      origin: "Seffarine Square, Fès",
      material: "Solid aged-patina brass",
      dimensions: "H 46 cm × Ø 22 cm",
      leadTime: "In stock · Wiring kit included",
      care: "Wipe with a soft dry cloth",
      alt: "Hand-pierced antique Moroccan brass lantern resting on cedar wood casting delicate shadows"
    }
  },
  {
    id: "cognac-pouf",
    ref: "DZ-CUI-04",
    category: "leather",
    priceMAD: 950,
    image: "./images/leather.jpg",
    fr: {
      name: "Pouf Rond en Cuir Cognac",
      shortOrigin: "Tannage végétal & broderie · Fès",
      description:
        "Confectionné dans un cuir souple pleine fleur au tannage naturel. Sa rosace supérieure est brodée ton sur ton à la main pour une allure sobre qui se patine magnifiquement avec le temps.",
      origin: "Tanneries traditionnelles, Fès",
      material: "Cuir véritable tanné végétalement",
      dimensions: "Ø 55 cm × H 32 cm",
      leadTime: "En stock · Livré garni ou non garni",
      care: "Baume nourrissant naturel une fois par an",
      alt: "Pouf marocain rond en cuir cognac avec broderie géométrique fine ton sur ton"
    },
    ar: {
      name: "بوف دائري من الجلد الطبيعي",
      shortOrigin: "دباغة نباتية وتطريز يدوي · فاس",
      description:
        "مصنوع من جلد طبيعي ليّن مدبوغ بمواد نباتية خالصة، مزدان بتطريز هندسي هادئ من نفس اللون يدوياً ليمنح مظهراً أنيقاً يزداد جمالاً مع مرور السنوات.",
      origin: "دار الدباغة التقليدية، فاس",
      material: "جلد طبيعي 100% مدبوغ نباتياً",
      dimensions: "القطر 55 سم × الارتفاع 32 سم",
      leadTime: "متوفر · يُسلّم محشواً أو فارغاً للشحن",
      care: "ترطيب بكريم جلد طبيعي مرة في السنة",
      alt: "بوف مغربي دائري من الجلد بلون الكونياك الدافئ مع تطريز يدوي دقيق"
    },
    en: {
      name: "Cognac Stitched Leather Pouf",
      shortOrigin: "Vegetable-tanned leather · Fès",
      description:
        "Cut and stitched from supple full-grain vegetable-tanned leather. Fine tonal rosette embroidery across the crown offers understated character that develops a rich patina with age.",
      origin: "Traditional tanneries, Fès",
      material: "Full-grain vegetable-tanned leather",
      dimensions: "Ø 55 cm × H 32 cm",
      leadTime: "In stock · Shipped stuffed or unstuffed",
      care: "Condition annually with natural balm",
      alt: "Round Moroccan cognac leather ottoman pouf with tonal hand-stitched rosette motif"
    }
  },
  {
    id: "zellige-collection",
    ref: "DZ-ZEL-05",
    category: "wood-zellige",
    priceMAD: 780,
    image: "./images/zellige.jpg",
    fr: {
      name: "Zellige Artisanal 10 × 10 cm",
      shortOrigin: "Argile grise taillée au menqach · Fès",
      description:
        "Carreaux façonnés, émaillés puis taillés individuellement à la main. Leurs légères irrégularités captent la lumière naturelle tout au long de la journée — tarif indiqué au mètre carré.",
      origin: "Fès, Maroc",
      material: "Terre argileuse de Fès émaillée",
      dimensions: "10 × 10 cm · Épaisseur ~1 cm (prix / m²)",
      leadTime: "Fabrication sous 10 à 15 jours",
      care: "Savon noir ou nettoyant pH neutre",
      alt: "Assortiment de carreaux de zellige artisanal de Fès dans des tons ivoire, vert sauge et terracotta"
    },
    ar: {
      name: "زليج فاسي تقليدي 10 × 10 سم",
      shortOrigin: "طين فاس منقوش بالمنقاش · فاس",
      description:
        "مربعات زليج تُصنع وتُزجّج ثم تُقطّع قطعةً قطعة يدوياً. تعكس تفاوتاتها الرقيقة الضوء الطبيعي طوال اليوم بأناقة حيّة — السعر المعروض للمتر المربع.",
      origin: "فاس، المغرب",
      material: "طين فاسي أصيل مزجّج",
      dimensions: "10 × 10 سم · السمك ~1 سم (السعر للمتر المربع)",
      leadTime: "يُحضّر حسب الطلب خلال 10 إلى 15 يوماً",
      care: "صابون بلدي أو منظّف لطيف متعادل",
      alt: "تشكيلة مربعات زليج فاسي يدوي بدرجات العاجي والأخضر الزمردي والطيني"
    },
    en: {
      name: "Hand-Chiseled Fès Zellige 10 × 10 cm",
      shortOrigin: "Glazed clay cut by hand · Fès",
      description:
        "Molded from grey Fès clay, glazed, and individually chiseled with a menqach hammer. Organic surface ripples reflect daylight softly across walls and kitchens — priced per square meter.",
      origin: "Fès, Morocco",
      material: "Glazed Fès terracotta clay",
      dimensions: "10 × 10 cm · ~1 cm thick (price / m²)",
      leadTime: "Made to order · 10–15 days",
      care: "Black soap or pH-neutral cleaner",
      alt: "Stack of handcrafted glazed Moroccan Fès zellige tiles in chalk ivory, emerald sage, and muted terracotta"
    }
  },
  {
    id: "thuya-tableware",
    ref: "DZ-BOI-06",
    category: "wood-zellige",
    priceMAD: 540,
    image: "./images/wood.jpg",
    fr: {
      name: "Ensemble Service en Bois de Thuya",
      shortOrigin: "Loupe de thuya & olivier · Essaouira",
      description:
        "Saladier sculpté, coupe à encens et planche de présentation polis finement à l'huile naturelle. Le veinage chaleureux et le parfum boisé discret rendent chaque ensemble remarquable.",
      origin: "Essaouira, Maroc",
      material: "Bois de thuya et d'olivier massifs",
      dimensions: "Saladier Ø 26 cm · Planche 38 × 19 cm",
      leadTime: "En stock · Expédition sous 48h",
      care: "Essuyer après usage, nourrir à l'huile",
      alt: "Ensemble de table artisanal en bois de thuya et d'olivier avec saladier sculpté et planche de service"
    },
    ar: {
      name: "طقم تقديم من خشب العرعار والزيتون",
      shortOrigin: "خشب طبيعي منحوت ومصقول · الصويرة",
      description:
        "وعاء تقديم منحوت وكأس صغير للبخور ولوح ضيافة مصقول بعناية بالزيت الطبيعي. تمنح عروق الخشب الدافئة ورائحته الخفيفة حضوراً مميزاً على كل مائدة.",
      origin: "الصويرة، المغرب",
      material: "خشب العرعار والزيتون الطبيعي",
      dimensions: "الوعاء: قطر 26 سم · اللوح: 38 × 19 سم",
      leadTime: "متوفر · الشحن خلال 48 ساعة",
      care: "يُمسح بعد الاستعمال ويُدهن بزيت طبيعي",
      alt: "أدوات مائدة يدوية من خشب العرعار والزيتون تشمل وعاءً منحوتاً ولوح تقديم"
    },
    en: {
      name: "Thuya & Olive Wood Serving Set",
      shortOrigin: "Hand-turned burl wood · Essaouira",
      description:
        "A sculptural serving bowl, footed incense cup, and hand-sanded board finished in natural oil. Swirling amber grain and a faint cedar-like aroma distinguish every set.",
      origin: "Essaouira, Morocco",
      material: "Solid thuya burl and olive wood",
      dimensions: "Bowl Ø 26 cm · Board 38 × 19 cm",
      leadTime: "In stock · Ships in 48h",
      care: "Wipe dry and oil occasionally",
      alt: "Handcrafted Moroccan thuya burl and olive wood bowl, footed cup, and serving board on linen"
    }
  }
];
