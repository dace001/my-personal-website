// == DACE AI ASSISTANT ==

console.log("Dace AI JavaScript is loaded");

const chatToggle = document.getElementById('chat-toggle');
const chatWindow = document.getElementById('chat-window');
const chatClose = document.getElementById('chat-close');
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');
const chatMessages = document.getElementById('chat-messages');

// OPEN CHAT
chatToggle.addEventListener("click", () => {
    chatWindow.classList.toggle("chat-hidden");

    if (!chatWindow.classList.contains("chat-hidden")) {
        chatInput.focus();
    }
})

// CLOSE CHAT
chatClose.addEventListener("click", () => {
    chatWindow.classList.add("chat-hidden");
});

// DISPLAY MESSAGES
function addMessage(message, sender) {
    const messageElement = document.createElement("div");

    messageElement.classList.add(
        sender === "user" ? "user-message" : "bot-message"
    );

    messageElement.textContent = message;

    chatMessages.appendChild(messageElement);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// HANDLE MESSAGE SUBMISSION
chatForm.addEventListener("submit", async (event) =>{
    console.log("DACE AI: Submit function started");
    
    event.preventDefault();
    console.log("Message entered", chatInput.value);

    const message = chatInput.value.trim();

    if (!message) return;

    addMessage(message, "user");

    chatInput.value = "";

    const loadingMessage = document.createElement("div");
    loadingMessage.classList.add("bot-message");
    loadingMessage.textContent = "DACE AI is thinking...";
    chatMessages.appendChild(loadingMessage);

    try {

        console.log("DACE AI: Sending message to backend...");

        const response = await fetch("/api/chat", {
            method: "POST",
            headers: {
                "content-Type": "application/json"
            },
            body: JSON.stringify({ message })
        });

        const data = await response.json();

        loadingMessage.remove();

        if (!response.ok) {
            throw new Error(data.error || "Something went wrong");
        }

        addMessage(data.reply, "bot");

    } catch (error) {
        loadingMessage.remove();

        addMessage(
           "Error: " + error.message, "bot"
        );

        console.error("Chat error.", error);
    }
});
