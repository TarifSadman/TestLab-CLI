import {waitForElem} from "../utils/waitForElem.js";
import {COPY, SELECTORS} from "../config.js";

export function initUpdateProductBreadcrumb() {
    waitForElem(SELECTORS.productBreadcrumb, ([productBreadcrumb]) => {
        productBreadcrumb.textContent = COPY.productBreadcrumb;
    });
}
