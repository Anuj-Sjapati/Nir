# Pioneerlinks – Education Consultant Management System

Pioneerlinks is a simple, educational MVC web application built with Node.js, Express, PostgreSQL, and EJS. It demonstrates authentication, role-based access, student and consultant modules, appointments, applications, payments, messaging, and document uploads.

## Tech Stack
- Node.js + Express
- PostgreSQL (`pg`)
- EJS templates (HTML/CSS/JS)
- Sessions (`express-session`)
- File uploads (`multer`)

## Features
- Authentication (register/login/logout) for Student, Consultant, and Admin
- Role-based access control (middleware)
- Student module: profile, documents, appointments, applications, payments, messaging
- Consultant module: profile, assigned students, appointments, messaging
- Admin dashboard: manage users, applications, payments

## Project Structure
```
/config        → DB connection
/models        → Database models (users, students, consultants, appointments, etc.)
/controllers   → Business logic (auth, student, consultant, admin, appointments)
/routes        → Express routes
/views         → EJS templates
/public        → Static files (CSS, JS, images)
/uploads       → Uploaded documents
/migrations    → SQL scripts for table creation
/seeders       → Initial test data (1 admin, 1 consultant, 1 student)
app.js         → Main entry point
package.json
README.md
```

## Prerequisites
- Node.js 18+
- PostgreSQL 13+

## Setup
1. Clone or download the repository to your machine.
2. Create a database in PostgreSQL named `pioneerlinks` (or any name you like).
3. Copy `.env.example` to `.env` and update credentials.

Example:
```
PORT=3000
SESSION_SECRET=change_this_in_production
PGHOST=localhost
PGPORT=5432
PGDATABASE=pioneerlinks
PGUSER=postgres
PGPASSWORD=postgres
```

## Install Dependencies
Run the following in the project root:
```
npm install
```

If PowerShell blocks scripts (Windows), try one of:
- Run from Command Prompt: `cmd /c npm install`
- Or temporarily allow scripts: `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`

## Database Migrations
Create all tables:
```
npm run migrate
```

## Seed Test Data
Insert 1 admin, 1 consultant, and 1 student (with profiles):
```
npm run seed
```

## Start the Server
```
npm start
```
Then open `http://localhost:3000` in your browser.

If Windows PowerShell blocks npm scripts, try:
```
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```
or run from Command Prompt.

## Test Accounts
- Admin:    admin@pl.com / Password: `admin123`
- Consultant: consultant@pl.com / Password: `consult123`
- Student:  student@pl.com / Password: `student123`

## Quick Start (All-in-One)
1) Create DB and configure `.env`.
2) Run migrations and seeders:
```
npm run reset
```
3) Start the server:
```
npm start
```
4) Visit `http://localhost:3000` and login.

## Notes
- For simplicity, this project uses the default in-memory session store (not production-ready).
- Do not commit `.env` and actual uploaded documents.


