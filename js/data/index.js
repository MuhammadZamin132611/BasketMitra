import { DRY_FRUITS } from "./dryFruits.js";
import { GROCERY } from "./grocery.js";
import { FMCG } from "./fmcg.js";
import { BHARAT_ORGANICS } from "./organics.js";
import { DAILY_SNACKS } from "./snacks.js";

export { DRY_FRUITS, GROCERY, FMCG, BHARAT_ORGANICS, DAILY_SNACKS };

export const PRODUCT_LISTS = {
    "Dry Fruits": typeof DRY_FRUITS !== "undefined" ? DRY_FRUITS : [],
    DRY_FRUITS: typeof DRY_FRUITS !== "undefined" ? DRY_FRUITS : [],

    Grocery: typeof GROCERY !== "undefined" ? GROCERY : [],
    GROCERY: typeof GROCERY !== "undefined" ? GROCERY : [],

    FMCG: typeof FMCG !== "undefined" ? FMCG : [],

    "Bharat Organics": typeof BHARAT_ORGANICS !== "undefined" ? BHARAT_ORGANICS : [],
    BHARAT_ORGANICS: typeof BHARAT_ORGANICS !== "undefined" ? BHARAT_ORGANICS : [],

    "Daily Snacks": typeof DAILY_SNACKS !== "undefined" ? DAILY_SNACKS : [],
    DAILY_SNACKS: typeof DAILY_SNACKS !== "undefined" ? DAILY_SNACKS : [],

    All: [
        ...(typeof DRY_FRUITS !== "undefined" ? DRY_FRUITS : []),
        ...(typeof GROCERY !== "undefined" ? GROCERY : []),
        ...(typeof FMCG !== "undefined" ? FMCG : []),
        ...(typeof BHARAT_ORGANICS !== "undefined" ? BHARAT_ORGANICS : []),
        ...(typeof DAILY_SNACKS !== "undefined" ? DAILY_SNACKS : [])
    ]
};