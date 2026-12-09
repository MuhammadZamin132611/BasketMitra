const STORE_WHATSAPP = "919910994650";
let cart = JSON.parse(localStorage.getItem("basket_mitra_cart")) || [];
let activeCategory = "All";

// 1. DEFINE PRODUCT ARRAYS FIRST (Before PRODUCT_LISTS)
const DRY_FRUITS = [
  {
    id: 1,
    name: "California Almonds (Badam Giri)",
    category: "Almonds & Cashews",
    unit: "500 g",
    image: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcTAo3GuzxYj71N-ix7dNoswy4I_R9xm-bmbAC2EGcjxXbreRwf2FJAZmGqHTIIoEhI3oK_1K3S4xSydzZo",
    desc: "Crunchy, sweet California almonds packed fresh from Khari Baoli."
  },
  {
    id: 2,
    name: "Mamra Kashmiri Badam",
    category: "Almonds & Cashews",
    unit: "250 g",
    image: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcSQuqr5999XVMnoQDsqMXpHl13wRgaNZKhv9qqmu0t_M6HBz3a9kry49wyG8lDmKhDgM9vWUprQY4fH_cg",
    desc: "Authentic high-oil Kashmiri Mamra almonds for daily nutrition."
  },
  {
    id: 3,
    name: "Goan Whole Cashews (Kaju W240)",
    category: "Almonds & Cashews",
    unit: "500 g",
    image: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcSUaUw0c5_Jn7R52RF9-U9X7T-8gfR1lJMfUIpLsfYTxiXzRFHdV8s68HtcHY8BphlQHmyF_PMZgisShpY",
    desc: "Large, creamy whole white cashews for snacking and sweets."
  },
  {
    id: 4,
    name: "Kashmiri Akhrot Giri (Walnut Kernels)",
    category: "Walnuts & Pistachios",
    unit: "500 g",
    image: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcQVgCuuFBjNlwL5zIf2MqTRrl16uMZcYonZukoL47-iaCcnfeuJQDZP19Zo-hVdCAPN-fFhbh459FXvSNw",
    desc: "Vacuum-packed light halves from Kashmir, zero bitterness."
  },
  {
    id: 5,
    name: "Roasted Salted Cashews (Kaju)",
    category: "Almonds & Cashews",
    unit: "500 g",
    image: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcQ-1XKDRAUiGnUgOZ9ueHcDErneVQu_PBxNWlDWBfSXsadEO_2RqTcxd5AbbW9B2vefmV_-Bm_fMhkHz5w",
    desc: "Lightly roasted in rock salt for a crisp evening crunch."
  },
  {
    id: 6,
    name: "Iranian Roasted Salted Pista",
    category: "Walnuts & Pistachios",
    unit: "500 g",
    image: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcQUZ_BSjOcozyqWTVhxhC-3UV7ORmqn8HtJ97tOVSZoppoVCvf-GbBgkXV1U5L8jK-wNw0tcPtrJQpeaj0",
    desc: "Naturally opened jumbo pistachios roasted with Himalayan salt."
  },
  {
    id: 7,
    name: "Peeled Green Pista Kernels",
    category: "Walnuts & Pistachios",
    unit: "250 g",
    image: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcT5CwN6iwX1Rfo66S6hxHleHna-9qZidoqXl75OrHqgbxJwE_qXB8oBxGmK8lCGt4Yh6hJbch26PuIhSEg",
    desc: "Vibrant green pistachio kernels ideal for kheer, halwa & garnishing."
  },
  {
    id: 8,
    name: "Afghani Green Kishmish (Raisins)",
    category: "Raisins, Figs & Dates",
    unit: "500 g",
    image: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcQHw8EXqn6em_c1ob1zLLkVYn0ebM4qn-QS3ytlNs5H9BSuf79kBS7IRlnxv71WDLg9vzPF53WEh48-PJ8",
    desc: "Long, naturally sweet green raisins without artificial polish."
  },
  {
    id: 9,
    name: "Afghani Anjeer (Dried Figs)",
    category: "Raisins, Figs & Dates",
    unit: "500 g",
    image: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcRxOwpqMnbKxS78KYMym8XW59qiGemJtoj2X9G8T4oBDcrXWJDAwQ3y-tXuluxE6s4ey8k_9cq0z9-GxLg",
    desc: "Soft, fiber-rich dried figs strung traditionally."
  },
  {
    id: 10,
    name: "Kimia Soft Dates (Khajoor)",
    category: "Raisins, Figs & Dates",
    unit: "500 g",
    image: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcSJGBnnDuofT2K34QacAgRT34bL1SEyL0rSdfOw-7wQ4bXmwBR-REVRrcXu_yUaUatqmk6P8_sDkM3RvmA",
    desc: "Dark, juicy Iranian Kimia dates packed with natural iron."
  },
  {
    id: 11,
    name: "Khari Baoli Royal Panchmeva Mix",
    category: "Seeds & Trail Mix",
    unit: "500 g",
    image: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcQ58Zp52OfhXqYxUqLkKYWu4gkDwYatil1330XJz6fqQJsxh8pGf-lLu9y6eZ8x20giO-ivJ2x9-LnFHvo",
    desc: "Balanced blend of Badam, Kaju, Kishmish, Akhrot & Pista."
  },
  {
    id: 12,
    name: "Roasted Makhana & Pumpkin Seed Mix",
    category: "Seeds & Trail Mix",
    unit: "250 g",
    image: "https://www.myweekendkitchen.in/wp-content/uploads/2019/03/roasted_makhana_foxnuts-500x500.jpg",
    desc: "Crunchy Bihari makhana tossed with roasted pumpkin & sunflower seeds."
  }
];

