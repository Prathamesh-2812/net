# Category 06: MVC Architecture (Assignment 18)

## Folder Structure
- `models/Employee.js` — Mongoose Schema & Model
- `controllers/employeeController.js` — CRUD business logic
- `routes/employeeRoutes.js` — Express Router mapping endpoints to controllers
- `views/index.html` — Frontend HTML view
- `server.js` — Express app, MongoDB connection, and route mounting

## Setup & Run Instructions

```bash
cd 06-mvc-architecture
npm install
node server.js
```

Open `http://localhost:3000/` in browser or test via Postman.

---

## Database Details
- **MongoDB URI**: `mongodb://127.0.0.1:27017/collegeDB`
- **Database**: `collegeDB`
- **Collection**: `employees_mvc`

---

## Postman Testing Commands
- **POST**: `POST http://localhost:3000/api/employees`
  ```json
  { "name": "Riya Kulkarni", "email": "riya@company.com", "department": "IT", "salary": 55000 }
  ```
- **GET All**: `GET http://localhost:3000/api/employees`
- **GET By ID**: `GET http://localhost:3000/api/employees/<_id>`
- **PUT Update**: `PUT http://localhost:3000/api/employees/<_id>`
  ```json
  { "salary": 62000 }
  ```
- **DELETE**: `DELETE http://localhost:3000/api/employees/<_id>`

---

## 10 Related Exam Questions & Solutions — Assignment 18 (MVC)

1. **Explain the role of Model, View, and Controller in Express.**
   - **Model**: Data structure & database queries (`models/Employee.js`).
   - **View**: Presentation layer (`views/index.html` or EJS templates).
   - **Controller**: Request/response logic connecting Model and View (`controllers/employeeController.js`).
2. **Add a `config/db.js` module to separate MongoDB connection logic.**
   ```js
   const mongoose = require('mongoose');
   module.exports = () => mongoose.connect('mongodb://127.0.0.1:27017/collegeDB');
   ```
3. **Add `searchEmployees` controller (`GET /api/employees/search?department=IT`).**
   ```js
   exports.searchEmployees = async (req, res) => {
     const list = await Employee.find({ department: req.query.department });
     res.json({ data: list });
   };
   ```
4. **Use `PATCH` route in `employeeRoutes.js` for partial updates.**
   ```js
   router.patch('/:id', employeeController.updateEmployee);
   ```
5. **Add a global error middleware in `server.js` and pass errors via `next(err)` from controllers.**
   ```js
   app.use((err, req, res, next) => res.status(500).json({ message: err.message }));
   ```
6. **Return department-wise employee count using Mongoose `aggregate` in controller.**
   ```js
   const summary = await Employee.aggregate([{ $group: { _id: '$department', count: { $sum: 1 } } }]);
   ```
7. **Render an EJS template from controller (`res.render('employees', { employees })`) instead of JSON.**
   - Install `ejs`, set `app.set('view engine', 'ejs')`, and call `res.render('employees', { employees })`.
8. **Add pagination support in `getAllEmployees` controller (`?page=1&limit=5`).**
   ```js
   const page = Number(req.query.page) || 1;
   const limit = Number(req.query.limit) || 5;
   const employees = await Employee.find().skip((page - 1) * limit).limit(limit);
   ```
9. **Create a `middlewares/validateEmployee.js` file to validate input before controller runs.**
   ```js
   module.exports = (req, res, next) => {
     if (!req.body.name || !req.body.email) return res.status(400).json({ message: 'Name and email required' });
     next();
   };
   ```
10. **Handle duplicate email `11000` error inside `createEmployee` controller.**
    ```js
    if (err.code === 11000) return res.status(409).json({ message: 'Employee email already exists' });
    ```
