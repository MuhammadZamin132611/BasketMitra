const STORE_WHATSAPP = "919910994650";
let cart = JSON.parse(localStorage.getItem("basket_mitra_cart")) || [];
let activeCategory = "All";

// 1. DEFINE PRODUCT ARRAYS FIRST (Before PRODUCT_LISTS)
const DRY_FRUITS = [
  {
    id: 1,
    name: "California Almonds (Badam Giri)",
    category: "Almonds & Cashews",
    unit: "250g, 500g, 1kg",
    image: "/images/CaliforniaAlmonds.png",
    desc: "Crunchy, sweet California almonds packed fresh."
  },
  {
    id: 2,
    name: "Mamra Kashmiri Badam",
    category: "Almonds & Cashews",
    unit: "250g, 500g, 1kg",
    image: "/images/MamraKashmiriBadam.png",
    desc: "Authentic high-oil Kashmiri Mamra almonds for daily nutrition."
  },
  {
    id: 3,
    name: "Goa Whole Cashews (Kaju)",
    category: "Almonds & Cashews",
    unit: "250g, 500g, 1kg",
    image: "/images/GoaWholeCashews.png",
    desc: "Large, creamy whole white cashews for snacking and sweets."
  },
  {
    id: 4,
    name: "Kashmiri Akhrot Giri (Walnut Kernels)",
    category: "Walnuts & Pistachios",
    unit: "250g, 500g, 1kg",
    image: "/images/KashmiriAkhrotGiri.png",
    desc: "Vacuum-packed light halves from Kashmir, zero bitterness."
  },
  {
    id: 5,
    name: "Roasted Salted Cashews (Kaju)",
    category: "Almonds & Cashews",
    unit: "250g, 500g, 1kg",
    image: "/images/RoastedSaltedCashews.png",
    desc: "Lightly roasted in rock salt for a crisp evening crunch."
  },
  {
    id: 6,
    name: "Iranian Roasted Salted Pista",
    category: "Walnuts & Pistachios",
    unit: "250g, 500g, 1kg",
    image: "/images/IranianRoastedSaltedPista.png",
    desc: "Naturally opened jumbo pistachios roasted with Himalayan salt."
  },
  {
    id: 7,
    name: "Peeled Green Pista Kernels",
    category: "Walnuts & Pistachios",
    unit: "250g, 500g, 1kg",
    image: "/images/PeeledGreenPista.png",
    desc: "Vibrant green pistachio kernels ideal for kheer, halwa & garnishing."
  },
  {
    id: 8,
    name: "Afghani Green Kishmish (Raisins)",
    category: "Raisins, Figs & Dates",
    unit: "250g, 500g, 1kg",
    image: "/images/AfghaniGreenKishmish.png",
    desc: "Long, naturally sweet green raisins without artificial polish."
  },
  {
    id: 9,
    name: "Afghani Anjeer (Dried Figs)",
    category: "Raisins, Figs & Dates",
    unit: "250g, 500g, 1kg",
    image: "/images/AfghaniAnjeer.png",
    desc: "Soft, fiber-rich dried figs strung traditionally."
  },
  {
    id: 10,
    name: "Kimia Soft Dates (Khajoor)",
    category: "Raisins, Figs & Dates",
    unit: "250g, 500g, 1kg",
    image: "/images/Khajoor.png",
    desc: "Dark, juicy Iranian Kimia dates packed with natural iron."
  },
  {
    id: 11,
    name: "Royal Panchmeva Mix",
    category: "Seeds & Trail Mix",
    unit: "250g, 500g, 1kg",
    image: "/images/RoyalPanchmevaMix.png",
    desc: "Balanced blend of Badam, Kaju, Kishmish, Akhrot & Pista."
  },
  {
    id: 12,
    name: "Makhana",
    category: "Seeds & Trail Mix",
    unit: "250g, 500g, 1kg",
    image: "/images/Makhana.png",
    desc: "Crunchy Bihari makhana tossed with roasted pumpkin & sunflower seeds."
  }
];

