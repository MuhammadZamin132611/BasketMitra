const STORE_WHATSAPP = "919910994650";
let cart = JSON.parse(localStorage.getItem("basket_mitra_cart")) || [];

const PRODUCTS = [
  // ==================== 1. DRY FRUITS (12 Items) ====================
  {
    id: 1,
    section: "Dry Fruits",
    name: "California Almonds (Badam Giri)",
    category: "Almonds & Cashews",
    price: 420,
    unit: "500 g",
    badge: "Jumbo Grade",
    image: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcTAo3GuzxYj71N-ix7dNoswy4I_R9xm-bmbAC2EGcjxXbreRwf2FJAZmGqHTIIoEhI3oK_1K3S4xSydzZo",
    desc: "Crunchy, sweet California almonds packed fresh from Khari Baoli."
  },
  {
    id: 2,
    section: "Dry Fruits",
    name: "Mamra Kashmiri Badam",
    category: "Almonds & Cashews",
    price: 890,
    unit: "250 g",
    badge: "Rich in Oil",
    image: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcSQuqr5999XVMnoQDsqMXpHl13wRgaNZKhv9qqmu0t_M6HBz3a9kry49wyG8lDmKhDgM9vWUprQY4fH_cg",
    desc: "Authentic high-oil Kashmiri Mamra almonds for daily nutrition."
  },
  {
    id: 3,
    section: "Dry Fruits",
    name: "Goan Whole Cashews (Kaju W240)",
    category: "Almonds & Cashews",
    price: 465,
    unit: "500 g",
    badge: "Bestseller",
    image: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcSUaUw0c5_Jn7R52RF9-U9X7T-8gfR1lJMfUIpLsfYTxiXzRFHdV8s68HtcHY8BphlQHmyF_PMZgisShpY",
    desc: "Large, creamy whole white cashews for snacking and sweets."
  },
  {
    id: 4,
    section: "Dry Fruits",
    name: "Kashmiri Akhrot Giri (Walnut Kernels)",
    category: "Walnuts & Pistachios",
    price: 540,
    unit: "500 g",
    badge: "Snow White",
    image: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcQVgCuuFBjNlwL5zIf2MqTRrl16uMZcYonZukoL47-iaCcnfeuJQDZP19Zo-hVdCAPN-fFhbh459FXvSNw",
    desc: "Vacuum-packed light halves from Kashmir, zero bitterness."
  },
  {
    id: 5,
    section: "Dry Fruits",
    name: "Roasted Salted Cashews (Kaju)",
    category: "Almonds & Cashews",
    price: 510,
    unit: "500 g",
    badge: "Party Snack",
    image: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcQ-1XKDRAUiGnUgOZ9ueHcDErneVQu_PBxNWlDWBfSXsadEO_2RqTcxd5AbbW9B2vefmV_-Bm_fMhkHz5w",
    desc: "Lightly roasted in rock salt for a crisp evening crunch."
  },
  {
    id: 6,
    section: "Dry Fruits",
    name: "Iranian Roasted Salted Pista",
    category: "Walnuts & Pistachios",
    price: 580,
    unit: "500 g",
    badge: "Open Shell",
    image: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcQUZ_BSjOcozyqWTVhxhC-3UV7ORmqn8HtJ97tOVSZoppoVCvf-GbBgkXV1U5L8jK-wNw0tcPtrJQpeaj0",
    desc: "Naturally opened jumbo pistachios roasted with Himalayan salt."
  },
  {
    id: 7,
    section: "Dry Fruits",
    name: "Peeled Green Pista Kernels",
    category: "Walnuts & Pistachios",
    price: 720,
    unit: "250 g",
    badge: "Mithai Grade",
    image: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcT5CwN6iwX1Rfo66S6hxHleHna-9qZidoqXl75OrHqgbxJwE_qXB8oBxGmK8lCGt4Yh6hJbch26PuIhSEg",
    desc: "Vibrant green pistachio kernels ideal for kheer, halwa & garnishing."
  },
  {
    id: 8,
    section: "Dry Fruits",
    name: "Afghani Green Kishmish (Raisins)",
    category: "Raisins, Figs & Dates",
    price: 210,
    unit: "500 g",
    badge: "Seedless",
    image: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcQHw8EXqn6em_c1ob1zLLkVYn0ebM4qn-QS3ytlNs5H9BSuf79kBS7IRlnxv71WDLg9vzPF53WEh48-PJ8",
    desc: "Long, naturally sweet green raisins without artificial polish."
  },
  {
    id: 9,
    section: "Dry Fruits",
    name: "Afghani Anjeer (Dried Figs)",
    category: "Raisins, Figs & Dates",
    price: 650,
    unit: "500 g",
    badge: "Jumbo Soft",
    image: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcRxOwpqMnbKxS78KYMym8XW59qiGemJtoj2X9G8T4oBDcrXWJDAwQ3y-tXuluxE6s4ey8k_9cq0z9-GxLg",
    desc: "Soft, fiber-rich dried figs strung traditionally."
  },
  {
    id: 10,
    section: "Dry Fruits",
    name: "Kimia Soft Dates (Khajoor)",
    category: "Raisins, Figs & Dates",
    price: 185,
    unit: "500 g",
    badge: "Melt-in-Mouth",
    image: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcSJGBnnDuofT2K34QacAgRT34bL1SEyL0rSdfOw-7wQ4bXmwBR-REVRrcXu_yUaUatqmk6P8_sDkM3RvmA",
    desc: "Dark, juicy Iranian Kimia dates packed with natural iron."
  },
  {
    id: 11,
    section: "Dry Fruits",
    name: "Khari Baoli Royal Panchmeva Mix",
    category: "Seeds & Trail Mix",
    price: 495,
    unit: "500 g",
    badge: "Daily Immunity",
    image: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcQ58Zp52OfhXqYxUqLkKYWu4gkDwYatil1330XJz6fqQJsxh8pGf-lLu9y6eZ8x20giO-ivJ2x9-LnFHvo",
    desc: "Balanced blend of Badam, Kaju, Kishmish, Akhrot & Pista."
  },
  {
    id: 12,
    section: "Dry Fruits",
    name: "Roasted Makhana & Pumpkin Seed Mix",
    category: "Seeds & Trail Mix",
    price: 240,
    unit: "250 g",
    badge: "Guilt-Free",
    image: "https://www.myweekendkitchen.in/wp-content/uploads/2019/03/roasted_makhana_foxnuts-500x500.jpg",
    desc: "Crunchy Bihari makhana tossed with roasted pumpkin & sunflower seeds."
  },

  // ==================== 2. GROCERY (8 Items) ====================
  {
    id: 13,
    section: "Grocery",
    name: "MP Sharbati Chakki Atta",
    category: "Atta & Grains",
    price: 460,
    unit: "10 Kg Bag",
    badge: "Bestseller",
    image: "https://placehold.co/600x420/fef3c7/92400e?text=MP+Sharbati+Atta",
    desc: "Freshly stone-ground whole wheat flour for soft rotis."
  },
  {
    id: 14,
    section: "Grocery",
    name: "India Gate Classic Basmati Rice",
    category: "Atta & Grains",
    price: 620,
    unit: "5 Kg Pack",
    badge: "Aged 2 Yrs",
    image: "https://placehold.co/600x420/fef3c7/92400e?text=Classic+Basmati+Rice",
    desc: "Extra-long slender grains ideal for biryani & pulao."
  },
  {
    id: 15,
    section: "Grocery",
    name: "Unpolished Arhar (Toor) Dal",
    category: "Dal & Pulses",
    price: 158,
    unit: "1 Kg",
    badge: "Naya Bazaar",
    image: "https://placehold.co/600x420/fef3c7/92400e?text=Unpolished+Arhar+Dal",
    desc: "Farm-direct unpolished dal, cooks fast with rich aroma."
  },
  {
    id: 16,
    section: "Grocery",
    name: "Kachi Ghani Mustard Oil",
    category: "Oils & Spices",
    price: 165,
    unit: "1 Litre",
    badge: "Cold Pressed",
    image: "https://placehold.co/600x420/fef3c7/92400e?text=Kachi+Ghani+Mustard+Oil",
    desc: "Pungent, pure sarson tel for authentic North Indian tadka."
  },
  {
    id: 17,
    section: "Grocery",
    name: "Kashmiri Red Rajma",
    category: "Dal & Pulses",
    price: 165,
    unit: "1 Kg",
    badge: "Sunday Special",
    image: "https://placehold.co/600x420/fef3c7/92400e?text=Kashmiri+Red+Rajma",
    desc: "Authentic Jammu/Kashmiri red kidney beans, creamy texture."
  },
  {
    id: 18,
    section: "Grocery",
    name: "Kabuli Chana (White Chickpeas)",
    category: "Dal & Pulses",
    price: 145,
    unit: "1 Kg",
    badge: "Bold Size",
    image: "https://placehold.co/600x420/fef3c7/92400e?text=Kabuli+Chana",
    desc: "Large-grain chickpeas perfect for Dilli style Chole Bhature."
  },
  {
    id: 19,
    section: "Grocery",
    name: "Pure Cow Bilona Desi Ghee",
    category: "Oils & Spices",
    price: 640,
    unit: "1 Litre Jar",
    badge: "Pure A2",
    image: "https://placehold.co/600x420/fef3c7/92400e?text=Cow+Desi+Ghee",
    desc: "Traditional slow-simmered danedar cow ghee."
  },
  {
    id: 20,
    section: "Grocery",
    name: "Old Delhi Shahi Garam Masala",
    category: "Oils & Spices",
    price: 140,
    unit: "250 g",
    badge: "Khari Baoli",
    image: "https://placehold.co/600x420/fef3c7/92400e?text=Shahi+Garam+Masala",
    desc: "Hand-roasted whole spices ground fresh every week."
  },

  // ==================== 3. FMCG (8 Items) ====================
  {
    id: 21,
    section: "FMCG",
    name: "Assam Kadak CTC Chai Patti",
    category: "Tea & Beverages",
    price: 240,
    unit: "500 g",
    badge: "Strong Taste",
    image: "https://placehold.co/600x420/e0f2fe/075985?text=Assam+Kadak+Chai",
    desc: "Rich colour and strong aroma for your morning adrak chai."
  },
  {
    id: 22,
    section: "FMCG",
    name: "Bikaneri Aloo Bhujia Sev",
    category: "Snacks & Biscuits",
    price: 115,
    unit: "400 g",
    badge: "Chai Time",
    image: "https://placehold.co/600x420/e0f2fe/075985?text=Aloo+Bhujia+Sev",
    desc: "Crispy spicy potato & moth dal sev for evening tea."
  },
  {
    id: 23,
    section: "FMCG",
    name: "Surf Excel Matic Liquid Detergent",
    category: "Home Care",
    price: 235,
    unit: "1 Litre",
    badge: "Top Load",
    image: "https://placehold.co/600x420/e0f2fe/075985?text=Surf+Excel+Matic",
    desc: "Tough stain removal for washing machines."
  },
  {
    id: 24,
    section: "FMCG",
    name: "Vim Lemon Dishwash Gel",
    category: "Home Care",
    price: 110,
    unit: "750 ml",
    badge: "Grease Cutter",
    image: "https://placehold.co/600x420/e0f2fe/075985?text=Vim+Dishwash+Gel",
    desc: "Concentrated lemon gel that cleans utensils easily."
  },
  {
    id: 25,
    section: "FMCG",
    name: "Lizol Disinfectant Floor Cleaner",
    category: "Home Care",
    price: 198,
    unit: "1 Litre",
    badge: "99.9% Germs",
    image: "https://placehold.co/600x420/e0f2fe/075985?text=Lizol+Floor+Cleaner",
    desc: "Citrus fresh floor cleaner safe for marble & tiles."
  },
  {
    id: 26,
    section: "FMCG",
    name: "Dettol Original Bathing Soap (Pack of 4)",
    category: "Personal Care",
    price: 168,
    unit: "4 x 125 g",
    badge: "Family Pack",
    image: "https://placehold.co/600x420/e0f2fe/075985?text=Dettol+Soap+Pack",
    desc: "Trusted germ protection soap for everyday family hygiene."
  },
  {
    id: 27,
    section: "FMCG",
    name: "Colgate Strong Teeth Toothpaste",
    category: "Personal Care",
    price: 135,
    unit: "200 g Saver",
    badge: "Daily Essential",
    image: "https://placehold.co/600x420/e0f2fe/075985?text=Colgate+Strong+Teeth",
    desc: "Calcium boost cavity protection toothpaste."
  },
  {
    id: 28,
    section: "FMCG",
    name: "Britannia Marie Gold Biscuits",
    category: "Snacks & Biscuits",
    price: 40,
    unit: "250 g Pack",
    badge: "Light & Crisp",
    image: "https://placehold.co/600x420/e0f2fe/075985?text=Britannia+Marie+Gold",
    desc: "Light, crispy tea-time biscuits enriched with vitamins."
  }
];

