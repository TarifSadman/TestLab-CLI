function addListenerToNetworkRequest() {
    console.log("Listener fired for Network request");
    XMLHttpRequest.prototype.orig_send = XMLHttpRequest.prototype.send;
    window.LISTENER_FIRED = false;

    XMLHttpRequest.prototype.send = function (data) {
        this.orig_send.apply(this, data);
        if (this.apiCall.url.indexOf("cdc-new-eco/en_us/submit") > -1 && !window.LISTENER_FIRED) {
            if (!!this && this.onXHRComplete) {
                var xhr = this;
                xhr.orig_cb = xhr.onreadystatechange;
                xhr.onreadystatechange = function () {
                    if (!xhr) {
                        return;
                    }
                    if (xhr.readyState == XMLHttpRequest.DONE) {
                        xhr.onXHRComplete(xhr);
                    }
                    var orig_cd_is_function = typeof xhr.orig_cb == "function";
                    if (orig_cd_is_function) {
                        xhr.orig_cb();
                    }
                };
            }
        }
    };

    XMLHttpRequest.prototype.onXHRComplete = function (xhr) {
        console.log(xhr.response);
        // window.LISTENER_FIRED = true;
        removeListenerToNetworkRequest();
    };
}

function removeListenerToNetworkRequest() {
    if (XMLHttpRequest.orig_send || XMLHttpRequest.prototype.orig_send) {
        XMLHttpRequest.prototype.send =
            XMLHttpRequest.orig_send || XMLHttpRequest.prototype.orig_send;
        console.log("Listener removed for Network request");
        pollFor();
    }
}

function pollFor() {
    if (document.querySelector(".payment__submit-button")) {
        document
            .querySelector(".payment__submit-button")
            .addEventListener("click", addListenerToNetworkRequest);
    } else {
        setTimeout(pollFor, 25);
    }
}
pollFor();

(function () {
    var send = XMLHttpRequest.prototype.send;
    XMLHttpRequest.prototype.send = function () {
        this.addEventListener("load", function (e) {
            if (this.responseURL.match(/https:\/\/victoriaplum\.com\/(browse|search\/filter)/i)) {
                window.dispatchEvent(
                    new CustomEvent("WTO:product-ajax", {
                        detail: e,
                    })
                );
            }
        });
        return send.apply(this, arguments);
    };
})();

const observer = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
        if (entry.initiatorType === "fetch") {
            console.log("Fetch request detected to", entry.name);
        }
    }
});
observer.observe({
    entryTypes: ["resource"],
});
