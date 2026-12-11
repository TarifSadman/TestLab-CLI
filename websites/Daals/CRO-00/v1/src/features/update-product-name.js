import {waitForElem} from "../utils/waitForElem.js";
import {COPY, SELECTORS} from "../config.js";

export function initUpdateProductName() {
    waitForElem(SELECTORS.productName, ([productName]) => {
        productName.textContent = COPY.productName;
    });
}