const GROCERY = [
  // 1. Wheat Flour (Atta)
  {
    id: 13,
    name: "Wheat Flour (Atta)",
    category: "Wheat Flour (Atta)",
    unit: "5 Kg / 10 Kg / 30Kg",
    image: "/images/AashirvaadWheatFlour.png",
    desc: "Ashirwad & Fortune whole wheat chakki atta available in 5Kg and 10Kg packs."
  },

  // 2. Pulses (Dal)
  {
    id: 14,
    name: "Arhar Dal (Toor)",
    category: "Pulses (Dal)",
    unit: "1 Kg / 5 Kg / 10 Kg / 30Kg",
    image: "/images/ArharDal.png",
    desc: "Unpolished Tata Sampan & Fortune Arhar dal for daily cooking."
  },
  {
    id: 15,
    name: "Chana Dal",
    category: "Pulses (Dal)",
    unit: "1 Kg / 5 Kg / 10 Kg / 30Kg",
    image: "/images/ChanaDal.png",
    desc: "Split Bengal gram (Chana Dal) from Tata Sampan & Fortune."
  },
  {
    id: 16,
    name: "Moong Dal",
    category: "Pulses (Dal)",
    unit: "1 Kg / 5 Kg / 10 Kg / 30Kg",
    image: "/images/MoongDal.png",
    desc: "Split yellow Moong Dal from Tata Sampan & Fortune, light and easy to digest."
  },
  {
    id: 17,
    name: "Moong Sabut (Whole Green Moong)",
    category: "Pulses (Dal)",
    unit: "1 Kg / 5 Kg / 10 Kg / 30Kg",
    image: "/images/MoongSabut.png",
    desc: "Whole green Moong Sabut rich in protein and fiber."
  },
  {
    id: 18,
    name: "Kala Chana",
    category: "Pulses (Dal)",
    unit: "1 Kg / 5 Kg / 10 Kg / 30Kg",
    image: "/images/KalaChana.png",
    desc: "Bold desi brown/black Kala Chana from Tata Sampan & Fortune."
  },
  {
    id: 19,
    name: "Rajma",
    category: "Pulses (Dal)",
    unit: "1 Kg / 5 Kg / 10 Kg / 30Kg",
    image: "/images/Rajma.png",
    desc: "Premium Rajma from Tata Sampan & Fortune for Dilli style Rajma Chawal."
  },

  // 3. Rice
  {
    id: 20,
    name: "Rice — India Gate & Fortune",
    category: "Rice",
    unit: "1 Kg / 5 Kg / 10 Kg / 30Kg",
    image: "/images/Rice.png",
    desc: "India Gate & Fortune long-grain Basmati rice in 1Kg, 2Kg, and 5Kg packs."
  },
  {
    id: 21,
    name: "Sugar",
    category: "Sugar & Salt",
    unit: "1 Kg Pack",
    image: "/images/Sugar.png",
    desc: "Fine crystal 1Kg white sugar packs from Dhampur and reputed local mills."
  },

  // 5. Spices
  {
    id: 22,
    name: "All Spices",
    category: "Spices",
    unit: "100 g / 250 g / 500g",
    image: "/images/Spices.png",
    desc: "Haldi, Dhanya, Mirch, Garam Masala, and Kitchen King from MDH, Everest & Catch."
  },

  // 6. Edible Oil
  {
    id: 23,
    name: "Edible Oil",
    category: "Edible Oil",
    unit: "1 Litre / 5 Litre / 10 Litre",
    image: "/images/FortuneMustardOilBottleProductShot.png",
    desc: "Fortune & Dhara mustard and refined cooking oils."
  },
  {
    id: 25,
    name: "Tata Salt",
    category: "Sugar & Salt",
    unit: "1 Kg Pack",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSu2UwvBBAh9u4eUxo-26STQ5Xz_jlIV8C_0HV7wzkL3E3k43p5j1H7uByJ&s=10",
    desc: "Pure, free-flowing iodized Tata Salt 1Kg pack."
  }
];

const FMCG = [
  // ==================== PERSONAL CARE & BEAUTY ====================
  // 1. Bath & Body
  {
    id: 21,
    name: "Dettol Original Bathing Soap (Pack of 4)",
    category: "Bath & Body",
    unit: "4 x 125 g",
    image: "/images/DettolMegaSuperPackSoapDisplay.png",
    desc: "Antibacterial bathing soaps, moisturizing body wash, liquid handwash, and cooling talcum powder."
  },
  {
    id: 22,
    name: "Dettol Liquid Handwash & Body Wash Combo",
    category: "Bath & Body",
    unit: "200 ml + 250 ml",
    image: "/images/DettolHandwashComboDisplay.png",
    desc: "Gentle germ-protection liquid handwash pump, refreshing shower gel, and soothing talcum powder."
  },

  // 2. Hair Care
  {
    id: 23,
    name: "Herbal Aloe & Amla Shampoo & Conditioner",
    category: "Hair Care",
    unit: "340 ml + 180 ml",
    image: "/images/AloeVeraSkincareDuowithFreshBotanicals.png",
    desc: "Nourishing shampoos, smooth conditioners, coconut & almond hair oils, serums, and styling gels."
  },
  {
    id: 24,
    name: "Pure Coconut & Almond Hair Oil",
    category: "Hair Care",
    unit: "200 ml + 100 ml",
    image: "/images/ParachuteandHairOilBottles.png",
    desc: "Non-sticky hair oils, anti-frizz hair serums, and strong-hold styling gels for daily hair care."
  },

  // 3. Skin Care
  {
    id: 25,
    name: "Vitamin C Hydrating Face Wash & Moisturizer",
    category: "Skin Care",
    unit: "100 ml + 100 g",
    image: "/images/GarnierVitaminCBrightCompleteSet.png",
    desc: "Deep-cleansing face washes, daily moisturizers, cold creams, body lotions, SPF sunscreens, and lip balms."
  },
  {
    id: 26,
    name: "SPF 50 Sunscreen Lotion & Lip Care Pack",
    category: "Skin Care",
    unit: "100 ml + 4.5 g",
    image: "/images/WishCareSkincareTrioonWhite.png",
    desc: "Broad-spectrum sunscreens, nourishing winter creams, cocoa body lotions, and hydrating lip care."
  },

  // 4. Oral Care
  {
    id: 27,
    name: "Colgate Strong Teeth Toothpaste Saver Pack",
    category: "Oral Care",
    unit: "200 g Pack",
    image: "/images/ColgateStrongTeethSaverPack.png",
    desc: "Fluoride & herbal toothpastes, soft-bristle toothbrushes, and fresh mint antibacterial mouthwash."
  },
  {
    id: 28,
    name: "Soft Toothbrushes (Pack of 4) & Mouthwash",
    category: "Oral Care",
    unit: "4 Brushes + 250 ml",
    image: "/images/Oral-BExtraSoftFamilyPack.png",
    desc: "Complete family oral hygiene set with zigzag toothbrushes, toothpaste, and refreshing mouthwash."
  },

  // ==================== HOME & HOUSEHOLD CARE ====================
  // 6. Laundry
  {
    id: 31,
    name: "Surf Excel Matic Liquid & Detergent Powder",
    category: "Laundry",
    unit: "1 L / 1 Kg",
    image: "/images/SurfExcelMaticFrontLoadPouch.png",
    desc: "High-efficiency detergent powders, Matic liquids, fabric conditioners, and tough stain removers."
  },
  {
    id: 32,
    name: "Fabric Conditioner & Liquid Stain Remover",
    category: "Laundry",
    unit: "860 ml + 500 ml",
    image: "/images/UltraMuscleWashingGelJug.png",
    desc: "After-wash fabric softeners and oxygen stain removers for bright, fragrant clothes."
  },

  // 7. Cleaning & Hygiene
  {
    id: 33,
    name: "Vim Lemon Dishwash Gel & Scrub Bars",
    category: "Cleaning & Hygiene",
    unit: "750 ml + 3 Bars",
    image: "/images/VimShopandLiquid.jpg",
    desc: "Concentrated dishwashing liquids, anti-bacterial dish bars, and sparkling glass cleaners."
  },
  {
    id: 34,
    name: "Lizol Floor Cleaner, Toilet Cleaner & Disinfectant",
    category: "Cleaning & Hygiene",
    unit: "1 L + 500 ml",
    image: "/images/liazol.jpg",
    desc: "99.9% germ-kill floor cleaners, toilet bowl cleaners, glass sprays, and multi-surface disinfectants."
  },

  // 8. Home & Everyday Supplies
  {
    id: 35,
    name: "Room Air Freshener & Mosquito Repellent",
    category: "Home & Everyday Supplies",
    unit: "250 ml + Liquid Refill",
    image: "/images/odonil.jpg",
    desc: "Floral air fresheners, liquid mosquito vaporizers, coils, and fragrant pooja agarbattis."
  }
];

