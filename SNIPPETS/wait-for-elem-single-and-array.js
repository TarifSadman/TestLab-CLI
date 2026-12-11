function waitForElem(elemSelector, callbackFn, time) {
    var isString = typeof elemSelector == "string";
    if (isString && document.querySelector(elemSelector)) {
        callbackFn();
    } else if (
        !isString &&
        elemSelector.every(function (elem) {
            return !!document.querySelector(elem);
        })
    ) {
        callbackFn();
    } else {
        setTimeout(function () {
            varTwo.waitForElem(elemSelector, callbackFn);
        }, time || 50);
    }
}
