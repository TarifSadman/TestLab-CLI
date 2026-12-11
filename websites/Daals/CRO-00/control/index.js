// ENTRY FILE — keep this to imports and boot order only.
// Put each feature in src/features/ and shared helpers in src/utils/.
// Never `export` from this file: the bundle is injected as a classic <script>.
import testInfo from "./info.json";
import {waitForElem} from "./src/utils/waitForElem.js";
import {SELECTORS} from "./src/config.js";
import {initExampleFeature} from "./src/features/example-feature.js";

(() => {
    function init([body]) {
        console.table({ID: testInfo.id, Variation: testInfo.name});
        initExampleFeature();
    }

    waitForElem(SELECTORS.body, init);
})();