const BHARAT_ORGANICS = [
  {
    id: 100,
    name: "Organic Whole Wheat Atta",
    category: "Organic Atta & Rice",
    unit: "5 Kg Pack",
    image: "images/BharatOrganicsWholeWheatAttaPackage.png",
    desc: "Stone-ground 100% certified organic whole wheat chakki atta with natural bran and dietary fiber intact for soft rotis."
  },
  {
    id: 101,
    name: "Organic Unpolished Toor (Arhar) Dal",
    category: "Organic Pulses & Dal",
    unit: "500 Gm, 1 Kg",
    image: "images/BharatOrganicsArharDalPackaging.png",
    desc: "Farm-fresh unpolished organic arhar dal rich in plant protein, natural aroma, and essential nutrients."
  },
  {
    id: 102,
    name: "Organic Unpolished Moong Dal (Dhuli)",
    category: "Organic Pulses & Dal",
    unit: "500 Gm, 1 Kg",
    image: "images/BharatOrganicsMoongDalPouch.png",
    desc: "Light, easy-to-digest split yellow moong dal grown without synthetic fertilizers or artificial polishing."
  },
  {
    id: 103,
    name: "Organic Unpolished Kabuli (Safed) Chana",
    category: "Organic Beans & Chana",
    unit: "500 Gm, 1 Kg",
    image: "images/BharatOrganicsUnpolishedChickpeas.png",
    desc: "Bold, protein-rich organic white chickpeas ideal for Punjabi chole, hummus, and healthy salads."
  },
  {
    id: 104,
    name: "Organic Unpolished Brown (Kala) Chana",
    category: "Organic Beans & Chana",
    unit: "500 Gm, 1 Kg",
    image: "images/BharatOrganicsBrownChanaPackage.png",
    desc: "High-fiber organic black chickpeas sourced from certified farms for curries, sprouts, and roasted snacks."
  },
  {
    id: 105,
    name: "Organic Unpolished Rajma Chitra",
    category: "Organic Beans & Chana",
    unit: "500 Gm, 1 Kg",
    image: "images/BharatOrganicsRajmaChitraPackaging.png",
    desc: "Creamy, quick-cooking Himalayan organic speckled kidney beans with rich authentic flavor."
  },
  {
    id: 106,
    name: "Organic Unpolished Chana Dal",
    category: "Organic Pulses & Dal",
    unit: "500 Gm, 1 Kg",
    image: "images/BharatOrganicsChanaDalPackage.png",
    desc: "Naturally sweet, unpolished split Bengal gram packed with dietary fiber and complex carbohydrates."
  },
  {
    id: 107,
    name: "Organic Unpolished Moong Whole (Sabut)",
    category: "Organic Whole Pulses",
    unit: "500 Gm, 1 Kg",
    image: "images/BharatOrganicsMoongBeansPack.png",
    desc: "Whole green gram beans rich in antioxidants and minerals—ideal for sprouting, sabut dal, and khichdi."
  },
  {
    id: 119,
    name: "Organic Jaggery Cube Jar",
    category: "Organic Sweeteners",
    unit: "500 Gm",
    image: "images/BharatOrganicsJaggeryCubes.png",
    desc: "Bite-sized pure organic sugarcane jaggery cubes packed hygienically for post-meal digestion and snacking."
  },
  {
    id: 120,
    name: "Organic Apple Cider Vinegar",
    category: "Organic Wellness",
    unit: "500 ML",
    image: "images/OrganicAppleCiderVinegarBottle.png",
    desc: "Raw, unfiltered organic Himalayan apple cider vinegar with 'The Mother' for gut health, immunity, and weight management."
  },
  {
    id: 121,
    name: "Premium Organic Basmati Rice",
    category: "Organic Atta & Rice",
    unit: "1 Kg",
    image: "images/PremiumOrganicBasmatiRice.png",
    desc: "Aged, aromatic long-grain certified organic Himalayan basmati rice grown without synthetic pesticides or chemical polishing."
  },
  {
    id: 122,
    name: "Organic Traditional Brown Basmati Rice Jar",
    category: "Organic Atta & Rice",
    unit: "1 Kg",
    image: "images/OrganicTraditionalBrownBasmatiRiceJar.png",
    desc: "Whole-grain unpolished organic brown basmati rice rich in natural bran, fiber, and nutty aroma, packed in a reusable jar."
  },
  {
    id: 123,
    name: "Bharat Organics Goa Cashews",
    category: "Organic Dry Fruits",
    unit: "200 Gm",
    image: "images/BharatOrganicsGoaCashews.png",
    desc: "Creamy, crunchy hand-selected whole organic Goa cashews (Kaju) free from sulphur fumigation and preservatives."
  },
  {
    id: 124,
    name: "Bharat Organics Organic Almonds Pouch",
    category: "Organic Dry Fruits",
    unit: "200 Gm",
    image: "images/BharatOrganicsOrganicAlmondsPouch.png",
    desc: "Nutrient-dense whole organic almonds (Badam) packed with healthy fats, vitamin E, and natural crunch for daily snacking."
  },
  {
    id: 125,
    name: "Bharat Organics Kashmir Walnuts Pouch",
    category: "Organic Dry Fruits",
    unit: "200 Gm",
    image: "images/BharatOrganicsKashmirWalnutsPouch.png",
    desc: "Fresh, oil-rich Kashmiri organic walnut kernels (Akhrot Giri) naturally loaded with plant-based Omega-3 fatty acids."
  },
  {
    id: 126,
    name: "Haridwar Organic A2 Ghee Jar",
    category: "Organic Ghee & Honey",
    unit: "250 ML, 500 ML, 1 L",
    image: "images/HaridwarOrganicA2GheeJar.png",
    desc: "Traditional Vedic Bilona hand-churned A2 desi cow ghee prepared from curd of grass-fed indigenous cows."
  },
  {
    id: 127,
    name: "Organic Wild Forest Honey with Free Ladle",
    category: "Organic Ghee & Honey",
    unit: "500 ML, 1 L",
    image: "images/OrganicWildForestHoneywithFreeLadle.png",
    desc: "Raw, unprocessed multi-floral wild forest honey harvested sustainably with natural enzymes intact—includes a free wooden honey ladle."
  },
  {
    id: 108,
    name: "Organic Unpolished Urad Dal (Dhuli)",
    category: "Organic Pulses & Dal",
    unit: "500 Gm, 1 Kg",
    image: "images/BharatOrganicsUradDalPackaging.png",
    desc: "Pure unpolished white urad dal for crisp South Indian idli/dosa batters, vadas, and daily tadka."
  },
  {
    id: 109,
    name: "Organic Unpolished Masoor Malka (Red)",
    category: "Organic Pulses & Dal",
    unit: "500 Gm, 1 Kg",
    image: "images/BharatOrganicsMasoorDalPackage.png",
    desc: "Fast-cooking unpolished pink lentils rich in iron and folate for everyday comforting dal."
  },
  {
    id: 110,
    name: "Organic Unpolished Moong Split (Chilka)",
    category: "Organic Pulses & Dal",
    unit: "500 Gm, 1 Kg",
    image: "images/BharatOrganicsMoongDalPackage.png",
    desc: "Skin-on split green moong dal retaining full natural fiber, vitamins, and earthy taste."
  },
  {
    id: 111,
    name: "Organic Unpolished Urad Gota White",
    category: "Organic Whole Pulses",
    unit: "500 Gm, 1 Kg",
    image: "images/BharatOrganicsUradBeansPackage.png",
    desc: "Whole husked white urad beans sorted cleanly for fermentation batters, papad, and traditional sweets."
  },
  {
    id: 112,
    name: "Organic Unpolished Urad Split (Chilka)",
    category: "Organic Pulses & Dal",
    unit: "500 Gm, 1 Kg",
    image: "images/BharatOrganicsSplitUradDal.png",
    desc: "Unpolished split black gram with nutrient-dense outer husk intact for wholesome homestyle curries."
  },
  {
    id: 113,
    name: "Organic Unpolished Masoor Dal Split",
    category: "Organic Pulses & Dal",
    unit: "500 Gm, 1 Kg",
    image: "images/BharatOrganicsMasoorDalPackaging.png",
    desc: "Chemical-free split brown/red masoor dal cleaned hygienically and packed without artificial shine."
  },
  {
    id: 114,
    name: "Organic Unpolished Masoor Whole (Sabut)",
    category: "Organic Whole Pulses",
    unit: "500 Gm, 1 Kg",
    image: "images/BharatOrganicsMasoorSabutPacket.png",
    desc: "Hearty whole brown lentils high in plant protein and dietary fiber for rich slow-cooked dals."
  },
  {
    id: 115,
    name: "Organic Unpolished Urad Whole (Sabut)",
    category: "Organic Whole Pulses",
    unit: "500 Gm, 1 Kg",
    image: "images/BharatOrganicsUradDalPackage.png",
    desc: "Authentic whole black urad (Kaali Dal) ideal for rich Dal Makhani and traditional North Indian recipes."
  },
  {
    id: 116,
    name: "Organic Khandsari Sugar",
    category: "Organic Sweeteners",
    unit: "500 Gm",
    image: "images/BharatOrganicsKhandsariSugarPouch.png",
    desc: "Unrefined, sulphur-free traditional raw cane khandsari sugar retaining natural molasses minerals."
  },
  {
    id: 117,
    name: "Organic Jaggery Powder",
    category: "Organic Sweeteners",
    unit: "500 Gm",
    image: "images/BharatOrganicsJaggeryPowderPack.png",
    desc: "Chemical-free natural organic gur powder—easy to dissolve in tea, milk, desserts, and daily cooking."
  },
  {
    id: 118,
    name: "Organic Brown Sugar",
    category: "Organic Sweeteners",
    unit: "500 Gm",
    image: "images/BharatOrganicsBrownSugarPack.png",
    desc: "Rich, moist unbleached organic cane brown sugar ideal for baking, coffee, and healthy sweetening."
  },

];

