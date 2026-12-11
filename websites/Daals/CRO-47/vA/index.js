(() => {
    if (window.__elCro47Loaded) return;
    window.__elCro47Loaded = true;

    function waitForElem(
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
                  () => waitForElem(waitFor, callback, minElements, isVariable, timer - frequency),
                  frequency
              );
    }

    const deliveryMessage = '#next-day-delivery-container [class*="viewcart-message"] img + div';

    const cartItem = ".cart-body .cart-window-body .cart-item";
    const totalSelector = ".cart-total .cart-total-price.cart-total-line-price span.money";
    let lastCartSignature;
    let isEmptying = false;
    const collapsedAddonKeys = new Set();
    const freeDeliveryThreshold = 100;
    const deliveryIcon = `<svg width="18" height="17" viewBox="0 0 24 19" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 0V16.4062H2.46582C2.81372 17.749 4.02222 18.75 5.46875 18.75C6.91528 18.75 8.12378 17.749 8.47168 16.4062H14.9658C15.3137 17.749 16.5222 18.75 17.9688 18.75C19.4153 18.75 20.6238 17.749 20.9717 16.4062H23.4375V8.27637L23.2178 8.03223L18.5303 3.34473L18.2861 3.125H14.0625V0H0ZM1.5625 1.5625H12.5V14.8438H8.47168C8.12378 13.501 6.91528 12.5 5.46875 12.5C4.02222 12.5 2.81372 13.501 2.46582 14.8438H1.5625V1.5625ZM14.0625 4.6875H17.627L21.875 8.93555V14.8438H20.9717C20.6238 13.501 19.4153 12.5 17.9688 12.5C16.5222 12.5 15.3137 13.501 14.9658 14.8438H14.0625V4.6875ZM5.46875 14.0625C6.34155 14.0625 7.03125 14.7522 7.03125 15.625C7.03125 16.4978 6.34155 17.1875 5.46875 17.1875C4.59595 17.1875 3.90625 16.4978 3.90625 15.625C3.90625 14.7522 4.59595 14.0625 5.46875 14.0625ZM17.9688 14.0625C18.8416 14.0625 19.5312 14.7522 19.5312 15.625C19.5312 16.4978 18.8416 17.1875 17.9688 17.1875C17.0959 17.1875 16.4062 16.4978 16.4062 15.625C16.4062 14.7522 17.0959 14.0625 17.9688 14.0625Z" fill="black"/></svg>`;
    const returnIcon = `<svg width="18" height="17" viewBox="0 0 19 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16.4391 0.984375V4.92188H3.70371L7.16543 1.38633L5.80371 0L0 5.90625L5.80371 11.8125L7.16543 10.4262L3.70371 6.89062H18.375V0.984375H16.4391Z" fill="black"/></svg>`;
    const checkoutButton = `<button type="button" class="el-basket-total__checkout">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path d="M10 1.875C7.59766 1.875 5.625 3.84766 5.625 6.25V8.125H3.75V18.125H16.25V8.125H14.375V6.25C14.375 3.84766 12.4023 1.875 10 1.875ZM10 3.125C11.7212 3.125 13.125 4.52881 13.125 6.25V8.125H6.875V6.25C6.875 4.52881 8.27881 3.125 10 3.125ZM5 9.375H15V16.875H5V9.375Z" fill="white"/>
                        </svg>
                        Checkout securely
                    </button>`;
    const klarnaLogo = `<img src="https://cdn.shopify.com/s/files/1/3004/4124/files/klarna.svg?v=1676481563" alt="Klarna" width="18" height="17" loading="lazy" />`;
    const nostoCarousels = [
        {key: "cartpage-nosto-2", title: "Customers Also Bought"},
        {key: "cartpage-nosto-3", title: "Finishing Touches"},
    ];

    function getTotalText() {
        return document.querySelector(totalSelector)?.textContent ?? "";
    }

    function isCartItemReady(item) {
        return Boolean(
            item.querySelector(".cart-prod-title a") &&
                item.querySelector(".quantity input.update") &&
                item.querySelector(".cart-thumbnail img") &&
                item.querySelector(".cart-desc .cart-prod-price .money div")
        );
    }

    function isCartReady() {
        const items = [...document.querySelectorAll(cartItem)];
        return (
            items.length > 0 &&
            items.every(isCartItemReady) &&
            Boolean(document.querySelector(totalSelector)?.textContent.trim())
        );
    }

    function getTotalValue() {
        return parseFloat(getTotalText().replace(/[^\d.]/g, ""));
    }

    function getDeliveryText(totalText) {
        return parseFloat(totalText.replace(/[^\d.]/g, "")) < freeDeliveryThreshold
            ? `on orders over £${freeDeliveryThreshold}`
            : "on this order";
    }

    function getItemCards() {
        return [...document.querySelectorAll(cartItem)]
            .map((item, index) => getItemCard(item) + getAddonsHtml(item, index))
            .join("");
    }

    function getControlAddonProduct(itemIndex, pdId) {
        const item = document.querySelectorAll(cartItem)[itemIndex];
        return item?.querySelector(
            `.matressRelatedProducts .cart-panel-rel-productitem[data-pd_id="${pdId}"]`
        );
    }

    function getAddonOptions(product) {
        const select =
            product.querySelector(".btn-for-desktop select.rl-select") ||
            product.querySelector("select.rl-select");
        if (!select) return [];

        return [...select.options].map((option) => ({
            value: option.value,
            label: option.textContent.trim(),
            price: option.getAttribute("rl-price") || "",
            selected: option.selected,
        }));
    }

    function matchAddonOption(mainTitle, options) {
        const sizeOptions = options.filter(
            (option) => option.label && !/^default title$/i.test(option.label)
        );
        if (!sizeOptions.length) return null;

        const matched = [...sizeOptions]
            .sort((a, b) => b.label.length - a.label.length)
            .find((option) =>
                new RegExp(
                    `\\b${option.label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`,
                    "i"
                ).test(mainTitle)
            );

        return matched || sizeOptions.find((option) => option.selected) || sizeOptions[0];
    }

    function syncControlAddonVariant(product, variantId) {
        if (!variantId) return;

        product.querySelectorAll("select.rl-select").forEach((select) => {
            select.value = variantId;
            select.dispatchEvent(new Event("change", {bubbles: true}));
        });
    }

    function getAddonProductHtml(product, mainTitle) {
        const titleLink = product.querySelector(".rl-product-item-title");
        const title = titleLink?.textContent.trim() ?? "";
        const href = titleLink?.getAttribute("href") ?? "#";
        const image = product.querySelector(".rl-product-item-main-image")?.src ?? "";
        const pdId = product.getAttribute("data-pd_id") || "";
        const options = getAddonOptions(product);
        const matched = matchAddonOption(mainTitle, options);
        const price =
            matched?.price ||
            product.querySelector(".rl-product-item-regular-price")?.textContent.trim() ||
            "";

        if (matched?.value) syncControlAddonVariant(product, matched.value);

        const sizeHtml = matched
            ? `<p class="el-addon-product__size">
                    <span class="el-addon-product__size-label">Size:</span>
                    <span class="el-addon-product__size-value">${matched.label}</span>
                </p>`
            : "";

        return `<div class="el-addon-product" data-pd-id="${pdId}" data-variant-id="${matched?.value || ""}">
                <a class="el-addon-product__image-link" href="${href}">
                    <img class="el-addon-product__image" src="${image}" alt="${title}" />
                </a>
                <div class="el-addon-product__details">
                    <div class="el-addon-product__header">
                        <a class="el-addon-product__title" href="${href}">${title}</a>
                        <span class="el-addon-product__price">${price}</span>
                    </div>
                    ${sizeHtml}
                    <button type="button" class="el-addon-product__add">ADD TO BASKET</button>
                </div>
            </div>`;
    }

    function getAddonCollapseKey(item) {
        return (
            item.dataset.itemKey ||
            item.querySelector(".quantity input.update")?.dataset.key ||
            item.querySelector(".cart-prod-title a")?.getAttribute("href") ||
            ""
        );
    }

    function getAddonsHtml(item, itemIndex) {
        const section = item.querySelector(":scope > .matressRelatedProducts");
        if (!section) return "";

        const seen = new Set();
        const products = [...section.querySelectorAll(".cart-panel-rel-productitem")].filter(
            (product) => {
                const id = product.getAttribute("data-pd_id");
                if (!id || seen.has(id)) return false;
                seen.add(id);
                return Boolean(product.querySelector(".rl-product-item-title"));
            }
        );
        if (!products.length) return "";

        const mainTitle = item.querySelector(".cart-prod-title a")?.textContent.trim() ?? "";
        const hasMattress = products.some((product) =>
            /mattress/i.test(product.querySelector(".rl-product-item-title")?.textContent ?? "")
        );
        const title = hasMattress ? "Complete Your Bed" : "Protect Your Garden Furniture";
        const addonKey = getAddonCollapseKey(item);
        const collapsed = addonKey && collapsedAddonKeys.has(addonKey);

        return `<div class="el-addons${collapsed ? " el-addons--collapsed" : ""}" data-item-index="${itemIndex}" data-addon-key="${addonKey}">
                <button type="button" class="el-addons__toggle" aria-expanded="${collapsed ? "false" : "true"}">
                    <span class="el-addons__title">${title}</span>
                    <svg class="el-addons__chevron" xmlns="http://www.w3.org/2000/svg" width="14" height="9" viewBox="0 0 14 9" fill="none" aria-hidden="true">
                        <path d="M0 7.21289L1.73436 9L7 3.57422L12.2656 9L14 7.21289L7 0L0 7.21289Z" fill="black"/>
                    </svg>
                </button>
                <div class="el-addons__body">
                    ${products.map((product) => getAddonProductHtml(product, mainTitle)).join("")}
                </div>
            </div>`;
    }

    function isCartEmpty() {
        if (document.querySelectorAll(cartItem).length) return false;
        return Boolean(document.querySelector(".empty-cart"));
    }

    function getCartSignature() {
        if (isCartEmpty()) return "empty";

        const items = [...document.querySelectorAll(cartItem)];
        // Control briefly removes items while its skeleton loader shows — keep prior signature.
        if (!items.length) return lastCartSignature ?? "loading";
        if (
            !items.every(isCartItemReady) ||
            !document.querySelector(totalSelector)?.textContent.trim()
        ) {
            return lastCartSignature ?? "loading";
        }

        return [
            ...items.map((item) =>
                [
                    item.querySelector(".cart-prod-title a")?.textContent,
                    item.querySelector(".quantity input.update")?.value,
                    item.querySelector(".cart-desc .cart-prod-price .money div")?.textContent,
                    getStockHtml(item),
                    [
                        ...item.querySelectorAll(
                            ":scope > .matressRelatedProducts .cart-panel-rel-productitem"
                        ),
                    ]
                        .map((product) => product.getAttribute("data-pd_id"))
                        .join(","),
                ].join("~")
            ),
            document.querySelector(totalSelector)?.textContent,
        ].join("|");
    }

    function getEmptyCartHtml() {
        return `<div class="empty-cart"><p>Your shopping cart is empty!</p>
                                                                            <div class="buttons">
                                                                            <div class="pull-right">
                                                                                <a href="https://www.daals.co.uk" class="btn btn-primary">Continue Shopping</a>
                                                                            </div>
                                                                            </div>
                                                                        </div>`;
    }

    function setItemLoading(card, isLoading) {
        if (!card) return;

        card.classList.toggle("el-loading", isLoading);

        let overlay = card.querySelector(".el-basket-item__loading");
        if (isLoading && !overlay) {
            card.insertAdjacentHTML(
                "beforeend",
                `<div class="el-basket-item__loading" aria-hidden="true"><div class="loader"></div></div>`
            );
        } else if (!isLoading) {
            overlay?.remove();
        }
    }

    function clearBasketLoaders() {
        document
            .querySelectorAll(".el-basket-item.el-loading, .el-addon-product.el-loading")
            .forEach((card) => setItemLoading(card, false));
    }

    function observeCartChangeErrors() {
        const jq = window.jQuery || window.$;
        if (!jq?.fn?.ajaxError) {
            setTimeout(observeCartChangeErrors, 50);
            return;
        }

        jq(document).ajaxError((_, __, settings) => {
            if (String(settings?.url || "").includes("/cart/change")) {
                clearBasketLoaders();
            }
        });

        jq(document).ajaxComplete((_, xhr, settings) => {
            if (!String(settings?.url || "").includes("/cart/change")) return;

            let count;
            try {
                count = (xhr.responseJSON || JSON.parse(xhr.responseText)).item_count;
            } catch (err) {
                return;
            }

            if (count === 0 && document.querySelector(".el-basket-total")) {
                isEmptying = true;
                lastCartSignature = "empty";
                showEmptyBasket();
            }
        });
    }

    function orderEmptyCartSections() {
        const contentcart = document.querySelector(".contentcart");
        const bundle = document.querySelector(".el-bundle-wrapper");
        const trustpilot = document.getElementById("trustpilot-trustbox-widget");
        if (!contentcart || !bundle) return;

        let emptyCart = contentcart.querySelector(":scope > .empty-cart");
        if (!emptyCart) {
            contentcart.insertAdjacentHTML("afterbegin", getEmptyCartHtml());
            emptyCart = contentcart.querySelector(":scope > .empty-cart");
        }

        contentcart.prepend(emptyCart);
        emptyCart.after(bundle);
        if (trustpilot) bundle.after(trustpilot);
    }

    function orderFilledCartSections() {
        const usp = document.querySelector(".el-usp");
        const bundle = document.querySelector(".el-bundle-wrapper");
        const trustpilot = document.getElementById("trustpilot-trustbox-widget");
        if (!usp || !bundle) return;

        usp.after(bundle);
        if (trustpilot) bundle.after(trustpilot);
    }

    function showEmptyBasket() {
        clearInterval(countdownInterval);
        countdownInterval = undefined;
        countdownMinutesLeft = undefined;

        document.body.classList.add("el-cro47-empty");
        document
            .querySelectorAll(".el-basket-title, .el-basket-total")
            .forEach((el) => el.remove());
        orderEmptyCartSections();
    }

    function isPreorder(item) {
        const key = item.querySelector(".quantity input.update")?.dataset.key;
        const drawerItem = [...document.querySelectorAll("#cart-sidebar .cart-item")].find(
            (drawerCartItem) => drawerCartItem.dataset.itemKey === key
        );
        return Boolean(drawerItem?.dataset.date);
    }

    function getStockHtml(item) {
        const controlStock = item.querySelector(".cart-stock")?.textContent ?? "";
        const arriving = isPreorder(item) || /arriving/i.test(controlStock);
        const status = arriving
            ? "Arriving soon"
            : (item.querySelector(".cart-stock p")?.textContent.trim() ?? "");
        const warning = arriving
            ? undefined
            : item.querySelector(".cart-stock .LS-warning")?.textContent.trim();
        const isInStock = /^in stock$/i.test(status);
        const detail = warning?.toLowerCase() ?? (isInStock ? "ready for delivery" : "");
        const modifier = arriving ? " el-basket-item__stock--arriving" : "";
        const detailModifier = warning ? " el-basket-item__stock-detail--warning" : "";

        return `<p class="el-basket-item__stock${modifier}">
            <span>${status}</span>${detail ? `<span class="el-basket-item__stock-detail${detailModifier}">, ${detail}</span>` : ""}
        </p>`;
    }

    function getItemCard(item) {
        if (!isCartItemReady(item)) return "";

        const titleLink = item.querySelector(".cart-prod-title a");
        const title = titleLink.textContent.trim();
        const quantity = item.querySelector(".quantity input.update").value;

        return `<div class="el-basket-item">
                        <a class="el-basket-item__link" href="${titleLink.href}">
                            <img class="el-basket-item__image" src="${item.querySelector(".cart-thumbnail img").src}" alt="${title}" />
                        </a>
                        <div class="el-basket-item__details">
                            <div class="el-basket-item__header">
                                <p class="el-basket-item__title"><a href="${titleLink.href}">${title}</a></p>
                                <span class="el-basket-item__price">${item.querySelector(".cart-desc .cart-prod-price .money div").textContent.trim()}</span>
                            </div>
                            <p class="el-basket-item__quantity">Quantity: <span class="el-basket-item__quantity-number">${quantity}</span></p>
                            ${getStockHtml(item)}
                            <div class="el-basket-item__actions">
                                <div class="el-basket-item__stepper">
                                    <button type="button" class="el-basket-item__stepper-button" data-direction="down" aria-label="Decrease quantity" ${Number(quantity) <= 1 ? "disabled" : ""}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="11" height="2" viewBox="0 0 11 2" fill="none">
                                            <path fill-rule="evenodd" clip-rule="evenodd" d="M0 0.675C0 0.495979 0.0711158 0.32429 0.197703 0.197703C0.32429 0.0711162 0.495979 0 0.675 0H10.125C10.304 0 10.4757 0.0711162 10.6023 0.197703C10.7289 0.32429 10.8 0.495979 10.8 0.675C10.8 0.854021 10.7289 1.02571 10.6023 1.1523C10.4757 1.27888 10.304 1.35 10.125 1.35H0.675C0.495979 1.35 0.32429 1.27888 0.197703 1.1523C0.0711158 1.02571 0 0.854021 0 0.675Z" fill="black"/>
                                        </svg>
                                    </button>
                                    <span class="el-basket-item__stepper-value">${quantity}</span>
                                    <button type="button" class="el-basket-item__stepper-button" data-direction="up" aria-label="Increase quantity">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
                                            <path d="M11.6667 5H6.66667V0H5V5H0V6.66667H5V11.6667H6.66667V6.66667H11.6667V5Z" fill="black"/>
                                        </svg>
                                    </button>
                                </div>
                                <a href="#" class="el-basket-item__save">Save for later</a>
                                <button type="button" class="el-basket-item__delete" aria-label="Remove item">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15" fill="none">
                                        <path d="M4.53125 1.33594H4.375C4.46094 1.33594 4.53125 1.26914 4.53125 1.1875V1.33594H10.4688V1.1875C10.4688 1.26914 10.5391 1.33594 10.625 1.33594H10.4688V2.67188H11.875V1.1875C11.875 0.53252 11.3145 0 10.625 0H4.375C3.68555 0 3.125 0.53252 3.125 1.1875V2.67188H4.53125V1.33594ZM14.375 2.67188H0.625C0.279297 2.67188 0 2.93721 0 3.26562V3.85938C0 3.94102 0.0703125 4.00781 0.15625 4.00781H1.33594L1.81836 13.7119C1.84961 14.3446 2.40039 14.8438 3.06641 14.8438H11.9336C12.6016 14.8438 13.1504 14.3465 13.1816 13.7119L13.6641 4.00781H14.8438C14.9297 4.00781 15 3.94102 15 3.85938V3.26562C15 2.93721 14.7207 2.67188 14.375 2.67188ZM11.7832 13.5078H3.2168L2.74414 4.00781H12.2559L11.7832 13.5078Z" fill="black"/>
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>`;
    }

    function observeStickyCheckout() {
        const sticky = document.querySelector(".el-sticky-checkout");

        new IntersectionObserver(([entry]) => {
            sticky.classList.toggle(
                "el-visible",
                !entry.isIntersecting && entry.boundingClientRect.top < 0
            );
        }).observe(document.querySelector(".el-basket-total > .el-basket-total__checkout"));
    }

    function renderBasket() {
        const totalText = getTotalText();

        document.querySelector(".contentcart").insertAdjacentHTML(
            "afterbegin",
            `<p class="el-basket-title">Your Basket <span class="el-item-count">(${document.querySelectorAll(cartItem).length})</span></p>
                <div class="el-basket-total">
                    <div class="el-basket-total__row">
                        <span>Total</span>
                        <span class="el-basket-total__price">${totalText}</span>
                    </div>
                    <p class="el-basket-total__delivery">
                        <strong>FREE Delivery</strong> <span class="el-delivery-text">${getDeliveryText(totalText)}</span>. Additional delivery options available at checkout. <a href="#" class="el-delivery-instructions">Add delivery instructions</a>
                    </p>
                    <div class="el-basket-total__instructions">
                        <input type="text" class="el-basket-total__instructions-input" placeholder="Add delivery instructions" />
                    </div>
                    ${checkoutButton}
                    <div class="el-basket-total__tomorrow">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M15 1.40625H11.7188V0.15625C11.7188 0.0703125 11.6484 0 11.5625 0H10.4688C10.3828 0 10.3125 0.0703125 10.3125 0.15625V1.40625H5.3125V0.15625C5.3125 0.0703125 5.24219 0 5.15625 0H4.0625C3.97656 0 3.90625 0.0703125 3.90625 0.15625V1.40625H0.625C0.279297 1.40625 0 1.68555 0 2.03125V15C0 15.3457 0.279297 15.625 0.625 15.625H15C15.3457 15.625 15.625 15.3457 15.625 15V2.03125C15.625 1.68555 15.3457 1.40625 15 1.40625ZM14.2188 14.2188H1.40625V6.79688H14.2188V14.2188ZM1.40625 5.46875V2.8125H3.90625V3.75C3.90625 3.83594 3.97656 3.90625 4.0625 3.90625H5.15625C5.24219 3.90625 5.3125 3.83594 5.3125 3.75V2.8125H10.3125V3.75C10.3125 3.83594 10.3828 3.90625 10.4688 3.90625H11.5625C11.6484 3.90625 11.7188 3.83594 11.7188 3.75V2.8125H14.2188V5.46875H1.40625Z" fill="black"/>
                        </svg>
                        <div class="el-basket-total__tomorrow-content">
                            <p class="el-basket-total__tomorrow-title">Want it <span class="el-basket-total__tomorrow-date el-skeleton"></span></p>
                            <p class="el-basket-total__tomorrow-text">Order within <strong class="el-countdown-timer el-skeleton"></strong> using our fastest method.</p>
                        </div>
                    </div>
                    <div class="el-sticky-checkout">
                        <p class="el-sticky-checkout__row">
                            <span>Total</span>
                            <span class="el-basket-total__price">${totalText}</span>
                        </p>
                        ${checkoutButton}
                    </div>
                    ${getItemCards()}
                </div>`
        );

        observeStickyCheckout();

        const instructionsInput = document.querySelector(".el-basket-total__instructions-input");

        function syncControlInput() {
            const controlInput = document.querySelector(".instraction-panel #input-note");
            controlInput.value = instructionsInput.value;
            controlInput.dispatchEvent(new Event("input", {bubbles: true}));
        }

        instructionsInput.addEventListener("input", syncControlInput);

        document.querySelector(".el-delivery-instructions").addEventListener("click", (e) => {
            e.preventDefault();
            const isOpen = document.querySelector(".el-basket-total").classList.toggle("el-open");
            e.target.textContent = isOpen
                ? "Remove delivery instructions"
                : "Add delivery instructions";
            if (isOpen) {
                instructionsInput.focus();
                return;
            }
            instructionsInput.value = "";
            syncControlInput();
        });

        document.querySelectorAll(".el-basket-total__checkout").forEach((button) => {
            button.addEventListener("click", () => {
                document
                    .querySelector(".cart-checkout-button button, .cart-checkout-button a")
                    ?.click();
            });
        });

        const basketTotal = document.querySelector(".el-basket-total");

        basketTotal.addEventListener("click", (e) => {
            const toggle = e.target.closest(".el-addons__toggle");
            if (toggle) {
                const section = toggle.closest(".el-addons");
                const collapsed = section.classList.toggle("el-addons--collapsed");
                const addonKey = section.dataset.addonKey;
                if (addonKey) {
                    if (collapsed) collapsedAddonKeys.add(addonKey);
                    else collapsedAddonKeys.delete(addonKey);
                }
                toggle.setAttribute("aria-expanded", String(!collapsed));
                return;
            }

            const addButton = e.target.closest(".el-addon-product__add");
            if (addButton) {
                const product = addButton.closest(".el-addon-product");
                if (product.classList.contains("el-loading")) return;

                const section = product.closest(".el-addons");
                const control = getControlAddonProduct(
                    Number(section.dataset.itemIndex),
                    product.getAttribute("data-pd-id")
                );
                if (control) {
                    syncControlAddonVariant(control, product.getAttribute("data-variant-id"));
                }

                setItemLoading(product, true);
                (
                    control?.querySelector(".btn-for-desktop .rl-add-to-cart-btn") ||
                    control?.querySelector(".rl-add-to-cart-btn")
                )?.click();
                return;
            }

            const card = e.target.closest(".el-basket-item");
            if (!card) return;

            const cardIndex = [...document.querySelectorAll(".el-basket-item")].indexOf(card);
            const item = document.querySelectorAll(cartItem)[cardIndex];
            const stepperButton = e.target.closest(".el-basket-item__stepper-button");

            if (e.target.closest(".el-basket-item__delete")) {
                if (card.classList.contains("el-loading")) return;
                setItemLoading(card, true);
                // const isLastItem = document.querySelectorAll(".el-basket-item").length === 1;
                item.querySelector(".cart-item-mobile a.remove-cart").click();

                // if (isLastItem) {
                //     waitForElem(".empty-cart", () => {
                //         if (!document.querySelector(".el-basket-total")) return;
                //         lastCartSignature = "empty";
                //         showEmptyBasket();
                //     });
                // }
            }

            if (stepperButton) {
                if (card.classList.contains("el-loading")) return;
                setItemLoading(card, true);
                item.querySelector(
                    `.cart-quantity-wrapper .quantity #cart_q_${stepperButton.dataset.direction}`
                )?.click();
            }
        });
    }

    function updateBasket() {
        const totalText = getTotalText();

        document.querySelector(".el-item-count").textContent =
            `(${document.querySelectorAll(cartItem).length})`;
        document.querySelectorAll(".el-basket-total__price").forEach((price) => {
            price.textContent = totalText;
        });
        document.querySelector(".el-delivery-text").textContent = getDeliveryText(totalText);
        document.querySelectorAll(".el-basket-item, .el-addons").forEach((el) => el.remove());
        document.querySelector(".el-basket-total").insertAdjacentHTML("beforeend", getItemCards());

        const activeAddonKeys = new Set(
            [...document.querySelectorAll(cartItem)].map(getAddonCollapseKey).filter(Boolean)
        );
        [...collapsedAddonKeys].forEach((key) => {
            if (!activeAddonKeys.has(key)) collapsedAddonKeys.delete(key);
        });

        updateUsp();
    }

    function syncBasket() {
        if (isEmptying) {
            if (document.querySelectorAll(cartItem).length) return;
            isEmptying = false;
        }

        if (isCartEmpty()) {
            if (lastCartSignature === "empty" && !document.querySelector(".el-basket-total"))
                return;
            lastCartSignature = "empty";
            showEmptyBasket();
            return;
        }

        if (!isCartReady()) return;

        const signature = getCartSignature();
        const hasBasket = Boolean(document.querySelector(".el-basket-total"));
        if (signature === lastCartSignature && hasBasket) return;

        document.body.classList.remove("el-cro47-empty");
        document.querySelectorAll(".contentcart > .empty-cart").forEach((el) => el.remove());
        orderFilledCartSections();

        try {
            if (hasBasket) updateBasket();
            else startBasket();
            lastCartSignature = signature;
        } catch (error) {
            lastCartSignature = undefined;
        }
    }

    function startBasket() {
        renderBasket();
        waitForElem(`${deliveryMessage} b + #countdown-timer`, fillDeliveryCountdown);
    }

    let countdownInterval;
    let countdownMinutesLeft;

    function parseCountdownMinutes(text) {
        if (!text || typeof text !== "string") return null;

        const hoursMatch = text.match(/(\d+)\s*hrs?/i);
        const minsMatch = text.match(/(\d+)\s*mins?/i);
        if (!hoursMatch && !minsMatch) return null;

        const hours = Number(hoursMatch?.[1] ?? 0);
        const mins = Number(minsMatch?.[1] ?? 0);
        if (!Number.isFinite(hours) || !Number.isFinite(mins)) return null;

        const total = hours * 60 + mins;
        return total > 0 ? total : null;
    }

    function formatCountdownMinutes(totalMinutes) {
        if (!Number.isFinite(totalMinutes) || totalMinutes <= 0) return null;

        const hours = Math.floor(totalMinutes / 60);
        const mins = totalMinutes % 60;

        return [hours && `${hours} hrs`, (mins || !hours) && `${mins} mins`]
            .filter(Boolean)
            .join(" ");
    }

    function renderCountdown() {
        const timer = document.querySelector(".el-countdown-timer");
        const label = formatCountdownMinutes(countdownMinutesLeft);
        if (!timer || !label) return;

        timer.textContent = label;
        timer.classList.remove("el-skeleton");
    }

    function startCountdownTicker() {
        clearInterval(countdownInterval);
        countdownInterval = setInterval(() => {
            if (countdownMinutesLeft <= 1) {
                clearInterval(countdownInterval);
                countdownInterval = undefined;
                return;
            }

            countdownMinutesLeft -= 1;
            renderCountdown();
        }, 60000);
    }

    function fillDeliveryCountdown([controlTimer], timer = 10000, frequency = 100) {
        const date = document.querySelector(".el-basket-total__tomorrow-date");
        const timerEl = document.querySelector(".el-countdown-timer");
        const dateText = document.querySelector(`${deliveryMessage} b`)?.textContent?.trim();
        const minutes = parseCountdownMinutes(controlTimer.textContent);

        if (!date || !timerEl) return;

        if (!dateText || !minutes) {
            if (timer <= 0) return;
            setTimeout(
                () => fillDeliveryCountdown([controlTimer], timer - frequency, frequency),
                frequency
            );
            return;
        }

        date.textContent = dateText;
        date.classList.remove("el-skeleton");
        countdownMinutesLeft = minutes;
        renderCountdown();
        startCountdownTicker();
    }

    function observeMutations(target, callback, options = {childList: true, subtree: true}) {
        new MutationObserver(callback).observe(target, options);
    }

    function getCartObserveRoot() {
        return (
            document.querySelector(".contentcart") ||
            document.querySelector(".cart-body .cart-window-body")?.parentElement
        );
    }

    function parseNostoProducts(root) {
        const seen = new Set();

        return [...root.querySelectorAll(".nosto-item:not(.slick-cloned)")].reduce(
            (products, item) => {
                const url = item.querySelector("a[href*='/products/']")?.href.split("?")[0];
                const mainImage = item.querySelector("img.nosto-image");
                const image =
                    mainImage?.getAttribute("data-lazy") || mainImage?.getAttribute("src");
                if (!url || !image || seen.has(url)) return products;

                seen.add(url);
                products.push({
                    url,
                    image: image.replace(/_\d+x\d+(_crop_center)?(?=\.)/, "_800x800"),
                    name: item.querySelector(".nosto-product-name")?.textContent.trim() ?? "",
                    price: item.querySelector(".nosto-price")?.textContent.trim() ?? "",
                });
                return products;
            },
            []
        );
    }

    function productSlideHtml(product) {
        return `<div class="el-bundle-wrapper__slide">
                <a href="${product.url}" class="el-bundle-wrapper__product-link">
                    <div class="el-bundle-wrapper__image-wrapper">
                        <img src="${product.image}" alt="${product.name}" class="el-bundle-wrapper__product-image" loading="lazy" />
                    </div>
                    <div class="el-bundle-wrapper__product-info">
                        <h3 class="el-bundle-wrapper__product-title">${product.name}</h3>
                        <span class="el-bundle-wrapper__product-price">${product.price}</span>
                    </div>
                </a>
            </div>`;
    }

    function skeletonSlideHtml() {
        return `<div class="el-bundle-wrapper__slide el-bundle-wrapper__slide--skeleton">
                <div class="el-bundle-wrapper__image-wrapper el-bundle-wrapper__skeleton-box"></div>
                <div class="el-bundle-wrapper__product-info">
                    <span class="el-bundle-wrapper__skeleton-box"></span>
                    <span class="el-bundle-wrapper__skeleton-box"></span>
                </div>
            </div>`;
    }

    function buildCarousel() {
        const wrapper = document.createElement("div");
        wrapper.className = "el-bundle-wrapper";
        wrapper.setAttribute("aria-busy", "true");
        wrapper.innerHTML = `
            <div class="el-bundle-wrapper__header">
                <p class="el-bundle-wrapper__eyebrow">Discover</p>
                <h2 class="el-bundle-wrapper__section-title"><span class="el-bundle-wrapper__skeleton-box"></span></h2>
            </div>
            <div class="el-bundle-wrapper__carousel-container">
                <div class="el-bundle-wrapper__carousel-slider">${skeletonSlideHtml().repeat(10)}</div>
            </div>`;
        return wrapper;
    }

    function insertCarouselProgress(wrapper) {
        const scroller = wrapper.querySelector(".el-bundle-wrapper__carousel-container");
        wrapper.insertAdjacentHTML(
            "beforeend",
            `<div class="el-bundle-wrapper__progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
                <div class="el-bundle-wrapper__progress-fill"></div>
            </div>`
        );

        const progress = wrapper.querySelector(".el-bundle-wrapper__progress");
        const fill = progress.querySelector(".el-bundle-wrapper__progress-fill");

        const update = () => {
            const {clientWidth, scrollWidth, scrollLeft} = scroller;
            const ratio = Math.min(1, (clientWidth + scrollLeft) / scrollWidth);
            progress.hidden = scrollWidth - clientWidth <= 2;
            fill.style.transform = `scaleX(${ratio})`;
            progress.setAttribute("aria-valuenow", String(Math.round(ratio * 100)));
        };

        scroller.addEventListener("scroll", update, {passive: true});
        new ResizeObserver(update).observe(scroller);
        update();
    }

    function mountCarousel(wrapper, title, products) {
        wrapper.querySelector(".el-bundle-wrapper__section-title").textContent = title;
        wrapper.querySelector(".el-bundle-wrapper__carousel-slider").innerHTML = products
            .map(productSlideHtml)
            .join("");
        wrapper.removeAttribute("aria-busy");
        insertCarouselProgress(wrapper);
    }

    function loadCarousel(wrapper) {
        const itemSelector = nostoCarousels.map(({key}) => `#${key} .nosto-item`).join(", ");

        waitForElem(itemSelector, () => {
            const {key, title} = nostoCarousels.find(({key}) =>
                document.querySelector(`#${key} .nosto-item`)
            );
            const products = parseNostoProducts(document.getElementById(key));

            if (products.length) mountCarousel(wrapper, title, products);
            else wrapper.remove();
        });
        setTimeout(() => {
            if (wrapper.hasAttribute("aria-busy")) wrapper.remove();
        }, 10000);
    }

    function uspRowHtml(icon, title, subtitle) {
        return `<div class="el-usp__row">
                <span class="el-usp__icon">${icon}</span>
                <div class="el-usp__copy">
                    <b>${title}</b>
                    <span>${subtitle}</span>
                </div>
            </div>`;
    }

    function getDeliveryUspHtml(total) {
        return total < freeDeliveryThreshold
            ? uspRowHtml(
                  deliveryIcon,
                  "UK delivery from £4.99",
                  `Spend £${freeDeliveryThreshold} for free delivery.`
              )
            : uspRowHtml(
                  deliveryIcon,
                  "Free UK delivery on this order",
                  `Delivered free when you spend £${freeDeliveryThreshold}.`
              );
    }

    function getInstalmentUspHtml(total) {
        if (total < freeDeliveryThreshold) return "";

        const currency = getTotalText().match(/[^\d.,\s]+/)?.[0] ?? "£";

        return uspRowHtml(
            klarnaLogo,
            `Pay in instalments of ${currency}${(total / 3).toFixed(2)} at 0% interest`,
            "18+, T&C apply, Credit subject to status"
        );
    }

    function getUspRowsHtml() {
        const total = getTotalValue();

        return [
            getDeliveryUspHtml(total),
            uspRowHtml(returnIcon, "30-day returns", "Simple returns if it's not quite right."),
            getInstalmentUspHtml(total),
        ].join("");
    }

    function updateUsp() {
        const rows = document.querySelector(".el-usp__rows");
        if (rows) rows.innerHTML = getUspRowsHtml();
    }

    function buildUsp() {
        const usp = document.createElement("div");
        usp.className = "el-usp";
        usp.innerHTML = `<div class="el-usp__rows">${getUspRowsHtml()}</div>`;
        return usp;
    }

    function loadTrustpilot() {
        waitForElem(".el-bundle-wrapper", ([bundle]) => {
            function insertTrustpilot() {
                if (document.getElementById("trustpilot-trustbox-widget")) return;

                bundle.insertAdjacentHTML(
                    "afterend",
                    `<div id="trustpilot-trustbox-widget" class="trustpilot-widget" data-locale="en-GB" data-template-id="539ad0ffdec7e10e686debd7" data-businessunit-id="5e19797cad26a70001b7c887" data-style-height="350px" data-style-width="100%" data-stars="1,2,3,4,5" data-review-languages="en">
                        <a href="https://uk.trustpilot.com/review/daals.co.uk" target="_blank" rel="noopener">Trustpilot</a>
                    </div>`
                );

                window.Trustpilot.loadFromElement(
                    document.getElementById("trustpilot-trustbox-widget"),
                    true
                );
            }

            const script = document.createElement("script");
            script.src = "https://widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js";
            script.async = true;
            script.onload = insertTrustpilot;
            document.head.appendChild(script);
        });
    }

    function startCartSections() {
        waitForElem(".cart-body", ([cartBody]) => {
            waitForElem(totalSelector, () => {
                const usp = buildUsp();
                const wrapper = buildCarousel();

                cartBody.insertAdjacentElement("afterend", usp);
                usp.insertAdjacentElement("afterend", wrapper);
                loadCarousel(wrapper);
            });
        });
    }

    function mainJs() {
        startCartSections();
        loadTrustpilot();
        observeCartChangeErrors();

        waitForElem(".contentcart", ([root]) => {
            observeMutations(root, syncBasket);
            syncBasket();
        });
    }

    waitForElem("body", mainJs);
})();
