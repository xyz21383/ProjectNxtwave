const passwordInput = document.getElementById("password");
const copyIcon = document.getElementById("copyIcon");
const generateBtn = document.getElementById("generateBtn");
const notification = document.getElementById("notification");
const lengthRange = document.getElementById("lengthRange");
const lengthValue = document.getElementById("lengthValue");
const includeUppercase = document.getElementById("includeUppercase");
const includeLowercase = document.getElementById("includeLowercase");
const includeNumbers = document.getElementById("includeNumbers");
const includeSymbols = document.getElementById("includeSymbols");
const themeToggle = document.getElementById("themeToggle");
const body = document.body;

const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
const numberChars = "0123456789";
const symbolChars = "!@#$%^&*()_+~`|}{[]:;?><,./-=";

function generatePassword() {
    let availableChars = "";
    if (includeUppercase.checked) availableChars += uppercaseChars;
    if (includeLowercase.checked) availableChars += lowercaseChars;
    if (includeNumbers.checked) availableChars += numberChars;
    if (includeSymbols.checked) availableChars += symbolChars;

    let password = "";
    for (let i = 0; i < lengthRange.value; i++) {
        const randomIndex = Math.floor(Math.random() * availableChars.length);
        password += availableChars[randomIndex];
    }
    passwordInput.value = password || "Select at least one type!";
}

function copyPassword() {
    if (passwordInput.value && passwordInput.value !== "Select at least one type!") {
        navigator.clipboard.writeText(passwordInput.value);
        notification.style.display = "block";
        setTimeout(() => (notification.style.display = "none"), 2500);
    }
}

lengthRange.addEventListener("input", () => {
    lengthValue.textContent = lengthRange.value;
});

generateBtn.addEventListener("click", generatePassword);
copyIcon.addEventListener("click", copyPassword);

// Theme toggle logic
themeToggle.addEventListener("click", () => {
    body.classList.toggle("light-mode");
    const isLight = body.classList.contains("light-mode");
    themeToggle.innerHTML = isLight ?
        '<i class="fa-solid fa-sun"></i> Light Mode' :
        '<i class="fa-solid fa-moon"></i> Dark Mode';
});