const DAILY_SNACKS = [
  // 1. Namkeen & Bhujia
  {
    id: 201,
    name: "Haldiram's Bhujia Sev",
    category: "Namkeen & Bhujia",
    unit: "400 g / 1 Kg Pack",
    image: "images/BhujiaSave.png",
    desc: "Authentic crispy Bikaneri moth-bean and gram flour sev seasoned with traditional aromatic Indian spices."
  },
  {
    id: 202,
    name: "Haldiram's Aloo Bhujia Sev",
    category: "Namkeen & Bhujia",
    unit: "400 g / 1 Kg Pack",
    image: "images/AlooBhujiaSave.png",
    desc: "Tangy, melt-in-mouth potato and besan sev spiced with black salt, dried mango, and mint."
  },
  {
    id: 211,
    name: "Haldiram's Namakpara",
    category: "Namkeen & Bhujia",
    unit: "200 g / 400 g Pack",
    image: "images/HaldiramsNamakpara.png",
    desc: "Crispy, flaky diamond-cut savory wheat crackers lightly seasoned with ajwain (carom seeds) and salt."
  },
  {
    id: 212,
    name: "Bikano Namakpara",
    category: "Namkeen & Bhujia",
    unit: "200 g / 400 g Pack",
    image: "images/BikanoNamakpara.png",
    desc: "Traditional crunchy tea-time namakpara fried to golden perfection for everyday snacking."
  },

  // 2. Cookies, Rusks & Fan
  {
    id: 203,
    name: "Haldiram's Atta Cookies",
    category: "Cookies, Rusks & Fan",
    unit: "300 g / 400 g Pack",
    image: "images/AttaCookies.png",
    desc: "Wholesome whole-wheat bakery cookies baked crisp with rich butter and mild sweetness for tea-time dipping."
  },
  {
    id: 204,
    name: "Haldiram's Coconut Cookies",
    category: "Cookies, Rusks & Fan",
    unit: "300 g / 400 g Pack",
    image: "images/CoconutCookies.png",
    desc: "Crunchy golden cookies loaded with aromatic desiccated coconut flakes."
  },
  {
    id: 207,
    name: "Haldiram's Rusk",
    category: "Cookies, Rusks & Fan",
    unit: "300 g / 400 g Pack",
    image: "images/HaldiramsRusk.png",
    desc: "Double-baked crispy golden tea rusks infused with subtle green cardamom flavor."
  },
  {
    id: 208,
    name: "Britannia Rusk",
    category: "Cookies, Rusks & Fan",
    unit: "300 g / 400 g Pack",
    image: "images/BritanniaRusk.png",
    desc: "Crunchy, golden-baked Toastea milk and elaichi rusks—a classic companion for morning and evening chai."
  },
  {
    id: 209,
    name: "Haldiram's Fan",
    category: "Cookies, Rusks & Fan",
    unit: "250 g / 400 g Pack",
    image: "images/HaldiramsFan.png",
    desc: "Light, multi-layered flaky puff pastry khari biscuits baked crisp for pairing with hot tea."
  },
  {
    id: 210,
    name: "Britannia Fan",
    category: "Cookies, Rusks & Fan",
    unit: "250 g / 400 g Pack",
    image: "images/BritanniaFan.png",
    desc: "Crispy, airy layered puff biscuits baked to a golden crunch for effortless tea-time snacking."
  },

  // 3. Muesli, Oats & Daliya
  {
    id: 205,
    name: "Bagrry's Muesli Fruit, Nut & Seeds",
    category: "Muesli, Oats & Daliya",
    unit: "400 g / 750 g Pack",
    image: "images/BagrrysMusliFruitNutSeeds.png",
    desc: "Crunchy whole-grain oat flakes blended with almonds, raisins, cranberries, pumpkin seeds, and honey."
  },
  {
    id: 206,
    name: "Tata Soulfull Diet Millet Muesli",
    category: "Muesli, Oats & Daliya",
    unit: "400 g / 700 g Pack",
    image: "images/TataSoulfullDietMilletMusli.png",
    desc: "High-fiber breakfast muesli crafted with ancient Indian millets (ragi, jowar), rolled oats, and crunchy seeds."
  },
  {
    id: 213,
    name: "Saffola Oats",
    category: "Muesli, Oats & Daliya",
    unit: "400 g / 1 Kg Pack",
    image: "images/SaffolaOats.png",
    desc: "100% natural whole-grain rolled oats rich in soluble beta-glucan fiber for a quick, heart-healthy breakfast."
  },
  {
    id: 214,
    name: "Bagrry's Oats",
    category: "Muesli, Oats & Daliya",
    unit: "500 g / 1 Kg Pack",
    image: "images/BagrrysOats.png",
    desc: "Clean, high-fiber whole-grain white oats for creamy porridge, overnight oats, and savory upma."
  },
  {
    id: 215,
    name: "Patanjali Daliya",
    category: "Muesli, Oats & Daliya",
    unit: "500 g Pack",
    image: "images/PatanjaliDaliya.png",
    desc: "Nutritious coarsely broken whole wheat daliya high in dietary fiber for wholesome sweet or vegetable khichdi."
  },
  {
    id: 216,
    name: "Tata Sampann Daliya",
    category: "Muesli, Oats & Daliya",
    unit: "500 g Pack",
    image: "images/TataDaliya.png",
    desc: "Unpolished, protein- and fiber-rich broken wheat grains cleaned hygienically for light, nutritious meals."
  }
];