const GROCERY = [
  {
    id: 13,
    name: "MP Sharbati Chakki Atta",
    category: "Atta & Grains",
    unit: "10 Kg Bag",
    image: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcS0tcDOHtEYY-w5bS9fZTLy5sGto_yB4YgyCGQGYjtjS25tzjpcbehTP6O_Snohaq_NKnCkX4r23wmvc7c",
    desc: "Freshly stone-ground whole wheat flour for soft rotis."
  },
  {
    id: 14,
    name: "India Gate Classic Basmati Rice",
    category: "Atta & Grains",
    unit: "5 Kg Pack",
    image: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcQOQU1_E7az6dt6iCBLRpzjoGg_bdKL7U5W2x1S4G1gG1eRQ9qco5XDqWcB7J7HWwou36ZmgzRSMA1i-HU",
    desc: "Extra-long slender grains ideal for biryani & pulao."
  },
  {
    id: 15,
    name: "Unpolished Arhar (Toor) Dal",
    category: "Dal & Pulses",
    unit: "1 Kg",
    image: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcSG2uNOKJduIkMb33vwGW0qQeKut2ZbsySa7M_SYnFq5-gOh89AkLLTnFPTJwdRqGqjf91Ihb7j9b0oMD8",
    desc: "Farm-direct unpolished dal, cooks fast with rich aroma."
  },
  {
    id: 16,
    name: "Kachi Ghani Mustard Oil",
    category: "Oils & Spices",
    unit: "1 Litre",
    image: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcQiNR-vpkoUe2O-ZKpx-Q--zaoddfXEfNEfpbLwfWxMILqMLps63pj051IVIP68jFiTWgDXKliqYBIPQxg",
    desc: "Pungent, pure sarson tel for authentic North Indian tadka."
  },
  {
    id: 17,
    name: "Kashmiri Red Rajma",
    category: "Dal & Pulses",
    unit: "1 Kg",
    image: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcSOgp3Bbh-iBjj7swOm4RsPNo4is9voZEw7DU3r-PHZnriU0iH5zl1rnKZsxj9fZXmvX0KcKG7Z01TVXEo",
    desc: "Authentic Jammu/Kashmiri red kidney beans, creamy texture."
  },
  {
    id: 18,
    name: "Kabuli Chana (White Chickpeas)",
    category: "Dal & Pulses",
    unit: "1 Kg",
    image: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcRG_rt_mTDvUMGadPlMjZuH3Ac04HQCf3zNnNFiILxSHlZWFNqCSG0z7iBYYKWuUQtgq2_Pz9Q3wRTf1do",
    desc: "Large-grain chickpeas perfect for Dilli style Chole Bhature."
  },
  {
    id: 19,
    name: "Pure Cow Bilona Desi Ghee",
    category: "Oils & Spices",
    unit: "1 Litre Jar",
    image: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcSixt4GXacTl8khBVg_vxHlzwHY63xD7avi0TIyZaDW6tI7yNgI7raAWnUOQmxzXxZfv-pwpsGQmZOxFKg",
    desc: "Traditional slow-simmered danedar cow ghee."
  },
  {
    id: 20,
    name: "Old Delhi Shahi Garam Masala",
    category: "Oils & Spices",
    unit: "250 g",
    image: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcRF2jqGVZsRAThupTlNmhnl3tAnauEd0IP2fU5KC8u6LSuim6QbPz8BZAs2S8xKMPuneixzO2u-fOXXx2o",
    desc: "Hand-roasted whole spices ground fresh every week."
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
    image: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcRgOg2rMLmp3c_B4vMkeTmPW0d3mWI7zqIOlO3IkO7gHfD5I61-hY4GrCJ2mnT7hhmchdPiCksbIoHsKbc",
    desc: "Antibacterial bathing soaps, moisturizing body wash, liquid handwash, and cooling talcum powder."
  },
  {
    id: 22,
    name: "Dettol Liquid Handwash & Body Wash Combo",
    category: "Bath & Body",
    unit: "200 ml + 250 ml",
    image: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcS1eT9IA4wSPORo31q7dZaQtXsMLaCOKqXX-qETpOsLcPw2NcvlIOZST38SDSq3Avj6RmnZk9Diou1ohFo",
    desc: "Gentle germ-protection liquid handwash pump, refreshing shower gel, and soothing talcum powder."
  },

  // 2. Hair Care
  {
    id: 23,
    name: "Herbal Aloe & Amla Shampoo & Conditioner",
    category: "Hair Care",
    unit: "340 ml + 180 ml",
    image: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQnXlwqx9o9pO7HaD5IDrEgNSi0humNzh4k5bEieEWogwTzT0b4hZNUOKFGpbtyBDjOMpiNizfMJ15Ie84",
    desc: "Nourishing shampoos, smooth conditioners, coconut & almond hair oils, serums, and styling gels."
  },
  {
    id: 24,
    name: "Pure Coconut & Almond Hair Oil + Serum",
    category: "Hair Care",
    unit: "200 ml + 100 ml",
    image: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQnXlwqx9o9pO7HaD5IDrEgNSi0humNzh4k5bEieEWogwTzT0b4hZNUOKFGpbtyBDjOMpiNizfMJ15Ie84",
    desc: "Non-sticky hair oils, anti-frizz hair serums, and strong-hold styling gels for daily hair care."
  },

  // 3. Skin Care
  {
    id: 25,
    name: "Vitamin C Hydrating Face Wash & Moisturizer",
    category: "Skin Care",
    unit: "100 ml + 100 g",
    image: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcRDRQ6eN6EXKzj29HxzyvLCVk_FGvdMT6MLrK8HaGycmWDhhuLSHHZZFoH4RsTkrQqdo7UKD2vWY-w48d4",
    desc: "Deep-cleansing face washes, daily moisturizers, cold creams, body lotions, SPF sunscreens, and lip balms."
  },
  {
    id: 26,
    name: "SPF 50 Sunscreen Lotion & Lip Care Pack",
    category: "Skin Care",
    unit: "100 ml + 4.5 g",
    image: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcRDRQ6eN6EXKzj29HxzyvLCVk_FGvdMT6MLrK8HaGycmWDhhuLSHHZZFoH4RsTkrQqdo7UKD2vWY-w48d4",
    desc: "Broad-spectrum sunscreens, nourishing winter creams, cocoa body lotions, and hydrating lip care."
  },

  // 4. Oral Care
  {
    id: 27,
    name: "Colgate Strong Teeth Toothpaste Saver Pack",
    category: "Oral Care",
    unit: "200 g Pack",
    image: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcQ-CNR_BSqJCej4HmMPKGRHgbbsJXjoPyg-a-MKQziy3OWkQVMwI69A7SjE_P66KiMMZuYkk8bFFpvMoA4",
    desc: "Fluoride & herbal toothpastes, soft-bristle toothbrushes, and fresh mint antibacterial mouthwash."
  },
  {
    id: 28,
    name: "Soft Toothbrushes (Pack of 4) & Mouthwash",
    category: "Oral Care",
    unit: "4 Brushes + 250 ml",
    image: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcQ-CNR_BSqJCej4HmMPKGRHgbbsJXjoPyg-a-MKQziy3OWkQVMwI69A7SjE_P66KiMMZuYkk8bFFpvMoA4",
    desc: "Complete family oral hygiene set with zigzag toothbrushes, toothpaste, and refreshing mouthwash."
  },

  // 5. Fragrances & Grooming
  {
    id: 29,
    name: "Long-Lasting Deodorant & Body Spray",
    category: "Fragrances & Grooming",
    unit: "150 ml Can",
    image: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcS1eT9IA4wSPORo31q7dZaQtXsMLaCOKqXX-qETpOsLcPw2NcvlIOZST38SDSq3Avj6RmnZk9Diou1ohFo",
    desc: "Refreshing deodorants, pocket perfumes, no-gas body sprays, and daily shaving essentials."
  },
  {
    id: 30,
    name: "Men's Shaving Foam, Razors & Aftershave",
    category: "Fragrances & Grooming",
    unit: "Complete Kit",
    image: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcRgOg2rMLmp3c_B4vMkeTmPW0d3mWI7zqIOlO3IkO7gHfD5I61-hY4GrCJ2mnT7hhmchdPiCksbIoHsKbc",
    desc: "Smooth shaving foam, twin/triple-blade razors, aftershave splash, and classic perfumes."
  },

  // ==================== HOME & HOUSEHOLD CARE ====================
  // 6. Laundry
  {
    id: 31,
    name: "Surf Excel Matic Liquid & Detergent Powder",
    category: "Laundry",
    unit: "1 L / 1 Kg",
    image: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQDZ5HfLejvqzACaeM2I2W2xsM_w9BHxyfdmfo2Z1SiALQmWRXOD9-FYJdal6PpvRHIHPPu-IMCRdO4FiM",
    desc: "High-efficiency detergent powders, Matic liquids, fabric conditioners, and tough stain removers."
  },
  {
    id: 32,
    name: "Fabric Conditioner & Liquid Stain Remover",
    category: "Laundry",
    unit: "860 ml + 500 ml",
    image: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQDZ5HfLejvqzACaeM2I2W2xsM_w9BHxyfdmfo2Z1SiALQmWRXOD9-FYJdal6PpvRHIHPPu-IMCRdO4FiM",
    desc: "After-wash fabric softeners and oxygen stain removers for bright, fragrant clothes."
  },

  // 7. Cleaning & Hygiene
  {
    id: 33,
    name: "Vim Lemon Dishwash Gel & Scrub Bars",
    category: "Cleaning & Hygiene",
    unit: "750 ml + 3 Bars",
    image: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQ-emlVr-L_QWQttotXu8otQWHsvToM-7MU9QaftZ27TWBFF3WqnlI6KR23t07ue94o3UZmt2vszHSwhwI",
    desc: "Concentrated dishwashing liquids, anti-bacterial dish bars, and sparkling glass cleaners."
  },
  {
    id: 34,
    name: "Lizol Floor Cleaner, Toilet Cleaner & Disinfectant",
    category: "Cleaning & Hygiene",
    unit: "1 L + 500 ml",
    image: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcRM_UzP-aZysTBC_AyAE1RSTtznOggZ8D70vSvccFJeR_5D9mdigQGwO4QIdp1YAe9iGtgXil1pIBQJMeU",
    desc: "99.9% germ-kill floor cleaners, toilet bowl cleaners, glass sprays, and multi-surface disinfectants."
  },

  // 8. Home & Everyday Supplies
  {
    id: 35,
    name: "Room Air Freshener & Mosquito Repellent",
    category: "Home & Everyday Supplies",
    unit: "250 ml + Liquid Refill",
    image: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcRM_UzP-aZysTBC_AyAE1RSTtznOggZ8D70vSvccFJeR_5D9mdigQGwO4QIdp1YAe9iGtgXil1pIBQJMeU",
    desc: "Floral air fresheners, liquid mosquito vaporizers, coils, and fragrant pooja agarbattis."
  },
  {
    id: 36,
    name: "Pooja Agarbatti, Tissues, Garbage Bags & Matchbox",
    category: "Home & Everyday Supplies",
    unit: "Monthly Utility Pack",
    image: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQ-emlVr-L_QWQttotXu8otQWHsvToM-7MU9QaftZ27TWBFF3WqnlI6KR23t07ue94o3UZmt2vszHSwhwI",
    desc: "Incense sticks (agarbattis), safety matchboxes, facial & kitchen tissues, and biodegradable garbage bags."
  }
];

