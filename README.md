# FinalMark

**The last bookmark app you'll need.**

---

## 🚀 Overview

FinalMark is a modern, real-time bookmark manager built using **Next.js (App Router)** and **Supabase**. 
It enables secure Google authentication, private user-level data isolation, and real-time synchronization across browser tabs.

## ✨ Features

- 🔐 **Google OAuth Authentication** – Secure and seamless login experience.
- 🗂 **Private bookmarks** – Row Level Security (RLS) ensures only you see your data.
- ⚡ **Real-time Sync** – Updates reflect instantly across multiple tabs and devices.
- ➕ **Add bookmarks** – Quickly save and organize your web links.
- ❌ **Delete bookmarks** – Easily remove bookmarks you no longer need.
- 🌙 **Modern Dark UI** – Sleek glassmorphism design using Tailwind CSS.
- 🚀 **Deployed on Vercel** – High-performance global hosting.

## 🏗 Architecture

### Frontend
- **Next.js (App Router)** – Modern React framework for the web.
- **Tailwind CSS** – Utility-first CSS framework for clean, custom UI.
- **Supabase JS Client** – Real-time data and authentication.

### Backend
- **Supabase (PostgreSQL)** – Robust database with built-in API.
- **Row Level Security (RLS)** – Database-level access control.
- **Realtime Subscriptions** – Instant UI updates via Postgres changes.
- **Google OAuth Provider** – Integrated social authentication.

## 🔐 Security

- **RLS enabled** on `bookmarks` table to prevent unauthorized data access.
- **Policies** strictly restrict CRUD operations to the authenticated owner of the record.
- **Environment Safety** – Supabase anon peak used for client operations; sensitive service keys are never exposed.

## 🌍 Deployment

- **Hosted on Vercel** – Seamless CI/CD integration.
- **Environment variables** securely configured in the production environment.
- **Google OAuth** callback URL configured specifically for the production domain.

## 🧠 Challenges & Lessons Learned

During the development of FinalMark, I focused on implementing a robust authentication system and real-time data sync. One challenge was ensuring Row Level Security (RLS) correctly isolated user data while maintaining instant updates across clients.


## 📦 Live Demo

[(Add your Vercel URL here)](https://finalmark-seven.vercel.app/)

---

### 🛠 Local Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/laxmibabar011/finalmark.git
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Set up Environment Variables:**
   Create a `.env.local` file with your Supabase credentials.
4. **Run the development server:**
   ```bash
   npm run dev
   ```