// 2. NOW MAP THEM INTO PRODUCT_LISTS
const PRODUCT_LISTS = {
  DRY_FRUITS: typeof DRY_FRUITS !== "undefined" ? DRY_FRUITS : [],
  GROCERY: typeof GROCERY !== "undefined" ? GROCERY : [],
  FMCG: typeof FMCG !== "undefined" ? FMCG : [],
  BHARAT_ORGANICS: typeof BHARAT_ORGANICS !== "undefined" ? BHARAT_ORGANICS : [],
  DAILY_SNACKS: typeof DAILY_SNACKS !== "undefined" ? DAILY_SNACKS : [],
  All: [
    ...(typeof DRY_FRUITS !== "undefined" ? DRY_FRUITS : []),
    ...(typeof GROCERY !== "undefined" ? GROCERY : []),
    ...(typeof FMCG !== "undefined" ? FMCG : []),
    ...(typeof BHARAT_ORGANICS !== "undefined" ? BHARAT_ORGANICS : []),
    ...(typeof DAILY_SNACKS !== "undefined" ? DAILY_SNACKS : [])
  ]
};

document.addEventListener("DOMContentLoaded", async () => {
  await loadSharedLayout();
  updateProductCounts();
  renderAllProductGrids();
  initAnimations();
  updateCartUI();
});

