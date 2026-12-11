import "./styles/styles.scss";
/* DO NOT IMPORT ANYTHING */

window.waitForElem =
    window.waitForElem ||
    function (
        waitFor,
        callback,
        minElements = 1,
        isVariable = false,
        timer = 10000,
        frequency = 25
    ) {
        let elements = isVariable ? window[waitFor] : document.querySelectorAll(waitFor);
        if (timer <= 0) return;
        (!isVariable && elements.length >= minElements) ||
        (isVariable && typeof window[waitFor] !== "undefined")
            ? callback(elements)
            : setTimeout(
                  () =>
                      window.waitForElem(
                          waitFor,
                          callback,
                          minElements,
                          isVariable,
                          timer - frequency
                      ),
                  frequency
              );
    };

console.log(`Test Name - Variant Name -- running on ${new Date().toLocaleDateString()}`);

waitForElem("body", (body) => {
    let echoVariation = {
        init: function () {
            this.mainCss();
            this.mainJs();
        },
        mainCss: function () {
            var styles = document.createElement("style");
            styles.setAttribute("type", "text/css");
            document.head.appendChild(styles).textContent =
                "" +
                /* CSS will be imported here */
                "";
        },
        mainJs: function () {
            // JS Code here
            console.log(1);
        },
    };

    echoVariation.init();
});
