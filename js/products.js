import { CATEGORY_GROUPS, state } from "./config.js";
import { DRY_FRUITS, PRODUCT_LISTS } from "./data/index.js";

export function updateProductCounts() {
    const totalBtnSpan = document.getElementById("total-products-count");
    if (totalBtnSpan) totalBtnSpan.textContent = DRY_FRUITS.length;
}

export function filterCategory(category) {
    state.activeCategory = category;
    const targetCat = category.trim().toLowerCase();

    document.querySelectorAll(".cat-btn").forEach(btn => {
        const isMatch = (btn.dataset.cat || "").trim().toLowerCase() === targetCat;
        btn.className = isMatch
            ? "cat-btn bg-emerald-700 text-white px-4 py-2 rounded-full text-xs font-bold shadow transition"
            : "cat-btn bg-white text-stone-700 border border-stone-200 hover:border-emerald-600 px-4 py-2 rounded-full text-xs font-semibold transition";
    });

    renderAllProductGrids();
}

export function renderAllProductGrids() {
    const searchVal = (document.getElementById("product-search")?.value || "").toLowerCase().trim();
    const sortVal = document.getElementById("sort-products")?.value || "default";
    const targetCat = (state.activeCategory || "All").trim().toLowerCase();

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
    const isPriority = index < 8;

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