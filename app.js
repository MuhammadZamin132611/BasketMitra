const STORE_WHATSAPP = "919876543210"; // Replace with your 10-digit WhatsApp number prefixed with 91
let cart = JSON.parse(localStorage.getItem("basket_mitra_cart")) || [];
let currentLang = localStorage.getItem("basket_mitra_lang") || "en";
let activeCategory = "All";

const TRANSLATIONS = {
  en: {
    brand_name: "Basket Mitra",
    brand_sub: "Lajpat Nagar • Free Delivery",
    nav_home: "Home",
    nav_products: "All Products",
    nav_about: "About Us",
    nav_service: "Services",
    nav_contact: "Contact",
    tokri_label: "Basket",
    cart_title: "Your Basket Mitra List 🛒",
    total_estimate: "Total Estimate",
    address_placeholder: "House No, Block, Landmark in Delhi...",
    send_whatsapp_btn: "Send Order on WhatsApp",
    empty_cart: "Your basket is empty. Add some grocery items!",
    add_btn: "+ Add Basket",
    wa_btn: "WhatsApp",
    hero_badge: "🚚 45-Minute Express Delivery • Lajpat Nagar, GK, South Ex, Saket & More",
    hero_title: "Daily Ration & Groceries, Now Directly on WhatsApp!",
    hero_desc: "Fresh Khari Baoli spices, MP Sharbati Chakki Atta, Naya Bazaar pulses, and cold-pressed oils delivered from Basket Mitra to your doorstep.",
    hero_cta_shop: "Shop Ration Items",
    hero_cta_parchi: "📲 Send Grocery List on WhatsApp",
    view_all_btn: "View All 24 Products & Categories →",
    catalog_title: "Basket Mitra Grocery Catalog",
    catalog_sub: "Wholesale Delhi mandi rates • Fresh weekly stock",
    search_placeholder: "Search atta, dal, ghee, chai, almonds...",
    about_title: "Neighborhood Trust, With WhatsApp Convenience",
    service_title: "Basket Mitra Delhi Services",
    contact_title: "Visit Our Lajpat Nagar Store or Message on WhatsApp",
    footer_title: "Basket Mitra & General Store",
    footer_desc: "Serving Delhi households since 1998. Fresh Khari Baoli spices, Chakki Atta, cold-pressed oils, and daily essentials delivered to your doorstep.",
    footer_links: "Quick Links",
    footer_store_info: "Delhi Store Info",
    store_address: "Shop No. 14, Central Market, Lajpat Nagar II, New Delhi - 110024",
    store_hours: "Open Daily: 7:00 AM – 10:30 PM",
    footer_copy: "© 2026 Basket Mitra, New Delhi. Cash on Delivery & UPI Accepted."
  },
  hi: {
    brand_name: "बास्केट मित्र",
    brand_sub: "लाजपत नगर • फ्री डिलीवरी",
    nav_home: "होम",
    nav_products: "सभी सामान",
    nav_about: "हमारे बारे में",
    nav_service: "सेवाएं",
    nav_contact: "संपर्क करें",
    tokri_label: "टोकरी",
    cart_title: "आपकी बास्केट मित्र लिस्ट 🛒",
    total_estimate: "कुल अनुमानित बिल",
    address_placeholder: "मकान नंबर, ब्लॉक, दिल्ली का पता...",
    send_whatsapp_btn: "WhatsApp पर ऑर्डर भेजें",
    empty_cart: "आपकी टोकरी खाली है। कृपया राशन का सामान जोड़ें!",
    add_btn: "+ टोकरी में डालें",
    wa_btn: "WhatsApp",
    hero_badge: "🚚 45-मिनट एक्सप्रेस डिलीवरी • लाजपत नगर, जीके, साउथ एक्स और साकेत",
    hero_title: "घर का राशन, अब सीधा WhatsApp पर!",
    hero_desc: "खारी बावली के शुद्ध मसाले, एमपी शरबती चक्की आटा, नया बाज़ार की दालें और कच्ची घानी तेल अब सीधा आपके दरवाज़े पर।",
    hero_cta_shop: "राशन का सामान देखें",
    hero_cta_parchi: "📲 पर्ची की फोटो WhatsApp करें",
    view_all_btn: "सभी 24 प्रोडक्ट्स और कैटेगरी देखें →",
    catalog_title: "बास्केट मित्र किराना कैटलॉग",
    catalog_sub: "दिल्ली मंडी के थोक रेट • हर हफ्ते ताज़ा स्टॉक",
    search_placeholder: "आटा, दाल, घी, चाय, बादाम खोजें...",
    about_title: "पड़ोस की दुकान का भरोसा, WhatsApp की सुविधा",
    service_title: "बास्केट मित्र दिल्ली सेवाएं",
    contact_title: "हमारे लाजपत नगर स्टोर आएं या WhatsApp करें",
    footer_title: "बास्केट मित्र एंड जनरल स्टोर",
    footer_desc: "1998 से दिल्ली के परिवारों की सेवा में। खारी बावली मसाले, चक्की आटा और रोज़मर्रा का राशन सीधे आपके घर तक।",
    footer_links: "त्वरित लिंक",
    footer_store_info: "दिल्ली स्टोर जानकारी",
    store_address: "दुकान नं. 14, सेंट्रल मार्केट, लाजपत नगर II, नई दिल्ली - 110024",
    store_hours: "प्रतिदिन खुला: सुबह 7:00 – रात 10:30 बजे तक",
    footer_copy: "© 2026 बास्केट मित्र, नई दिल्ली। कैश ऑन डिलीवरी और UPI उपलब्ध।"
  },
  ur: {
    brand_name: "باسکٹ مترا",
    brand_sub: "لاجپت نگر • مفت ڈیلیوری",
    nav_home: "ہوم",
    nav_products: "تمام اشیاء",
    nav_about: "ہمارے بارے میں",
    nav_service: "خدمات",
    nav_contact: "رابطہ کریں",
    tokri_label: "ٹوکری",
    cart_title: "آپ کی باسکٹ مترا لسٹ 🛒",
    total_estimate: "کل تخمینہ بل",
    address_placeholder: "مکان نمبر، بلاک، دہلی کا پتہ لکھیں...",
    send_whatsapp_btn: "واٹس ایپ پر آرڈر بھیجیں",
    empty_cart: "آپ کی ٹوکری خالی ہے۔ راشن کا سامان شامل کریں!",
    add_btn: "+ ٹوکری میں ڈالیں",
    wa_btn: "واٹس ایپ",
    hero_badge: "🚚 45 منٹ ایکسپریس ڈیلیوری • لاجپت نگر، جی کے، ساؤتھ ایکس اور ساکیت",
    hero_title: "گھر کا راشن، اب سیدھا واٹس ایپ پر!",
    hero_desc: "کھاری باؤلی کے خالص مصالحے، ایم پی شربتی چکی آٹا، نیا بازار کی دالیں اور کچی گھانی تیل اب سیدھا آپ کے دروازے پر۔",
    hero_cta_shop: "راشن کا سامان دیکھیں",
    hero_cta_parchi: "📲 پرچی کی تصویر واٹس ایپ کریں",
    view_all_btn: "تمام 24 اشیاء اور کیٹیگریز دیکھیں ←",
    catalog_title: "باسکٹ مترا کریانہ کیٹلاگ",
    catalog_sub: "دہلی منڈی کے ہول سیل ریٹ • ہر ہفتے تازہ اسٹاک",
    search_placeholder: "آٹا، دال، گھی، چائے، بادام تلاش کریں...",
    about_title: "محلے کی دکان کا بھروسہ، واٹس ایپ کی سہولت",
    service_title: "باسکٹ مترا دہلی خدمات",
    contact_title: "ہمارے لاجپت نگر اسٹور تشریف لائیں یا واٹس ایپ کریں",
    footer_title: "باسکٹ مترا اینڈ جنرل اسٹور",
    footer_desc: "1998 سے دہلی کے خاندانوں کی خدمت میں۔ خالص مصالحے، چکی آٹا اور روزمرہ کا راشن سیدھا آپ کے گھر تک۔",
    footer_links: "اہم لنکس",
    footer_store_info: "دہلی اسٹور کی معلومات",
    store_address: "دکان نمبر 14، سینٹرل مارکیٹ، لاجپت نگر II، نئی دہلی - 110024",
    store_hours: "روزانہ کھلا ہے: صبح 7:00 تا رات 10:30 بجے",
    footer_copy: "© 2026 باسکٹ مترا، نئی دہلی۔ کیش آن ڈیلیوری اور UPI دستیاب ہے۔"
  },
  ar: {
    brand_name: "باسكت ميترا",
    brand_sub: "لاجبات ناجار • توصيل مجاني",
    nav_home: "الرئيسية",
    nav_products: "جميع المنتجات",
    nav_about: "من نحن",
    nav_service: "خدماتنا",
    nav_contact: "اتصل بنا",
    tokri_label: "السلة",
    cart_title: "قائمة مشتريات باسكت ميترا 🛒",
    total_estimate: "المبلغ التقديري",
    address_placeholder: "رقم المنزل، الحي، المعلم القريب في دلهي...",
    send_whatsapp_btn: "أرسل الطلب عبر واتساب",
    empty_cart: "سلتك فارغة حالياً. أضف بعض مستلزمات البقالة!",
    add_btn: "+ أضف للسلة",
    wa_btn: "واتساب",
    hero_badge: "🚚 توصيل سريع خلال 45 دقيقة • لاجبات ناجار، جي كي، ساوث إكس وساكيت",
    hero_title: "مقاضي المنزل والتموين، الآن مباشرة عبر واتساب!",
    hero_desc: "توابل خاري باولي الطازجة، دقيق القمح الكامل، بقوليات نايا بازار، والزيوت المعصورة على البارد تصلك حتى باب منزلك.",
    hero_cta_shop: "تصفح المنتجات",
    hero_cta_parchi: "📲 أرسل قائمة الطلبات عبر واتساب",
    view_all_btn: "عرض جميع الـ 24 منتجاً والأقسام ←",
    catalog_title: "كتالوج بقالة باسكت ميترا",
    catalog_sub: "أسعار الجملة في دلهي • مخزون طازج أسبوعياً",
    search_placeholder: "ابحث عن دقيق، عدس، سمن، شاي، لوز...",
    about_title: "ثقة متجر الحي، مع سهولة الطلب عبر واتساب",
    service_title: "خدمات باسكت ميترا في دلهي",
    contact_title: "تفضل بزيارة متجرنا في لاجبات ناجار أو راسلنا على واتساب",
    footer_title: "باسكت ميترا للمواد الغذائية",
    footer_desc: "نخدم عائلات دلهي منذ عام 1998. توابل طازجة، دقيق مطحون، زيوت طبيعية ومستلزمات يومية تصلك لباب بيتك.",
    footer_links: "روابط سريعة",
    footer_store_info: "معلومات متجر دلهي",
    store_address: "محل رقم 14، السوق المركزي، لاجبات ناجار 2، نيودلهي - 110024",
    store_hours: "مفتوح يومياً: 7:00 صباحاً – 10:30 مساءً",
    footer_copy: "© 2026 باسكت ميترا، نيودلهي. الدفع عند الاستلام و UPI متاح."
  }
};

