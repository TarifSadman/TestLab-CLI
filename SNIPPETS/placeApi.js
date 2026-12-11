var placeAPI = document.createElement("script");
placeAPI.src =
    "https://maps.googleapis.com/maps/api/js?key=AIzaSyCGMnuih85gbNZGiIExTB28JdBbV1F_VmY&callback=initAutocomplete&libraries=places&v=weekly";
placeAPI.async = true;

var autocomplete;
var addressField;

function initAutocomplete() {
    addressField = document.querySelector("#myInput");
    autocomplete = new google.maps.places.Autocomplete(addressField, {
        componentRestrictions: {country: ["us", "ca"]},
        fields: ["address_components", "geometry"],
        types: ["address"],
    });
    autocomplete.addListener("place_changed", function () {
        console.log(autocomplete.getPlace());
    });
}

function loadDOM() {
    var inputField = document.createElement("input");
    inputField.id = "myInput";
    inputField.name = "myInput";
    inputField.required = true;
    inputField.autocomplete = "off";
    inputField.style.position = "fixed";
    inputField.style.top = "50px";
    inputField.style.left = "10px";
    document.body.appendChild(inputField);
}
loadDOM();
document.body.appendChild(placeAPI);

(function pollForPlaceAPI() {
    if (
        window.google &&
        window.google.maps &&
        window.google.maps.places &&
        window.google.maps.places.Autocomplete
    ) {
        console.log("maps API coming up...");
    } else {
        setTimeout(pollForPlaceAPI, 50);
    }
})();
