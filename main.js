// Check for browser compatibility
if (!('webkitSpeechRecognition' in window) || !('speechSynthesis' in window)) {
    alert("Your browser does not support Speech Recognition or Synthesis. Try Google Chrome.");
} else {
    const startBtn = document.getElementById('start-btn');
    const statusSpan = document.getElementById('status');
    const userSaidSpan = document.getElementById('user-said');
    const jarvisRepliedSpan = document.getElementById('jarvis-replied');

    // Speech Recognition setup
    const recognition = new webkitSpeechRecognition();
    recognition.continuous = false; // Listen for a single phrase
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    // Speech Synthesis setup
    const synth = window.speechSynthesis;

    startBtn.addEventListener('click', () => {
        recognition.start();
        statusSpan.textContent = 'Listening...';
        userSaidSpan.textContent = '';
        jarvisRepliedSpan.textContent = '';
    });

    recognition.onresult = (event) => {
        const last = event.results.length - 1;
        const command = event.results[last][0].transcript.toLowerCase();
        userSaidSpan.textContent = command;
        statusSpan.textContent = 'Processing command...';
        handleCommand(command);
    };

    recognition.onspeechend = () => {
        statusSpan.textContent = 'Speech ended. Processing...';
    };

    recognition.onerror = (event) => {
        statusSpan.textContent = `Error occurred in recognition: ${event.error}`;
    };

    function speak(text) {
        const utterThis = new SpeechSynthesisUtterance(text);
        utterThis.onend = () => {
            statusSpan.textContent = 'Idle';
        };
        utterThis.onerror = (event) => {
            console.error('SpeechSynthesisUtterance.onerror', event);
            statusSpan.textContent = 'Error speaking';
        };
        synth.speak(utterThis);
        jarvisRepliedSpan.textContent = text;
    }

    function handleCommand(command) {
        if (command.includes('hello jarvis') || command.includes('hi jarvis')) {
            speak('Hello, sir. How may I assist you today?');
        } else if (command.includes('what time is it')) {
            const now = new Date();
            speak(`The current time is ${now.getHours()} hours and ${now.getMinutes()} minutes.`);
        } else if (command.includes('open google')) {
            speak('Opening Google now.');
            window.open('https://www.google.com', '_blank');
        } else {
            speak(`Command not recognized: ${command}.`);
        }
    }
}