const PRODUCTS = [
  { id: 1, name: { en: "MP Sharbati Chakki Atta", hi: "एमपी शरबती चक्की आटा", ur: "ایم پی شربتی چکی آٹا", ar: "دقيق قمح شرباتي مطحون" }, category: "Atta & Rice", price: 460, unit: "10 Kg Bag", badge: "Bestseller", desc: "Freshly stone-ground whole wheat flour for soft rotis." },
  { id: 2, name: { en: "India Gate Classic Basmati Rice", hi: "इंडिया गेट बासमती चावल", ur: "انڈیا گیٹ باسمتی چاول", ar: "أرز بسمتي كلاسيك فاخر" }, category: "Atta & Rice", price: 620, unit: "5 Kg Pack", badge: "Aged 2 Yrs", desc: "Extra-long slender grains ideal for biryani & pulao." },
  { id: 3, name: { en: "Desi Multigrain Atta (7 Grains)", hi: "देसी मल्टीग्रेन आटा (7 अनाज)", ur: "دیسی ملٹی گرین آٹا", ar: "دقيق الحبوب السبعة الصحي" }, category: "Atta & Rice", price: 295, unit: "5 Kg Bag", badge: "Healthy", desc: "Wheat, Chana, Oats, Jau, Ragi, Maize & Soyabean blend." },
  { id: 4, name: { en: "Thick Poha (Flattened Rice)", hi: "मोटा पोहा", ur: "موٹا پوہا", ar: "رقائق الأرز المسطحة (بوها)" }, category: "Atta & Rice", price: 68, unit: "1 Kg", badge: "Fresh Stock", desc: "Clean, dust-free Indori style poha for morning nashta." },
  { id: 5, name: { en: "Unpolished Arhar (Toor) Dal", hi: "बिना पॉलिश अरहर (तूर) दाल", ur: "بغیر پالش ارہر دال", ar: "عدس أرهار أصفر غير ملمع" }, category: "Dal & Pulses", price: 158, unit: "1 Kg", badge: "Naya Bazaar", desc: "Farm-direct unpolished dal, cooks fast with rich aroma." },
  { id: 6, name: { en: "Kabuli Chana (White Chickpeas)", hi: "काबुली चना", ur: "کابلی چنا", ar: "حمص أبيض حبة كبيرة" }, category: "Dal & Pulses", price: 145, unit: "1 Kg", badge: "Bold Size", desc: "Large-grain chickpeas perfect for Dilli style Chole Bhature." },
  { id: 7, name: { en: "Kashmiri Red Rajma", hi: "कश्मीरी लाल राजमा", ur: "کشمیری لال راجما", ar: "فاصوليا حمراء كشميرية" }, category: "Dal & Pulses", price: 165, unit: "1 Kg", badge: "Sunday Special", desc: "Authentic Jammu/Kashmiri red kidney beans, creamy texture." },
  { id: 8, name: { en: "Green Moong Dal Chilka", hi: "हरी मूंग छिलका दाल", ur: "ہری مونگ چھلکا دال", ar: "عدس مونج أخضر مقشور" }, category: "Dal & Pulses", price: 132, unit: "1 Kg", badge: "High Protein", desc: "Split green gram with skin, easy to digest." },
  { id: 9, name: { en: "Kachi Ghani Mustard Oil", hi: "कच्ची घानी सरसों का तेल", ur: "کچی گھانی سرسوں کا تیل", ar: "زيت خردل معصور على البارد" }, category: "Oils & Ghee", price: 165, unit: "1 Litre", badge: "Cold Pressed", desc: "Pungent, pure sarson tel for authentic North Indian tadka." },
  { id: 10, name: { en: "Pure Cow Bilona Desi Ghee", hi: "शुद्ध गाय का बिलोना देसी घी", ur: "خالص گائے کا دیسی گھی", ar: "سمن بقري بلدي نقي" }, category: "Oils & Ghee", price: 640, unit: "1 Litre Jar", badge: "Pure A2", desc: "Traditional slow-simmered danedar cow ghee." },
  { id: 11, name: { en: "Fortune Sunlite Refined Oil", hi: "फॉर्च्यून सनलाइट रिफाइंड ऑयल", ur: "فارچون سن لائٹ آئل", ar: "زيت دوار الشمس النقي" }, category: "Oils & Ghee", price: 138, unit: "1 Litre Pouch", badge: "Daily Use", desc: "Light sunflower oil fortified with Vitamin A & D." },
  { id: 12, name: { en: "Old Delhi Shahi Garam Masala", hi: "पुरानी दिल्ली शाही गरम मसाला", ur: "پرانی دہلی شاہی گرم مصالحہ", ar: "بهارات غارام ماسالا دلهي الملكية" }, category: "Masale & Dry Fruits", price: 140, unit: "250 g", badge: "Khari Baoli", desc: "Hand-roasted whole spices ground fresh every week." },
  { id: 13, name: { en: "Salem Haldi (Turmeric) Powder", hi: "सेलम हल्दी पाउडर", ur: "سالم ہلدی پاؤڈر", ar: "مسحوق كركم طبيعي" }, category: "Masale & Dry Fruits", price: 95, unit: "500 g", badge: "High Curcumin", desc: "Vibrant natural yellow colour with zero artificial dye." },
  { id: 14, name: { en: "California Almonds (Badam Giri)", hi: "कैलिफ़ोर्निया बादाम गिरी", ur: "کیلیفورنیا بادام گری", ar: "لوز كاليفورنيا فاخر" }, category: "Masale & Dry Fruits", price: 420, unit: "500 g", badge: "Crunchy", desc: "Premium jumbo grade almonds in airtight pack." },
  { id: 15, name: { en: "Goan Whole Cashews (Kaju W240)", hi: "साबुत काजू (W240)", ur: "ثابت کاجو", ar: "كاجو كامل فاخر" }, category: "Masale & Dry Fruits", price: 465, unit: "500 g", badge: "Premium", desc: "Sweet, crunchy whole white cashews for snacks & sweets." },
  { id: 16, name: { en: "Assam Kadak CTC Chai Patti", hi: "असम कड़क चाय पत्ती", ur: "آسام کڑک چائے پتی", ar: "شاي أسام أسود قوي" }, category: "Tea & Daily Needs", price: 240, unit: "500 g", badge: "Strong Taste", desc: "Rich colour and strong aroma for your morning adrak chai." },
  { id: 17, name: { en: "Sulphur-Free White Sugar", hi: "सल्फर-मुक्त सफेद चीनी", ur: "سلفر فری سفید چینی", ar: "سكر أبيض نقي" }, category: "Tea & Daily Needs", price: 48, unit: "1 Kg", badge: "Clean", desc: "Fine crystal sugar free from harmful sulphur." },
  { id: 18, name: { en: "Fresh Malai Paneer", hi: "ताज़ा मलाई पनीर", ur: "تازہ ملائی پنیر", ar: "جبن بانير طازج" }, category: "Tea & Daily Needs", price: 92, unit: "200 g", badge: "Chilled", desc: "Soft, fresh dairy paneer delivered in insulated bags." },
  { id: 19, name: { en: "Bikaneri Aloo Bhujia Sev", hi: "बीकानेरी आलू भुजिया", ur: "بیکانیری آلو بھجیا", ar: "مقرمشات ألو بهوجيا" }, category: "Snacks & Namkeen", price: 115, unit: "400 g", badge: "Chai Time", desc: "Crispy spicy potato & moth dal sev for evening tea." },
  { id: 20, name: { en: "Punjabi Tadka Mixture", hi: "पंजाबी तड़का नमकीन", ur: "پنجابی تڑکا مکسچر", ar: "خليط مكسرات بنجابي" }, category: "Snacks & Namkeen", price: 95, unit: "400 g", badge: "Dilli Favourite", desc: "Tangy, crunchy namkeen blend with peanuts & spices." },
  { id: 21, name: { en: "Roasted Salted Makhana", hi: "भुना हुआ नमकीन मखाना", ur: "بھنا ہوا نمکین مکھانہ", ar: "بذور اللوتس المحمصة" }, category: "Snacks & Namkeen", price: 185, unit: "200 g", badge: "Guilt-Free", desc: "Crunchy Bihari makhana lightly roasted in rock salt." },
  { id: 22, name: { en: "Surf Excel Matic Liquid", hi: "सर्फ एक्सेल मैटिक लिक्विड", ur: "سرف ایکسل میٹک لیکوڈ", ar: "سائل غسيل الملابس" }, category: "Home & Cleaning", price: 235, unit: "1 Litre", badge: "Top Load", desc: "Tough stain removal for washing machines." },
  { id: 23, name: { en: "Vim Lemon Dishwash Gel", hi: "विम नींबू डिशवॉश जेल", ur: "وِم لیمن ڈش واش جیل", ar: "جل غسيل الصحون بالليمون" }, category: "Home & Cleaning", price: 110, unit: "750 ml", badge: "Grease Cutter", desc: "Concentrated lemon gel that cleans utensils easily." },
  { id: 24, name: { en: "Lizol Disinfectant Floor Cleaner", hi: "लायज़ोल फ्लोर क्लीनर", ur: "لائزول فلور کلینر", ar: "مطهر ومنظف الأرضيات" }, category: "Home & Cleaning", price: 198, unit: "1 Litre", badge: "99.9% Germs", desc: "Citrus fresh floor cleaner safe for marble & tiles." }
];

