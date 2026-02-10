# How to Start the Frontend

## ⚠️ IMPORTANT: Do NOT open index.html directly in browser!

React applications must be run through a development server (Vite), not by opening the HTML file directly.

## ✅ Correct Way to Start the Frontend

### Option 1: Using Command Prompt (Recommended)

1. **Open Command Prompt** (NOT PowerShell)
   - Press `Win + R`
   - Type `cmd` and press Enter

2. **Navigate to the frontend folder**
   ```cmd
   cd C:\Users\ASUS\Desktop\programs\AI\frontend
   ```

3. **Start the Vite dev server**
   ```cmd
   npx vite
   ```

4. **Open your browser**
   - Go to: http://localhost:5173
   - The app will now load correctly!

### Option 2: Using the Batch File

1. **Navigate to the frontend folder in File Explorer**
   ```
   C:\Users\ASUS\Desktop\programs\AI\frontend
   ```

2. **Right-click on `start-frontend.bat`**
   - Select "Edit"
   - Make sure it contains:
   ```batch
   @echo off
   echo Starting JanSahayak Pehchaan AI Frontend...
   echo.
   cd /d "%~dp0"
   call npx vite
   pause
   ```

3. **Double-click `start-frontend.bat`**

4. **Open your browser**
   - Go to: http://localhost:5173

### Option 3: Using npm (if you prefer)

```cmd
cd frontend
npm run dev
```

## 🔍 Troubleshooting

### Issue: "npx is not recognized"
**Solution**: Node.js is not installed or not in PATH
- Download and install Node.js from: https://nodejs.org/
- Restart Command Prompt after installation

### Issue: "Cannot find module 'vite'"
**Solution**: Dependencies not installed
```cmd
cd frontend
npm install
```

### Issue: PowerShell execution policy error
**Solution**: Use Command Prompt (cmd) instead of PowerShell

### Issue: Port 5173 already in use
**Solution**: 
- Close any other Vite servers
- Or change the port in `vite.config.js`

## 📱 Accessing the Application

Once the server is running, you'll see:

```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

**Open your browser and go to:** http://localhost:5173

## ✨ What You Should See

1. **Loading Screen** (2-3 seconds)
   - Gradient background
   - Spinning loader
   - "JanSahayak Pehchaan AI" text

2. **Main Application**
   - Modern dashboard with animated cards
   - Navigation tabs at the top
   - Language selector in the header

## 🚀 Full Application Startup

To run both frontend and backend:

### Terminal 1 (Backend):
```cmd
cd backend
venv\Scripts\activate
python -m uvicorn main:app --reload
```

### Terminal 2 (Frontend):
```cmd
cd frontend
npx vite
```

### Access:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

## 💡 Why Can't I Open index.html Directly?

React applications use:
- **JSX syntax** that needs to be compiled
- **ES6 modules** that need to be bundled
- **Hot Module Replacement** for development
- **Environment variables** and build tools

All of this requires a development server like Vite to work properly.

## 📝 Quick Reference

| Action | Command |
|--------|---------|
| Start Frontend | `cd frontend && npx vite` |
| Start Backend | `cd backend && venv\Scripts\activate && uvicorn main:app --reload` |
| Install Dependencies | `cd frontend && npm install` |
| Build for Production | `cd frontend && npm run build` |
| Preview Production Build | `cd frontend && npm run preview` |

---

**Remember**: Always use `npx vite` or `npm run dev` to start the frontend, never open index.html directly!