// 2. NOW MAP THEM INTO PRODUCT_LISTS
const PRODUCT_LISTS = {
  "Dry Fruits": DRY_FRUITS,
  "Grocery": GROCERY,
  "FMCG": FMCG,
  "All": [...DRY_FRUITS, ...GROCERY, ...FMCG]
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

function setupMobileMenu() {
  const btn = document.getElementById("mobile-menu-btn");
  const menu = document.getElementById("mobile-menu");
  if (btn && menu) {
    btn.addEventListener("click", () => menu.classList.toggle("hidden"));
  }
}

function updateProductCounts() {
  const totalBtnSpan = document.getElementById("total-products-count");
  if (totalBtnSpan) totalBtnSpan.textContent = DRY_FRUITS.length;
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
  renderAllProductGrids();
}

function createProductCardHTML(p) {
  const safeName = p.name.replace(/'/g, "\\'");
  return `
    <div class="group bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm hover:shadow-lg transition flex flex-col justify-between">
      <div>
        <div class="relative h-48 bg-stone-100 overflow-hidden">
          <img
            src="${p.image}"
            alt="${p.name}"
            loading="lazy"
            onerror="this.onerror=null;this.src='https://placehold.co/600x420/ecfdf5/065f46?text=${encodeURIComponent(p.name)}';"
            class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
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
          <button onclick="addToCart('${safeName}', '${p.unit}')" class="bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold py-2.5 rounded-lg transition">+ Add Tokri</button>
          <button onclick="quickOrderItem('${safeName}', '${p.unit}')" class="bg-green-100 hover:bg-green-200 text-green-800 text-xs font-bold py-2.5 rounded-lg transition">WhatsApp</button>
        </div>
      </div>
    </div>
  `;
}

function renderAllProductGrids() {
  const searchVal = (document.getElementById("product-search")?.value || "").toLowerCase().trim();
  const sortVal = document.getElementById("sort-products")?.value || "default";

  const grids = document.querySelectorAll(".product-grid-target, #product-grid");
  grids.forEach(grid => {
    const listKey = grid.dataset.section || "All";
    const sourceList = PRODUCT_LISTS[listKey] || PRODUCT_LISTS["All"];
    const limit = parseInt(grid.dataset.limit, 10) || 0;

    let filtered = sourceList.filter(p => {
      const matchCat = activeCategory === "All" || p.category === activeCategory;
      const matchSearch =
        p.name.toLowerCase().includes(searchVal) ||
        p.desc.toLowerCase().includes(searchVal) ||
        p.category.toLowerCase().includes(searchVal);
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
      grid.innerHTML = `<div class="col-span-full text-center py-10 text-stone-500 text-sm">Koi item nahi mila. Dusra naam search karein!</div>`;
      return;
    }

    grid.innerHTML = displayed.map(createProductCardHTML).join("");
  });
}

function renderProducts() {
  renderAllProductGrids();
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
  showToast(`${name} added to Tokri!`);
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
    listEl.innerHTML = `<p class="text-stone-500 text-sm text-center py-6">Aapki tokri khali hai. Samaan add karein!</p>`;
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
        <button onclick="changeQty(${idx}, -1)" class="w-6 h-6 rounded bg-stone-200 hover:bg-stone-300 font-bold text-sm">-</button>
        <span class="text-sm font-medium w-4 text-center">${item.qty}</span>
        <button onclick="changeQty(${idx}, 1)" class="w-6 h-6 rounded bg-emerald-600 text-white hover:bg-emerald-700 font-bold text-sm">+</button>
      </div>
    </div>
  `).join("");

  if (totalEl) totalEl.textContent = `${totalItems} Item${totalItems > 1 ? "s" : ""}`;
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