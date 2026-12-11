// ENTRY FILE — keep this to imports and boot order only.
// Put each feature in src/features/ and shared helpers in src/utils/.
// Never `export` from this file: the bundle is injected as a classic <script>.
import testInfo from "./info.json";
import {waitForElem} from "./src/utils/waitForElem.js";
import {SELECTORS} from "./src/config.js";
import {initUpdateProductName} from "./src/features/update-product-name.js";
import {initUpdateProductBreadcrumb} from "./src/features/update-product-breadcrumb.js";

(() => {
    function init() {
        console.table({ID: testInfo.id, Variation: testInfo.name});
        initUpdateProductName();
        initUpdateProductBreadcrumb();
    }

    waitForElem(SELECTORS.body, init);
})();
