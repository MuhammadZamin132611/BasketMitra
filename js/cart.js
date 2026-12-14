import { STORE_WHATSAPP, state } from "./config.js";

export function saveCart() {
    localStorage.setItem("basket_mitra_cart", JSON.stringify(state.cart));
    updateCartUI();
}

export function addToCart(name, unit) {
    const existing = state.cart.find(item => item.name === name);
    if (existing) existing.qty += 1;
    else state.cart.push({ name, unit, qty: 1 });

    saveCart();
    showToast(`${name} added to Basket!`);
}

export function changeQty(idx, delta, e) {
    if (e) e.stopPropagation();
    if (!state.cart[idx]) return;

    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
        state.cart.splice(idx, 1);
    }

    saveCart();
    document.getElementById("cart-drawer")?.classList.remove("hidden");
}

export function toggleCartDrawer() {
    document.getElementById("cart-drawer")?.classList.toggle("hidden");
}

export function updateCartUI() {
    const countEl = document.getElementById("cart-count");
    const totalItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
    if (countEl) countEl.textContent = totalItems;

    const listEl = document.getElementById("cart-items");
    const totalEl = document.getElementById("cart-total");
    if (!listEl) return;

    if (state.cart.length === 0) {
        listEl.innerHTML = `<p class="text-stone-500 text-sm text-center py-6">Your basket is empty. Add items to get started!</p>`;
        if (totalEl) totalEl.textContent = "0 Items";
        return;
    }

    listEl.innerHTML = state.cart.map((item, idx) => `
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

export function orderViaWhatsApp() {
    if (state.cart.length === 0) {
        alert("Pehle apni list mein kuch samaan add karein!");
        return;
    }
    const address = document.getElementById("delivery-address")?.value.trim() || "Not specified";
    const area = document.getElementById("delhi-area")?.value || "Delhi";

    let message = `*Namaste Basket Mitra!* 🛒\nMujhe yeh samaan order karna hai (Please latest rate confirm karein):\n\n`;
    state.cart.forEach((item, i) => {
        message += `${i + 1}. *${item.name}* (${item.unit}) x ${item.qty}\n`;
    });
    message += `\n*Delhi Locality:* ${area}\n*Address:* ${address}\n\nPlease confirm availability & total bill.`;

    window.open(`https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank");
}

export function quickOrderItem(name, unit) {
    const msg = `Namaste Basket Mitra! Mujhe *${name} (${unit})* order karna hai. Please latest rate & delivery details batayein.`;
    window.open(`https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
}

export function showToast(text) {
    const toast = document.createElement("div");
    toast.className = "fixed bottom-5 left-5 bg-stone-900 text-white px-4 py-2.5 rounded-lg shadow-lg text-sm z-50";
    toast.textContent = text;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2200);
}