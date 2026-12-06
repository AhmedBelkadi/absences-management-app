# Student Absence Management Platform

Full-stack platform for managing student attendance at the **Higher School of Technology of Essaouira (EST Essaouira)**. The system combines a **Laravel web application** for administrators and teachers with a **React Native mobile app** for students.

Developed as an **End-of-Study Project (PFE)** for the DUT in Computer Engineering, academic year **2023–2024**.

---

## Overview

Manual attendance tracking often leads to errors, delays, and poor visibility for both staff and students. This platform digitizes the full workflow: administrators manage academic structure and absences, teachers run sessions with **QR-code attendance**, and students track presence and submit justifications from their phones.

### Key capabilities

- **QR-code attendance** — teachers generate session QR codes; students scan them via the mobile app
- **Electronic justifications** — students upload PDF or image documents; admins approve or reject them
- **Virtual classrooms** — teachers and students interact through classroom posts and comments
- **Centralized administration** — students, teachers, programs, schedules, rooms, and absences in one place
- **Reporting & exports** — dashboards, PDF/CSV exports, and filtered absence views

---

## Architecture

```
absences-management-app/
├── partie-web/       # Laravel 10 — REST API + admin & teacher web UI
└── partie-mobile/    # React Native (Expo) — student mobile app
```

| Component | Role | Users |
|-----------|------|-------|
| **Web app** | Admin panel, teacher workspace, REST API | Administrator, Teacher |
| **Mobile app** | Attendance, justifications, classrooms | Student |

Authentication uses **Laravel Sanctum** for the mobile API and session-based auth for the web interface.

---

## Features

### Administrator (Web)

- Dashboard with absence statistics and student demographics
- CRUD for students and teachers (with automated credential emails)
- Management of departments, programs, modules, courses, rooms, and periods
- Timetable (schedule) builder per program
- Absence list with filters (program, course, semester, status, period)
- Approve or reject student justifications
- Export lists to **PDF** or **CSV**

### Teacher (Web)

- Personal dashboard and assigned classrooms
- Generate **QR codes** per session and record attendance
- Manage classroom posts and comments
- View and export absences for their courses

### Student (Mobile)

- Secure login (JWT via Sanctum)
- Browse virtual classrooms and publications
- **Scan QR codes** to mark attendance for a session
- View personal absence history
- Submit justifications with attached documents (PDF/image)
- Edit profile

---

## Technology Stack

### Backend & Web (`partie-web`)

| Layer | Technologies |
|-------|--------------|
| Framework | Laravel 10, PHP 8.1+ |
| Database | MySQL |
| Auth | Laravel Sanctum, session auth |
| Frontend | Blade, Bootstrap 5, JavaScript, Vite |
| Libraries | Simple QR Code, DomPDF, Maatwebsite Excel, Toastr |

### Mobile (`partie-mobile`)

| Layer | Technologies |
|-------|--------------|
| Framework | React Native 0.73, Expo 50 |
| Navigation | React Navigation (Stack + Bottom Tabs) |
| HTTP | Axios |
| Features | QR scanner, document/image picker, AsyncStorage |

### Modeling & Tools

- UML (use case, sequence, class diagrams)
- Git & GitHub
- VS Code, XAMPP (local development)

---

## Prerequisites

### Web application

- PHP **8.1+**
- Composer
- MySQL **5.7+** or **8.x**
- Node.js **18+** and npm
- XAMPP or equivalent (Apache + MySQL) for local development

### Mobile application

