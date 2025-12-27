// ======================================
// CHAT ENGINE – FINAL (FLOW SAFE + FONT FIX)
// ======================================

let threadId = null;
let step = 0;
let sessionHistory = [];
let currentMessages = [];

const questions = [
  "क्या आप वेद-लक्षणा देसी गौ को पहचानते हैं? (yes/no)",
  "क्या आपके घर में वेद-लक्षणा देसी गौवंश है? (yes/no)",
  "क्या आपने कभी शुद्ध वेद-लक्षणा देसी गौ माता को देखा है? (yes/no)",
  "क्या आप रामशलाका के बारे में जानते हैं? (yes/no)",
  "कृपया अपना प्रश्न लिखें",
  "रामशलाका grid index (0–224) लिखें"
];

const disclaimer = `
मानसानुरागी महानुभावोंको श्रीरामशलाका प्रश्नावलीका विशेष परिचय देनेकी कोई आवश्यकता नहीं।
श्रद्धा-विश्वासपूर्वक प्रश्न सोचें और रामशलाका का प्रयोग करें।
`;

// --------------------------------------------------
// MESSAGE RENDER (FONT SIZE FIX IS HERE ONLY)
// --------------------------------------------------
function addMessage(role, text) {
  const box = document.getElementById("messagesContainer");

  const msg = document.createElement("div");
  msg.className = `message ${role}`;

  const content = document.createElement("div");
  content.className = "message-content";
  content.textContent = text;

  // 🔥 FONT SIZE FIX (ChatGPT-like)
  content.style.fontSize = "18px";
  content.style.lineHeight = "1.65";
  content.style.fontWeight = "400";
  content.style.letterSpacing = "0.1px";

  msg.appendChild(content);
  box.appendChild(msg);
  box.scrollTop = box.scrollHeight;

  currentMessages.push({ role, text });
}

// --------------------------------------------------
// SESSION HISTORY
// --------------------------------------------------
function saveSession() {
  if (!currentMessages.length) return;

  const timestamp = new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });

  sessionHistory.push({
    timestamp,
    messages: [...currentMessages]
  });

  sessionStorage.setItem("sessionHistory", JSON.stringify(sessionHistory));
  renderHistory();
}

function loadHistory() {
  const stored = sessionStorage.getItem("sessionHistory");
  if (stored) {
    sessionHistory = JSON.parse(stored);
    renderHistory();
  }
}

function renderHistory() {
  const list = document.getElementById("history-list");
  list.innerHTML = "";

  if (!sessionHistory.length) {
    list.innerHTML = `<div class="empty-state">No sessions yet</div>`;
    return;
  }

  sessionHistory.forEach((s) => {
    const btn = document.createElement("button");
    btn.className = "history-item";
    btn.textContent = `📝 ${s.timestamp}`;
    btn.onclick = () => downloadPDF(s);
    list.appendChild(btn);
  });
}

// --------------------------------------------------
// PDF EXPORT
// --------------------------------------------------
async function downloadPDF(session) {
  const res = await fetch("/export-session", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(session)
  });

  const blob = await res.blob();
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = `ramshalaka_session_${session.timestamp}.pdf`;
  a.click();

  URL.revokeObjectURL(url);
}

// --------------------------------------------------
// INIT
// --------------------------------------------------
async function init() {
  const res = await fetch("/init");
  const data = await res.json();

  threadId = data.thread_id;
  step = 0;
  currentMessages = [];

  const box = document.getElementById("messagesContainer");
  box.innerHTML = "";

  addMessage("bot", disclaimer);
  addMessage("bot", questions[0]);
}

// --------------------------------------------------
// SEND MESSAGE (FLOW UNCHANGED)
// --------------------------------------------------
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

// --------------------------------------------------
// BOOTSTRAP
// --------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  loadHistory();
  init();

  document.getElementById("submitBtn").onclick = sendMessage;
  document.getElementById("newChatBtn").onclick = () => {
    saveSession();
    init();
  };

  document.getElementById("userInput").addEventListener("keydown", e => {
    if (e.key === "Enter") sendMessage();
  });
});