document.addEventListener("DOMContentLoaded", async () => {
  await loadSharedLayout();
  applyLanguage(currentLang);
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

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("basket_mitra_lang", lang);
  applyLanguage(lang);
}

function applyLanguage(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const isRTL = lang === "ur" || lang === "ar";

  document.documentElement.lang = lang;
  document.documentElement.dir = isRTL ? "rtl" : "ltr";

  const selector = document.getElementById("lang-selector");
  if (selector) selector.value = lang;

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key]) el.placeholder = dict[key];
  });

  renderProducts();
  updateCartUI();
}

function highlightActiveNav() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-link").forEach(link => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("text-emerald-700", "font-bold", "border-b-2", "border-emerald-600");
    }
  });
}

function setupMobileMenu() {
  const btn = document.getElementById("mobile-menu-btn");
  const menu = document.getElementById("mobile-menu");
  if (btn && menu) {
    btn.addEventListener("click", () => menu.classList.toggle("hidden"));
  }
}

function filterCategory(category) {
  activeCategory = category;
  document.querySelectorAll(".cat-btn").forEach(btn => {
    if (btn.dataset.cat === category) {
      btn.className = "cat-btn bg-emerald-700 text-white px-4 py-2 rounded-full text-xs font-bold shadow transition";
    } else {
      btn.className = "cat-btn bg-white text-stone-700 border border-stone-200 hover:border-emerald-600 px-4 py-2 rounded-full text-xs font-semibold transition";
    }
  });
  renderProducts();
}

