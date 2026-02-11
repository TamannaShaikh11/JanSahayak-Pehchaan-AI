# JanSahayak Pehchaan AI - Design Document

## 📐 System Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         User Interface                          │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐       │
│  │Dashboard │  │ Upload   │  │Eligibility│  │  Voice   │       │
│  │          │  │Documents │  │ Checker  │  │Assistant │       │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘       │
│                    React + Vite + Tailwind CSS                  │
└─────────────────────────────────────────────────────────────────┘
                              ↕ HTTP/REST
┌─────────────────────────────────────────────────────────────────┐
│                      Backend API Layer                          │
│                     FastAPI + Python                            │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐       │
│  │ Schemes  │  │Document  │  │Eligibility│  │  Voice   │       │
│  │   API    │  │   API    │  │   API    │  │   API    │       │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘       │
└─────────────────────────────────────────────────────────────────┘
                              ↕
┌─────────────────────────────────────────────────────────────────┐
│                      Services Layer                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐       │
│  │Tesseract │  │Translation│  │  Speech  │  │   NLP    │       │
│  │   OCR    │  │  Service │  │  Service │  │ Service  │       │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘       │
└─────────────────────────────────────────────────────────────────┘
                              ↕
┌─────────────────────────────────────────────────────────────────┐
│                      Data Layer                                 │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐       │
│  │In-Memory │  │  File    │  │  Cache   │  │Database  │       │
│  │  Store   │  │ Storage  │  │          │  │ (Future) │       │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘       │
└─────────────────────────────────────────────────────────────────┘
                              ↕
┌─────────────────────────────────────────────────────────────────┐
│                      AWS Services (Future)                      │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐       │
│  │    S3    │  │ Textract │  │Translate │  │Transcribe│       │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘       │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐       │
│  │  Polly   │  │Comprehend│  │ Bedrock  │  │  Lambda  │       │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘       │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🎨 Frontend Design

### Component Architecture

```
App.jsx (Root Component)
├── Header
│   ├── Logo
│   ├── Title
│   └── LanguageSelector
├── Navigation
│   ├── Dashboard Tab
│   ├── Upload Tab
│   ├── Eligibility Tab
│   └── Voice Tab
├── Content Area
│   ├── Dashboard Component
│   ├── DocumentUpload Component
│   ├── EligibilityChecker Component
│   └── VoiceAssistant Component
└── Footer
    ├── About Section
    ├── Features Section
    └── Powered By Section
```


### Component Details

#### 1. Dashboard Component

**Purpose:** Display overview statistics, recent profiles, and available schemes

**Structure:**
```jsx
Dashboard
├── Welcome Banner (gradient background)
├── Stats Cards Grid (4 cards)
│   ├── Total Schemes Card
│   ├── Citizen Profiles Card
│   ├── Documents Processed Card
│   └── Eligibility Checks Card
├── Recent Profiles Section
│   └── Profile Cards (grid layout)
└── Available Schemes Section
    └── Scheme Cards (grid layout)
```

**Key Features:**
- Animated stat cards with hover effects
- Profile cards with avatar initials
- Scheme cards with gradient overlays
- Responsive grid layout
- Loading skeleton states
- Error handling with retry

**State Management:**
```javascript
{
  schemes: [],
  profiles: [],
  loading: true,
  error: null,
  stats: {
    totalSchemes: 0,
    documentsProcessed: 0,
    eligibilityChecks: 0,
    citizenProfiles: 0
  }
}
```

---

#### 2. DocumentUpload Component

**Purpose:** Upload and process identity documents with OCR

**Structure:**
```jsx
DocumentUpload
├── Header Banner
├── Supported Documents Info Card
├── Upload Area (drag-and-drop)
├── Selected Files List
│   └── File Cards (with remove button)
├── Upload Button (animated)
└── Success Screen
    ├── Profile Details Grid
    ├── Documents Processed List
    └── Check Eligibility Button
```

**Key Features:**
- Drag-and-drop file upload
- Multi-file selection
- File preview with size
- Progress indicator
- Success animation
- Profile data display
- Auto-save to localStorage

**State Management:**
```javascript
{
  files: [],
  uploading: false,
  result: null,
  profile: null
}
```

