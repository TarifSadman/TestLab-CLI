(function () {
    var subUniverses = window.dataLayer
        .map(function (dlItem) {
            return dlItem["subUniverse"];
        })
        .filter(function (subUniverse) {
            return !!subUniverse;
        });
    return subUniverses.length > 1
        ? /(man|woman|baby|maison)/i.test(subUniverses[subUniverses.length - 2])
            ? subUniverses[subUniverses.length - 2]
            : "null"
        : "null";
})();
