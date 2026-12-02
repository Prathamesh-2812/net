# Backend Lab Exam Preparation — Category-Wise Projects

Complete, exam-ready Node.js + Express.js + MongoDB projects organized by category for **Assignments 2–10** and **12–20**, including **10 related exam questions with solutions** for every single assignment, **Postman testing commands**, and **MongoDB / Mongoose details**.

---

## Project Structure

| Folder | Assignments Covered | Topics |
| :--- | :--- | :--- |
| [02-in-memory-rest-apis](file:///d:/d/02-in-memory-rest-apis/README.md) | Assignment 4, 5 | In-memory CRUD REST APIs (`products.js`, `employees.js`) |
| [03-crud-with-html-and-validation](file:///d:/d/03-crud-with-html-and-validation/README.md) | Assignment 6, 7, 8, 9, 10 | CRUD + HTML UI + Validation + Error Middleware (`student.js`, `book.js`, `product.js`, `employee.js`, `course.js`) |
| [04-mongodb-mongoose-crud](file:///d:/d/04-mongodb-mongoose-crud/README.md) | Assignment 12, 13 | MongoDB (`collegeDB`) + Mongoose Schema, Validation & CRUD (`server.js`) |
| [05-auth-jwt-bcrypt-rbac](file:///d:/d/05-auth-jwt-bcrypt-rbac/README.md) | Assignment 14, 15, 16, 17 | Register/Login, JWT (1h), Bcrypt Hashing, Role-Based Access Control (Admin/Faculty/Student) |
| [06-mvc-architecture](file:///d:/d/06-mvc-architecture/README.md) | Assignment 18 | Employee Management in MVC (`models/`, `controllers/`, `routes/`, `views/`) |
| [07-file-upload-and-security](file:///d:/d/07-file-upload-and-security/README.md) | Assignment 19, 20 | File Upload with Multer (`uploads/`) + Security (JWT, CORS, Rate Limiting) |

---

## Quick Start (Any Project)

1. Open terminal in the category folder (example: `cd 01-express-basics`).
2. Install dependencies if not already installed:
   ```bash
   npm install
   ```
3. Run the specific assignment file:
   ```bash
   node <filename>.js
   ```
4. For MongoDB assignments (Categories `04`, `05`, `06`), make sure MongoDB is running locally on:
   ```text
   mongodb://127.0.0.1:27017/collegeDB
   ```

---

## Exam Day Quick Checklist

- **Default Port**: `3000` (stop one server with `Ctrl + C` before starting another on port `3000`).
- **JSON Body in Postman**: `Body` -> `raw` -> select `JSON`, and set `Content-Type: application/json`.
- **Protected Routes in Postman**: `Authorization` -> `Bearer Token` -> paste JWT token (or `Headers` -> `Authorization: Bearer <token>`).
- **File Upload in Postman**: `Body` -> `form-data` -> key `file` (change type from `Text` to `File`) -> select PDF/JPG/PNG/DOCX.
- **MongoDB Compass**: Connect to `mongodb://127.0.0.1:27017` and check database `collegeDB`.
