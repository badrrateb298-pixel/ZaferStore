let watch = document.getElementById('watch');
let ring = document.getElementById('ring');
let necklace = document.getElementById('necklace');
let bracelet = document.getElementById('bracelet');
let zafer = document.querySelector('.zafer');

window.onscroll = function() {
    let value = window.scrollY;

    // الأنيميشن القديم كما هو
    watch.style.left = (10 - value * 0.05) + '%';
    watch.style.transform = `rotate(${value * 0.1}deg)`;

    ring.style.right = (15 - value * 0.1) + '%';
    ring.style.top = (20 + value * 0.05) + '%';

    necklace.style.bottom = (10 - value * 0.1) + '%';

    bracelet.style.top = (15 - value * 0.1) + '%';

    if (value < 500) {
        zafer.style.fontSize = (value * 0.2 + 80) + 'px';
        zafer.style.opacity = 1 - (value / 600);
    }
}

// وظيفة علامة الـ Love
function toggleHeart(element) {
    element.classList.toggle('active');
    // هنا يمكن إضافة كود لحفظ المنتج في السلة (LocalStorage)
}