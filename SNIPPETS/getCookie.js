function getCookie(name) {
    return (
        (document.cookie.match("(^|;)\\s*" + name + "\\s*=\\s*([^;]+)") &&
            document.cookie.match("(^|;)\\s*" + name + "\\s*=\\s*([^;]+)").pop()) ||
        ""
    );
}
