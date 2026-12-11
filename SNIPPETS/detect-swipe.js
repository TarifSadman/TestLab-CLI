console.log("SWIPE DETECTOR");

function detectSwipe() {
    (function ($) {
        $.fn.swipeDetector = function (options) {
            var swipeState = 0;
            var startX = 0;
            var startY = 0;
            var pixelOffsetX = 0;
            var pixelOffsetY = 0;
            var swipeTarget = this;
            var defaultSettings = {
                swipeThreshold: 70,
                useOnlyTouch: false,
            };
            // Initializer
            (function init() {
                options = $.extend(defaultSettings, options);
                swipeTarget.on("mousedown touchstart", swipeStart);
                $("html").on("mouseup touchend", swipeEnd);
                $("html").on("mousemove touchmove", swiping);
            })();

            function swipeStart(event) {
                if (options.useOnlyTouch && !event.originalEvent.touches) return;
                if (event.originalEvent.touches) event = event.originalEvent.touches[0];
                if (swipeState === 0) {
                    swipeState = 1;
                    startX = event.clientX;
                    startY = event.clientY;
                }
            }

            function swipeEnd(event) {
                if (swipeState === 2) {
                    swipeState = 0;
                    if (
                        Math.abs(pixelOffsetX) > Math.abs(pixelOffsetY) &&
                        Math.abs(pixelOffsetX) > options.swipeThreshold
                    ) {
                        if (pixelOffsetX < 0) {
                            swipeTarget.trigger($.Event("swipeLeft.sd"));
                            // console.log("Left");
                        } else {
                            swipeTarget.trigger($.Event("swipeRight.sd"));
                            // console.log("Right");
                        }
                    } else if (Math.abs(pixelOffsetY) > options.swipeThreshold) {
                        // Vertical swipe
                        if (pixelOffsetY < 0) {
                            swipeTarget.trigger($.Event("swipeUp.sd"));
                            // console.log("Up");
                        } else {
                            swipeTarget.trigger($.Event("swipeDown.sd"));
                            // console.log("Down");
                        }
                    }
                }
            }

            function swiping(event) {
                // If swipe don't occuring, do nothing.
                if (swipeState !== 1) return;
                if (event.originalEvent.touches) {
                    event = event.originalEvent.touches[0];
                }
                var swipeOffsetX = event.clientX - startX;
                var swipeOffsetY = event.clientY - startY;
                if (
                    Math.abs(swipeOffsetX) > options.swipeThreshold ||
                    Math.abs(swipeOffsetY) > options.swipeThreshold
                ) {
                    swipeState = 2;
                    pixelOffsetX = swipeOffsetX;
                    pixelOffsetY = swipeOffsetY;
                }
            }
            return swipeTarget; // Return element available for chaining.
        };
    })(jQuery);
    $("document").ready(function () {
        console.log("DOM READY GTM");
        $(".kk-powerslide-container")
            .first()
            .swipeDetector()
            .on("swipeLeft.sd swipeRight.sd swipeUp.sd swipeDown.sd", function (event) {
                if (event.type === "swipeLeft") {
                    console.log("Left");
                    dataLayer.push({
                        event: "swipe",
                        cjsDetectHeroSliderSwipe: "swipe",
                    });
                } else if (event.type === "swipeRight") {
                    console.log("Right");
                    // You need to make a variable on GTM named cjsDetectHeroSliderSwipe and then it will trigger.
                    dataLayer.push({
                        event: "swipe",
                        cjsDetectHeroSliderSwipe: "swipe",
                    });
                }
            });
    });
}
detectSwipe();
