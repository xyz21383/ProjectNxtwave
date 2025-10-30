const textInput = document.getElementById('textInput');
const typedCount = document.getElementById('typedCount');
const remainingCount = document.getElementById('remainingCount');
const resetBtn = document.getElementById('resetBtn');

const maxLength = 50;

textInput.addEventListener('input', () => {
    let text = textInput.value;
    let length = text.length;

    if (length >= maxLength) {
        textInput.value = text.substring(0, maxLength);
        length = maxLength;
    }

    typedCount.textContent = length;
    const remaining = maxLength - length;
    remainingCount.textContent = remaining;

    if (remaining <= 5) {
        remainingCount.classList.add('warning');
    } else {
        remainingCount.classList.remove('warning');
    }

    if (remaining === 0) {
        textInput.disabled = true;
    }
});

resetBtn.addEventListener('click', () => {
    textInput.value = '';
    textInput.disabled = false;
    typedCount.textContent = 0;
    remainingCount.textContent = maxLength;
    remainingCount.classList.remove('warning');
});