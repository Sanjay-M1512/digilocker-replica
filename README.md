# 📱 DigiLocker Replica – Mobile App + Backend

A fully functional DigiLocker-style digital document wallet built using:

- **Expo React Native (TypeScript)**
- **Flask Backend (Python)**
- **Firebase Firestore**
- **Twilio Verify API (OTP Login)**
- **Pinata IPFS (Document Storage)**

Users can register/login using OTP, upload & fetch certificates, and download files securely—similar to DigiLocker.

---

## 🚀 Features

### 👤 User Authentication
- Mobile number login  
- OTP verification (Twilio Verify API)  
- No username/password needed  

### 📄 Certificate Storage
- Add Aadhaar, PAN, Degree, and other certificates  
- Upload documents to **Pinata IPFS**  
- View or download certificates  

### 📱 Mobile App Features
- Beautiful blue theme  
- Expo Router navigation  
- Bottom tab bar:
  - Home
  - Search
  - Issued Documents
  - Profile

### ☁ Backend Features
- Flask REST API  
- Firestore database  
- Twilio OTP verification  
- Render hosting ready  

---

## 🖥️ Tech Stack

### **Frontend (Mobile App)**
- Expo React Native  
- TypeScript  
- Expo Router  
- AsyncStorage  
- Axios  

### **Backend**
- Python Flask  
- Firebase Admin SDK  
- Twilio Verify API  
- Flask-CORS  

### **Others**
- IPFS via Pinata  
- Render for backend hosting  

---

## 📁 Frontend Project Structure

```
app/
 ├── (tabs)/
 │    ├── index.tsx
 │    ├── HomeScreen.tsx
 │    ├── SearchScreen.tsx
 │    ├── IssuedScreen.tsx
 │    └── MenuScreen.tsx
 ├── components/
 │    └── BlueHeader.tsx
 ├── RegisterScreen.tsx
 ├── RegisterOTP.tsx
 ├── LoginScreen.tsx
 ├── LoginOTP.tsx
 ├── api.ts
 ├── theme.ts
 ├── _layout.tsx
```

---

# 🔧 Backend API Endpoints

### **Register User (Send OTP)**  
```
POST /register
{
  "name": "Sanjay",
  "phone": "+91XXXXXXXXXX"
}
```

### **Verify Registration OTP**  
```
POST /register/verify-otp
{
  "phone": "+91XXXXXXXXXX",
  "otp": "123456"
}
```

### **Login (Send OTP)**  
```
POST /login
{
  "phone": "+91XXXXXXXXXX"
}
```

### **Verify Login OTP**  
```
POST /login/verify-otp
{
  "phone": "+91XXXXXXXXXX",
  "otp": "xxxxxx"
}
```

### **Add Certificate**
```
POST /certificate/add
Headers: { "X-User-Phone": "+91XXXXXXXXXX" }

Body:
{
  "certificate_type": "ID Card",
  "certificate_name": "Aadhaar",
  "holder_name": "Sanjay",
  "identifier_number": "XXXX-XXXX-XXXX",
  "ipfs_url": "https://gateway.pinata.cloud/ipfs/..."
}
```

### **Get Certificates**
```
GET /certificate/get/<mobile>
```

---

## 🛠 Backend – Run Locally

```
pip install -r requirements.txt
python app.py
```

---

## 📱 Frontend – Run Locally

```
npm install
npx expo start
```

or

```
yarn install
expo start
```

---

## 📦 Generate APK (Android)

Install EAS CLI:

```
npm install -g eas-cli
```

Configure EAS:

```
eas build:configure
```

Build APK:

```
eas build -p android --profile preview
```

---

## 🔐 Environment Variables

```
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_VERIFY_SID=
```

_Do not commit these to GitHub._

---

## 🤖 .gitignore (Recommended)

```
node_modules/
.expo/
.expo-shared/
dist/
web-build/
build/
.cache/
android/
ios/
AppData/
appdata/
APPDATA/
.env
serviceAccountKey.json
google-services.json
GoogleService-Info.plist
```

---

## 👨‍💻 Developer

**Sanjay M**  
📍 India  
🚀 Full Stack Mobile + AI Developer  

---

## ⭐ Git Commands

```
git init
git add .
git commit -m "Initial DigiLocker Replica"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```
