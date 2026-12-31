// HIGHLIGHT CURRENT PAGE IN MENU
window.onload = function() {
    var path = document.location.pathname;
    var page = path.split("/").pop();

    if (!page) return;
    var nav = document.querySelector('nav');
    if (!nav) return;
    var menuItems = nav.getElementsByTagName('a');
    for (var i = 0; i < menuItems.length; i++) {
        if (menuItems[i].href.includes(page)) {
            menuItems[i].parentNode.classList.add('selected');
        }
    }
}