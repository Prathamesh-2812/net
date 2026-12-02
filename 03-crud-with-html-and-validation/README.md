# Category 03: CRUD with HTML UI, Validation & Error Middleware (Assignments 6–10)

## Setup & Run Instructions

```bash
cd 03-crud-with-html-and-validation
npm install
```

| Assignment | File | Run Command | Browser UI |
| :--- | :--- | :--- | :--- |
| Assignment 6 (Student) | `student.js` | `node student.js` | `http://localhost:3000/` |
| Assignment 7 (Book) | `book.js` | `node book.js` | `http://localhost:3000/` |
| Assignment 8 (Product + Error MW) | `product.js` | `node product.js` | `http://localhost:3000/` |
| Assignment 9 (Employee + Error MW) | `employee.js` | `node employee.js` | `http://localhost:3000/` |
| Assignment 10 (Course API) | `course.js` | `node course.js` | Postman / REST only |

---

## Postman Testing Commands

### Assignment 6: `/api/students`
- `GET http://localhost:3000/api/students` -> `200`
- `GET http://localhost:3000/api/students/1` -> `200` / `404`
- `POST http://localhost:3000/api/students` -> `201`
  ```json
  { "name": "Omkar More", "course": "MCA", "marks": 91 }
  ```
- `PUT http://localhost:3000/api/students/1` -> `200` / `404`
- `PATCH http://localhost:3000/api/students/1` -> `200` / `404`
- `DELETE http://localhost:3000/api/students/1` -> `200` / `404`

### Assignment 7: `/api/book`
- `GET http://localhost:3000/api/book` -> `200`
- `GET http://localhost:3000/api/book/1` -> `200` / `404`
- `POST http://localhost:3000/api/book` -> `201`
  ```json
  { "title": "Eloquent JavaScript", "author": "Marijn Haverbeke", "price": 520 }
  ```
- `PUT http://localhost:3000/api/book/1` -> `200` / `404`
- `PATCH http://localhost:3000/api/book/1` -> `200` / `404`
- `DELETE http://localhost:3000/api/book/1` -> `200` / `404`

### Assignment 8: `/api/products` (Validation + Error Middleware)
- `POST http://localhost:3000/api/products` (Valid):
  ```json
  { "name": "Tablet", "category": "Electronics", "price": 18000 }
  ```
- `POST http://localhost:3000/api/products` (Invalid -> `400`):
  ```json
  { "name": "", "category": "Electronics", "price": -100 }
  ```

### Assignment 9: `/api/employees` (Validation + Error Middleware)
- `POST http://localhost:3000/api/employees` (Valid):
  ```json
  { "name": "Meera Iyer", "department": "QA", "salary": 40000 }
  ```
- `POST http://localhost:3000/api/employees` (Invalid -> `400`):
  ```json
  { "name": "Meera", "department": "", "salary": -5 }
  ```

### Assignment 10: `/api/courses`
- `GET http://localhost:3000/api/courses` -> `200`
- `GET http://localhost:3000/api/courses/1` -> `200` / `404`
- `POST http://localhost:3000/api/courses` -> `201` / `400`
  ```json
  { "name": "MongoDB Mastery", "duration": "2 Months", "fees": 8000, "instructor": "Prof. Rao" }
  ```
- `PUT http://localhost:3000/api/courses/1` -> `200` / `400` / `404`
- `PATCH http://localhost:3000/api/courses/1` -> `200` / `400` / `404`
- `DELETE http://localhost:3000/api/courses/1` -> `200` / `404`

---

## Database Details
- In-memory arrays with HTML (`public/*.html`) and Express static middleware (`express.static`).

---

## 10 Related Exam Questions & Solutions

### Assignment 6 (Students)
1. **Filter students by course (`?course=MCA`).** -> `students.filter(s => s.course === req.query.course)`
2. **Validate marks between `0` and `100`.** -> `if (marks < 0 || marks > 100) return res.status(400).json({ message: 'Marks must be 0-100' })`
3. **Find topper student (`GET /api/students/topper`).** -> `students.reduce((a, b) => (b.marks > a.marks ? b : a))`
4. **Count passed students (`marks >= 40`).** -> `students.filter(s => s.marks >= 40).length`
5. **Calculate class average marks.** -> `students.reduce((sum, s) => sum + s.marks, 0) / students.length`
6. **Sort students by marks descending.** -> `[...students].sort((a, b) => b.marks - a.marks)`
7. **Add grade (`A/B/C/F`) dynamically in response.** -> `const grade = s.marks >= 75 ? 'A' : s.marks >= 50 ? 'B' : 'C'`
8. **Search students by name (`GET /api/students/search?name=rahul`).** -> `students.filter(s => s.name.toLowerCase().includes(q))`
9. **Delete all students with failing marks (`marks < 40`).** -> `students = students.filter(s => s.marks >= 40)`
10. **Add bonus grace marks (+5) to all students.** -> `students.forEach(s => s.marks = Math.min(100, s.marks + 5))`