**Upload Flow:**
```
1. User selects files
2. Files displayed in preview
3. User clicks upload
4. Files sent to backend
5. Backend processes with OCR
6. Profile created
7. Success screen shown
8. Profile saved to localStorage
```

---

#### 3. EligibilityChecker Component

**Purpose:** Check eligibility for government schemes

**Structure:**
```jsx
EligibilityChecker
├── Header Banner
├── Profile Loaded Alert (if applicable)
├── Form Section
│   ├── Step 1: Personal Information
│   │   ├── Name Input
│   │   ├── Age Input
│   │   └── Occupation Input
│   └── Step 2: Financial Information
│       ├── Income Input
│       ├── Land Size Input
│       └── House Ownership Checkbox
├── Submit Button (animated)
└── Results Section
    └── Eligible Schemes Cards
```

**Key Features:**
- Step-by-step form
- Auto-fill from uploaded documents
- Real-time validation
- Animated inputs with icons
- Result cards with apply buttons
- Empty state handling

**State Management:**
```javascript
{
  formData: {
    name: '',
    age: '',
    income: '',
    occupation: '',
    has_house: false,
    land_size: ''
  },
  results: null,
  checking: false,
  currentStep: 1
}
```

**Eligibility Logic:**
```javascript
function checkEligibility(userData, scheme) {
  if (userData.income > scheme.criteria.income) return false;
  if (userData.age < scheme.criteria.age_min) return false;
  if (scheme.criteria.has_house === false && userData.has_house) return false;
  // ... more criteria checks
  return true;
}
```

---

#### 4. VoiceAssistant Component

**Purpose:** Voice-based interaction for scheme queries

**Structure:**
```jsx
VoiceAssistant
├── Header Banner
├── Microphone Button (large, animated)
├── Status Text
├── Conversation History
│   └── Message Bubbles (user/assistant)
├── Quick Commands Section
└── Feature Cards Grid
```

**Key Features:**
- Large animated microphone (140x140px)
- Pulsing rings when listening
- Conversation history with chat bubbles
- Quick command suggestions
- Play audio button for responses
- Clear history button

**State Management:**
```javascript
{
  isListening: false,
  transcript: '',
  response: '',
  conversationHistory: []
}
```

**Voice Flow:**
```
1. User clicks microphone
2. Browser requests mic permission
3. Speech recognition starts
4. User speaks
5. Speech converted to text
6. Text processed for intent
7. Response generated
8. Response displayed
9. Text-to-speech plays response
10. Added to conversation history
```

---

### Design System

#### Color Palette

**Primary Colors:**
```css
--indigo-600: #6366f1;
--purple-600: #764ba2;
--pink-600: #ec4899;
```

**Secondary Colors:**
```css
--blue-500: #3b82f6;
--green-500: #10b981;
--yellow-500: #f59e0b;
--orange-500: #f97316;
--red-500: #ef4444;
```

**Neutral Colors:**
```css
--gray-50: #f9fafb;
--gray-100: #f3f4f6;
--gray-200: #e5e7eb;
--gray-600: #4b5563;
--gray-800: #1f2937;
```

**Gradients:**
```css
/* Primary Gradient */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Success Gradient */
background: linear-gradient(135deg, #10b981 0%, #059669 100%);

/* Error Gradient */
background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
```

---

#### Typography

**Font Stack:**
```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 
             'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 
             'Droid Sans', 'Helvetica Neue', sans-serif;
```

**Font Sizes:**
```css
--text-xs: 0.75rem;    /* 12px */
--text-sm: 0.875rem;   /* 14px */
--text-base: 1rem;     /* 16px */
--text-lg: 1.125rem;   /* 18px */
--text-xl: 1.25rem;    /* 20px */
--text-2xl: 1.5rem;    /* 24px */
--text-3xl: 1.875rem;  /* 30px */
--text-4xl: 2.25rem;   /* 36px */
```

**Font Weights:**
```css
--font-normal: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;
--font-extrabold: 800;
```

---

#### Spacing System

**Tailwind Spacing Scale:**
```css
0: 0px
1: 0.25rem  (4px)
2: 0.5rem   (8px)
3: 0.75rem  (12px)
4: 1rem     (16px)
6: 1.5rem   (24px)
8: 2rem     (32px)
12: 3rem    (48px)
16: 4rem    (64px)
```

