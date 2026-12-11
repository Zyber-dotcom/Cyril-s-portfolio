// chatbot.js
const CHAT_API_URL = 'https://cyril-portfolio-rho.vercel.app/api/chat'; 

function toggleChat() {
    const win = document.getElementById('chatWindow');
    win.style.display = win.style.display === 'flex' ? 'none' : 'flex';
}

function addMessage(sender, text) {
    const container = document.getElementById('chatMessages');
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${sender === 'user' ? 'user-msg' : 'bot-msg'}`;
    msgDiv.textContent = text;
    container.appendChild(msgDiv);
    container.scrollTop = container.scrollHeight;
}

async function sendMessage() {
    const input = document.getElementById('chatInput');
    const msg = input.value.trim();
    if (!msg) return;

    addMessage('user', msg);
    input.value = '';
    input.disabled = true;

    try {
        const res = await fetch(CHAT_API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ messages: [{ role: 'user', content: msg }] })
        });
        const data = await res.json();
        if (data.reply) {
            addMessage('bot', data.reply);
        } else {
            addMessage('bot', 'Sorry, I could not reach the AI. Please try again later.');
        }
    } catch (error) {
        addMessage('bot', 'Error: Could not connect to the chatbot service.');
    } finally {
        input.disabled = false;
        input.focus();
    }
}