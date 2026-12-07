/*
    Student Name: Samantha Uta
    File Name: script.js
    Date: 12/03/2026
*/


// Hamburger menu function
function hamburger() {
    var menu = document.getElementById("menu-links");

    if (menu.style.display === "block") {
        menu.style.display = "none";
    } else {
        menu.style.display = "block";
    }
}