let activeCategory = "All";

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
  const dryFruitsCount = PRODUCTS.filter(p => p.section === "Dry Fruits").length;
  const totalBtnSpan = document.getElementById("total-products-count");
  if (totalBtnSpan) totalBtnSpan.textContent = dryFruitsCount;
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
          <span class="absolute top-3 left-3 text-[10px] font-bold text-emerald-900 bg-white/95 backdrop-blur px-2.5 py-1 rounded-full shadow-sm">
            ${p.badge}
          </span>
        </div>
        <div class="p-5 pb-0">
          <span class="text-[11px] font-bold text-amber-700 bg-amber-100 px-2.5 py-0.5 rounded">${p.category}</span>
          <h3 class="font-bold text-base text-stone-900 mt-2.5">${p.name}</h3>
          <p class="text-xs text-stone-500 mt-1 leading-relaxed">${p.desc}</p>
        </div>
      </div>
      <div class="p-5 pt-4 mt-4 border-t border-stone-100">
        <div class="flex items-center justify-between mb-3">
          <span class="text-xl font-extrabold text-emerald-700">₹${p.price}</span>
          <span class="text-xs font-medium text-stone-500">${p.unit}</span>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <button onclick="addToCart('${p.name.replace(/'/g, "\\'")}', ${p.price}, '${p.unit}')" class="bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold py-2.5 rounded-lg transition">+ Add Tokri</button>
          <button onclick="quickOrderItem('${p.name.replace(/'/g, "\\'")}', ${p.price}, '${p.unit}')" class="bg-green-100 hover:bg-green-200 text-green-800 text-xs font-bold py-2.5 rounded-lg transition">WhatsApp</button>
        </div>
      </div>
    </div>
  `;
}

// Supports both single-grid pages (index, dry-fruits, grocery, fmcg) and multi-grid showcase (products.html)
function renderAllProductGrids() {
  const searchVal = (document.getElementById("product-search")?.value || "").toLowerCase().trim();
  const sortVal = document.getElementById("sort-products")?.value || "default";

  const grids = document.querySelectorAll(".product-grid-target, #product-grid");
  grids.forEach(grid => {
    const sectionFilter = grid.dataset.section || "All";
    const limit = parseInt(grid.dataset.limit, 10) || 0;

    let filtered = PRODUCTS.filter(p => {
      const matchSection = sectionFilter === "All" || p.section === sectionFilter;
      const matchCat = activeCategory === "All" || p.category === activeCategory;
      const matchSearch =
        p.name.toLowerCase().includes(searchVal) ||
        p.desc.toLowerCase().includes(searchVal) ||
        p.category.toLowerCase().includes(searchVal);
      return matchSection && matchCat && matchSearch;
    });

    if (sortVal === "low-high") filtered.sort((a, b) => a.price - b.price);
    else if (sortVal === "high-low") filtered.sort((a, b) => b.price - a.price);
    else if (sortVal === "az") filtered.sort((a, b) => a.name.localeCompare(b.name));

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

function addToCart(name, price, unit) {
  const existing = cart.find(item => item.name === name);
  if (existing) existing.qty += 1;
  else cart.push({ name, price, unit, qty: 1 });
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
  if (!listEl || !totalEl) return;

  if (cart.length === 0) {
    listEl.innerHTML = `<p class="text-stone-500 text-sm text-center py-6">Aapki tokri khali hai. Samaan add karein!</p>`;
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
    alert("Pehle apni list mein kuch samaan add karein!");
    return;
  }
  const address = document.getElementById("delivery-address")?.value.trim() || "Not specified";
  const area = document.getElementById("delhi-area")?.value || "Delhi";

  let message = `*Namaste Basket Mitra!* 🛒\nMujhe yeh samaan order karna hai:\n\n`;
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
  const msg = `Namaste Basket Mitra! Mujhe *${name} (${unit})${priceText}* order karna hai. Please delivery details batayein.`;
  window.open(`https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
}

function showToast(text) {
  const toast = document.createElement("div");
  toast.className = "fixed bottom-5 left-5 bg-stone-900 text-white px-4 py-2.5 rounded-lg shadow-lg text-sm z-50";
  toast.textContent = text;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2200);
}