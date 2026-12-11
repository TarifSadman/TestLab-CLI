var projectName = {
    init: function () {
        projectName.mainCss();
        projectName.mainJS();
    },
    mainCss: function () {
        var s = document.createElement("style");
        s.setAttribute("type", "text/css");
        var cssRules = "";
        document.head.appendChild(s).textContent = cssRules;
    },
    mainJS: function () {
        // JS Code here
    },
};

(function pollFor() {
    if (document.querySelector("body")) {
        projectName.init();
        console.log("LOEWE - PLP Layout (mobile only) | Variation- A: 01");
    } else {
        setTimeout(pollFor, 25);
    }
})();