async function loadSharedLayout() {
  try {
    const [headerRes, footerRes] = await Promise.all([
      fetch("header.html"),
      fetch("footer.html")
    ]);
    if (headerRes.ok) {
      document.getElementById("header-placeholder").innerHTML = await headerRes.text();
      highlightActiveNav();
      setupMobileMenu();
    }
    if (footerRes.ok) {
      document.getElementById("footer-placeholder").innerHTML = await footerRes.text();
    }
  } catch (err) {
    console.warn("Run via VS Code Live Server or local HTTP server.", err);
  }
}

function highlightActiveNav() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-link").forEach(link => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("text-emerald-700", "font-bold", "border-b-2", "border-emerald-600");
    }
  });
}

function updateProductCounts() {
  const totalBtnSpan = document.getElementById("total-products-count");
  if (totalBtnSpan) totalBtnSpan.textContent = DRY_FRUITS.length;
}

function renderProducts() {
  renderAllProductGrids();
}

function filterCategory(category) {
  activeCategory = category;
  const targetCat = category.trim().toLowerCase();

  document.querySelectorAll(".cat-btn").forEach(btn => {
    const isMatch = (btn.dataset.cat || "").trim().toLowerCase() === targetCat;
    btn.className = isMatch
      ? "cat-btn bg-emerald-700 text-white px-4 py-2 rounded-full text-xs font-bold shadow transition"
      : "cat-btn bg-white text-stone-700 border border-stone-200 hover:border-emerald-600 px-4 py-2 rounded-full text-xs font-semibold transition";
  });

  renderAllProductGrids();
}

const CATEGORY_GROUPS = {
  "personal care": ["bath & body", "hair care", "skin care", "oral care"],
  "home care": ["laundry", "cleaning & hygiene", "home & everyday supplies"]
};

function renderAllProductGrids() {
  const searchVal = (document.getElementById("product-search")?.value || "").toLowerCase().trim();
  const sortVal = document.getElementById("sort-products")?.value || "default";
  const targetCat = (activeCategory || "All").trim().toLowerCase();

  const grids = document.querySelectorAll(".product-grid-target, #product-grid");
  grids.forEach(grid => {
    const rawKey = (grid.dataset.section || "All").trim();
    const sourceList =
      PRODUCT_LISTS[rawKey] ||
      PRODUCT_LISTS[rawKey.toUpperCase()] ||
      PRODUCT_LISTS["All"] ||
      [];
    const limit = parseInt(grid.dataset.limit, 10) || 0;

    let filtered = sourceList.filter(p => {
      const itemCat = (p.category || "").trim().toLowerCase();
      const groupedCats = CATEGORY_GROUPS[targetCat];

      const matchCat =
        targetCat === "all" ||
        itemCat === targetCat ||
        (groupedCats && groupedCats.includes(itemCat));

      const matchSearch =
        p.name.toLowerCase().includes(searchVal) ||
        (p.desc || "").toLowerCase().includes(searchVal) ||
        itemCat.includes(searchVal);

      return matchCat && matchSearch;
    });

    if (sortVal === "az") filtered.sort((a, b) => a.name.localeCompare(b.name));
    else if (sortVal === "za") filtered.sort((a, b) => b.name.localeCompare(a.name));

    const displayed = limit > 0 ? filtered.slice(0, limit) : filtered;

    const countLabel = document.getElementById("product-showing-count");
    if (countLabel && grids.length === 1) {
      countLabel.textContent = `Showing ${displayed.length} of ${filtered.length} items`;
    }

    if (displayed.length === 0) {
      grid.innerHTML = `<div class="col-span-full text-center py-10 text-stone-500 text-sm">No items found. Try another search or category!</div>`;
      return;
    }

    grid.innerHTML = displayed.map((item, idx) => createProductCardHTML(item, idx)).join("");
  });
}