---

#### Border Radius

```css
--rounded-lg: 0.5rem;   /* 8px */
--rounded-xl: 0.75rem;  /* 12px */
--rounded-2xl: 1rem;    /* 16px */
--rounded-full: 9999px;
```

---

#### Shadows

```css
/* Small Shadow */
box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);

/* Medium Shadow */
box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);

/* Large Shadow */
box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1);

/* Extra Large Shadow */
box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1);
```

---

#### Animations

**Fade In:**
```css
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

**Blob Animation:**
```css
@keyframes blob {
  0% { transform: translate(0px, 0px) scale(1); }
  33% { transform: translate(30px, -50px) scale(1.1); }
  66% { transform: translate(-20px, 20px) scale(0.9); }
  100% { transform: translate(0px, 0px) scale(1); }
}
```

**Spin:**
```css
@keyframes spin {
  to { transform: rotate(360deg); }
}
```

**Pulse:**
```css
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
```

---

### Responsive Design

**Breakpoints:**
```css
/* Mobile First Approach */
sm: 640px   /* Small devices (landscape phones) */
md: 768px   /* Medium devices (tablets) */
lg: 1024px  /* Large devices (desktops) */
xl: 1280px  /* Extra large devices (large desktops) */
2xl: 1536px /* 2X large devices (larger desktops) */
```

**Grid Layouts:**
```css
/* Mobile: 1 column */
grid-cols-1

/* Tablet: 2 columns */
md:grid-cols-2

/* Desktop: 4 columns */
lg:grid-cols-4
```

---

## 🔧 Backend Design

### API Architecture

**RESTful API Design:**
```
Base URL: http://localhost:8000
API Version: v1 (implicit)
```

**Endpoint Structure:**
```
GET    /                          - Health check
GET    /schemes                   - List all schemes
POST   /check-eligibility         - Check eligibility
POST   /upload-document           - Upload single document
POST   /create-citizen-profile    - Create profile from documents
GET    /citizen-profile/{id}      - Get profile by ID
GET    /all-profiles              - Get all profiles
POST   /translate                 - Translate text (future)
POST   /voice-command             - Process voice (future)
```

---

### Data Models

#### Scheme Model
```python
class Scheme(BaseModel):
    id: int
    name: str
    name_hi: str
    name_mr: Optional[str]
    name_ta: Optional[str]
    # ... other languages
    criteria: Dict[str, Any]
    benefits: str
    application_process: Optional[List[str]]
    required_documents: Optional[List[str]]
    official_website: Optional[str]
```

#### Citizen Profile Model
```python
class CitizenProfile(BaseModel):
    id: str
    name: Optional[str]
    aadhaar_number: Optional[str]
    age: Optional[int]
    gender: Optional[str]
    address: Optional[str]
    income: Optional[float]
    category: Optional[str]
    ration_card_type: Optional[str]
    documents: List[Dict[str, Any]]
    created_at: datetime
```

#### Eligibility Request Model
```python
class EligibilityRequest(BaseModel):
    name: str
    age: int
    income: float
    occupation: Optional[str]
    has_house: bool
    land_size: Optional[float]
```

#### Document Upload Response
```python
class DocumentUploadResponse(BaseModel):
    filename: str
    document_type: str
    extracted_text: str
    extracted_data: Dict[str, Any]
    confidence: float
```

---

### Service Layer

#### OCR Service
```python
class OCRService:
    def __init__(self):
        self.tesseract_cmd = self._find_tesseract()
    
    def extract_text(self, image: Image) -> str:
        """Extract text from image using Tesseract"""
        pass
    
    def identify_document_type(self, text: str) -> str:
        """Identify document type from text"""
        pass
    
    def extract_aadhaar_data(self, text: str) -> Dict:
        """Extract Aadhaar card data"""
        pass
    
    def extract_ration_card_data(self, text: str) -> Dict:
        """Extract ration card data"""
        pass
    
    def extract_income_certificate_data(self, text: str) -> Dict:
        """Extract income certificate data"""
        pass
