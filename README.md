# Livestream Overlay App

A full-stack application that allows users to play livestream video from an **RTSP URL**, add **custom overlays** (logos, text) on top of the video, and manage these overlays with **CRUD APIs**.

---

## 🚀 Live Demo

[Live App URL](https://dummy-live-url.com)

## 📂 Repository

[GitHub Repo](https://github.com/Kalyanpandaga/livestream-overlay-app)

---

## 📁 Project Structure

```
livestream-overlay-app/
├── frontend/   # React app for UI
├── backend/    # Flask + MongoDB backend APIs
```

---

## 🛠️ Tech Stack

- **Frontend:** React, TailwindCSS, Video.js
- **Backend:** Python (Flask), MongoDB, PyMongo, Gunicorn
- **Streaming:** RTSP-compatible video player

---

## 🔧 Local Setup

### 1️⃣ Clone Repository

```bash
git clone https://github.com/Kalyanpandaga/livestream-overlay-app.git
cd livestream-overlay-app
```

### 2️⃣ Setup Backend

```bash
cd backend
python3 -m venv venv
source venv/bin/activate  # On Windows use venv\Scripts\activate
pip install -r requirements.txt

# Copy env.example to .env and configure
cp env.example .env
```

Update `.env` file with your MongoDB Atlas connection:

```
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/
DB_NAME=livestream_overlay
FLASK_ENV=development
PORT=5000
```

Run backend:

```bash
python wsgi.py or flask run
```

Backend will run at: `http://localhost:5000`

### 3️⃣ Setup Frontend

```bash
cd ../frontend
npm install
npm run dev
```

Frontend will run at: `http://localhost:5173`

---

## 🎥 Features

- Play livestream from **RTSP URL**
- **Basic controls**: Play, Pause, Volume
- **Overlays**:

  - Add text or logo overlays
  - Drag, resize, reposition overlays
  - Save overlays to backend
  - Retrieve, update, and delete overlays

---

## 📌 API Documentation

### Base URL

```
http://localhost:5000/api
```

### Health Check

- `GET /health` – Returns service status
- `GET /health/ping` – Quick connectivity check

### Overlays Endpoints

#### 1️⃣ Create Overlay

**POST** `/overlays`

```json
{
  "type": "text", // or "logo"
  "content": "Live Stream", // text or image URL
  "x": 0.1,
  "y": 0.1,
  "width": 0.25,
  "height": 0.1
}
```

✅ Response:

```json
{
  "success": true,
  "data": {
    "id": "64df12345abc",
    "type": "text", // or "logo"
    "content": "Live Stream", // text or image URL
    "x": 0.1,
    "y": 0.1,
    "width": 0.25,
    "height": 0.1
  },
  "message": "Overlay created successfully"
}
```

#### 2️⃣ Get All Overlays

**GET** `/overlays?page=1&limit=10`

✅ Response:

```json
{
  "success": true,
  "data": [
    {
      "id": "64df12345abc",
      "type": "text",
      "content": "Live Stream",
      "x": 0.1,
      "y": 0.1,
      "width": 0.25,
      "height": 0.1
    }
  ],
  "message": "Overlays fetched successfully"
}
```

#### 3️⃣ Get Overlay by ID

**GET** `/overlays/<id>`

#### 4️⃣ Update Overlay

**PUT** `/overlays/<id>`

```json
{
  "content": "Updated Text",
  "x": 0.2,
  "y": 0.15
}
```

✅ Response:

```json
{
  "success": true,
  "data": {
    "id": "64df12345abc",
    "type": "text", // or "logo"
    "content": "Live Stream", // text or image URL
    "x": 0.2,
    "y": 0.15,
    "width": 0.25,
    "height": 0.1
  },
  "message": "Overlay updated successfully"
}
```

#### 5️⃣ Delete Overlay

**DELETE** `/overlays/<id>`

✅ Response:

```json
{
  "success": true,
  "message": "Overlay deleted successfully"
}
```

---

## 📖 User Documentation

### ▶️ How to Use

1. Open the app in browser (`http://localhost:5173` or Live URL).
2. Enter an **RTSP URL** in the input field.
3. Click **Play** to start livestream.
4. Use **controls** (Play, Pause, Volume).

### 🎨 Manage Overlays

1. Click **Add Overlay** → choose **Text** or **Logo**.
2. **Drag & Resize** the overlay on video.
3. Click **Save** to store overlay settings.
4. Retrieve overlays automatically when page reloads.
5. Click **Edit/Delete** overlay to update or remove it.

---

## ✅ Deliverables

- **Code Repo:** [GitHub](https://github.com/Kalyanpandaga/livestream-overlay-app)
- **API Documentation:** Included above
- **User Documentation:** Included above
- **Live URL:** [Demo](https://dummy-live-url.com)

---

## 🔒 Security Considerations

- CORS configuration to allow trusted frontend origins
- Input validation for overlays
- Secure environment variable handling
- MongoDB Atlas authentication with connection string

---

## 🚀 Deployment

### Render Setup

- Root Directory: `backend`
- Build Command: `pip install -r requirements.txt`
- Start Command: `gunicorn -w 2 -b 0.0.0.0:$PORT wsgi:app`

Set environment variables in Render dashboard:

```
MONGO_URI=...
DB_NAME=livestream_overlay
FLASK_ENV=production
ALLOWED_ORIGINS=https://your-frontend-domain.com,http://localhost:5173
```

---
