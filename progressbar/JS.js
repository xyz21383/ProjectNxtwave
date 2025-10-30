const progress = document.getElementById('progress');
const prev = document.getElementById('prev');
const next = document.getElementById('next');
const auto = document.getElementById('auto');
const circles = document.querySelectorAll('.circle');

let currentActive = 1;
let autoInterval;

next.addEventListener('click', () => {
    currentActive++;
    if (currentActive > circles.length) currentActive = circles.length;
    update();
});

prev.addEventListener('click', () => {
    currentActive--;
    if (currentActive < 1) currentActive = 1;
    update();
});

auto.addEventListener('click', () => {
    if (autoInterval) {
        clearInterval(autoInterval);
        autoInterval = null;
        auto.textContent = 'Auto Progress';
    } else {
        auto.textContent = 'Stop Auto';
        autoInterval = setInterval(() => {
            if (currentActive < circles.length) {
                currentActive++;
                update();
            } else {
                clearInterval(autoInterval);
                autoInterval = null;
                auto.textContent = 'Auto Progress';
            }
        }, 1200);
    }
});

function update() {
    circles.forEach((circle, idx) => {
        if (idx < currentActive) {
            circle.classList.add('active');
            circle.textContent = '✔️';
        } else {
            circle.classList.remove('active');
            circle.textContent = '❌';
        }
    });

    const actives = document.querySelectorAll('.active');
    progress.style.width = ((actives.length - 1) / (circles.length - 1)) * 100 + '%';

    prev.disabled = currentActive === 1;
    next.disabled = currentActive === circles.length;
}