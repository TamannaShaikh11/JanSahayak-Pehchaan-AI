# JanSahayak Pehchaan AI - Complete Deployment Guide

## 🎯 System Overview

**JanSahayak Pehchaan AI** is a full-stack multilingual AI platform that helps Indian citizens discover government schemes using:
- **9 Indian Languages**: English, Hindi, Marathi, Tamil, Telugu, Bengali, Gujarati, Kannada, Punjabi
- **Document Intelligence**: OCR extraction from Aadhaar, Ration Card, Income Certificate
- **Voice Assistant**: Speech-to-text and text-to-speech in local languages
- **AWS AI Services**: Textract, Translate, Transcribe, Polly, Comprehend, Bedrock

## 📋 Prerequisites

### Required Software
- Python 3.8+ 
- Node.js 16+
- Tesseract OCR 5.0+
- AWS Account (with credits or free tier)

### Required AWS Services
- Amazon S3
- AWS Textract
- Amazon Translate
- AWS Transcribe
- Amazon Polly
- AWS Comprehend
- AWS Bedrock (optional)

## 🚀 Quick Start (Local Development)

### Step 1: Clone and Setup

```bash
# Navigate to project directory
cd JanSahayak-Pehchaan-AI

# Backend setup
cd backend
python -m venv venv
venv\Scripts\activate  # Windows
pip install -r requirements.txt

# Frontend setup
cd ../frontend
npm install
```

### Step 2: Configure Environment

Create `backend/.env`:
```bash
# AWS Configuration
AWS_REGION=ap-south-1
AWS_ACCESS_KEY_ID=your_key_here
AWS_SECRET_ACCESS_KEY=your_secret_here
S3_BUCKET_NAME=jansahayak-documents

# Tesseract
TESSERACT_PATH=C:\Program Files\Tesseract-OCR\tesseract.exe

# API
API_HOST=0.0.0.0
API_PORT=8000
```

### Step 3: Start Services

**Terminal 1 - Backend**:
```bash
cd backend
venv\Scripts\activate
python -m uvicorn main:app --reload
```

**Terminal 2 - Frontend**:
```bash
cd frontend
npm run dev
```

**Access**:
- Frontend: http://localhost:5173
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

## 🌐 Production Deployment

### Option 1: AWS EC2 Deployment

#### 1. Launch EC2 Instance
```bash
Instance Type: t3.medium (2 vCPU, 4GB RAM)
AMI: Ubuntu 22.04 LTS
Storage: 30GB SSD
Security Group: Allow ports 80, 443, 8000, 5173
```

#### 2. Install Dependencies
```bash
# Connect to EC2
ssh -i your-key.pem ubuntu@your-ec2-ip

# Update system
sudo apt update && sudo apt upgrade -y

# Install Python
sudo apt install python3.10 python3-pip python3-venv -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install Tesseract
sudo apt install tesseract-ocr tesseract-ocr-hin tesseract-ocr-tam -y

# Install Nginx
sudo apt install nginx -y
```

#### 3. Deploy Application
```bash
# Clone repository
git clone https://github.com/your-repo/jansahayak-ai.git
cd jansahayak-ai

# Setup backend
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# Setup frontend
cd ../frontend
npm install
npm run build

# Configure Nginx
sudo nano /etc/nginx/sites-available/jansahayak
```

**Nginx Configuration**:
```nginx
server {
    listen 80;
    server_name your-domain.com;

    # Frontend
    location / {
        root /home/ubuntu/jansahayak-ai/frontend/dist;
        try_files $uri $uri/ /index.html;
    }

    # Backend API
    location /api {
        proxy_pass http://localhost:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

#### 4. Setup Systemd Services

**Backend Service** (`/etc/systemd/system/jansahayak-backend.service`):
```ini
[Unit]
Description=JanSahayak Backend API
After=network.target

[Service]
User=ubuntu
WorkingDirectory=/home/ubuntu/jansahayak-ai/backend
Environment="PATH=/home/ubuntu/jansahayak-ai/backend/venv/bin"
ExecStart=/home/ubuntu/jansahayak-ai/backend/venv/bin/uvicorn main:app --host 0.0.0.0 --port 8000
Restart=always

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl enable jansahayak-backend
sudo systemctl start jansahayak-backend
sudo systemctl status jansahayak-backend
```

### Option 2: AWS Lambda + API Gateway

#### 1. Package Backend
```bash
cd backend
pip install -r requirements.txt -t package/
cp *.py package/
cd package
zip -r ../lambda-function.zip .
```

#### 2. Create Lambda Function
```bash
1. Go to AWS Lambda Console
2. Create function: jansahayak-api
3. Runtime: Python 3.10
4. Upload lambda-function.zip
5. Set environment variables from .env
6. Increase timeout to 30 seconds
7. Increase memory to 1024 MB
```

#### 3. Setup API Gateway
```bash
1. Create REST API
2. Create resources for each endpoint
3. Enable CORS
4. Deploy to stage: prod
5. Note API URL
```

#### 4. Deploy Frontend to S3 + CloudFront
```bash
# Build frontend
cd frontend
npm run build

# Upload to S3
aws s3 sync dist/ s3://your-frontend-bucket/ --delete

