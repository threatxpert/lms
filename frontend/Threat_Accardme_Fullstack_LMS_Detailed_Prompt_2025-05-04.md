
# 🛡️ BodhBox – Full Stack LMS (Learning Management System)

## 📌 Project Overview

**BodhBox** is a full-featured Learning Management System designed for students, educators, and admins. It allows secure access to course materials, live classes, exams, certifications, and integrates an AI-powered assistant. The platform includes user management, payment processing, detailed dashboards, and real-time tools.

---

## ⚙️ Tech Stack

- **Frontend:** React.js + Tailwind CSS (responsive design)
- **Backend:** Node.js + Express.js
- **Database:** PostgreSQL or MySQL
- **Authentication:** JWT for students, Admin-managed educator access
- **AI Assistant API:** Olama (meta-llama/llama-4-maverick)
- **Payment Integration:** Stripe or Razorpay (preferred for INR)

---

## 🔐 Authentication & Roles

- **Student Login:**
  - JWT-based secure login
- **Educator Login:**
  - Accounts created by Admin
- **Admin Login:**
  - Restricted to `@threatxpert.com` domain
  - Default Password: `Qwert@12345` (mandatory change on first login)

---

## 👨‍🎓 Student Dashboard

### 1. Profile Page
- Name, Email, Education, Skills, Achievements
- Editable achievements (e.g., LeetCode badges)

### 2. Courses Page
- Browse all available courses
- Course details: thumbnail, description, price (₹), duration
- **Add to Cart** or **Buy Now**

### 3. Add to Cart Page
- View added courses
- Remove from cart
- Proceed to payment
- Total price calculation

### 4. Payment Page
- Razorpay or Stripe integration
- Secure transaction for course purchases
- On success: auto-enroll in course + confirmation mail

### 5. Materials Page
- Download/view notes, documents
- PDFs readable only within platform (no download for protected ones)

### 6. Examination Page
- Exams unlocked based on course enrollment
- Screen, mic, and camera required
- Timer, live monitoring
- Question types: MCQ, Coding, Short Answer

### 7. Progress Page
- GitHub-style activity streaks
- Completed modules
- Earned certificates

### 8. Class Schedule Page
- Upcoming live sessions with reminders
- Join class directly from dashboard
- **Doubt Corner Chatbox**

### 9. Video Library
- View purchased course content
- Filter by course
- Watch-only (no download)

### 10. AI Research Assistant
- Always-on chatbot
- Integrated using Olama API
- Research-based queries and assistant tasks

---

## 👩‍🏫 Educator Dashboard

### 1. Profile Management
- View and update profile
- Change password

### 2. Upload Course
- Course details: title, price (₹), duration, description
- Upload: videos, PDFs (notes), thumbnails

### 3. Live Class Scheduler
- Title, date, time, platform link
- Students receive automated reminders

### 4. Exam Creator
- Build MCQ/coding exams
- Set marks, time limit
- Attach to specific courses

### 5. Ebook Upload
- Upload PDF-based eBooks (read-only inside platform)

### 6. Course Insights
- View enrollments
- Student-wise progress
- Revenue analytics

---

## 🧑‍💼 Admin Dashboard

### 1. Admin Profile
- Admin info, password update

### 2. User Management
- Create/update/delete educator and student accounts
- Manual student enrollments

### 3. Content Management
- Upload courses, eBooks, notes
- Schedule exams and classes

### 4. Platform Analytics
- Users, enrollments, earnings
- Downloadable reports (CSV/PDF)

---

## 🪪 Certificate System

- Auto-generated certificates after course/exam completion
- Signed by BodhBox
- Includes student name, course, unique cert ID
- Downloadable & shareable (LinkedIn)

---

## 🛒 Cart & Payment Flow

### Add to Cart
- Students can add multiple courses
- Persistent cart stored in localStorage or DB
- Option to remove/update quantity (if bundled)

### Payment Gateway Page
- Razorpay or Stripe UI
- Success triggers:
  - Email confirmation
  - Course access
  - Payment log in DB

---

## 🧾 Legal & Extras

- Terms and Privacy copied from [ThreatXpert](https://threatxpert.com)
- Favicon/logo: Purple graduation logo
- Fully responsive across devices
- AI chatbot available on every page

---

## 📌 API KEYS

- **JWT Secret Key:** `COj_HnJgAmlKkXOpuZlEQSZaLoYyEPvEVh9t0XaOHCp3TTRKtQOyW4JDNmFQMen0`
- **Olama Model:** `meta-llama/llama-4-maverick`

---

## 🔚 Final Note

This system must be:
- Production-ready
- Secure
- Scalable
- Fully functional end-to-end for each role

All data (videos, documents, certificates) must be **hosted securely** and managed via the backend with proper access control.

---
