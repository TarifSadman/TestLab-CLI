var url = window.location.href;
var xhr = new XMLHttpRequest();
xhr.onreadystatechange = function () {
    if (this.readyState == 4 && this.status == 200) {
        var dom_ = new DOMParser();
        var pdp_ = dom_.parseFromString(this.response, "text/html");
        var isAvailable = !!pdp_.querySelector('.availability[data-available="true"]');
        console.log(isAvailable);
    }
};
xhr.open("GET", url, true);
xhr.send();
