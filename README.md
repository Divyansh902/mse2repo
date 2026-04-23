# 🔍 Lost & Found Item Management System
### MERN Stack Project — AI308B MSE-2 Examination

A full-stack web application for college students to report and track lost & found items on campus. Built with MongoDB, Express.js, React, and Node.js.

---

## 📁 Project Structure

```
lost-found-app/
├── backend/                  ← Node.js + Express API
│   ├── config/
│   │   └── db.js             ← MongoDB connection
│   ├── middleware/
│   │   └── authMiddleware.js ← JWT token verification
│   ├── models/
│   │   ├── User.js           ← User schema (name, email, password)
│   │   └── Item.js           ← Item schema (name, type, location, etc.)
│   ├── routes/
│   │   ├── authRoutes.js     ← POST /api/register, /api/login
│   │   └── itemRoutes.js     ← CRUD for /api/items
│   ├── .env.example          ← Environment variable template
│   ├── .gitignore
│   ├── package.json
│   └── server.js             ← Main server entry point
│
├── frontend/                 ← React Application
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── api/
│   │   │   └── axiosConfig.js ← Axios base config with JWT interceptor
│   │   ├── components/
│   │   │   ├── AddItemForm.js ← Form to report a new item
│   │   │   └── ItemCard.js    ← Displays one item with edit/delete
│   │   ├── pages/
│   │   │   ├── Register.js   ← Registration page
│   │   │   ├── Login.js      ← Login page
│   │   │   └── Dashboard.js  ← Protected dashboard
│   │   ├── App.js            ← Route definitions
│   │   ├── index.css         ← Global styles
│   │   └── index.js          ← React entry point
│   ├── .env.example
│   └── package.json
│
├── .gitignore
├── package.json
├── render.yaml               ← Render deployment config
└── README.md
```

---

## ⚙️ Prerequisites