- Node.js **18+** and npm
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- Android Studio / Xcode emulator, or [Expo Go](https://expo.dev/go) on a physical device

---

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/AhmedBelkadi/absences-management-app.git
cd absences-management-app
```

### 2. Web application setup

```bash
cd partie-web

# Install PHP dependencies
composer install

# Environment configuration
cp .env.example .env
php artisan key:generate
```

Edit `.env` with your database and mail settings:

```env
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=absences_management
DB_USERNAME=root
DB_PASSWORD=

MAIL_MAILER=smtp
MAIL_HOST=your-smtp-host
MAIL_PORT=587
MAIL_USERNAME=your-email
MAIL_PASSWORD=your-password
MAIL_FROM_ADDRESS=noreply@example.com
MAIL_FROM_NAME="Absence Management"
```

Create the database, then run migrations:

```bash
# MySQL
mysql -u root -p -e "CREATE DATABASE absences_management CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

php artisan migrate
```

Install frontend assets and start the server:

```bash
npm install
npm run build    # or: npm run dev

php artisan serve
```

The web app is available at **http://localhost:8000**.

### Run the web app with Docker

The fastest way to try the web back office. From the repository root:

```bash
docker compose up --build
```

This starts MySQL and the Laravel app, runs the migrations and seeds demo data. Open **http://localhost:8000** and sign in as the demo administrator:

| Role | Email | Password |
|------|-------|----------|
| Admin | `admin@example.com` | `password` |
| Professor | `prof1@example.com` | `password` |

The seeded accounts use `password` unless you set the `ADMIN_PASSWORD` environment variable before the first start (for example `ADMIN_PASSWORD=mysecret docker compose up -d --build`). Changing it later needs a fresh database.

Stop it with `docker compose down` (add `-v` to also delete the database). The React Native mobile app in `partie-mobile` is not containerized; run it as described below.

### 3. Mobile application setup

```bash
cd ../partie-mobile
npm install
```

Create `axiosConfig.js` in the `partie-mobile/` directory (this file is gitignored):

```javascript
import axios from 'axios';

const instance = axios.create({
  baseURL: 'http://YOUR_LOCAL_IP:8000/api',  // e.g. http://192.168.1.10:8000/api
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

export default instance;
```

> Use your machine's **local network IP**, not `localhost`, when testing on a physical device with Expo Go.

Start the Expo development server:

```bash
npx expo start
```

Press `a` for Android or `i` for iOS, or scan the QR code with Expo Go.

---

## API Endpoints (Mobile)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/login` | Student login (returns Sanctum token) |
| `POST` | `/api/logout` | Logout (authenticated) |
| `POST` | `/api/recordQRCodeScan` | Record QR scan for attendance |
| `GET` | `/api/etudiant/{id}/absences` | Student absence list |
| `GET` | `/api/etudiant/{id}/classrooms` | Classrooms for current semester |
| `GET` | `/api/seances/{idEtudiant}` | Sessions by date |
| `POST` | `/api/absences` | Add absence |
| `*` | `/api/justifications` | CRUD for justifications |
| `*` | `/api/commentaires` | CRUD for classroom comments |

All protected routes require a `Bearer` token from Sanctum.

---

## Project Structure

### Web (`partie-web/`)

```
partie-web/
├── app/Http/Controllers/    # Web & API controllers
├── database/migrations/     # MySQL schema
├── resources/views/
│   ├── admin/               # Administrator views
│   ├── professeur/          # Teacher views
│   └── components/          # Shared Blade components
└── routes/
    ├── web.php              # Admin & teacher routes
    └── api.php              # Mobile API routes
```

### Mobile (`partie-mobile/`)

```
partie-mobile/
├── App.js                   # Navigation setup
├── src/screens/
│   ├── LoginScreen.js
│   ├── ScanQrCodeScreen.js
│   ├── AbsencesScreen.js
│   ├── ClassesScreen.js
│   └── ProfileScreen.js
└── axiosConfig.js           # API base URL (create locally)
```

---

## Academic Context

| | |
|---|---|
| **Institution** | Higher School of Technology of Essaouira (EST Essaouira), Cadi Ayyad University |
| **Program** | DUT Computer Engineering |
| **Project type** | End-of-Study Project (PFE) |
| **Academic year** | 2023–2024 |
| **Supervisor** | Nadia Chouhad |

### Development Team

- **Ahmed Belkadi**
- **Khaoula Achabi**

---

## License

This project was developed for academic purposes as part of the DUT Computer Engineering curriculum at EST Essaouira.

---

## Related Documentation

The full project report (analysis, UML diagrams, and implementation details) is available in the repository author's academic documentation: *Plateforme de gestion des absences des étudiants à L'ESTE*.
