# JanSahayak Pehchaan AI - Requirements Document

## 📋 Project Overview

**Project Name:** JanSahayak Pehchaan AI (जनसहायक पहचान AI)

**Description:** A full-stack AI-powered multilingual platform that helps Indian citizens discover government schemes they are eligible for through voice interaction and document intelligence.

**Target Audience:** Rural and semi-urban communities in India with focus on accessibility and local language support.

**Version:** 1.0.0

---

## 🎯 Core Objectives

1. **Accessibility First:** Enable citizens with low literacy to access government schemes
2. **Multilingual Support:** Support 9 Indian languages for inclusive access
3. **Voice-First Interaction:** Allow natural language queries in local languages
4. **Document Intelligence:** Extract information from identity documents automatically
5. **Eligibility Matching:** Match citizens with relevant government schemes
6. **Low Bandwidth Optimization:** Work efficiently on slow internet connections

---

## 🌐 Functional Requirements

### 1. Multilingual Support

**Languages Supported:**
- English (en)
- Hindi (hi) - हिंदी
- Marathi (mr) - मराठी
- Tamil (ta) - தமிழ்
- Telugu (te) - తెలుగు
- Bengali (bn) - বাংলা
- Gujarati (gu) - ગુજરાતી
- Kannada (kn) - ಕನ್ನಡ
- Punjabi (pa) - ਪੰਜਾਬੀ

**Requirements:**
- ✅ Language selector in UI (top-right corner)
- ✅ All UI elements translated
- ✅ Scheme information in multiple languages
- ✅ Voice recognition in local languages
- ✅ Text-to-speech in local languages
- ⏳ Dynamic language switching without page reload
- ⏳ Persistent language preference (localStorage)

---

### 2. Document Intelligence (Pehchaan AI)

**Supported Documents:**
- Aadhaar Card (आधार कार्ड)
- Ration Card (राशन कार्ड)
- Income Certificate (आय प्रमाण पत्र)
- Caste Certificate (जाति प्रमाण पत्र) - Future

**Requirements:**
- ✅ Multi-file upload support
- ✅ Drag-and-drop interface
- ✅ OCR text extraction (Tesseract)
- ✅ Document type identification
- ✅ Structured data extraction:
  - Name
  - Aadhaar number
  - Age/Date of birth
  - Gender
  - Address
  - Income
  - Category (SC/ST/OBC/General)
  - Ration card type (BPL/APL/AAY)
- ✅ Citizen profile creation
- ✅ Profile storage and retrieval
- ⏳ AWS Textract integration (cloud OCR)
- ⏳ Document validation
- ⏳ Duplicate detection

**Data Extraction Patterns:**

**Aadhaar Card:**
- Aadhaar Number: 12-digit format (XXXX XXXX XXXX)
- Name: Full name extraction
- Age/DOB: Year of birth or age
- Gender: Male/Female/Other
- Address: Full address text

**Ration Card:**
- Card Number: State-specific format
- Category: BPL/APL/AAY
- Name: Cardholder name
- Family members: Count

**Income Certificate:**
- Income Amount: Annual income in rupees
- Category: SC/ST/OBC/General
- Certificate Number: Unique identifier

---

### 3. Voice Assistant (JanSahayak AI)

**Requirements:**
- ✅ Voice input via microphone
- ✅ Speech-to-text conversion (Web Speech API)
- ✅ Natural language processing
- ✅ Intent recognition
- ✅ Response generation
- ✅ Text-to-speech output
- ✅ Conversation history
- ✅ Quick command suggestions
- ⏳ AWS Transcribe integration (cloud speech recognition)
- ⏳ AWS Polly integration (cloud text-to-speech)
- ⏳ Context-aware responses
- ⏳ Multi-turn conversations

**Supported Commands:**
- "Check my eligibility" / "मेरी पात्रता जांचें"
- "Upload document" / "दस्तावेज़ अपलोड करें"
- "Tell me about schemes" / "मुझे योजनाओं के बारे में बताएं"
- "What is Ayushman Bharat?" / "आयुष्मान भारत क्या है?"