function createProductCardHTML(p, index = 0) {
  const safeName = p.name.replace(/'/g, "\\'");
  const isPriority = index < 8; // Load first 2 rows immediately

  return `
    <div class="group bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm hover:shadow-lg transition flex flex-col justify-between">
      <div>
        <div class="relative h-52 bg-stone-100 animate-pulse border-b border-stone-100 p-3 flex items-center justify-center overflow-hidden">
          <img
            src="${p.image}"
            alt="${p.name}"
            width="300"
            height="208"
            loading="${isPriority ? "eager" : "lazy"}"
            fetchpriority="${isPriority ? "high" : "low"}"
            decoding="async"
            referrerpolicy="no-referrer"
            onload="this.parentElement.classList.remove('animate-pulse','bg-stone-100');this.parentElement.classList.add('bg-white');this.classList.remove('opacity-0');"
            onerror="this.onerror=null;this.parentElement.classList.remove('animate-pulse');this.src='https://placehold.co/600x420/ecfdf5/065f46?text=${encodeURIComponent(p.name)}';this.classList.remove('opacity-0');"
            class="w-full h-full object-contain opacity-0 group-hover:scale-105 transition-all duration-300"
          />
        </div>
        <div class="p-5 pb-0">
          <div class="flex items-center justify-between gap-2">
            <span class="text-[11px] font-bold text-amber-700 bg-amber-100 px-2.5 py-0.5 rounded">${p.category}</span>
            <span class="text-xs font-semibold text-stone-500">${p.unit}</span>
          </div>
          <h3 class="font-bold text-base text-stone-900 mt-2.5">${p.name}</h3>
          <p class="text-xs text-stone-500 mt-1 leading-relaxed">${p.desc}</p>
        </div>
      </div>
      <div class="p-5 pt-4 mt-4 border-t border-stone-100">
        <div class="grid grid-cols-2 gap-2">
          <button onclick="addToCart('${safeName}', '${p.unit}')" class="bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold py-2.5 rounded-lg transition">+ Add Baskit</button>
          <button onclick="quickOrderItem('${safeName}', '${p.unit}')" class="bg-green-100 hover:bg-green-200 text-green-800 text-xs font-bold py-2.5 rounded-lg transition">WhatsApp</button>
        </div>
      </div>
    </div>
  `;
}


function initAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.remove("opacity-0", "translate-y-6");
          entry.target.classList.add("opacity-100", "translate-y-0");
        }, idx * 70);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".reveal").forEach(el => {
    el.classList.add("opacity-0", "translate-y-6", "transition-all", "duration-700", "ease-out");
    observer.observe(el);
  });
}

function addToCart(name, unit) {
  const existing = cart.find(item => item.name === name);
  if (existing) existing.qty += 1;
  else cart.push({ name, unit, qty: 1 });
  saveCart();
  showToast(`${name} added to Basket!`);
}

function changeQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) cart.splice(index, 1);
  saveCart();
}

function saveCart() {
  localStorage.setItem("basket_mitra_cart", JSON.stringify(cart));
  updateCartUI();
}

function updateCartUI() {
  const countEl = document.getElementById("cart-count");
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  if (countEl) countEl.textContent = totalItems;

  const listEl = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");
  if (!listEl) return;

  if (cart.length === 0) {
    listEl.innerHTML = `<p class="text-stone-500 text-sm text-center py-6">Your basket is empty. Add items to get started!</p>`;
    if (totalEl) totalEl.textContent = "0 Items";
    return;
  }

  listEl.innerHTML = cart.map((item, idx) => `
    <div class="flex items-center justify-between border-b border-stone-100 py-2.5">
      <div>
        <p class="font-semibold text-stone-800 text-sm">${item.name}</p>
        <p class="text-xs text-stone-500">Pack Size: ${item.unit}</p>
      </div>
      <div class="flex items-center gap-2">
        <button type="button" onclick="changeQty(${idx}, -1, event)" class="w-6 h-6 rounded bg-stone-200 hover:bg-stone-300 font-bold text-sm">-</button>
        <span class="text-sm font-medium w-4 text-center">${item.qty}</span>
        <button type="button" onclick="changeQty(${idx}, 1, event)" class="w-6 h-6 rounded bg-emerald-600 text-white hover:bg-emerald-700 font-bold text-sm">+</button>
      </div>
    </div>
  `).join("");

  if (totalEl) totalEl.textContent = `${totalItems} Item${totalItems > 1 ? "s" : ""}`;
}

function changeQty(idx, delta, e) {
  if (e) e.stopPropagation();
  if (!cart[idx]) return;

  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) {
    cart.splice(idx, 1);
  }

  localStorage.setItem("basket_mitra_cart", JSON.stringify(cart));
  updateCartUI();
  // Explicitly keep drawer open while adjusting items
  document.getElementById("cart-drawer")?.classList.remove("hidden");
}

function toggleCartDrawer() {
  const drawer = document.getElementById("cart-drawer");
  if (drawer) drawer.classList.toggle("hidden");
}

function orderViaWhatsApp() {
  if (cart.length === 0) {
    alert("Pehle apni list mein kuch samaan add karein!");
    return;
  }
  const address = document.getElementById("delivery-address")?.value.trim() || "Not specified";
  const area = document.getElementById("delhi-area")?.value || "Delhi";

  let message = `*Namaste Basket Mitra!* 🛒\nMujhe yeh samaan order karna hai (Please latest rate confirm karein):\n\n`;

  cart.forEach((item, i) => {
    message += `${i + 1}. *${item.name}* (${item.unit}) x ${item.qty}\n`;
  });

  message += `\n*Delhi Locality:* ${area}\n`;
  message += `*Address:* ${address}\n\nPlease confirm availability & total bill.`;

  window.open(`https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank");
}

function quickOrderItem(name, unit) {
  const msg = `Namaste Basket Mitra! Mujhe *${name} (${unit})* order karna hai. Please latest rate & delivery details batayein.`;
  window.open(`https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
}

function showToast(text) {
  const toast = document.createElement("div");
  toast.className = "fixed bottom-5 left-5 bg-stone-900 text-white px-4 py-2.5 rounded-lg shadow-lg text-sm z-50";
  toast.textContent = text;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2200);
}




