# JanSahayak Pehchaan AI - Quick Reference Card

## 🚀 Start Application

```bash
# Backend (Terminal 1)
cd backend
venv\Scripts\activate
python -m uvicorn main:app --reload

# Frontend (Terminal 2 - Use CMD not PowerShell)
cd frontend
npx vite
```

**Access**: http://localhost:5173

## 🌐 Supported Languages

| English | हिंदी | मराठी | தமிழ் | తెలుగు | বাংলা | ગુજરાતી | ಕನ್ನಡ | ਪੰਜਾਬੀ |
|---------|-------|-------|-------|--------|-------|---------|-------|---------|

## 📄 Document Types

✅ Aadhaar Card  
✅ Ration Card  
✅ Income Certificate  

## 🎯 Main Features

### 1. Upload Documents
- Select multiple files
- Auto-extract data
- Create citizen profile
- One-click eligibility check

### 2. Check Eligibility
- Auto-filled from documents
- Match against schemes
- View benefits
- Get application steps

### 3. Voice Assistant
- Click microphone
- Speak in any language
- Get voice response
- Hear scheme details

### 4. Dashboard
- View statistics
- See recent profiles
- Browse schemes
- Track documents

## 🔧 Quick Commands

```bash
# Install AWS packages
backend\install-aws-packages.bat

# Test Tesseract
cd backend
python test_tesseract.py

# Check backend status
curl http://localhost:8000

# View API docs
http://localhost:8000/docs
```

## 🎨 UI Navigation

```
┌─────────────────────────────────────┐
│  JanSahayak AI    [Language ▼]     │
├─────────────────────────────────────┤
│ Dashboard | Upload | Eligibility | Voice │
├─────────────────────────────────────┤
│                                     │
│         [Content Area]              │
│                                     │
└─────────────────────────────────────┘
```

## 📊 Government Schemes

1. **PM Awas Yojana** - Housing (₹3L income limit)
2. **Ayushman Bharat** - Health (₹5L coverage)
3. **PM Kisan** - Farmers (₹6K/year)

## 🔐 Security

- Files stored securely
- Temporary storage
- No public exposure
- Encrypted transmission

## 💰 Cost (with AWS)

**Free Tier** (12 months):
- 1,000 pages OCR/month
- 2M characters translation/month
- 60 minutes transcription/month

**After Free Tier**:
- ~$160/month for 1000 users
- Pay only for what you use

## 🆘 Quick Fixes

**Frontend won't start?**
→ Use CMD not PowerShell

**Packages not installing?**
→ Run `backend\install-aws-packages.bat`

**Voice not working?**
→ Use Chrome/Edge, allow mic

**OCR not accurate?**
→ Use clear, high-quality images

## 📱 Browser Support

✅ Chrome (Recommended)  
✅ Edge  
✅ Firefox  
⚠️ Safari (Limited voice support)

## 🎤 Voice Commands Examples

**English**: "What schemes am I eligible for?"  
**Hindi**: "मुझे कौन सी योजनाएं मिल सकती हैं?"  
**Marathi**: "माझ्यासाठी कोणत्या योजना आहेत?"  
**Tamil**: "எனக்கு என்ன திட்டங்கள் கிடைக்கும்?"

## 📞 Help

- **Docs**: See README.md
- **AWS**: See AWS-SETUP-GUIDE.md
- **Deploy**: See DEPLOYMENT-GUIDE.md
- **Status**: See STATUS.md

## ✅ Health Check

```bash
# Backend running?
curl http://localhost:8000

# Frontend running?
curl http://localhost:5173

# Tesseract working?
cd backend && python test_tesseract.py
```

## 🎯 Workflow

```
Upload Documents → Extract Data → Create Profile → Check Eligibility → View Schemes
```

## 🌟 Key Benefits

- **9 Languages** - Reach all of India
- **Voice First** - Accessible to all
- **Smart OCR** - No manual entry
- **Auto-match** - Find schemes instantly
- **Secure** - Privacy protected
- **Free** - No cost to users

---

**Quick Start**: http://localhost:5173  
**API Docs**: http://localhost:8000/docs  
**Support**: See FINAL-SETUP-INSTRUCTIONS.md
