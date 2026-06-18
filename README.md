# AetherDrive - Secure Cloud Object Storage System

AetherDrive is a secure, minimalist cloud object storage system built with Node.js/Express, React (Vite), MongoDB, and AWS S3. It allows users to securely upload, download, delete, and share files, featuring private storage paths isolated by user identity via Google OAuth.

---

## 🚀 Key Features

* **Google OAuth 2.0 & Session Management**: Secure user authentication handled through Passport.js, MongoDB sessions, and JWT.
* **AWS S3 Cloud Storage Integration**: Real-time file upload streaming directly to AWS S3 buckets.
* **Secure Downloads**: Downloads are served via secure S3 pre-signed URLs that expire after 1 hour.
* **Cryptographic File Sharing**: Generate shareable URLs for individual files, allowing authenticated or guest access to shared resources.
* **User isolation**: Automatic ownership assignment on database schemas ensure users only access their personal files.
* **Minimalist SaaS UI**: Responsive, high-contrast dark-mode interface styled with modern CSS resets and layouts.

---

## 🛠️ Technology Stack

* **Frontend**: React (Vite), Axios, HTML5, Vanilla CSS3 (custom CSS variables, layouts, and modals).
* **Backend**: Node.js, Express.js, Passport.js, JSON Web Tokens (JWT), AWS SDK (`@aws-sdk/client-s3`).
* **Database**: MongoDB Atlas (Mongoose ORM).
* **Storage**: Amazon S3 (Simple Storage Service).

---

## 📂 Project Structure

```text
cloud-storage-system/
├── backend/
│   ├── config/          # Passport & S3 Client configs
│   ├── controllers/     # File S3 controller logic
│   ├── middleware/      # JWT Authentication & Multer upload buffers
│   ├── models/          # Mongoose DB User and File schemas
│   ├── routes/          # Express authentication & file routes
│   ├── app.js           # Server entry point
│   └── .env.example     # Backend environmental blueprint
│
├── frontend/
│   ├── src/
│   │   ├── pages/       # Login and Dashboard pages
│   │   ├── services/    # Axios interceptor configurations
│   │   ├── App.css      # SaaS Layout and modal styles
│   │   ├── App.jsx      # Navigation router and toast contexts
│   │   ├── index.css    # Colors variables and font setups
│   │   └── main.jsx     # Root renderer
│   ├── package.json
│   └── vite.config.js
│
└── .gitignore           # Global git ignore configurations
```

---

## ⚙️ Configuration & Environment Variables

### Backend (`backend/.env`)
Create a `.env` file inside the `backend` folder and populate it with:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_signing_secret
CLIENT_URL=http://localhost:5173

# Google OAuth 2.0 Credentials
GOOGLE_CLIENT_ID=your_google_client_id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your_google_client_secret

# Amazon S3 Credentials
AWS_ACCESS_KEY_ID=your_aws_access_key
AWS_SECRET_ACCESS_KEY=your_aws_secret_key
AWS_REGION=your_aws_bucket_region
AWS_BUCKET_NAME=your_aws_bucket_name
```

### Frontend (`frontend/.env`)
The frontend communicates dynamically with the backend API:
```env
VITE_API_URL=http://localhost:5000
```

---

## 💻 Local Quickstart

### 1. Run the Backend API
```bash
cd backend
npm install
npm run dev
```

### 2. Run the React Frontend
```bash
cd frontend
npm install
npm run dev
```
Open your browser at [http://localhost:5173](http://localhost:5173) to run the application.

---

## ☁️ Production Deployment

### 1. Backend Web Service (e.g. Render)
* Create a Web Service on **Render** and link this repository.
* Set **Root Directory** to `backend`.
* Set **Build Command** to `npm install` and **Start Command** to `node app.js`.
* Add your backend environment variables (`MONGO_URI`, `JWT_SECRET`, AWS and Google credentials, and set `CLIENT_URL` to your frontend's Vercel URL).

### 2. Frontend Hosting (e.g. Vercel)
* Deploy the repository to **Vercel**.
* Set **Root Directory** to `frontend`.
* Add the environment variable `VITE_API_URL` set to your live backend Render API URL (e.g., `https://your-api.onrender.com`).
* Click Deploy!

*Ensure you add your backend's callback redirect URI (`https://your-api.onrender.com/auth/google/callback`) under **Authorized redirect URIs** in your Google Cloud Developer Console.*
