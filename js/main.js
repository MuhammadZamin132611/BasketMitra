import { loadSharedLayout, closeAllMenus } from "./navigation.js";
import { updateProductCounts, renderAllProductGrids, filterCategory } from "./products.js";
import { addToCart, changeQty, toggleCartDrawer, updateCartUI, orderViaWhatsApp, quickOrderItem } from "./cart.js";
import { initAnimations, initHeroSlider } from "./slider.js";

// Expose functions used by inline HTML attributes (onclick, oninput, onchange)
Object.assign(window, {
    renderProducts: renderAllProductGrids,
    filterCategory,
    addToCart,
    changeQty,
    toggleCartDrawer,
    orderViaWhatsApp,
    quickOrderItem
});

document.addEventListener("DOMContentLoaded", async () => {
    await loadSharedLayout();
    updateProductCounts();
    renderAllProductGrids();
    initAnimations();
    initHeroSlider();
    updateCartUI();
});

window.addEventListener("pageshow", () => {
    closeAllMenus();
    updateCartUI();
});

window.addEventListener("pagehide", closeAllMenus);