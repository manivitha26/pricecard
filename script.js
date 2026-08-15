function generateColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";

    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }

    return color;
}

function generatePalette() {

    for (let i = 1; i <= 5; i++) {

        const color = generateColor();

        document.getElementById(`color${i}`).style.backgroundColor = color;
        document.getElementById(`hex${i}`).textContent = color;
    }

    document.getElementById("message").textContent =
        "✨ New palette generated!";
}

function copyColor(id) {

    const color = document.getElementById(id).textContent;

    navigator.clipboard.writeText(color);

    document.getElementById("message").textContent =
        `${color} copied to clipboard!`;

    setTimeout(() => {
        document.getElementById("message").textContent = "";
    }, 2000);
}

// Generate palette when page loads
generatePalette();