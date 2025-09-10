# 📘 PDF Annotator - Backend
Node.js Express MongoDB JWT Multer License

The backend server for the **PDF Annotator** project.  
It provides authentication, PDF upload and management, and highlight storage APIs.

---

## 🚀 Features
👨‍💻 User Features
- Register & login securely (JWT authentication).
- Upload, view, and delete PDFs.
- Highlights synced with account.
- Access uploaded files via API.

🛠 Admin / System Features
- Manage users (via DB).
- Handle file storage on server.
- REST APIs for integration with frontend.

---

## 🛠 Tech Stack
**Backend (Node.js + Express)**
- Node.js + Express (REST APIs)
- MongoDB + Mongoose (Database & ORM)
- Multer (File uploads)
- JSON Web Tokens (Authentication)
- CORS enabled

---

## 📂 Project Structure
pdf-annotator-backend/
│
├── models/ # Mongoose models (User, Pdf, Highlight)
├── routes/ # Routes (auth, pdfs, highlights)
├── middleware/ # JWT auth middleware
├── uploads/ # Uploaded PDFs
├── server.js # Main entry point
└── .env # Environment variables

yaml
Copy code

---

## ⚡ Getting Started

### 🔧 Backend Setup
1. Clone repository:
   ```bash
   git clone https://github.com/Omsolanke/pdf-annotator-backend.git
   cd pdf-annotator-backend
Install dependencies:
npm install

Configure .env:

ini
Copy code
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/pdf_annotator
JWT_SECRET=your_jwt_secret
Run the server:


npm start
Backend will start at 👉 http://localhost:5000

🔐 Authentication
JWT authentication implemented.

Each request must include header:

makefile
Copy code
Authorization: Bearer <token>
🛠 API Endpoints
Auth

POST /api/auth/register → Register

POST /api/auth/login → Login

PDFs

POST /api/pdfs/upload → Upload PDF

GET /api/pdfs/list → List PDFs

GET /api/pdfs/:uuid → Get metadata

DELETE /api/pdfs/:uuid → Delete PDF

Highlights

POST /api/highlights → Create

GET /api/highlights/:pdfUuid → Fetch

PUT /api/highlights/:id → Update

DELETE /api/highlights/:id → Delete

🏗 Future Enhancements
Admin dashboard for file management.

Share PDFs between users.

Role-based access (Admin / User).

Export highlights as JSON/PDF.
