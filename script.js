// Portfolio JavaScript

// Show a message when the page loads
console.log("Welcome to Janhavi Mohta's Portfolio!");

// Typing Effect

const text = "AI & Machine Learning Enthusiast";
const typingElement = document.querySelector(".typing");

let index = 0;

function typeText() {
    if (index < text.length) {
        typingElement.textContent += text.charAt(index);
        index++;
        setTimeout(typeText, 80);
    }
}

if (typingElement) {
    typeText();
}

// Back to Top Button

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});