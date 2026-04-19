const sentences = [
    "The quick brown fox jumps over the lazy dog.",
    "JavaScript is a versatile programming language.",
    "Practice makes perfect in typing speed.",
    "Web development is an exciting career path.",
    "Consistency is the key to improvement.",
    "Every expert was once a beginner.",
    "The best time to start is now."
];

let currentSentence = "";
let typedIndex = 0;
let errorCount = 0;

function initGame() {
    currentSentence = sentences[Math.floor(Math.random() * sentences.length)];
    typedIndex = 0;
    errorCount = 0;
    document.getElementById('typingInput').value = "";
    document.getElementById('successMessage').classList.remove('show');
    document.getElementById('errorMsg').innerText = "";
    renderSentence();
    updateStats();
    document.getElementById('typingInput').focus();
}

function renderSentence() {
    const display = document.getElementById('sentenceDisplay');
    display.innerHTML = "";
    
    for (let i = 0; i < currentSentence.length; i++) {
        const char = currentSentence[i];
        const span = document.createElement('span');
        span.className = 'character';
        span.textContent = char;

        if (i < typedIndex) {
            span.classList.add('typed');
        } else if (i === typedIndex) {
            span.classList.add('current');
        }

        display.appendChild(span);
    }
}

function updateStats() {
    document.getElementById('charCount').textContent = `${typedIndex}/${currentSentence.length}`;
    
    const progress = (typedIndex / currentSentence.length) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    
    const accuracy = typedIndex > 0 ? Math.round(((typedIndex - errorCount) / typedIndex) * 100) : 100;
    document.getElementById('accuracy').textContent = accuracy + '%';
    
    document.getElementById('errors').textContent = errorCount;
}

document.getElementById('typingInput').addEventListener('input', (e) => {
    const typed = e.target.value;
    
    if (typed.length > currentSentence.length) {
        e.target.value = typed.substring(0, currentSentence.length);
        return;
    }

    typedIndex = typed.length;
    errorCount = 0;

    for (let i = 0; i < typed.length; i++) {
        if (typed[i] !== currentSentence[i]) {
            errorCount++;
        }
    }

    renderSentence();
    updateStats();

    if (typedIndex === currentSentence.length && errorCount === 0) {
        showSuccess();
    } else if (typedIndex === currentSentence.length) {
        document.getElementById('errorMsg').textContent = `⚠️ ${errorCount} error(s) found. Try again!`;
    } else {
        document.getElementById('errorMsg').textContent = "";
    }
});

function showSuccess() {
    document.getElementById('successMessage').classList.add('show');
    document.getElementById('typingInput').disabled = true;
}

function resetGame() {
    document.getElementById('typingInput').disabled = false;
    initGame();
}

// Start the game
initGame();
