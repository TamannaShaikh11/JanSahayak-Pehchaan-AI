# AWS Setup Guide for JanSahayak Pehchaan AI

## 🎯 Overview
This guide helps you configure AWS AI services for the multilingual document intelligence and voice assistant platform.

## 📋 Required AWS Services

### 1. Amazon S3 (Document Storage)
**Purpose**: Secure storage for uploaded documents

**Setup Steps**:
```bash
1. Go to AWS S3 Console
2. Create bucket: jansahayak-documents
3. Region: ap-south-1 (Mumbai)
4. Enable encryption: AES-256
5. Block public access: ON
6. Enable versioning: ON
```

**IAM Permissions**:
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "s3:PutObject",
        "s3:GetObject",
        "s3:DeleteObject"
      ],
      "Resource": "arn:aws:s3:::jansahayak-documents/*"
    }
  ]
}
```

### 2. AWS Textract (OCR)
**Purpose**: Extract text from Aadhaar, Ration Card, Income Certificate

**Setup Steps**:
```bash
1. Enable AWS Textract in ap-south-1
2. No additional setup required
3. Pay-per-use pricing
```

**IAM Permissions**:
```json
{
  "Effect": "Allow",
  "Action": [
    "textract:DetectDocumentText",
    "textract:AnalyzeDocument"
  ],
  "Resource": "*"
}
```

**Supported Languages**: English, Hindi, Tamil, Telugu

### 3. Amazon Translate
**Purpose**: Translate between 9 Indian languages

**Supported Languages**:
- English (en)
- Hindi (hi)
- Marathi (mr)
- Tamil (ta)
- Telugu (te)
- Bengali (bn)
- Gujarati (gu)
- Kannada (kn)
- Punjabi (pa)

**IAM Permissions**:
```json
{
  "Effect": "Allow",
  "Action": [
    "translate:TranslateText"
  ],
  "Resource": "*"
}
```

### 4. Amazon Transcribe (Speech-to-Text)
**Purpose**: Convert voice queries to text

**Supported Languages**:
- en-IN (English India)
- hi-IN (Hindi)
- ta-IN (Tamil)
- te-IN (Telugu)
- bn-IN (Bengali)
- gu-IN (Gujarati)
- kn-IN (Kannada)
- pa-IN (Punjabi)

**IAM Permissions**:
```json
{
  "Effect": "Allow",
  "Action": [
    "transcribe:StartTranscriptionJob",
    "transcribe:GetTranscriptionJob"
  ],
  "Resource": "*"
}
```

### 5. Amazon Polly (Text-to-Speech)
**Purpose**: Convert text responses to speech

**Available Voices**:
- **Hindi**: Aditi (Neural)
- **English (India)**: Raveena (Neural)
- **Tamil**: Kajal (Standard)
- **Telugu**: Kajal (Standard)
- **Bengali**: Kajal (Standard)

**IAM Permissions**:
```json
{
  "Effect": "Allow",
  "Action": [
    "polly:SynthesizeSpeech"
  ],
  "Resource": "*"
}
```

### 6. AWS Comprehend (NLP)
**Purpose**: Extract entities (name, income, category)

**IAM Permissions**:
```json
{
  "Effect": "Allow",
  "Action": [
    "comprehend:DetectEntities",
    "comprehend:DetectKeyPhrases"
  ],
  "Resource": "*"
}
```

### 7. AWS Bedrock (Optional - AI Responses)
**Purpose**: Generate intelligent responses using Claude/Llama

**Setup**:
```bash
1. Request access to Bedrock models
2. Enable in ap-south-1 (if available)
3. Select models: Claude v2, Llama 2
```

**IAM Permissions**:
```json
{
  "Effect": "Allow",
  "Action": [
    "bedrock:InvokeModel"
  ],
  "Resource": "*"
}
```

## 🔐 IAM User Setup

### Create IAM User
```bash
1. Go to IAM Console
2. Create user: jansahayak-ai-user
3. Access type: Programmatic access
4. Attach policies (see below)
5. Save Access Key ID and Secret Access Key
```

### Combined IAM Policy
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "s3:PutObject",
        "s3:GetObject",
        "s3:DeleteObject",
        "textract:DetectDocumentText",
        "textract:AnalyzeDocument",
        "translate:TranslateText",
        "transcribe:StartTranscriptionJob",
        "transcribe:GetTranscriptionJob",
        "polly:SynthesizeSpeech",
        "comprehend:DetectEntities",
        "comprehend:DetectKeyPhrases",
        "bedrock:InvokeModel"
      ],
      "Resource": "*"
    }
  ]
}
```

## ⚙️ Environment Configuration

