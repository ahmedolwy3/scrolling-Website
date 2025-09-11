let stars = document.getElementById('stars');
let moon = document.getElementById('moon');
let mountains3 = document.getElementById('mountains3');
let mountains4 = document.getElementById('mountains4');
let River = document.getElementById('River');
let boat = document.getElementById('boat');
let olwy = document.querySelector('.olwy');
let mainSection = document.querySelector('.main');

window.onscroll = function () {
    let value = scrollY;

    // Parallax effect
    stars.style.left = value + 'px';
    moon.style.top = value * 4 + 'px';
    mountains3.style.top = value * 2 + 'px';
    mountains4.style.top = value * 1.5 + 'px';
    River.style.top = value + 'px';
    boat.style.top = value + 'px';
    boat.style.left = value * 2 + 'px';

    // Olwy font size
    olwy.style.fontSize = value * 0.5 + 'px';

    if (scrollY >= 200) {
        olwy.style.fontSize = '100px';
        olwy.style.display = 'none';
    } else {
        olwy.style.display = 'block';
    }

    // Background change
    if (scrollY >= 60) {
        mainSection.style.background = 'linear-gradient(#6ab7e6, #3b74b6)';
    } else {
        mainSection.style.background = 'linear-gradient(#200016, #10001f)';
    }
};