function renderProducts() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const searchVal = (document.getElementById("product-search")?.value || "").toLowerCase().trim();
  const sortVal = document.getElementById("sort-products")?.value || "default";
  const limit = parseInt(grid.dataset.limit, 10) || 0;

  let filtered = PRODUCTS.filter(p => {
    const localizedName = (p.name[currentLang] || p.name.en).toLowerCase();
    const enName = p.name.en.toLowerCase();
    const matchCat = activeCategory === "All" || p.category === activeCategory;
    const matchSearch = localizedName.includes(searchVal) || enName.includes(searchVal) || p.desc.toLowerCase().includes(searchVal);
    return matchCat && matchSearch;
  });

  if (sortVal === "low-high") filtered.sort((a, b) => a.price - b.price);
  else if (sortVal === "high-low") filtered.sort((a, b) => b.price - a.price);
  else if (sortVal === "az") filtered.sort((a, b) => (a.name[currentLang] || a.name.en).localeCompare(b.name[currentLang] || b.name.en));

  const displayed = limit > 0 ? filtered.slice(0, limit) : filtered;

  const countLabel = document.getElementById("product-showing-count");
  if (countLabel) countLabel.textContent = `Showing ${displayed.length} of ${PRODUCTS.length} products`;

  if (displayed.length === 0) {
    grid.innerHTML = `<div class="col-span-full text-center py-12 text-stone-500">No matching products found.</div>`;
    return;
  }

  grid.innerHTML = displayed.map(p => {
    const displayName = p.name[currentLang] || p.name.en;
    const safeEnName = p.name.en.replace(/'/g, "\\'");
    return `
      <div class="bg-white rounded-2xl border border-stone-200 p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between gap-2">
            <span class="text-[11px] font-bold text-amber-700 bg-amber-100 px-2.5 py-0.5 rounded">${p.category}</span>
            <span class="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">${p.badge}</span>
          </div>
          <h3 class="font-bold text-base text-stone-900 mt-3">${displayName}</h3>
          <p class="text-xs text-stone-500 mt-1 leading-relaxed">${p.desc}</p>
        </div>
        <div class="mt-5 pt-4 border-t border-stone-100">
          <div class="flex items-center justify-between mb-3">
            <span class="text-xl font-extrabold text-emerald-700">₹${p.price}</span>
            <span class="text-xs font-medium text-stone-500">${p.unit}</span>
          </div>
          <div class="grid grid-cols-2 gap-2">
            <button onclick="addToCart('${safeEnName}', ${p.price}, '${p.unit}')" class="bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold py-2.5 rounded-lg transition">${dict.add_btn}</button>
            <button onclick="quickOrderItem('${safeEnName}', ${p.price}, '${p.unit}')" class="bg-green-100 hover:bg-green-200 text-green-800 text-xs font-bold py-2.5 rounded-lg transition">${dict.wa_btn}</button>
          </div>
        </div>
      </div>
    `;
  }).join("");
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

function addToCart(name, price, unit) {
  const existing = cart.find(item => item.name === name);
  if (existing) existing.qty += 1;
  else cart.push({ name, price, unit, qty: 1 });
  saveCart();
  showToast(`${name} added!`);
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
  const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const countEl = document.getElementById("cart-count");
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  if (countEl) countEl.textContent = totalItems;

  const listEl = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");
  if (!listEl || !totalEl) return;

  if (cart.length === 0) {
    listEl.innerHTML = `<p class="text-stone-500 text-sm text-center py-6">${dict.empty_cart}</p>`;
    totalEl.textContent = "₹0";
    return;
  }

  let total = 0;
  listEl.innerHTML = cart.map((item, idx) => {
    const sub = item.price * item.qty;
    total += sub;
    return `
      <div class="flex items-center justify-between border-b border-stone-100 py-2.5">
        <div>
          <p class="font-semibold text-stone-800 text-sm">${item.name}</p>
          <p class="text-xs text-stone-500">₹${item.price} / ${item.unit}</p>
        </div>
        <div class="flex items-center gap-2">
          <button onclick="changeQty(${idx}, -1)" class="w-6 h-6 rounded bg-stone-200 hover:bg-stone-300 font-bold text-sm">-</button>
          <span class="text-sm font-medium w-4 text-center">${item.qty}</span>
          <button onclick="changeQty(${idx}, 1)" class="w-6 h-6 rounded bg-emerald-600 text-white hover:bg-emerald-700 font-bold text-sm">+</button>
        </div>
      </div>
    `;
  }).join("");

  totalEl.textContent = `₹${total}`;
}

function toggleCartDrawer() {
  const drawer = document.getElementById("cart-drawer");
  if (drawer) drawer.classList.toggle("hidden");
}

function orderViaWhatsApp() {
  if (cart.length === 0) {
    alert("Please add items to your basket first!");
    return;
  }
  const address = document.getElementById("delivery-address")?.value.trim() || "Not specified";
  const area = document.getElementById("delhi-area")?.value || "Delhi";

  let message = `*Namaste Basket Mitra!* 🛒 (${currentLang.toUpperCase()})\nNew Grocery Order:\n\n`;
  let grandTotal = 0;

  cart.forEach((item, i) => {
    const lineTotal = item.price * item.qty;
    grandTotal += lineTotal;
    message += `${i + 1}. *${item.name}* (${item.unit}) x ${item.qty} = ₹${lineTotal}\n`;
  });

  message += `\n*Total Bill: ₹${grandTotal}*\n`;
  message += `*Delhi Locality:* ${area}\n`;
  message += `*Address:* ${address}\n\nPlease confirm delivery time.`;

  window.open(`https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank");
}

function quickOrderItem(name, price, unit) {
  const priceText = price > 0 ? ` - ₹${price}` : "";
  const msg = `Namaste Basket Mitra! (${currentLang.toUpperCase()}) Order: *${name} (${unit})${priceText}*. Please share delivery details.`;
  window.open(`https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
}

function showToast(text) {
  const toast = document.createElement("div");
  toast.className = "fixed bottom-5 left-5 bg-stone-900 text-white px-4 py-2.5 rounded-lg shadow-lg text-sm z-50";
  toast.textContent = text;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2200);
}