// menu code

function closeAllMenus() {
  document.getElementById("mobile-menu")?.classList.add("hidden");
  document.getElementById("mobile-products-submenu")?.classList.add("hidden");
  document.getElementById("desktop-products-panel")?.classList.add("hidden");
  document.getElementById("desktop-products-arrow")?.classList.remove("rotate-180");
  document.getElementById("cart-drawer")?.classList.add("hidden");
}

function highlightActiveNav() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const categoryPages = ["dry-fruits.html", "grocery.html", "fmcg.html", "bharat-organics.html", "daily-snacks.html"];

  document.querySelectorAll(".nav-link").forEach(link => {
    const href = link.getAttribute("href");
    const isCurrent = href === currentPage;
    const isParentProducts = href === "products.html" && categoryPages.includes(currentPage);

    if (isCurrent || isParentProducts) {
      link.classList.add("text-emerald-700", "font-bold", "border-b-2", "border-emerald-600");
    }
  });

  document.querySelectorAll(".nav-sublink").forEach(link => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("bg-emerald-50", "text-emerald-800", "font-bold");
    }
  });
}

function setupMobileMenu() {
  // Always start closed on load
  closeAllMenus();

  const btn = document.getElementById("mobile-menu-btn");
  const menu = document.getElementById("mobile-menu");
  const mobileSubBtn = document.getElementById("mobile-products-toggle");
  const mobileSubMenu = document.getElementById("mobile-products-submenu");

  const desktopDropdown = document.getElementById("desktop-products-dropdown");
  const desktopBtn = document.getElementById("desktop-products-btn");
  const desktopPanel = document.getElementById("desktop-products-panel");
  const desktopArrow = document.getElementById("desktop-products-arrow");

  // Mobile hamburger toggle
  if (btn && menu) {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      menu.classList.toggle("hidden");
    });
  }

  // Mobile nested categories toggle
  if (mobileSubBtn && mobileSubMenu) {
    mobileSubBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      mobileSubMenu.classList.toggle("hidden");
    });
  }

  // Desktop hover + click control
  if (desktopDropdown && desktopPanel) {
    desktopDropdown.addEventListener("mouseenter", () => {
      desktopPanel.classList.remove("hidden");
      desktopArrow?.classList.add("rotate-180");
    });
    desktopDropdown.addEventListener("mouseleave", () => {
      desktopPanel.classList.add("hidden");
      desktopArrow?.classList.remove("rotate-180");
    });
  }

  if (desktopBtn && desktopPanel) {
    desktopBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      desktopPanel.classList.toggle("hidden");
      desktopArrow?.classList.toggle("rotate-180");
    });
  }

  // Close menus before navigating to any link
  document.querySelectorAll("header a").forEach(link => {
    link.addEventListener("click", () => {
      closeAllMenus();
    });
  });

  // Close menus when clicking/tapping anywhere outside header
  document.addEventListener("click", (e) => {
    if (!e.target.closest("header")) {
      closeAllMenus();
    }
  });
}

// Reset menu state & refresh cart badge when browser restores page from Back/Forward cache
window.addEventListener("pageshow", () => {
  closeAllMenus();
  updateCartUI();
});

window.addEventListener("pagehide", () => {
  closeAllMenus();
});


// home image slider

document.addEventListener('DOMContentLoaded', function () {
  const heroSection = document.getElementById('home-hero-slider');
  if (!heroSection) return;

  const slides = heroSection.querySelectorAll('.hero-slide');
  const dots = heroSection.querySelectorAll('.hero-dot');
  const captionEl = document.getElementById('hero-slide-caption');
  const captions = [
    'Complete Monthly Basket',
    'Naya Bazaar Staples & Spices',
    'Daily FMCG & Home Care'
  ];

  if (!slides.length) return;

  // Preload all slide images upfront so transitions never flicker
  slides.forEach((slide) => {
    const preloader = new Image();
    preloader.src = slide.getAttribute('src');
  });

  let currentSlide = 0;
  const intervalMs = 3500;
  let timer = null;

  function showSlide(index) {
    currentSlide = ((index % slides.length) + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      if (i === currentSlide) {
        slide.classList.remove('opacity-0');
        slide.classList.add('opacity-100');
      } else {
        slide.classList.remove('opacity-100');
        slide.classList.add('opacity-0');
      }
    });

    dots.forEach((dot, i) => {
      if (i === currentSlide) {
        dot.classList.remove('w-2', 'bg-white/35');
        dot.classList.add('w-7', 'bg-amber-400');
      } else {
        dot.classList.remove('w-7', 'bg-amber-400');
        dot.classList.add('w-2', 'bg-white/35');
      }
    });

    if (captionEl && captions[currentSlide]) {
      captionEl.textContent = captions[currentSlide];
    }
  }

  function startInfiniteLoop() {
    stopInfiniteLoop();
    timer = setInterval(() => {
      showSlide(currentSlide + 1);
    }, intervalMs);
  }

  function stopInfiniteLoop() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  window.goToHeroSlide = function (index) {
    showSlide(index);
    startInfiniteLoop();
  };

  // Keep looping smoothly when switching browser tabs
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopInfiniteLoop();
    } else {
      startInfiniteLoop();
    }
  });

  // Initialize first slide and start continuous infinite loop
  showSlide(0);
  startInfiniteLoop();
});
