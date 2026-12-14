const STORE_WHATSAPP = "919910994650";
let cart = JSON.parse(localStorage.getItem("basket_mitra_cart")) || [];
let activeCategory = "All";

// 1. DEFINE PRODUCT ARRAYS FIRST (Before PRODUCT_LISTS)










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