**Voice Features:**
- Animated microphone button
- Visual feedback when listening
- Pulsing animation during recording
- Play button for responses
- Clear conversation history

---

### 4. Eligibility Checker

**Input Fields:**
- Name (required)
- Age (required)
- Annual Income (required)
- Occupation (optional)
- House ownership (checkbox)
- Land size in acres (optional)
- Gender (future)
- Location - Rural/Urban (future)
- Disability status (future)

**Requirements:**
- ✅ Step-by-step form interface
- ✅ Auto-fill from uploaded documents
- ✅ Real-time validation
- ✅ Eligibility calculation
- ✅ Multiple scheme matching
- ✅ Result display with details
- ⏳ Save eligibility checks
- ⏳ Comparison between schemes
- ⏳ Application guidance

**Eligibility Logic:**
- Income-based filtering
- Age-based filtering
- Category-based filtering
- Property-based filtering
- Occupation-based filtering
- Combined criteria matching

---

### 5. Dashboard

**Components:**
- ✅ Statistics cards:
  - Total schemes available
  - Citizen profiles created
  - Documents processed
  - Eligibility checks performed
- ✅ Recent citizen profiles
- ✅ Available schemes list
- ✅ Quick actions
- ⏳ Personalized recommendations
- ⏳ Application status tracking
- ⏳ Notifications

**Features:**
- Animated stat cards
- Hover effects
- Profile cards with avatars
- Scheme cards with details
- Responsive grid layout

---

### 6. Government Schemes Database

**Pre-configured Schemes:**

1. **Pradhan Mantri Awas Yojana (PMAY)**
   - Income: ≤ ₹3,00,000
   - Age: 18+
   - Must not own a house
   - Benefit: Financial assistance for housing

2. **Ayushman Bharat (PM-JAY)**
   - Income: ≤ ₹5,00,000
   - Benefit: Health insurance up to ₹5 lakhs

3. **PM Kisan Samman Nidhi**
   - For farmers
   - Land: 2+ acres
   - Benefit: ₹6,000/year

4. **Ujjwala Yojana** (Future)
   - For BPL families
   - Benefit: Free LPG connection

5. **National Pension Scheme** (Future)
   - Age: 18-60
   - Benefit: Pension after 60

**Scheme Data Structure:**
```javascript
{
  id: number,
  name: string,
  name_hi: string,
  name_[lang]: string,
  criteria: {
    income: number,
    age_min: number,
    age_max: number,
    has_house: boolean,
    category: string[],
    occupation: string[],
    land_size: number
  },
  benefits: string,
  application_process: string[],
  required_documents: string[],
  official_website: string
}
```

---

## 🛠️ Technical Requirements

### Frontend

**Framework & Libraries:**
- ✅ React 18.3.1
- ✅ Vite 5.4.21 (build tool)
- ✅ Tailwind CSS 3.4.17 (styling)
- ✅ Axios 1.7.9 (HTTP client)
- ✅ PostCSS & Autoprefixer

**Browser Support:**
- Chrome 90+
- Edge 90+
- Firefox 88+
- Safari 14+

**Features:**
- ✅ Responsive design (mobile-first)
- ✅ Progressive Web App (PWA) ready
- ✅ Service Worker support
- ✅ Offline capability (future)
- ✅ Modern animations
- ✅ Gradient backgrounds
- ✅ Icon integration
- ✅ Loading states
- ✅ Error handling

**Performance:**
- First Contentful Paint: < 2s
- Time to Interactive: < 3s
- Lighthouse Score: > 90

---

### Backend

**Framework & Libraries:**
- ✅ Python 3.8+
- ✅ FastAPI 0.115.6
- ✅ Uvicorn 0.34.0 (ASGI server)
- ✅ Pydantic 2.10.5 (data validation)
- ✅ Python-multipart 0.0.20 (file uploads)
- ✅ Pillow 11.0.0 (image processing)
- ✅ Pytesseract 0.3.13 (OCR)
- ⏳ Boto3 (AWS SDK)
- ⏳ Langdetect (language detection)
- ⏳ Googletrans 4.0.0rc1 (translation)

