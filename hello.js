const img = document.querySelectorAll('.header ul img');
const left = document.querySelector('.left');
const right = document.querySelector('.right');

let n = 0;

function ChangeSlide() {
    for (let i = 0; i < img.length; i++) {
        img[i].style.display = 'none';
    }
    img[n].style.display = 'block';
}
ChangeSlide();

left.addEventListener('click', function(e) {
    e.preventDefault();
    n = (n > 0) ? n - 1 : img.length - 1;
    ChangeSlide();
});

right.addEventListener('click', function(e) {
    e.preventDefault();
    n = (n < img.length - 1) ? n + 1 : 0;
    ChangeSlide();
});

// Horizontal scroll on product rows — only intercept horizontal-ish wheel, 
// never block vertical page scroll
const scrollContainers = document.querySelectorAll('.products');
for (const item of scrollContainers) {
    item.addEventListener('wheel', function(e) {
        // Only hijack if scrolling more horizontally than vertically
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
            e.preventDefault();
            item.scrollLeft += e.deltaX;
        }
        // Pure vertical wheel: do nothing — let page scroll normally
    }, { passive: true });
}
