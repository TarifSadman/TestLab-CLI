var glamneticHero = {
    init: function () {
        this.mainCss();
        this.mainJS();
    },
    mainCss: function () {
        var s = document.createElement("style");
        s.setAttribute("type", "text/css");
        document.head.appendChild(s).textContent = "";
    },
    waitForElem: function (elemSelector, callbackFn) {
        if (document.querySelector(elemSelector)) {
            callbackFn();
        } else {
            setTimeout(function () {
                glamneticHero.waitForElem(elemSelector, callbackFn);
            }, 50);
        }
    },
    mainJS: function () {
        //Subtitle Section --------------------------------------------------------
        var reviewAnchor = document.querySelector(".product-single__meta .yotpo a");
        glamneticHero.waitForElem(".yotpo-bottomline", function () {
            var earnPoints = document.querySelector(".product-reward-points span");
            var pageSubtitle = document.querySelector(".yotpo-bottomline");
            pageSubtitle.appendChild(earnPoints);
        });

        glamneticHero.waitForElem(".yotpo.bottomLine.yotpo-small", function () {
            //Tags Section----------------------------------------------------------
            var tags = document
                .querySelector(".product-single__meta .product-subtitle")
                .textContent.split(" (")[0];
            if (window.location.href.indexOf("vegan-") > -1 === true) {
                var firstTag = "VEGAN";
            } else {
                var firstTag = "MINK";
            }
            var firstPara = document.createElement("p");
            firstPara.innerText = firstTag;
            firstPara.classList.add("glam-tags");
            firstPara.id = "first-para";

            var secondTag = tags.split(" ")[0].toUpperCase();
            var secondPara = document.createElement("p");
            secondPara.innerText = secondTag;
            secondPara.classList.add("glam-tags");
            secondPara.id = "second-para";

            if (tags.split(" ")[1] == "Cat") {
                var thirdTag = "CAT-EYE";
            } else if (tags.split(" ")[1] == "Half") {
                var thirdTag = "HLAF-LASH";
            } else {
                var thirdTag = tags.split(" ")[1].toUpperCase();
            }
            var thirdPara = document.createElement("p");
            thirdPara.innerText = thirdTag;
            thirdPara.classList.add("glam-tags");
            thirdPara.id = "third-para";

            var tagDiv = document.createElement("div");
            tagDiv.id = "tag-div";
            tagDiv.appendChild(firstPara);
            tagDiv.appendChild(secondPara);
            tagDiv.appendChild(thirdPara);

            var afterTag = document.querySelector(".yotpo.bottomLine.yotpo-small");
            afterTag.appendChild(tagDiv);

            //About Section -----------------------------------------------------------
            var aboutSec = document.createElement("div");
            aboutSec.id = "about-section";

            var aboutInfo = document.querySelector(".collapsible-content p");
            aboutInfo.id = "about-info";

            var aboutHeader = document.createElement("div");
            aboutHeader.id = "about-header";

            var pageTitle = document.createElement("p");
            var pageTitleValue = document.querySelector(".product-single__title").cloneNode(true);
            pageTitleValue = pageTitleValue.innerHTML;
            pageTitle.id = "page-title";
            pageTitle.innerHTML = pageTitleValue;

            aboutHeader.innerHTML = "About";
            aboutHeader.appendChild(pageTitle);

            aboutSec.appendChild(aboutHeader);
            aboutSec.appendChild(aboutInfo);
            afterTag.appendChild(aboutSec);

            //Length & Band-width ----------------------------------------------------------------
            var features = document.createElement("div");
            features.id = "key-features";
            var lashLength = document.createElement("p");
            var lashLengthValue = document
                .querySelector(".collapsible-content__inner.rte li:first-child")
                .textContent.split(": ")[1];
            lashLength.innerText = lashLengthValue;
            var bandWidth = document.createElement("p");
            var bandWidthValue = document
                .querySelector(".collapsible-content__inner.rte li:nth-child(2)")
                .textContent.split(":")[1];
            bandWidth.innerText = bandWidthValue.trim();
            var lash = document.createElement("div");
            lash.innerHTML = "<p style='font-weight: bold'>Length</p>";
            lash.appendChild(lashLength);
            lash.id = "lash";
            var band = document.createElement("div");
            band.innerHTML = "<p style='font-weight: bold'>Band Width</p>";
            band.appendChild(bandWidth);
            band.id = "band";

            features.appendChild(lash);
            features.appendChild(band);
            afterTag.appendChild(features);
        });

        //Price --------------------------------------------------------------------------------------
        glamneticHero.waitForElem(".variant-wrapper.variant-wrapper--button.js", function () {
            var price = document.querySelector(".product-single__review-link+span");
            var quants = document.querySelector(".variant-wrapper.variant-wrapper--button.js");
            quants.appendChild(price);
            var trustClaims = document.querySelector(".trust-claims");
            trustClaims.id = "trust-claims";
        });

        //Add to cart -------------------------------------------------------------
        glamneticHero.waitForElem(".product-single__meta", function () {
            var counter = document.createElement("div");
            var count = 1;

            counter.innerHTML =
                '<div class="js-qty__wrapper" id="counter">\
        <input type="text" class="js-qty__num" id="counter-input" value="1">\
        <button type="button" class="js-qty__adjust js-qty__adjust--minus" id="counter-decrement">-</button>\
        <button type="button" class="js-qty__adjust js-qty__adjust--plus" id="counter-increment">+</button>\
      </div>';

            var mainDiv = document.querySelector(".product-single__meta");
            var addToCart = document.createElement("div");
            addToCart.id = "add-to-cart";
            addToCart.appendChild(counter);
            mainDiv.appendChild(addToCart);

            var cInput = document.querySelector("#counter-input");
            var cDecrement = document.querySelector("#counter-decrement");
            var cIncrement = document.querySelector("#counter-increment");

            updateCounter();
            cIncrement.addEventListener("click", () => {
                count++;
                updateCounter();
            });
            cDecrement.addEventListener("click", () => {
                count--;
                updateCounter();
            });

            function updateCounter() {
                cInput.defaultValue = count;
            }

            var submitButton = document.createElement("div");
            submitButton.id = "submit-button";
            submitButton.innerHTML =
                '<button class="btn btn--full" id="trigger" style="font-family: Sweetsans, &quot;Avenir Next&quot;, Bangla494, sans-serif;">\
              <span style="font-family: Helvetica, Roboto, Bangla494, sans-serif;">Add to bag</span>\
          </button>';
            addToCart.appendChild(submitButton);
            mainDiv.appendChild(addToCart);

            var buttonTrigger = document.querySelector("#trigger");
            buttonTrigger.addEventListener("click", () => {
                document.querySelector(".btn.btn--full.add-to-cart").click();
                (function waitForCart() {
                    if (document.querySelector(".js-qty__num")) {
                        setTimeout(function () {
                            document.querySelector(".js-qty__num").defaultValue = count + 1;
                            document.querySelector(".js-qty__adjust.js-qty__adjust--minus").click();
                            console.log("In the coun");
                            console.log(count);
                        }, 1000);
                    } else {
                        setTimeout(waitForCart, 25);
                    }
                })();
            });
        });

        glamneticHero.waitForElem(".product-single__meta", function () {
            //Limited Offer ----------------------------------------------------------------flicker-----------
            var limitedValue = document.querySelectorAll(".banana-statement[data-fera-widget]")[0];
            limitedValue.id = "limited-value";
            document.querySelector(".product-single__meta").appendChild(limitedValue);

            // Quadpay-------------------------------------------------------------------------(visible under vpn)
            var quadpay = document.createElement("div");
            quadpay.id = "quadpay";
            quadpay.innerHTML =
                '<div class="small--hide" style="margin: 0 0 10px 0; min-height: 20px;" bis_skin_checked="1"><quadpay-widget amount="29.99" alignment="left"><span slot="qpCustomText">on orders over</span><span slot="qpDisplayAmount">$35</span></quadpay-widget>\</div>';
            document.querySelector(".product-single__meta").appendChild(quadpay);

            glamneticHero.waitForElem(".product-single__form.upsell-form", function () {
                //Magnetic Liner
                var magneticLiner = document.querySelector(".product-single__form.upsell-form");
                var magneticLinerDiv = document.createElement("div");
                magneticLinerDiv.appendChild(magneticLiner);
                document.querySelector(".product-single__meta").appendChild(magneticLinerDiv);
            });

            //shiping images -------------------------------------------------------------------------
            var shippingDiv = document.createElement("div");
            shippingDiv.id = "shipping-div";
            shippingDiv.innerHTML =
                "<img src='https://cdn.shopify.com/s/files/1/0495/0596/0091/files/Shipping_Icons_3x_1.svg?v=1628239643' alt='shipping&money-back' >";
            document.querySelector(".product-single__meta").appendChild(shippingDiv);

            //review div --------------------------------------------------------------
            var reviewDiv = document.createElement("div");
            var reviewElement = reviewAnchor.cloneNode(true);
            var reviewArrow = document.createElement("div");
            reviewArrow.innerHTML = "<i class='arrow down'></i>";

            reviewDiv.appendChild(reviewElement);
            reviewDiv.appendChild(reviewArrow);
            reviewDiv.id = "review-div";
            document.querySelector(".product-single__meta").appendChild(reviewDiv);
        });

        //Mobile Section --------------------------------------------------------------------*******
        glamneticHero.waitForElem(".grid__item.medium-up--three-fifths", function () {
            var mobileHeader = document.createElement("div");
            mobileHeader.id = "mobile-header";
            var productTitle = pageTitle.cloneNode(true);
            productTitle.id = "product-title";

            var productStars = document.querySelector(".yotpo-stars").cloneNode(true);
            var productAnchor = reviewAnchor.cloneNode(true);
            productAnchor.id = "product-anchor";
            var productPoints = earnPoints.cloneNode(true);
            productPoints.id = "product-points";

            mobileHeader.appendChild(productTitle);
            mobileHeader.appendChild(productStars);
            mobileHeader.appendChild(productAnchor);
            mobileHeader.appendChild(productPoints);

            var heroImages = document.querySelector(".grid__item.medium-up--three-fifths");

            function insertBefore(newNode, referenceNode) {
                referenceNode.insertBefore(newNode, referenceNode.childNodes[0]);
            }
            insertBefore(mobileHeader, heroImages);
        });

        glamneticHero.waitForElem(".product-single__form.upsell-form span", function () {
            var linerHead = document.querySelector(".product-single__form.upsell-form span");
            linerHead.innerText =
                "Black Liquid Magnetic\
      Liner is sold separately.";
        });

        glamneticHero.waitForElem(".product-single__form.upsell-form .upsell-cta", function () {
            var linerBtn = document.querySelector(".product-single__form.upsell-form .upsell-cta");
            linerBtn.id = "liner-btn";
            linerBtn.innerText = "ADD TO BAG - $37.99";
        });
    },
};

(function pollForGlamneticHead() {
    if (document.querySelector("body")) {
        glamneticHero.init();
        console.log("Variation- A: 01");
    } else {
        setTimeout(pollForGlamneticHead, 25);
    }
})();
