const form = document.getElementById('chat-form');
const input = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');

const conversation = [];

function appendMessage(role, text) {
  const wrapper = document.createElement('div');
  wrapper.classList.add('message', role);

  const bubble = document.createElement('p');
  bubble.textContent = text;

  wrapper.appendChild(bubble);
  chatBox.appendChild(wrapper);
  chatBox.scrollTop = chatBox.scrollHeight;

  return bubble;
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const userText = input.value.trim();
  if (!userText) return;

  input.value = '';
  input.disabled = true;
  form.querySelector('button').disabled = true;

  appendMessage('user', userText);
  conversation.push({ role: 'user', text: userText });

  const thinkingBubble = appendMessage('bot', 'Thinking...');

  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ conversation }),
    });

    if (!response.ok) {
      throw new Error(`Server error: ${response.status}`);
    }

    const data = await response.json();

    if (!data.result) {
      thinkingBubble.textContent = 'Sorry, no response received.';
      return;
    }

    thinkingBubble.textContent = data.result;
    conversation.push({ role: 'model', text: data.result });

  } catch {
    thinkingBubble.textContent = 'Failed to get response from server.';
  } finally {
    input.disabled = false;
    form.querySelector('button').disabled = false;
    input.focus();
  }
});