### Assignment 7 (Books)
1. **Search books by title or author (`?q=clean`).** -> `books.filter(b => b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q))`
2. **Filter books under a max price (`?maxPrice=500`).** -> `books.filter(b => b.price <= Number(req.query.maxPrice))`
3. **Apply discount to all books (`PATCH /api/book/discount`).** -> `books.forEach(b => b.price *= 0.9)`
4. **Prevent duplicate book titles on POST (`409`).** -> `if (books.some(b => b.title.toLowerCase() === title.toLowerCase())) return res.status(409)`
5. **Sort books alphabetically by title.** -> `[...books].sort((a, b) => a.title.localeCompare(b.title))`
6. **Return total price of all books.** -> `books.reduce((sum, b) => sum + b.price, 0)`
7. **Validate positive book price (`price > 0`).** -> `if (price <= 0) return res.status(400).json({ message: 'Invalid price' })`
8. **Find the most expensive book (`GET /api/book/most-expensive`).** -> `books.reduce((max, b) => (b.price > max.price ? b : max))`
9. **Filter books by exact author name (`?author=Robert C. Martin`).** -> `books.filter(b => b.author.toLowerCase() === author.toLowerCase())`
10. **Paginate books list (`?page=1&limit=2`).** -> `books.slice((page - 1) * limit, page * limit)`

### Assignment 8 (Products + Error Middleware)
1. **Write a custom `AppError` class with `statusCode`.** -> `class AppError extends Error { constructor(msg, code) { super(msg); this.statusCode = code; } }`
2. **Handle async errors cleanly using `try/catch` + `next(err)`.** -> `try { ... } catch (err) { next(err); }`
3. **Log errors with timestamp inside error middleware.** -> `console.error(new Date().toISOString(), err.message);`
4. **Differentiate `400` Bad Request vs `404` Not Found in middleware.** -> Pass `new AppError('...', 400)` or `new AppError('...', 404)` to `next()`.
5. **Validate allowed categories (`['Electronics', 'Audio', 'Clothing']`).** -> `if (!allowed.includes(category)) return next(new AppError('Invalid category', 400))`
6. **Return stack trace only in development mode.** -> `stack: process.env.NODE_ENV === 'development' ? err.stack : undefined`
7. **Handle malformed JSON body error (`SyntaxError` from `express.json()`).** -> `if (err instanceof SyntaxError && err.status === 400) return res.status(400).json({ message: 'Invalid JSON' })`
8. **Prevent duplicate product names on POST (`409 Conflict`).** -> `if (products.some(p => p.name.toLowerCase() === name.toLowerCase())) return next(new AppError('Duplicate product', 409))`
9. **Filter products by price range (`?min=1000&max=10000`).** -> `products.filter(p => p.price >= min && p.price <= max)`
10. **Add a request logger middleware before routes.** -> `app.use((req, res, next) => { console.log(req.method, req.url); next(); });`

### Assignment 9 (Employees + Error Middleware)
1. **Validate minimum salary (`salary >= 10000`).** -> `if (salary < 10000) return next(new AppError('Salary too low', 400))`
2. **Validate department against an allowed list.** -> `['Engineering', 'HR', 'Finance', 'QA'].includes(department)`
3. **Return `404` for unknown API routes before error middleware.** -> `app.use((req, res, next) => next(new AppError('Route not found', 404)))`
4. **Update employee salary with percentage increment in PATCH.** -> `emp.salary += emp.salary * (req.body.incrementPercent / 100)`
5. **Group employees count by department (`GET /api/employees/summary`).** -> Reduce into `{ [dept]: count }`
6. **Sanitize whitespace from `name` and `department`.** -> `name.trim()`
7. **Handle missing `req.body` gracefully.** -> `const { name, department, salary } = req.body || {};`
8. **Find highest-paid employee in a specific department.** -> `employees.filter(e => e.department === dept).reduce((a, b) => (b.salary > a.salary ? b : a))`
9. **Calculate total monthly payroll (`GET /api/employees/payroll`).** -> `employees.reduce((sum, e) => sum + e.salary, 0)`
10. **Validate that `name` has at least 2 characters.** -> `if (name.trim().length < 2) return next(new AppError('Name too short', 400))`

### Assignment 10 (Courses)
1. **Filter courses by instructor (`?instructor=Kulkarni`).** -> `courses.filter(c => c.instructor.toLowerCase().includes(q))`
2. **Filter courses by max fees (`?maxFees=20000`).** -> `courses.filter(c => c.fees <= Number(req.query.maxFees))`
3. **Return `400` if `req.params.id` is non-numeric.** -> `if (isNaN(Number(req.params.id))) return res.status(400).json({ message: 'Invalid ID' })`
4. **Sort courses by fees ascending/descending.** -> `[...courses].sort((a, b) => a.fees - b.fees)`
5. **Calculate total revenue/fees across all courses.** -> `courses.reduce((sum, c) => sum + c.fees, 0)`
6. **Check duplicate course name on POST (`409`).** -> `if (courses.some(c => c.name.toLowerCase() === name.toLowerCase())) return res.status(409)`
7. **Return `204 No Content` alternative on DELETE (explain difference vs `200`).** -> `res.status(204).send()` sends no body; `res.status(200).json(...)` returns confirmation JSON.
8. **Search courses by keyword in name (`?q=node`).** -> `courses.filter(c => c.name.toLowerCase().includes(q))`
9. **Apply a scholarship discount to a course (`PATCH /api/courses/:id/discount`).** -> `course.fees = Math.round(course.fees * (1 - percent / 100))`
10. **List all unique instructors (`GET /api/courses/instructors`).** -> `[...new Set(courses.map(c => c.instructor))]`