### backend/.env
```bash
# AWS Configuration
AWS_REGION=ap-south-1
AWS_ACCESS_KEY_ID=your_access_key_here
AWS_SECRET_ACCESS_KEY=your_secret_key_here
S3_BUCKET_NAME=jansahayak-documents

# Tesseract (Local OCR fallback)
TESSERACT_PATH=C:\Program Files\Tesseract-OCR\tesseract.exe

# API Configuration
API_HOST=0.0.0.0
API_PORT=8000

# Database
DATABASE_URL=sqlite:///./jansahayak.db
```

## 💰 Cost Estimation (Monthly)

### For 1000 users/month:

**S3 Storage**:
- 1000 documents × 2MB = 2GB
- Cost: ~$0.05/month

**Textract**:
- 1000 documents × 1 page
- Cost: $1.50/month

**Translate**:
- 10,000 characters × 1000 users = 10M characters
- Cost: $150/month

**Transcribe**:
- 500 voice queries × 30 seconds = 250 minutes
- Cost: $6.25/month

**Polly**:
- 500 responses × 100 characters = 50K characters
- Cost: $2/month

**Comprehend**:
- 1000 documents × 1000 characters = 1M units
- Cost: $1/month

**Total Estimated Cost**: ~$160/month for 1000 active users

### Free Tier (First 12 months):
- Textract: 1,000 pages/month
- Translate: 2M characters/month
- Transcribe: 60 minutes/month
- Polly: 5M characters/month
- Comprehend: 50K units/month

## 🧪 Testing AWS Services

### Test S3 Upload
```python
python backend/test_aws.py --service s3
```

### Test Textract
```python
python backend/test_aws.py --service textract --file sample_aadhaar.jpg
```

### Test Translation
```python
python backend/test_aws.py --service translate --text "Hello" --lang hi
```

### Test Polly
```python
python backend/test_aws.py --service polly --text "नमस्ते" --lang hi-IN
```

## 🚀 Deployment Options

### Option 1: AWS Lambda + API Gateway
- Serverless architecture
- Auto-scaling
- Pay per request
- Best for variable traffic

### Option 2: AWS EC2
- Full control
- Consistent performance
- Fixed monthly cost
- Best for predictable traffic

### Option 3: AWS ECS/Fargate
- Container-based
- Easy scaling
- Managed infrastructure
- Best for microservices

## 📊 Monitoring

### CloudWatch Metrics
```bash
1. Enable CloudWatch for all services
2. Set up alarms for:
   - API errors
   - High latency
   - Cost thresholds
3. Create dashboard for monitoring
```

### Logging
```bash
1. Enable CloudWatch Logs
2. Log all API requests
3. Track translation usage
4. Monitor OCR accuracy
```

## 🔒 Security Best Practices

1. **Encryption**:
   - Enable S3 encryption at rest
   - Use HTTPS for all API calls
   - Encrypt sensitive data in transit

2. **Access Control**:
   - Use IAM roles instead of keys (when possible)
   - Implement least privilege principle
   - Rotate access keys regularly

3. **Data Privacy**:
   - Set S3 object expiration (30 days)
   - Don't log sensitive information
   - Comply with data protection laws

4. **API Security**:
   - Implement rate limiting
   - Use API keys for authentication
   - Enable CORS properly

## 🌐 Regional Considerations

**Primary Region**: ap-south-1 (Mumbai)
- Lowest latency for Indian users
- All required services available
- Data residency compliance

**Fallback Region**: ap-southeast-1 (Singapore)
- Use if Mumbai unavailable
- Slightly higher latency
- Full service availability

## 📝 Troubleshooting

### Common Issues:

**1. Textract not detecting Hindi text**
- Solution: Ensure document is clear and high-quality
- Use Tesseract as fallback

**2. Translation errors**
- Solution: Check language code format
- Verify text encoding (UTF-8)

**3. Polly voice not available**
- Solution: Use fallback voice (Aditi for Hindi)
- Check region availability

**4. High costs**
- Solution: Implement caching
- Use local OCR for simple documents
- Batch translation requests

## 🎓 Learning Resources

- [AWS Textract Documentation](https://docs.aws.amazon.com/textract/)
- [Amazon Translate Guide](https://docs.aws.amazon.com/translate/)
- [Amazon Polly Voices](https://docs.aws.amazon.com/polly/latest/dg/voicelist.html)
- [AWS Transcribe Languages](https://docs.aws.amazon.com/transcribe/latest/dg/supported-languages.html)

## ✅ Checklist

- [ ] Create AWS account
- [ ] Set up IAM user with permissions
- [ ] Create S3 bucket
- [ ] Enable Textract
- [ ] Test translation service
- [ ] Configure Transcribe
- [ ] Set up Polly voices
- [ ] Add credentials to .env
- [ ] Test all services
- [ ] Set up monitoring
- [ ] Configure cost alerts
- [ ] Deploy application

---

**Support**: For issues, check AWS documentation or contact AWS support.
