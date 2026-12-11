function stopScroll() {
    var x = window.scrollX;
    var y = window.scrollY;
    window.scrollTo(x, y);
}
document.addEventListener("scroll", stopScroll);
// To undo this
document.removeEventListener("scroll", stopScroll);
