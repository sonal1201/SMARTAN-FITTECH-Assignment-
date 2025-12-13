Perfect. Below is a **clean, submission-ready README.md** you can directly copy-paste into your project.

No extra fluff. This matches **exactly what companies expect**.

---

# 📌 Full-Stack Backend System for Image & Keypoint Capture (MediaPipe)

## 📖 Project Overview

This project is a **full-stack backend system** that accepts human images, extracts **body keypoints using MediaPipe**, stores images and metadata, performs **daily automated backups**, and sends **email notifications** with backup files.

### 🔧 Tech Stack

* **Node.js (Express)** – Backend API
* **Python (Flask + MediaPipe)** – Pose/keypoint extraction
* **PostgreSQL (Prisma ORM)** – Stores pose keypoints
* **MongoDB (Mongoose)** – Stores raw images
* **SendGrid** – Email notifications
* **node-cron** – Scheduled backups
* **Archiver** – ZIP backups

---

## 📂 Project Structure

```
node-backend/
│
├── controllers/
│   └── pose-controller.js
│
├── services/
│   ├── pose-service.js
│   ├── zip-service.js
│   ├── email-service.js
│   └── python-client.js
│
├── routes/
│   └── extractPose-route.js
│
├── models/
│   └── Image.js
│
├── cron/
│   └── zip-cron.js
│
├── prisma/
│   └── schema.prisma
│
├── backups/
│
├── index.js
└── README.md
```

```
python-service/
│
├── app.py
└── requirements.txt
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository

```bash
git clone <repo-url>
cd project
```

---

### 2️⃣ Node.js Setup

```bash
cd node-backend
npm install
```

Create `.env` file:

```env
PORT=3000
DATABASE_URL=postgresql://<user>:<password>@<host>/<db>?sslmode=require
MONGO_URL=mongodb+srv://<user>:<password>@<cluster>/<db>
SENDGRID_API_KEY=SG.xxxxxxxxxxxxx
EMAIL_FROM=verified_sender@gmail.com
EMAIL_TO=receiver@gmail.com
```

---

### 3️⃣ Prisma Setup (PostgreSQL)

```bash
npx prisma generate
npx prisma migrate dev --name init
```

---

### 4️⃣ Python Service Setup

```bash
cd python-service
pip install -r requirements.txt
python app.py
```

Runs on:

```
http://localhost:5001
```

---

### 5️⃣ Start Node Server

```bash
cd node-backend
node index.js
```

Server runs on:

```
http://localhost:3000
```

---

## 🚀 API Usage

### ➤ Extract Pose & Store Data

**POST** `/api/extract-pose`

**Form-Data**

```
image: <upload image>
```

**Response**

```json
{
  "id": 1,
  "imageId": "mongodb_object_id",
  "keypoints": [...],
  "createdAt": "2025-12-12T10:30:00Z"
}
```

---

### ➤ Get Pose by ID

**GET** `/api/poses/:id`

---

## ⏰ Cron Job Configuration

Daily backup runs at **11:59 PM**:

```js
cron.schedule("59 23 * * *", async () => {
  const path = await createDailyZip();
  await sendBackupEmail(path);
});
```

### Backup Includes:

* MongoDB images
* PostgreSQL pose records
* Saved as:

```
backups/backup-YYYY-MM-DD.zip
```

---

## 📧 Email Notification

* Sent using **SendGrid**
* Subject:

```
Daily DB Backup - YYYY-MM-DD
```

---

## 🧪 Testing

* Tested using **Postman**
* Verified:

  * Pose extraction
  * Database inserts
  * Backup ZIP creation
  * Email delivery

---

## 📦 Deliverables Included

* ✅ Complete Node.js + Python source code
* ✅ PostgreSQL dump (`.sql`)
* ✅ MongoDB export
* ✅ README file
* ✅ API screenshots (Postman)
* ✅ Cron & email automation proof

---
