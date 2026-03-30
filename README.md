# ⛳ Golf Charity Subscription Platform

A modern full-stack web application where users can track golf scores, participate in monthly draws, and contribute to charity.

---

## 🚀 Live Demo

👉 https://golf-charity-app.vercel.app *(update after deploy)*

---

## 📌 Features

### 🔐 Authentication

* Email/password signup & login (Supabase Auth)
* Secure session handling
* Protected routes

---

### 💳 Subscription System

* Free, Monthly, Yearly plans
* Feature restriction for free users
* Upgrade unlocks full functionality

---

### 🎯 Score Management

* Add golf scores (1–45)
* Stores only latest 5 scores
* Automatically deletes oldest score
* Displays recent scores

---

### ❤️ Charity System

* Choose a charity
* Adjustable contribution percentage
* Stored in user profile

---

### 🎯 Draw System

* Monthly draw generation (Admin)
* 5 random numbers (1–45)
* Matching logic:

  * 5 matches → 🏆 Jackpot
  * 4 matches → 🎁 Medium Prize
  * 3 matches → 🎉 Small Prize
* Winners stored in database

---

### 🏆 Winners System

* Displays monthly winners
* Shows user email + prize
* Admin-controlled draw

---

### 📊 Dashboard

* Subscription status
* Scores summary
* Draw participation
* Charity selection
* Recent activity

---

### 👨‍💼 Admin Panel

* View total scores & winners
* Run monthly draw
* Automatically selects winners

---

## 🛠 Tech Stack

### Frontend

* React (Vite)
* Tailwind CSS
* React Router

### Backend

* Supabase (Auth + Database)

### Deployment

* Vercel

---

## 📁 Project Structure

```
src/
│
├── components/
│   ├── Navbar.jsx
│   ├── Sidebar.jsx
│   └── ProtectedRoute.jsx
│
├── pages/
│   ├── Landing.jsx
│   ├── Login.jsx
│   ├── Signup.jsx
│   ├── Dashboard.jsx
│   ├── Scores.jsx
│   ├── Draws.jsx
│   ├── Winners.jsx
│   ├── Donations.jsx
│   ├── Charities.jsx
│   └── Admin.jsx
│
├── services/
│   └── supabaseClient.js
│
├── App.jsx
└── main.jsx
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository

```bash
git clone https://github.com/your-username/golf-charity-app.git
cd golf-charity-app
```

---

### 2️⃣ Install Dependencies

```bash
npm install
```

---

### 3️⃣ Setup Environment Variables

Create `.env` file:

```env
VITE_SUPABASE_URL=your_url
VITE_SUPABASE_ANON_KEY=your_key
```

---

### 4️⃣ Run Locally

```bash
npm run dev
```

---

## 🚀 Deployment (Vercel)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

---

## 🧠 Key Logic Implementations

### 🔥 Score Limit (Max 5)

* Automatically deletes oldest score

### 🎯 Draw System

* Random number generation
* Match-based prize logic

### 🔒 Subscription Restriction

* Free users have limited access
* Paid users unlock features

---

## 📌 Future Improvements

* Payment integration (Stripe)
* Email notifications
* Leaderboard system
* Mobile app version

---

## 👨‍💻 Author

**Kirlampalli Siva Sankar**

---

## ⭐ If you like this project

Give it a ⭐ on GitHub!
