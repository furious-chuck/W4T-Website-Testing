const bouncingText = document.getElementById('bouncing-text');

let x = Math.random() * (window.innerWidth - 100);
let y = Math.random() * (window.innerHeight - 50);
let dx = (Math.random() - 0.5) * 8;
let dy = (Math.random() - 0.5) * 8;

function animate() {
    x += dx;
    y += dy;

    const textWidth = bouncingText.offsetWidth;
    const textHeight = bouncingText.offsetHeight;

    if (x + textWidth > window.innerWidth || x < 0) {
        dx = -dx;
        x = x + textWidth > window.innerWidth ? window.innerWidth - textWidth : x;
    }

    if (y + textHeight > window.innerHeight || y < 0) {
        dy = -dy;
        y = y + textHeight > window.innerHeight ? window.innerHeight - textHeight : y;
    }

    bouncingText.style.left = x + 'px';
    bouncingText.style.top = y + 'px';

    requestAnimationFrame(animate);
}

animate();