Make sure you have these installed:
- [Node.js](https://nodejs.org/) v18 or higher
- [npm](https://www.npmjs.com/) (comes with Node.js)
- A [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) free account (for the database)
- [Git](https://git-scm.com/) (for deployment)

---

## 🚀 Local Setup — Step by Step

### Step 1 — Clone / Open the project
```bash
# If you downloaded as a zip, just open VS Code in the folder:
code lost-found-app

# OR if cloning from GitHub:
git clone https://github.com/<your-username>/lost-found-app.git
cd lost-found-app
code .
```

---

### Step 2 — Set up the Backend

```bash
# Navigate into the backend folder
cd backend

# Install all required Node.js packages
npm install

# Create your .env file from the template
cp .env.example .env
```

Now **edit** the `.env` file you just created. Open it in VS Code and fill in:
```
MONGO_URI=mongodb+srv://yourUsername:yourPassword@cluster0.xxxxx.mongodb.net/lostfound?retryWrites=true&w=majority
JWT_SECRET=any_long_random_string_like_this_abc123xyz789
PORT=5000
```

> 💡 **How to get MONGO_URI:**
> 1. Go to [MongoDB Atlas](https://cloud.mongodb.com)
> 2. Create a free cluster → Connect → Drivers → Copy the connection string
> 3. Replace `<password>` with your actual DB password

---

### Step 3 — Run the Backend

```bash
# Make sure you are inside the /backend folder
cd backend

# Start in development mode (auto-restarts on file changes)
npm run dev

# OR start in normal mode
npm start
```

✅ You should see:
```
🚀 Server running on http://localhost:5000
✅ MongoDB Connected: cluster0.xxxxx.mongodb.net
```

---

### Step 4 — Set up the Frontend

Open a **new terminal** in VS Code (Terminal → New Terminal):

```bash
# Navigate into the frontend folder
cd frontend

# Install all React packages (this may take 1-2 minutes)
npm install

# Create frontend .env file
cp .env.example .env
```

The frontend `.env` should contain:
```
REACT_APP_API_URL=http://localhost:5000
```

---

### Step 5 — Run the Frontend

```bash
# Make sure you are inside the /frontend folder
cd frontend

# Start the React development server
npm start
```

✅ Your browser will open automatically at **http://localhost:3000**

---

## 📮 API Endpoints (for Postman / Thunder Client)

| Method | Endpoint | Auth Required | Description |
|--------|----------|---------------|-------------|
| POST | `/api/register` | No | Register new user |
| POST | `/api/login` | No | Login and get JWT |
| GET | `/dashboard` | Yes (Bearer) | Protected dashboard |
| POST | `/api/items` | Yes (Bearer) | Add new item |
| GET | `/api/items` | No | Get all items |
| GET | `/api/items/:id` | No | Get item by ID |
| PUT | `/api/items/:id` | Yes (Bearer) | Update item |
| DELETE | `/api/items/:id` | Yes (Bearer) | Delete item |
| GET | `/api/items/search?name=xyz` | No | Search items by name |

### How to test with Postman/Thunder Client:
1. Register: POST `http://localhost:5000/api/register`
   ```json
   { "name": "Ravi Kumar", "email": "ravi@example.com", "password": "secret123" }
   ```
2. Login: POST `http://localhost:5000/api/login` — copy the `token` from response
3. Add Item: POST `http://localhost:5000/api/items`
   - Headers: `Authorization: Bearer <your-token-here>`
   ```json
   {
     "itemName": "Blue Backpack",
     "description": "Has laptop inside",
     "type": "Lost",
     "location": "Library Ground Floor",
     "date": "2025-04-20",
     "contactInfo": "9876543210"
   }
   ```

---

## ☁️ Deploying to GitHub + Render

### Step 1 — Push to GitHub

```bash
# From the root of the project (lost-found-app/)

# Initialize git if not already done
git init

# Add all files
git add .

# First commit
git commit -m "Initial commit: Lost & Found MERN App"

# Create a new repo on github.com then link it here:
git remote add origin https://github.com/<your-username>/lost-found-app.git

# Push to GitHub
git push -u origin main
```

---

### Step 2 — Deploy Backend on Render

1. Go to [render.com](https://render.com) → Sign up/Login
2. Click **New +** → **Web Service**
3. Connect your GitHub account → Select your repository
4. Fill in the settings:
   - **Name:** `lost-found-backend`
   - **Root Directory:** `backend`
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Click **Advanced** → Add these **Environment Variables:**
   - `MONGO_URI` → your MongoDB Atlas connection string
   - `JWT_SECRET` → your secret key
   - `NODE_ENV` → `production`
6. Click **Create Web Service**
7. Wait for the build to complete (~2-3 minutes)
8. Copy your Render backend URL (e.g., `https://lost-found-backend.onrender.com`)

---

### Step 3 — Deploy Frontend on Render

1. In Render → **New +** → **Static Site**
2. Connect the same GitHub repository
3. Fill in:
   - **Name:** `lost-found-frontend`
   - **Root Directory:** `frontend`
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `build`
4. Add Environment Variable:
   - `REACT_APP_API_URL` → your backend Render URL (from Step 2)
5. Click **Create Static Site**
6. After deploy, you'll get a live frontend URL

---

### Step 4 — Test Live Endpoints

Replace `YOUR_BACKEND_URL` with your actual Render backend URL:

```
GET  https://YOUR_BACKEND_URL/
GET  https://YOUR_BACKEND_URL/api/items
POST https://YOUR_BACKEND_URL/api/register
POST https://YOUR_BACKEND_URL/api/login
POST https://YOUR_BACKEND_URL/api/items
GET  https://YOUR_BACKEND_URL/api/items/search?name=bag
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, Axios, Bootstrap 5 |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose ODM) |
| Auth | JWT (jsonwebtoken), bcryptjs |
| Deployment | GitHub + Render |

---

## 📝 Notes for Submission Doc

Include in your PDF:
- [ ] All source code (copy from this project)
- [ ] Screenshots of the Register and Login pages
- [ ] Screenshot of the Dashboard with items
- [ ] Postman/Thunder Client screenshots for all 8 endpoints
- [ ] MongoDB Atlas → Collections → items and users screenshots
- [ ] Render dashboard showing successful deployment
- [ ] Live Render URLs for each tested endpoint
