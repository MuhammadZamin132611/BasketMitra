import { DRY_FRUITS } from "./dryFruits.js";
import { GROCERY } from "./grocery.js";
import { FMCG } from "./fmcg.js";
import { BHARAT_ORGANICS } from "./organics.js";
import { DAILY_SNACKS } from "./snacks.js";

export { DRY_FRUITS, GROCERY, FMCG, BHARAT_ORGANICS, DAILY_SNACKS };

export const PRODUCT_LISTS = {
    DRY_FRUITS,
    GROCERY,
    FMCG,
    BHARAT_ORGANICS,
    DAILY_SNACKS,
    All: [
        ...DRY_FRUITS,
        ...GROCERY,
        ...FMCG,
        ...BHARAT_ORGANICS,
        ...DAILY_SNACKS
    ]
};