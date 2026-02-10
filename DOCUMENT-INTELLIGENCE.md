# Document Intelligence Features

## 🎯 Overview

The JanSahayak Pehchaan AI now includes advanced document intelligence capabilities that automatically extract and structure citizen data from government documents.

## 📄 Supported Documents

### 1. Aadhaar Card
**Extracted Information:**
- Aadhaar Number (12 digits)
- Full Name
- Date of Birth & Age
- Gender (Male/Female)
- Address

**Recognition Patterns:**
- Identifies Aadhaar by 12-digit number pattern
- Extracts name from standard Aadhaar format
- Calculates age from DOB
- Detects gender keywords

### 2. Ration Card
**Extracted Information:**
- Ration Card Number
- Head of Family Name
- Category (BPL/APL/AAY)

**Recognition Patterns:**
- Identifies card number format
- Detects poverty line category
- Extracts family head information

### 3. Income Certificate
**Extracted Information:**
- Annual Income Amount
- Applicant Name
- Certificate Number
- Social Category (SC/ST/OBC/General)

**Recognition Patterns:**
- Extracts income in rupees
- Identifies certificate numbers
- Detects caste category mentions

## 🔄 Workflow

### Step 1: Upload Documents
```
User uploads multiple documents (Aadhaar, Ration Card, Income Certificate)
↓
System saves files securely in uploads/ directory
↓
OCR extracts text using Tesseract (English + Hindi)
```

### Step 2: Document Intelligence
```
System identifies document type automatically
↓
Applies specialized extraction patterns
↓
Extracts structured data using regex patterns
```

### Step 3: Profile Creation
```
Merges data from all documents
↓
Creates unified citizen profile
↓
Stores profile with document references
```

### Step 4: Display & Use
```
Shows extracted data on dashboard
↓
Auto-fills eligibility checker
↓
Enables one-click scheme checking
```

## 🔐 Security Features

### File Storage
- Files saved with timestamp prefix
- Stored in dedicated `uploads/` directory
- Unique filenames prevent conflicts

### Data Privacy
- In-memory storage (production should use encrypted database)
- Profile IDs generated with timestamps
- Secure file handling

## 🎨 UI Features

### Document Upload Page
- **Multi-file upload** - Upload all documents at once
- **File preview** - See selected files before upload
- **Remove files** - Delete files from selection
- **Progress indicator** - Shows processing status
- **Structured display** - Organized profile cards

### Dashboard
- **Profile statistics** - Count of citizen profiles
- **Recent profiles** - Latest 4 profiles displayed
- **Document count** - Total documents processed
- **Verification badges** - Visual indicators

### Eligibility Checker
- **Auto-fill** - Loads data from uploaded documents
- **Profile indicator** - Shows when data is pre-loaded
- **Clear profile** - Reset to manual entry
- **One-click check** - Instant eligibility verification

## 📊 Data Extraction Examples

### Aadhaar Card
```
Input: "Name: Rajesh Kumar
        DOB: 15/08/1990
        Male
        1234 5678 9012"

Output: {
  "name": "Rajesh Kumar",
  "aadhaar_number": "123456789012",
  "age": 35,
  "gender": "Male",
  "dob": "15-08-1990"
}
```

### Income Certificate
```
Input: "Annual Income: Rs. 2,50,000
        Name: Priya Sharma
        Category: OBC"

Output: {
  "name": "Priya Sharma",
  "income": 250000,
  "category": "OBC"
}
```

### Ration Card
```
Input: "Card No: DL01234567
        Head of Family: Amit Singh
        Category: BPL"

Output: {
  "ration_card_number": "DL01234567",
  "name": "Amit Singh",
  "category": "BPL"
}
```

## 🔧 API Endpoints

### POST /upload-document
Upload single document and extract information
```json
Response: {
  "success": true,
  "document_type": "aadhaar",
  "extracted_info": {...},
  "extracted_text": "..."
}
```

### POST /create-citizen-profile
Upload multiple documents and create unified profile
```json
Response: {
  "success": true,
  "profile_id": "profile_20260209...",
  "profile": {
    "name": "...",
    "aadhaar_number": "...",
    "age": 30,
    "income": 250000,
    ...
  }
}
```

### GET /citizen-profile/{profile_id}
Retrieve specific citizen profile

### GET /all-profiles
Get all citizen profiles with statistics

## 🚀 Usage Flow

1. **Upload Documents**
   - Go to "Upload Documents" tab
   - Select Aadhaar, Ration Card, Income Certificate
   - Click "Upload & Create Profile"

2. **View Extracted Data**
   - System shows structured profile
   - All extracted fields displayed in cards
   - Document list with verification status

3. **Check Eligibility**
   - Click "Check Eligibility for Schemes"
   - Data auto-fills in eligibility form
   - Submit to see matching schemes

4. **View on Dashboard**
   - Profile appears in "Recent Citizen Profiles"
   - Statistics updated automatically
   - Quick overview of all data

## 💡 Smart Features

### Automatic Document Type Detection
- Analyzes text patterns
- Identifies document without user input
- Applies correct extraction logic

### Data Merging
- Combines information from multiple documents
- Prioritizes Aadhaar for primary data
- Fills gaps from other documents

### Validation
- Checks data format (Aadhaar: 12 digits)
- Validates income amounts
- Ensures data consistency

### Bilingual Support
- OCR supports English + Hindi
- UI labels in both languages
- Scheme information translated

## 🎯 Benefits

1. **Time Saving** - No manual data entry
2. **Accuracy** - Reduces human errors
3. **Convenience** - Upload once, use everywhere
4. **Transparency** - See exactly what was extracted
5. **Integration** - Seamless flow to eligibility checking

## 🔮 Future Enhancements

- Database integration for persistent storage
- Document verification with government APIs
- Support for more document types
- Enhanced OCR accuracy with AI models
- Bulk upload for multiple citizens
- Export profiles to PDF/Excel
- Document expiry tracking
- Notification system

## 📝 Notes

- Tesseract OCR must be installed
- Works best with clear, high-quality images
- Supports both English and Hindi text
- Regex patterns can be customized
- In-memory storage resets on server restart (use database in production)
