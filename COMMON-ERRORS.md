# Common Errors & Solutions

## ✅ Error Fixed: JSX Closing Tag Error

**Error Message:**
```
Expected corresponding JSX closing tag for <>
```

**Status:** ✅ FIXED

**What was wrong:** Missing closing tags in Dashboard.jsx

**Solution:** Already fixed in the code. Just restart the server.

---

## 🔄 How to Restart After Fixing Errors

### If Frontend Server is Running:

1. **Go to the Command Prompt window** where Vite is running
2. **Press `Ctrl + C`** to stop the server
3. **Press `Y`** when asked to terminate
4. **Run again:**
   ```cmd
   npx vite
   ```

### If You Closed Everything:

Just start fresh:
```cmd
cd frontend
npx vite
```

---

## 📋 Other Common Errors

### 1. "Cannot find module 'axios'"

**Error:**
```
Error: Cannot find module 'axios'
```

**Solution:**
```cmd
cd frontend
npm install
```

---

### 2. "Port 5173 is already in use"

**Error:**
```
Port 5173 is already in use
```

**Solution:**

**Option A - Kill the process:**
```cmd
netstat -ano | findstr :5173
taskkill /PID [PID_NUMBER] /F
```

**Option B - Use different port:**
Edit `frontend/vite.config.js`:
```javascript
export default defineConfig({
  server: {
    port: 5174  // Change to different port
  }
})
```

---

### 3. "Backend not responding" / "Network Error"

**Error:**
```
Error: Network Error
Unable to connect to http://localhost:8000
```

**Solution:**

1. **Check if backend is running:**
   - Open browser: http://localhost:8000
   - Should see: `{"message":"JanSahayak Pehchaan AI API","status":"running"}`

2. **If not running, start backend:**
   ```cmd
   cd backend
   venv\Scripts\activate
   python -m uvicorn main:app --reload
   ```

---

### 4. "Python not found" / "uvicorn not found"

**Error:**
```
'python' is not recognized as an internal or external command
```

**Solution:**

1. **Install Python** from https://python.org/
2. **During installation, check "Add Python to PATH"**
3. **Restart Command Prompt**
4. **Install dependencies:**
   ```cmd
   cd backend
   python -m venv venv
   venv\Scripts\activate
   pip install -r requirements.txt
   ```

---

### 5. "npm not found" / "npx not found"

**Error:**
```
'npm' is not recognized as an internal or external command
```

**Solution:**

1. **Install Node.js** from https://nodejs.org/
2. **Choose LTS version** (recommended)
3. **Restart Command Prompt**
4. **Verify installation:**
   ```cmd
   node --version
   npm --version
   ```

---

### 6. White Screen / Blank Page

**Possible Causes:**

**A. Backend not running**
- Solution: Start backend on port 8000

**B. Opening index.html directly**
- Solution: Use `npx vite` instead

**C. JavaScript error**
- Solution: Open browser console (F12) and check for errors

**D. CORS error**
- Solution: Make sure backend CORS is configured for http://localhost:5173

---

### 7. "Module not found" errors

**Error:**
```
Module not found: Can't resolve './components/Dashboard'
```

**Solution:**

1. **Check file exists:**
   ```
   frontend/src/components/Dashboard.jsx
   ```

2. **Check import statement:**
   ```javascript
   import Dashboard from './components/Dashboard'
   ```

3. **Restart Vite server**

---

### 8. Tailwind CSS not working

**Symptoms:**
- No styling
- Plain HTML appearance

**Solution:**

1. **Check `tailwind.config.js` exists**
2. **Check `postcss.config.js` exists**
3. **Restart Vite server**
4. **Clear browser cache** (Ctrl + Shift + Delete)

---

### 9. "Permission denied" errors

**Error:**
```
EACCES: permission denied
```

**Solution:**

**Windows:**
- Run Command Prompt as Administrator
- Or change folder permissions

**Alternative:**
- Delete `node_modules` folder
- Run `npm install` again

---

### 10. Hot reload not working

**Symptoms:**
- Changes not appearing
- Need to refresh manually

**Solution:**

1. **Save the file** (Ctrl + S)
2. **Wait 2-3 seconds**
3. **Check terminal** for compilation messages
4. **If still not working:**
   - Restart Vite server
   - Clear browser cache
   - Hard refresh (Ctrl + Shift + R)

---

## 🔍 Debugging Tips

### Check Browser Console

1. **Open Developer Tools:** Press `F12`
2. **Go to Console tab**
3. **Look for red error messages**
4. **Read the error carefully**

### Check Terminal Output

1. **Look at the Command Prompt** where Vite is running
2. **Red text = errors**
3. **Yellow text = warnings**
4. **Read the full error message**

### Check Network Tab

1. **Open Developer Tools:** Press `F12`
2. **Go to Network tab**
3. **Refresh page**
4. **Look for failed requests** (red)
5. **Check if API calls are reaching backend**

---

## 📞 Still Having Issues?

### Quick Checklist:

- [ ] Node.js installed?
- [ ] Python installed?
- [ ] Dependencies installed? (`npm install` in frontend)
- [ ] Backend running on port 8000?
- [ ] Frontend running on port 5173?
- [ ] Using Command Prompt (not PowerShell)?
- [ ] No other apps using ports 5173 or 8000?
- [ ] Firewall not blocking?

### Get More Help:

1. **Read the error message carefully**
2. **Check `STATUS.md`** for current status
3. **Check `HOW-TO-START.txt`** for basic instructions
4. **Check `QUICK-START.md`** for detailed guide

---

## ✅ Success Indicators

You know everything is working when:

- ✅ Backend shows: `Uvicorn running on http://127.0.0.1:8000`
- ✅ Frontend shows: `Local: http://localhost:5173/`
- ✅ Browser shows loading screen, then dashboard
- ✅ No red errors in browser console
- ✅ Can switch between tabs
- ✅ Language selector works

---

**Last Updated:** After fixing JSX closing tag error in Dashboard.jsx