**API Endpoints:**

**Core Endpoints:**
- ✅ `GET /` - Health check
- ✅ `GET /schemes` - List all schemes
- ✅ `POST /check-eligibility` - Check eligibility
- ✅ `POST /upload-document` - Single document upload
- ✅ `POST /create-citizen-profile` - Multi-document profile
- ✅ `GET /citizen-profile/{id}` - Get profile by ID
- ✅ `GET /all-profiles` - Get all profiles
- ⏳ `POST /translate` - Translate text
- ⏳ `POST /voice-command` - Process voice command
- ⏳ `POST /text-to-speech` - Convert text to speech

**API Documentation:**
- ✅ Swagger UI at `/docs`
- ✅ ReDoc at `/redoc`

**Security:**
- ✅ CORS configuration
- ✅ Input validation
- ✅ File type validation
- ⏳ Rate limiting
- ⏳ Authentication (future)
- ⏳ API key management

---

### Database

**Current:**
- ✅ In-memory storage (Python dictionaries)

**Future:**
- ⏳ SQLite (development)
- ⏳ PostgreSQL (production)
- ⏳ MongoDB (document storage)

**Data Models:**
- Citizen profiles
- Uploaded documents
- Eligibility checks
- Schemes database
- User sessions

---

### AI/ML Services

**OCR (Optical Character Recognition):**
- ✅ Tesseract OCR 5.5.0 (local)
- ⏳ AWS Textract (cloud)

**Natural Language Processing:**
- ✅ Web Speech API (browser)
- ⏳ AWS Transcribe (speech-to-text)
- ⏳ AWS Polly (text-to-speech)
- ⏳ AWS Comprehend (NLP)

**Translation:**
- ⏳ Amazon Translate
- ⏳ Google Translate API (fallback)

**AI Models:**
- ⏳ AWS Bedrock (LLM integration)
- ⏳ Custom eligibility model

---

### Cloud Services (AWS)

**Storage:**
- ⏳ Amazon S3 - Document storage

**AI Services:**
- ⏳ AWS Textract - OCR
- ⏳ AWS Translate - Translation
- ⏳ AWS Transcribe - Speech-to-text
- ⏳ AWS Polly - Text-to-speech
- ⏳ AWS Comprehend - NLP
- ⏳ AWS Bedrock - LLM

**Compute:**
- ⏳ AWS Lambda - Serverless functions
- ⏳ API Gateway - API management

**Database:**
- ⏳ Amazon RDS - Relational database
- ⏳ DynamoDB - NoSQL database

---

## 🎨 UI/UX Requirements

### Design Principles

1. **Accessibility First**
   - Large buttons (min 44x44px)
   - High contrast colors
   - Icon-based navigation
   - Minimal text
   - Voice navigation support

2. **Mobile-First**
   - Responsive design
   - Touch-friendly interface
   - Optimized for small screens
   - Progressive enhancement

3. **Low Literacy Support**
   - Visual icons everywhere
   - Color-coded sections
   - Simple language
   - Voice guidance
   - Step-by-step wizards

4. **Performance**
   - Fast loading (< 3s)
   - Optimized images
   - Lazy loading
   - Minimal JavaScript
   - Works on 2G/3G

### Color Scheme

**Primary Colors:**
- Indigo: #6366f1 (primary)
- Purple: #764ba2 (secondary)
- Pink: #ec4899 (accent)

**Status Colors:**
- Blue: #3b82f6 (info)
- Green: #10b981 (success)
- Yellow: #f59e0b (warning)
- Red: #ef4444 (error)

**Gradients:**
- Primary: `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`
- Success: `linear-gradient(135deg, #10b981 0%, #059669 100%)`
- Error: `linear-gradient(135deg, #ef4444 0%, #dc2626 100%)`

