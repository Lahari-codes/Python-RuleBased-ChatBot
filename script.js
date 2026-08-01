async function sendMessage() {

    const input = document.getElementById("message");
    const chat = document.getElementById("chat-box");

    const message = input.value.trim();

    if (message === "") return;

    // User Message
    chat.innerHTML += `
        <div class="message user-message">
            ${message}
        </div>
    `;

    input.value = "";

    chat.scrollTop = chat.scrollHeight;

    // Typing Indicator
    chat.innerHTML += `
        <div class="message bot-message" id="typing">
            <span class="typing">
                <span></span>
                <span></span>
                <span></span>
            </span>
        </div>
    `;

    chat.scrollTop = chat.scrollHeight;

    try {

        const response = await fetch("/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: message
            })
        });

        const data = await response.json();

        // Remove typing animation
        document.getElementById("typing").remove();

        // Bot Response
        chat.innerHTML += `
            <div class="message bot-message">
                ${data.response}
            </div>
        `;

    } catch (error) {

        document.getElementById("typing").remove();

        chat.innerHTML += `
            <div class="message bot-message">
                Something went wrong.
            </div>
        `;

    }

    chat.scrollTop = chat.scrollHeight;
    input.focus();
}

// Send with Enter
document.getElementById("message").addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});

// Clear Chat
function clearChat() {

    document.getElementById("chat-box").innerHTML = `
        <div class="message bot-message">
            👋 Hello! I'm your Python NLP Chatbot.<br><br>

            Try asking:
            <br>• What is Python?
            <br>• What is AI?
            <br>• What is Flask?
            <br>• What is AWS?
            <br>• What is today's date?
            <br>• What time is it?
        </div>
    `;

}

// Focus on input when page loads
window.onload = function () {
    document.getElementById("message").focus();
};