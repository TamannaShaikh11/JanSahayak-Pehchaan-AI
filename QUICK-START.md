# 🚀 Quick Start Guide

## ⚠️ CRITICAL: Don't Open index.html Directly!

**Opening `frontend/index.html` directly in your browser WILL NOT WORK.**

You'll see:
1. Loading screen appears ✓
2. Loading screen disappears ✓
3. **Blank white screen** ✗ ← This is the problem!

### Why?
React applications need to be **compiled and served** through a development server (Vite). The HTML file alone cannot run the React code.

---

## ✅ The Correct Way (3 Easy Options)

### Option 1: Use the Quick Launcher (Easiest!)

1. **Double-click**: `OPEN-APP.bat`
2. **Select option 3**: "Start Both (Frontend + Backend)"
3. **Wait 15 seconds**: Browser will open automatically
4. **Done!** 🎉

### Option 2: Use Individual Batch Files

**Terminal 1 - Backend:**
- Double-click: `backend/setup-backend.bat` (first time only)
- Then run backend server

**Terminal 2 - Frontend:**
- Double-click: `frontend/start-frontend.bat`
- Wait for "ready" message
- Open browser: http://localhost:5173

### Option 3: Manual Command Line

**Terminal 1 - Backend:**
```cmd
cd backend
venv\Scripts\activate
python -m uvicorn main:app --reload
```

**Terminal 2 - Frontend:**
```cmd
cd frontend
npx vite
```

**Browser:**
```
http://localhost:5173
```

---

## 🎯 What You Should See

### 1. Loading Screen (2-3 seconds)
- Purple gradient background
- Spinning loader animation
- "JanSahayak Pehchaan AI" text in English
- "जनसहायक पहचान AI" text in Hindi

### 2. Main Application
- **Header**: Logo, title, language selector
- **Navigation**: 4 tabs (Dashboard, Upload, Eligibility, Voice)
- **Dashboard**: Animated stat cards, profiles, schemes
- **Footer**: Features, powered by info

---

## 🔍 Troubleshooting

### Problem: Blank white screen after loading
**Cause**: Backend not running or frontend not started correctly

**Solution**:
1. Check if backend is running: http://localhost:8000
2. Check if frontend is running: http://localhost:5173
3. Look for errors in Command Prompt windows

### Problem: "npx is not recognized"
**Cause**: Node.js not installed

**Solution**:
1. Download Node.js: https://nodejs.org/
2. Install it
3. Restart Command Prompt
4. Try again

### Problem: "Cannot find module 'vite'"
**Cause**: Dependencies not installed

**Solution**:
```cmd
cd frontend
npm install
```

### Problem: PowerShell execution policy error
**Cause**: Windows security settings

**Solution**: Use Command Prompt (cmd) instead of PowerShell

### Problem: Port already in use
**Cause**: Another process using the port

**Solution**:
- Close other Vite/Node processes
- Or restart your computer

---

## 📱 URLs Reference

| Service | URL | Purpose |
|---------|-----|---------|
| **Frontend** | http://localhost:5173 | Main application |
| **Backend API** | http://localhost:8000 | API server |
| **API Docs** | http://localhost:8000/docs | Interactive API documentation |

---

## 🎨 Features Overview

### Dashboard
- View statistics (schemes, profiles, documents)
- Browse available government schemes
- See recent citizen profiles

### Document Upload
- Upload multiple documents (Aadhaar, Ration Card, Income Certificate)
- OCR text extraction
- Automatic profile creation
- Beautiful success screen

### Eligibility Checker
- Step-by-step form
- Check eligibility for schemes
- Auto-fill from uploaded documents
- View eligible schemes with details

### Voice Assistant
- Speak in English or Hindi
- Get instant responses
- Conversation history
- Quick command suggestions

---

## 📚 Additional Help

- **Detailed Guide**: `START-FRONTEND-GUIDE.md`
- **Project Status**: `STATUS.md`
- **Frontend Docs**: `frontend/README.md`
- **Simple Instructions**: `HOW-TO-START.txt`

---

## 💡 Pro Tips

1. **Always start backend first**, then frontend
2. **Keep both terminal windows open** while using the app
3. **Use Chrome or Edge** for best compatibility
4. **Check console** (F12) if something doesn't work
5. **Refresh page** (F5) if you see errors

---

## 🎉 Success Checklist

- [ ] Backend running on port 8000
- [ ] Frontend running on port 5173
- [ ] Browser opened to http://localhost:5173
- [ ] Loading screen appeared and disappeared
- [ ] Dashboard is visible with animated cards
- [ ] Can switch between tabs
- [ ] Language selector works

If all checked, you're good to go! 🚀

---

**Remember**: Never open index.html directly. Always use `npx vite` or the batch files!