### Typography

**Font Family:**
- Primary: Inter, system fonts
- Fallback: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto

**Font Sizes:**
- Heading 1: 2.5rem (40px)
- Heading 2: 2rem (32px)
- Heading 3: 1.5rem (24px)
- Body: 1rem (16px)
- Small: 0.875rem (14px)

### Animations

- ✅ Fade in/out
- ✅ Slide transitions
- ✅ Hover effects
- ✅ Loading spinners
- ✅ Pulsing animations
- ✅ Blob animations
- ✅ Scale transforms

---

## 🔒 Security Requirements

### Data Protection

- ✅ Secure file upload
- ✅ File type validation
- ✅ File size limits (10MB)
- ⏳ Encryption at rest
- ⏳ Encryption in transit (HTTPS)
- ⏳ Temporary file cleanup
- ⏳ PII data masking

### Authentication & Authorization

- ⏳ User registration
- ⏳ Login/logout
- ⏳ Password hashing
- ⏳ JWT tokens
- ⏳ Role-based access
- ⏳ Session management

### Privacy

- ⏳ Privacy policy
- ⏳ Terms of service
- ⏳ Cookie consent
- ⏳ Data retention policy
- ⏳ GDPR compliance
- ⏳ Right to deletion

---

## 📊 Performance Requirements

### Response Times

- API response: < 500ms
- Page load: < 3s
- OCR processing: < 5s per document
- Voice recognition: < 2s
- Database queries: < 100ms

### Scalability

- Concurrent users: 100+ (current)
- Concurrent users: 10,000+ (future)
- Documents per day: 1,000+ (future)
- API requests per second: 100+ (future)

### Availability

- Uptime: 99.9% (future)
- Backup frequency: Daily (future)
- Disaster recovery: < 4 hours (future)

---

## 🧪 Testing Requirements

### Unit Testing

- ⏳ Frontend components (Jest, React Testing Library)
- ⏳ Backend endpoints (Pytest)
- ⏳ Utility functions
- ⏳ Data validation
- ⏳ Coverage: > 80%

### Integration Testing

- ⏳ API integration
- ⏳ Database operations
- ⏳ File upload/download
- ⏳ OCR processing
- ⏳ Voice recognition

### End-to-End Testing

- ⏳ User workflows (Cypress, Playwright)
- ⏳ Multi-language support
- ⏳ Document upload flow
- ⏳ Eligibility check flow
- ⏳ Voice assistant flow

### Manual Testing

- ✅ UI/UX testing
- ✅ Cross-browser testing
- ✅ Mobile responsiveness
- ⏳ Accessibility testing (WCAG 2.1)
- ⏳ Performance testing
- ⏳ Security testing

---

## 📦 Deployment Requirements

### Development Environment

- ✅ Local development server
- ✅ Hot module replacement
- ✅ Source maps
- ✅ Debug mode

### Staging Environment

- ⏳ Staging server
- ⏳ Test database
- ⏳ CI/CD pipeline
- ⏳ Automated testing

### Production Environment

- ⏳ Production server
- ⏳ Load balancer
- ⏳ CDN integration
- ⏳ Monitoring & logging
- ⏳ Backup & recovery
- ⏳ SSL certificate

### CI/CD Pipeline

- ⏳ GitHub Actions / GitLab CI
- ⏳ Automated builds
- ⏳ Automated tests
- ⏳ Automated deployment
- ⏳ Rollback capability

---

## 📱 Platform Requirements

### Operating Systems

**Development:**
- ✅ Windows 10/11
- ⏳ macOS 11+
- ⏳ Linux (Ubuntu 20.04+)

**Production:**
- ⏳ Linux (Ubuntu Server 22.04 LTS)
- ⏳ Docker containers

### Browsers

**Desktop:**
- Chrome 90+
- Edge 90+
- Firefox 88+
- Safari 14+

**Mobile:**
- Chrome Mobile 90+
- Safari iOS 14+
- Samsung Internet 14+

