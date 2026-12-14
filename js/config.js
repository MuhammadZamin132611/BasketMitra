export const STORE_WHATSAPP = "919910994650";

export const CATEGORY_GROUPS = {
    "personal care": ["bath & body", "hair care", "skin care", "oral care"],
    "home care": ["laundry", "cleaning & hygiene", "home & everyday supplies"]
};

export const state = {
    cart: JSON.parse(localStorage.getItem("basket_mitra_cart")) || [],
    activeCategory: "All"
};