```

#### Translation Service
```python
class TranslationService:
    def __init__(self):
        self.translations = self._load_translations()
    
    def translate_ui(self, key: str, lang: str) -> str:
        """Translate UI text"""
        pass
    
    def translate_text(self, text: str, target_lang: str) -> str:
        """Translate arbitrary text"""
        pass
    
    def detect_language(self, text: str) -> str:
        """Detect language of text"""
        pass
```

#### Eligibility Service
```python
class EligibilityService:
    def __init__(self, schemes: List[Scheme]):
        self.schemes = schemes
    
    def check_eligibility(self, user_data: Dict) -> List[Scheme]:
        """Check which schemes user is eligible for"""
        pass
    
    def match_criteria(self, user_data: Dict, scheme: Scheme) -> bool:
        """Check if user matches scheme criteria"""
        pass
    
    def calculate_score(self, user_data: Dict, scheme: Scheme) -> float:
        """Calculate eligibility score"""
        pass
```

---

### Database Design (Future)

#### Tables

**users**
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY,
    email VARCHAR(255) UNIQUE,
    password_hash VARCHAR(255),
    name VARCHAR(255),
    phone VARCHAR(20),
    preferred_language VARCHAR(10),
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);
```

**citizen_profiles**
```sql
CREATE TABLE citizen_profiles (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES users(id),
    name VARCHAR(255),
    aadhaar_number VARCHAR(12),
    age INTEGER,
    gender VARCHAR(20),
    address TEXT,
    income DECIMAL(12, 2),
    category VARCHAR(50),
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);
```

**documents**
```sql
CREATE TABLE documents (
    id UUID PRIMARY KEY,
    profile_id UUID REFERENCES citizen_profiles(id),
    filename VARCHAR(255),
    document_type VARCHAR(50),
    file_path VARCHAR(500),
    extracted_text TEXT,
    extracted_data JSONB,
    uploaded_at TIMESTAMP
);
```

**schemes**
```sql
CREATE TABLE schemes (
    id INTEGER PRIMARY KEY,
    name VARCHAR(255),
    name_translations JSONB,
    criteria JSONB,
    benefits TEXT,
    application_process JSONB,
    required_documents JSONB,
    official_website VARCHAR(500),
    active BOOLEAN DEFAULT true,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);
```

**eligibility_checks**
```sql
CREATE TABLE eligibility_checks (
    id UUID PRIMARY KEY,
    profile_id UUID REFERENCES citizen_profiles(id),
    input_data JSONB,
    eligible_schemes JSONB,
    checked_at TIMESTAMP
);
```

---

## 🔄 Data Flow

### Document Upload Flow

```
1. User selects files in browser
   ↓
2. Files sent to POST /create-citizen-profile
   ↓
3. Backend receives files
   ↓
4. Files saved to uploads/ directory
   ↓
5. For each file:
   a. Open image with Pillow
   b. Extract text with Tesseract OCR
   c. Identify document type
   d. Extract structured data using regex
   ↓
6. Merge data from all documents
   ↓
7. Create citizen profile
   ↓
8. Store in memory (or database)
   ↓
9. Return profile to frontend
   ↓
10. Frontend displays success screen
    ↓
11. Profile saved to localStorage
```

---

### Eligibility Check Flow

```
1. User fills form or auto-fills from profile
   ↓
2. Form data sent to POST /check-eligibility
   ↓
3. Backend receives user data
   ↓
4. For each scheme in database:
   a. Check income criteria
   b. Check age criteria
   c. Check property criteria
   d. Check category criteria
   e. Calculate match score
   ↓
5. Filter eligible schemes
   ↓
6. Sort by relevance
   ↓
7. Return eligible schemes
   ↓
8. Frontend displays results
```

---

### Voice Interaction Flow

```
1. User clicks microphone button
   ↓
2. Browser requests microphone permission
   ↓
3. Web Speech API starts listening
   ↓
4. User speaks query
   ↓
5. Speech converted to text
   ↓
6. Text sent to backend (future)
   ↓
7. Backend processes with NLP
   ↓
8. Intent identified
   ↓
9. Response generated
   ↓
10. Response sent to frontend
    ↓
11. Text-to-speech plays response
    ↓
12. Conversation added to history
```

---

## 🔐 Security Design

### Authentication Flow (Future)

