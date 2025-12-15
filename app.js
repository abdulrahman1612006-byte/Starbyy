// App Glue Code

const chatContainer = document.getElementById('chat-container');
const quickRepliesContainer = document.getElementById('quick-replies-container');

// UI Handler for the Bot
const uiHandler = {
    addMessage: (text, sender) => {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${sender}`;

        // Handle bold text *bold* -> <strong>
        const formattedText = text.replace(/\*(.*?)\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');

        msgDiv.innerHTML = `
            ${sender === 'bot' ? '<div class="msg-tail-in"></div>' : '<div class="msg-tail-out"></div>'}
            ${formattedText}
            <span class="msg-time">${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
        `;

        chatContainer.appendChild(msgDiv);
        chatContainer.scrollTop = chatContainer.scrollHeight;
    },

    showTyping: () => {
        // Optional: Add a typing indicator bubble
        // For now, just a placeholder delay
    },

    setQuickReplies: (options) => {
        quickRepliesContainer.innerHTML = '';
        options.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'quick-reply-btn';
            btn.textContent = opt.label;
            btn.onclick = () => bot.handleAction(opt.action, opt.label);
            quickRepliesContainer.appendChild(btn);
        });
        // Scroll to start
        quickRepliesContainer.scrollLeft = 0;
    },

    clearQuickReplies: () => {
        quickRepliesContainer.innerHTML = '';
    }
};

// Initialize Bot
const bot = new StarbyBot(uiHandler);

// Start conversation on load
setTimeout(() => {
    bot.start();
}, 500);
