# ⚡ Quick Reference Card

## 🚀 START HERE (30 seconds)

```powershell
# Windows PowerShell
cd "c:\Users\pc\Desktop\project-20251223T060559Z-3-001\project"
.\venv\Scripts\Activate.ps1
python app.py
```

Then open: `http://localhost:5000`

---

## 📋 PROJECT FILES

```
✅ app.py                      Flask app with /chat route
✅ bhuyashi_agent.py          RAG logic (UNCHANGED)
✅ requirements.txt           Dependencies (8 packages)
✅ templates/index.html       ChatGPT UI
✅ static/css/chat.css       Responsive styling
✅ static/js/chat.js         Client logic
✅ venv/                     Virtual environment
✅ SETUP_GUIDE.md           Full documentation
✅ IMPLEMENTATION_SUMMARY.md Project overview
```

---

## 🔌 API REFERENCE

### GET /
```
Response: HTML page (index.html)
```

### POST /chat
```json
Request:
{
  "session_id": "session_1703333159_abc123xyz",
  "user_input": "yes"
}

Response:
{
  "message": "क्या आपके घर में देसी गौवंश है?",
  "image": "/static/images/shree_ramshalaka.png",
  "phase": "qa",
  "error": false
}
```

---

## 🧪 CONVERSATION PHASES

1. **Phase: qa** → 3 yes/no questions + main question
2. **Phase: await_index** → Input Ramshalaka index (0-224)
3. **Phase: rag** → Semantic search & retrieval
4. **Phase: final** → Display results with images

---

## 📱 RESPONSIVE BREAKPOINTS

| Device | Width | Status |
|--------|-------|--------|
| Desktop | 1200px+ | ✅ Full layout |
| Tablet | 769-1023px | ✅ Optimized |
| Mobile | <768px | ✅ Touch-friendly |

---

## ⚙️ SETUP CHECKLIST

- [ ] Activate venv: `.\venv\Scripts\Activate.ps1`
- [ ] Install deps: `pip install -r requirements.txt`
- [ ] Run Flask: `python app.py`
- [ ] Open browser: `localhost:5000`
- [ ] Test Q1: type "yes" or "no"
- [ ] Continue through flow

---

## 🐛 COMMON ISSUES

| Issue | Fix |
|-------|-----|
| Port 5000 in use | Change port in app.py line 105 |
| Module not found | Check venv activated, run `pip install -r requirements.txt` |
| Images not loading | Verify `/static/images/` has PNG files |
| Slow first run | Normal - downloads SentenceTransformer model (~400MB) |
| Data files error | Update paths in bhuyashi_agent.py (lines 14-17) |

---

## 📝 MODIFICATION LOG

```diff
app.py
+ from render_template, jsonify
- from render_template_string
+ @app.route("/chat", methods=["POST"])
+ Session state management
- Old inline HTML

NEW FILES
+ templates/index.html (85 lines)
+ static/css/chat.css (420+ lines)
+ static/js/chat.js (160+ lines)

UNCHANGED
✓ bhuyashi_agent.py (core logic preserved)
✓ static/images/ (existing images)
```

---

## 🎯 FEATURES

✅ ChatGPT-style bubbles  
✅ Bootstrap 5 responsive  
✅ Dark mode support  
✅ Loading spinner  
✅ Session persistence  
✅ Multi-user support  
✅ JSON API  
✅ Error handling  
✅ Mobile optimized  
✅ No external APIs  

---

## 📞 DOCUMENTATION

- **SETUP_GUIDE.md** → Full setup + troubleshooting (200+ lines)
- **IMPLEMENTATION_SUMMARY.md** → Project overview + checklist
- **Code comments** → All functions documented inline

---

## 🔑 KEY INSIGHTS

| Aspect | Detail |
|--------|--------|
| **Framework** | Flask (lightweight, production-ready) |
| **Frontend** | Vanilla JS + Bootstrap (no heavy frameworks) |
| **Session** | Per-browser with sessionStorage ID |
| **State** | Server-side storage per thread_id |
| **Images** | Static assets in /static/images/ |
| **RAG** | Langgraph agent (multi-phase) |
| **Scale** | In-memory sessions (add DB for production) |

---

**Status:** ✅ READY TO RUN  
**Last Updated:** December 23, 2025