```
1. User registers/logs in
   ↓
2. Backend validates credentials
   ↓
3. JWT token generated
   ↓
4. Token sent to frontend
   ↓
5. Token stored in httpOnly cookie
   ↓
6. Token included in API requests
   ↓
7. Backend validates token
   ↓
8. Request processed if valid
```

### File Upload Security

```
1. Validate file type (images, PDF only)
2. Validate file size (max 10MB)
3. Sanitize filename
4. Generate unique filename
5. Scan for malware (future)
6. Store in secure directory
7. Set proper permissions
8. Delete after processing (optional)
```

---

## 📊 Performance Optimization

### Frontend Optimization

**Code Splitting:**
```javascript
// Lazy load components
const Dashboard = lazy(() => import('./components/Dashboard'));
const DocumentUpload = lazy(() => import('./components/DocumentUpload'));
```

**Image Optimization:**
- Use WebP format
- Lazy load images
- Responsive images
- Compress images

**Bundle Optimization:**
- Tree shaking
- Minification
- Gzip compression
- CDN delivery

---

### Backend Optimization

**Caching:**
```python
# Cache schemes data
@lru_cache(maxsize=128)
def get_schemes():
    return SCHEMES

# Cache translations
@lru_cache(maxsize=1000)
def get_translation(key: str, lang: str):
    return translations[lang][key]
```

**Database Optimization:**
- Indexing on frequently queried fields
- Connection pooling
- Query optimization
- Caching layer (Redis)

---

## 🧪 Testing Strategy

### Frontend Testing

**Unit Tests:**
```javascript
// Component tests
describe('Dashboard', () => {
  it('renders stats cards', () => {
    render(<Dashboard language="en" />);
    expect(screen.getByText('Total Schemes')).toBeInTheDocument();
  });
});
```

**Integration Tests:**
```javascript
// API integration tests
describe('Document Upload', () => {
  it('uploads and processes document', async () => {
    const file = new File(['content'], 'aadhaar.jpg');
    await uploadDocument(file);
    expect(mockApi).toHaveBeenCalledWith('/create-citizen-profile');
  });
});
```

---

### Backend Testing

**Unit Tests:**
```python
def test_extract_aadhaar_number():
    text = "1234 5678 9012"
    result = extract_aadhaar_number(text)
    assert result == "123456789012"

def test_check_eligibility():
    user_data = {"income": 200000, "age": 25}
    eligible = check_eligibility(user_data, pmay_scheme)
    assert eligible == True
```

**API Tests:**
```python
def test_schemes_endpoint():
    response = client.get("/schemes")
    assert response.status_code == 200
    assert "schemes" in response.json()
```

---

## 📱 Mobile Design Considerations

### Touch Targets
- Minimum size: 44x44px
- Spacing between targets: 8px
- Large buttons for primary actions

### Mobile Navigation
- Bottom navigation bar (future)
- Swipe gestures
- Pull to refresh
- Hamburger menu

### Mobile Performance
- Reduce bundle size
- Optimize images
- Lazy load content
- Service worker caching

---

## 🌍 Internationalization (i18n)

### Translation Structure

```javascript
const translations = {
  en: {
    'dashboard.title': 'Dashboard',
    'dashboard.welcome': 'Welcome to Your Dashboard',
    // ...
  },
  hi: {
    'dashboard.title': 'डैशबोर्ड',
    'dashboard.welcome': 'आपके डैशबोर्ड में आपका स्वागत है',
    // ...
  }
};
```

### Language Detection
1. User selection (primary)
2. Browser language
3. IP-based location
4. Default to English

---

## 🚀 Deployment Architecture

### Development
```
Local Machine
├── Frontend (Vite Dev Server)
│   └── http://localhost:5173
└── Backend (Uvicorn)
    └── http://localhost:8000
```

### Production (Future)
```
Cloud Infrastructure
├── Frontend (Vercel/Netlify)
│   ├── CDN Distribution
│   └── https://jansahayak.app
├── Backend (AWS EC2/Lambda)
│   ├── Load Balancer
│   ├── Auto Scaling
│   └── https://api.jansahayak.app
└── Database (AWS RDS)
    └── PostgreSQL
```

---

**Document Version:** 1.0.0  
**Last Updated:** December 2024  
**Status:** Living Document
