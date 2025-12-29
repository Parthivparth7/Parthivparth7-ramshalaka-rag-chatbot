// ======================================
// CHAT ENGINE – FINAL (FLOW SAFE)
// ======================================

let threadId = null;
let step = 0;

const questions = [
  "क्या आप वेद-लक्षणा देसी गौ को पहचानते हैं? (yes/no)",
  "क्या आपके घर में वेद-लक्षणा देसी गौवंश है? (yes/no)",
  "क्या आपने कभी शुद्ध वेद-लक्षणा देसी गौ माता को देखा है? (yes/no)",
  "क्या आप रामशलाका के बारे में जानते हैं? (yes/no)",
  "कृपया अपना प्रश्न लिखें",
  "रामशलाका grid index (0–224) लिखें"
];

// 🔱 FINAL DISCLAIMER (BOLD)
const disclaimer = `
ॐ नमो गोभ्यः श्रीमतीभ्यः सौरभेयीभ्य एव च ।
नमो ब्रह्मसुताभ्यश्च पवित्राभ्यो नमो नमः ॥

गावो ममाग्रतः सन्तु गावो मे सन्तुपृष्ठतः ।
गावो मे पार्श्वयोः सन्तु गवां मध्ये वसाम्यहम् ॥

पञ्चगावः समुत्पन्ना मथ्यमाने महोदधौ ।
तासां मध्ये तु या नन्दा तस्यै देव्यै नमो नमः ॥

गवामंगेषु तिष्ठन्ति भुवनानि चतुर्दश ।
यस्मात्तस्माच्छिवं मे स्यात् इह लोके परत्र च ॥

मानसानुरागी महानुभावों को श्रीरामशलाका प्रश्नावली का विशेष परिचय देनेकी कोई आवश्यकता नहीं।
श्रद्धा-विश्वासपूर्वक प्रश्न सोचें और श्रीरामशलाका का प्रयोग करें।
`;

function addMessage(role, text) {
  const box = document.getElementById("messagesContainer");

  const msg = document.createElement("div");
  msg.className = `message ${role}`;

  const content = document.createElement("div");
  content.className = "message-content";
  content.textContent = text;

  msg.appendChild(content);
  box.appendChild(msg);
  box.scrollTop = box.scrollHeight;
}

async function init() {
  const res = await fetch("/init");
  const data = await res.json();

  threadId = data.thread_id;
  step = 0;

  const box = document.getElementById("messagesContainer");
  box.innerHTML = "";

  addMessage("bot", disclaimer);
  addMessage("bot", questions[0]);
}

async function sendMessage() {
  const input = document.getElementById("userInput");
  const text = input.value.trim();
  if (!text) return;

  addMessage("user", text);
  input.value = "";

  if (step < questions.length - 1) {
    step++;
    addMessage("bot", questions[step]);
    return;
  }

  addMessage("bot", "⏳ Processing...");

  const res = await fetch("/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      thread_id: threadId,
      ramshalaka_index: parseInt(text, 10)
    })
  });

  const data = await res.json();
  const r = data.result.chaupai_result;

  addMessage("bot", `📜 चौपाई:\n${r["चौपाई"]}`);
  addMessage("bot", `📍 स्थान:\n${r["स्थान"]}`);
  addMessage("bot", `✨ फल:\n${r["फल"]}`);
}

document.addEventListener("DOMContentLoaded", () => {
  init();
  document.getElementById("submitBtn").onclick = sendMessage;
  document.getElementById("newChatBtn").onclick = init;

  document.getElementById("userInput").addEventListener("keydown", e => {
    if (e.key === "Enter") sendMessage();
  });
});
