const canvas = document.getElementById('wheel');
const ctx = canvas.getContext('2d');
const spinBtn = document.getElementById('spin-btn');
const resultText = document.getElementById('result');

const options = [
    "Hotpot", "Ramen", "Night Market", "Convenience Store",
    "BBQ", "Pasta", "Bento", "McDonald's"
];

const colors = [
    "#e74c3c", "#3498db", "#f1c40f", "#2ecc71",
    "#9b59b6", "#e67e22", "#1abc9c", "#34495e"
];

const numOptions = options.length;
const arcSize = (2 * Math.PI) / numOptions;
let currentRotation = 0;
let isSpinning = false;

function drawWheel() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = canvas.width / 2 - 10;

    for (let i = 0; i < numOptions; i++) {
        const angle = currentRotation + i * arcSize;
        
        // Draw slice
        ctx.beginPath();
        ctx.fillStyle = colors[i];
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, angle, angle + arcSize);
        ctx.lineTo(centerX, centerY);
        ctx.fill();
        ctx.strokeStyle = "white";
        ctx.lineWidth = 2;
        ctx.stroke();

        // Draw text
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(angle + arcSize / 2);
        ctx.textAlign = "right";
        ctx.fillStyle = "white";
        ctx.font = "bold 18px Arial";
        ctx.fillText(options[i], radius - 20, 10);
        ctx.restore();
    }
}

function spin() {
    if (isSpinning) return;

    isSpinning = true;
    spinBtn.disabled = true;
    resultText.textContent = "";

    const spinDuration = 3000 + Math.random() * 2000;
    const startRotation = currentRotation;
    const extraRotations = (5 + Math.random() * 5) * 2 * Math.PI;
    const startTime = performance.now();

    function animate(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / spinDuration, 1);
        
        // Cubic out easing
        const easeOut = 1 - Math.pow(1 - progress, 3);
        
        currentRotation = startRotation + extraRotations * easeOut;
        drawWheel();

        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            isSpinning = false;
            spinBtn.disabled = false;
            determineResult();
        }
    }

    requestAnimationFrame(animate);
}

function determineResult() {
    // The pointer is at the top (-PI/2)
    // We need to find which slice is at -PI/2 relative to currentRotation
    const normalizedRotation = (currentRotation % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
    const pointerAngle = (1.5 * Math.PI); // Top of the circle
    
    // Slice index: (pointerAngle - currentRotation) / arcSize
    let winningIndex = Math.floor((pointerAngle - normalizedRotation) / arcSize) % numOptions;
    if (winningIndex < 0) winningIndex += numOptions;
    
    resultText.textContent = `You should have: ${options[winningIndex]}!`;
}

spinBtn.addEventListener('click', spin);

// Initial draw
drawWheel();