# Create CloudFront distribution
# Point to S3 bucket
# Enable HTTPS
# Set custom domain
```

### Option 3: Docker Deployment

#### 1. Create Dockerfiles

**backend/Dockerfile**:
```dockerfile
FROM python:3.10-slim

WORKDIR /app

# Install Tesseract
RUN apt-get update && apt-get install -y \
    tesseract-ocr \
    tesseract-ocr-hin \
    tesseract-ocr-tam \
    && rm -rf /var/lib/apt/lists/*

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

**frontend/Dockerfile**:
```dockerfile
FROM node:18-alpine as build

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

#### 2. Docker Compose

**docker-compose.yml**:
```yaml
version: '3.8'

services:
  backend:
    build: ./backend
    ports:
      - "8000:8000"
    environment:
      - AWS_REGION=${AWS_REGION}
      - AWS_ACCESS_KEY_ID=${AWS_ACCESS_KEY_ID}
      - AWS_SECRET_ACCESS_KEY=${AWS_SECRET_ACCESS_KEY}
    volumes:
      - ./backend/uploads:/app/uploads

  frontend:
    build: ./frontend
    ports:
      - "80:80"
    depends_on:
      - backend
```

```bash
# Deploy
docker-compose up -d

# View logs
docker-compose logs -f

# Stop
docker-compose down
```

## 🔐 Security Configuration

### 1. SSL/TLS Setup (Let's Encrypt)
```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d your-domain.com
sudo certbot renew --dry-run
```

### 2. Firewall Configuration
```bash
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
```

### 3. Environment Security
```bash
# Never commit .env files
# Use AWS Secrets Manager for production
# Rotate AWS keys regularly
# Enable MFA on AWS account
```

## 📊 Monitoring & Logging

### 1. Application Monitoring
```bash
# Install PM2 for process management
npm install -g pm2

# Start with PM2
pm2 start backend/main.py --name jansahayak-api --interpreter python3
pm2 startup
pm2 save
```

### 2. AWS CloudWatch
```bash
# Enable CloudWatch Logs
# Set up alarms for:
- API errors (> 10/minute)
- High latency (> 2 seconds)
- Cost threshold (> $200/month)
```

### 3. Log Aggregation
```bash
# Install ELK Stack or use CloudWatch Logs
# Track:
- API requests
- Translation usage
- OCR accuracy
- Voice queries
```

## 🧪 Testing

### Backend Tests
```bash
cd backend
pytest tests/
```

### Frontend Tests
```bash
cd frontend
npm test
```

### Load Testing
```bash
# Install Apache Bench
sudo apt install apache2-utils

# Test API
ab -n 1000 -c 10 http://localhost:8000/
```

## 📈 Performance Optimization

### 1. Caching
```python
# Add Redis for caching translations
pip install redis
# Cache frequently translated text
# Cache scheme data
```

### 2. CDN
```bash
# Use CloudFront for static assets
# Enable gzip compression
# Optimize images
```

### 3. Database
```bash
# Use PostgreSQL for production
# Add indexes on frequently queried fields
# Implement connection pooling
```

## 🌍 Localization

### Add New Language
1. Update `LANGUAGE_CODES` in `aws_services.py`
2. Add translations in `translation_service.py`
3. Update frontend language selector
4. Test all features in new language

## 🔄 CI/CD Pipeline

### GitHub Actions Workflow

**.github/workflows/deploy.yml**:
```yaml
name: Deploy JanSahayak AI

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Deploy to EC2
        uses: appleboy/ssh-action@master
        with:
          host: ${{ secrets.EC2_HOST }}
          username: ubuntu
          key: ${{ secrets.EC2_KEY }}
          script: |
            cd /home/ubuntu/jansahayak-ai
            git pull
            cd backend && source venv/bin/activate && pip install -r requirements.txt
            cd ../frontend && npm install && npm run build
            sudo systemctl restart jansahayak-backend
            sudo systemctl reload nginx
```

## 📱 Mobile App (Future)

### React Native Setup
```bash
npx react-native init JanSahayakMobile
# Reuse frontend components
# Add offline support
# Implement push notifications
```

## 🆘 Troubleshooting

### Common Issues

**1. AWS Services Not Working**
```bash
# Check credentials
aws sts get-caller-identity

# Verify region
echo $AWS_REGION

# Test service
python backend/test_aws.py
```

**2. Tesseract Not Found**
```bash
# Windows
set TESSDATA_PREFIX=C:\Program Files\Tesseract-OCR\tessdata

# Linux
export TESSDATA_PREFIX=/usr/share/tesseract-ocr/4.00/tessdata
```

**3. Translation Errors**
```bash
# Check language codes
# Verify text encoding (UTF-8)
# Test with simple text first
```

## 📞 Support

- **Documentation**: See README.md
- **AWS Issues**: Check AWS-SETUP-GUIDE.md
- **GitHub Issues**: Create issue with logs
- **Email**: support@jansahayak.ai

## ✅ Production Checklist

- [ ] AWS services configured
- [ ] Environment variables set
- [ ] SSL certificate installed
- [ ] Firewall configured
- [ ] Monitoring enabled
- [ ] Backups configured
- [ ] Load testing completed
- [ ] Security audit done
- [ ] Documentation updated
- [ ] Team trained

---

**Version**: 1.0.0  
**Last Updated**: February 2026  
**Maintained By**: JanSahayak AI Team
