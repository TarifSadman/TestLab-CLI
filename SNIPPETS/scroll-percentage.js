function scrollPercentage() {
    var winheight, docheight, trackLength, throttlescroll;
    var fiftyPctTriggered = false;
    var hundredPctTriggered = false;

    function getDocHeight() {
        var D = document;
        return Math.max(
            D.body.scrollHeight,
            D.documentElement.scrollHeight,
            D.body.offsetHeight,
            D.documentElement.offsetHeight,
            D.body.clientHeight,
            D.documentElement.clientHeight
        );
    }

    function getmeasurements() {
        winheight = window.innerHeight || (document.documentElement || document.body).clientHeight;
        docheight = getDocHeight();
        trackLength = docheight - winheight - winheight; // Substracting winheight twice will give you the scroll to 100
    }

    function amountscrolled() {
        var scrollTop =
            window.pageYOffset ||
            (document.documentElement || document.body.parentNode || document.body).scrollTop;
        var pctScrolled = Math.floor((scrollTop / trackLength) * 100);
        if (pctScrolled > 49 && !fiftyPctTriggered) {
            dataLayer.push({});
            fiftyPctTriggered = true;
        }
        if (pctScrolled > 99 && !hundredPctTriggered) {
            dataLayer.push({});
            hundredPctTriggered = true;
        }
    }
    getmeasurements();
    window.addEventListener(
        "resize",
        function () {
            getmeasurements();
        },
        false
    );
    window.addEventListener(
        "scroll",
        function () {
            clearTimeout(throttlescroll);
            throttlescroll = setTimeout(function () {
                // throttle code inside scroll to once every 50 milliseconds
                amountscrolled();
            }, 50);
        },
        false
    );
}
