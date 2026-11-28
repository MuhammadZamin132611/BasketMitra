const STORE_WHATSAPP = "919580428178"; // Replace with your 10-digit WhatsApp number prefixed with 91
let cart = JSON.parse(localStorage.getItem("kirana_cart")) || [];

const PRODUCTS = [
  // Atta, Rice & Grains
  { id: 1, name: "MP Sharbati Chakki Atta", category: "Atta & Rice", price: 460, unit: "10 Kg Bag", badge: "Bestseller", desc: "Freshly stone-ground whole wheat flour for soft rotis." },
  { id: 2, name: "India Gate Classic Basmati Rice", category: "Atta & Rice", price: 620, unit: "5 Kg Pack", badge: "Aged 2 Yrs", desc: "Extra-long slender grains ideal for biryani & pulao." },
  { id: 3, name: "Desi Multigrain Atta (7 Grains)", category: "Atta & Rice", price: 295, unit: "5 Kg Bag", badge: "Healthy", desc: "Wheat, Chana, Oats, Jau, Ragi, Maize & Soyabean blend." },
  { id: 4, name: "Thick Poha (flattened Rice)", category: "Atta & Rice", price: 68, unit: "1 Kg", badge: "Fresh Stock", desc: "Clean, dust-free Indori style poha for morning nashta." },

  // Dal & Pulses
  { id: 5, name: "Unpolished Arhar (Toor) Dal", category: "Dal & Pulses", price: 158, unit: "1 Kg", badge: "Naya Bazaar", desc: "Farm-direct unpolished dal, cooks fast with rich aroma." },
  { id: 6, name: "Kabuli Chana (White Chickpeas)", category: "Dal & Pulses", price: 145, unit: "1 Kg", badge: "Bold Size", desc: "Large-grain chickpeas perfect for Dilli style Chole Bhature." },
  { id: 7, name: "Kashmiri Red Rajma", category: "Dal & Pulses", price: 165, unit: "1 Kg", badge: "Sunday Special", desc: "Authentic Jammu/Kashmiri red kidney beans, creamy texture." },
  { id: 8, name: "Green Moong Dal Chilka", category: "Dal & Pulses", price: 132, unit: "1 Kg", badge: "High Protein", desc: "Split green gram with skin, easy to digest." },

  // Oils & Desi Ghee
  { id: 9, name: "Kachi Ghani Mustard Oil", category: "Oils & Ghee", price: 165, unit: "1 Litre", badge: "Cold Pressed", desc: "Pungent, pure sarson tel for authentic North Indian tadka." },
  { id: 10, name: "Pure Cow Bilona Desi Ghee", category: "Oils & Ghee", price: 640, unit: "1 Litre Jar", badge: "Pure A2", desc: "Traditional slow-simmered danedar cow ghee." },
  { id: 11, name: "Fortune Sunlite Refined Oil", category: "Oils & Ghee", price: 138, unit: "1 Litre Pouch", badge: "Daily Use", desc: "Light sunflower oil fortified with Vitamin A & D." },

  // Khari Baoli Masale & Dry Fruits
  { id: 12, name: "Old Delhi Shahi Garam Masala", category: "Masale & Dry Fruits", price: 140, unit: "250 g", badge: "Khari Baoli", desc: "Hand-roasted whole spices ground fresh every week." },
  { id: 13, name: "Salem Haldi (Turmeric) Powder", category: "Masale & Dry Fruits", price: 95, unit: "500 g", badge: "High Curcumin", desc: "Vibrant natural yellow colour with zero artificial dye." },
  { id: 14, name: "California Almonds (Badam Giri)", category: "Masale & Dry Fruits", price: 420, unit: "500 g", badge: "Crunchy", desc: "Premium jumbo grade almonds in airtight pack." },

  // Tea, Sugar & Household
  { id: 15, name: "Assam Kadak CTC Chai Patti", category: "Tea & Daily Needs", price: 240, unit: "500 g", badge: "Strong Taste", desc: "Rich colour and strong aroma for your morning adrak chai." },
  { id: 16, name: "Sulphur-Free White Sugar", category: "Tea & Daily Needs", price: 48, unit: "1 Kg", badge: "Clean", desc: "Fine crystal sugar free from harmful sulphur." }
];

let activeCategory = "All";

document.addEventListener("DOMContentLoaded", async () => {
  await loadSharedLayout();
  renderProducts();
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

// Render & Filter Products on Home Page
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

  const searchVal = (document.getElementById("product-search")?.value || "").toLowerCase().trim();
  const filtered = PRODUCTS.filter(p => {
    const matchCat = activeCategory === "All" || p.category === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(searchVal) || p.desc.toLowerCase().includes(searchVal);
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="col-span-full text-center py-12 text-stone-500">Koi item nahi mila. Dusra naam search karein ya WhatsApp par list bhejein!</div>`;
    return;
  }

  grid.innerHTML = filtered.map(p => `
                                                                                                                                                                                                                                <div class="bg-white rounded-2xl border border-stone-200 p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between">
                                                                                                                                                                                                                                      <div>
                                                                                                                                                                                                                                              <div class="flex items-center justify-between gap-2">
                                                                                                                                                                                                                                                        <span class="text-[11px] font-bold text-amber-700 bg-amber-100 px-2.5 py-0.5 rounded">${p.category}</span>
                                                                                                                                                                                                                                                                  <span class="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">${p.badge}</span>
                                                                                                                                                                                                                                                                          </div>
                                                                                                                                                                                                                                                                                  <h3 class="font-bold text-base text-stone-900 mt-3">${p.name}</h3>
                                                                                                                                                                                                                                                                                          <p class="text-xs text-stone-500 mt-1 leading-relaxed">${p.desc}</p>
                                                                                                                                                                                                                                                                                                </div>
                                                                                                                                                                                                                                                                                                      <div class="mt-5 pt-4 border-t border-stone-100">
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
                                                                                                                                                                                                                                                                                                                                                                                          `).join("");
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
  localStorage.setItem("kirana_cart", JSON.stringify(cart));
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

  let message = `*Namaste Dilli Kirana Store!* 🛒\nMujhe yeh samaan order karna hai:\n\n`;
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
  const msg = `Namaste Dilli Kirana! Mujhe *${name} (${unit})${priceText}* order karna hai. Please delivery details batayein.`;
  window.open(`https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
}

function showToast(text) {
  const toast = document.createElement("div");
  toast.className = "fixed bottom-5 left-5 bg-stone-900 text-white px-4 py-2.5 rounded-lg shadow-lg text-sm z-50";
  toast.textContent = text;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2200);
}
