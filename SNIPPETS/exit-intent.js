function isExiting() {
    console.log("mouseMove fired");

    function handler(e) {
        e = e || window.event;
        var pageX = e.pageX;
        var pageY = e.pageY;
        if (pageX === undefined) {
            pageX = e.clientX + document.body.scrollLeft + document.documentElement.scrollLeft;
            pageY = e.clientY + document.body.scrollTop + document.documentElement.scrollTop;
        }
        if (pageY < 5 /*&& (sessionStorage.getItem('socialPoppin') == undefined)*/) {
            // Your CODEs here...
        }
    }
    document.addEventListener("mousemove", handler);
}