### Devices

- Desktop (1920x1080+)
- Laptop (1366x768+)
- Tablet (768x1024+)
- Mobile (375x667+)

---

## 🌍 Localization Requirements

### Language Support

- ✅ UI translations for 9 languages
- ⏳ Scheme data in all languages
- ⏳ Error messages in all languages
- ⏳ Help text in all languages
- ⏳ Email templates in all languages

### Regional Customization

- ⏳ Date/time formats
- ⏳ Currency formats
- ⏳ Number formats
- ⏳ Address formats
- ⏳ Phone number formats

### Content Management

- ⏳ Translation management system
- ⏳ Content versioning
- ⏳ Translator workflow
- ⏳ Quality assurance

---

## 📚 Documentation Requirements

### User Documentation

- ✅ Quick start guide
- ✅ How to start guide
- ✅ Common errors guide
- ⏳ User manual
- ⏳ Video tutorials
- ⏳ FAQ

### Developer Documentation

- ✅ README.md
- ✅ STATUS.md
- ✅ API documentation
- ✅ Setup instructions
- ⏳ Architecture diagram
- ⏳ Code comments
- ⏳ Contributing guide

### Deployment Documentation

- ✅ Deployment guide
- ✅ AWS setup guide
- ⏳ Server configuration
- ⏳ Backup procedures
- ⏳ Troubleshooting guide

---

## 🎯 Success Metrics

### User Metrics

- Daily active users
- Document uploads per day
- Eligibility checks per day
- Voice queries per day
- User retention rate

### Performance Metrics

- Page load time
- API response time
- OCR accuracy
- Voice recognition accuracy
- Error rate

### Business Metrics

- Schemes discovered
- Applications initiated
- User satisfaction score
- Support tickets
- Feature adoption rate

---

## 🚀 Future Enhancements

### Phase 2 (Q2 2026)

- ⏳ User authentication
- ⏳ Profile management
- ⏳ Application tracking
- ⏳ Notification system
- ⏳ Mobile app (React Native)

### Phase 3 (Q3 2026)

- ⏳ AI-powered recommendations
- ⏳ Chatbot integration
- ⏳ Video KYC
- ⏳ Digital signatures
- ⏳ Payment integration

### Phase 4 (Q4 2026)

- ⏳ Blockchain verification
- ⏳ Biometric authentication
- ⏳ Offline mode
- ⏳ WhatsApp integration
- ⏳ SMS notifications

---

## 📋 Compliance Requirements

### Legal

- ⏳ IT Act 2000 compliance
- ⏳ Aadhaar Act 2016 compliance
- ⏳ Digital Personal Data Protection Act 2023
- ⏳ Terms of service
- ⏳ Privacy policy

### Standards

- ⏳ WCAG 2.1 Level AA (accessibility)
- ⏳ ISO 27001 (information security)
- ⏳ OWASP Top 10 (security)
- ⏳ PCI DSS (if payment integration)

---

## 📞 Support Requirements

### User Support

- ⏳ Help center
- ⏳ Live chat
- ⏳ Email support
- ⏳ Phone support (toll-free)
- ⏳ Regional language support

### Technical Support

- ⏳ Bug reporting system
- ⏳ Feature requests
- ⏳ Status page
- ⏳ Incident management
- ⏳ SLA agreements

---

## ✅ Current Status Summary

**Completed (✅):**
- Frontend UI with modern design
- Backend API with core endpoints
- Document upload and OCR
- Eligibility checker
- Voice assistant (basic)
- Dashboard with statistics
- Multilingual UI (9 languages)
- Responsive design
- PWA ready

**In Progress (🔄):**
- AWS services integration
- Full multilingual content
- Error handling improvements

**Pending (⏳):**
- User authentication
- Database integration
- Cloud deployment
- Advanced AI features
- Mobile app
- Testing suite
- Production monitoring

---

**Document Version:** 1.0.0  
**Last Updated:** December 2026  
**Status:** Living Document (Updated as requirements evolve)

