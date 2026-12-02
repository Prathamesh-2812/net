# Category 04: MongoDB & Mongoose CRUD + Schema Validation (Assignments 12 & 13)

## Setup & Run Instructions

```bash
cd 04-mongodb-mongoose-crud
npm install
```

- **Run Assignment 12**: `cd assignment-12 && node server.js` (or `npm run a12`)
- **Run Assignment 13**: `cd assignment-13 && node server.js` (or `npm run a13`)

---

## Database & MongoDB Compass Details

- **Connection URI**: `mongodb://127.0.0.1:27017/collegeDB`
- **Database**: `collegeDB`
- **Collections**:
  - Assignment 12: `products` (`id`, `name`, `price`, `category`, `quantity`)
  - Assignment 13: `students` (`studentName`, `email` [unique], `mobile`, `course`, `semester`, `age`, `address`)
- **MongoDB Compass**: Connect to `mongodb://127.0.0.1:27017`, open `collegeDB`, and inspect `products` / `students`.

---

## Postman Testing Commands

### Assignment 12: `/api/products`
- **POST**: `POST http://localhost:3000/api/products`
  ```json
  { "id": 101, "name": "Wireless Mouse", "price": 750, "category": "Accessories", "quantity": 25 }
  ```
- **GET All**: `GET http://localhost:3000/api/products`
- **GET By ID**: `GET http://localhost:3000/api/products/101`
- **PUT Update**: `PUT http://localhost:3000/api/products/101`
  ```json
  { "name": "Gaming Mouse", "price": 1500, "category": "Accessories", "quantity": 15 }
  ```
- **DELETE**: `DELETE http://localhost:3000/api/products/101`

### Assignment 13: `/api/students`
- **POST (Valid)**: `POST http://localhost:3000/api/students`
  ```json
  {
    "studentName": "Prathamesh Bhosale",
    "email": "prathamesh@college.edu",
    "mobile": "9876543210",
    "course": "MCA",
    "semester": 2,
    "age": 22,
    "address": "Pune, Maharashtra"
  }
  ```
- **POST (Invalid / Duplicate Email -> `400` / `409`)**: Send missing fields or repeat the same `email`.
- **GET All**: `GET http://localhost:3000/api/students`

---

## 10 Related Exam Questions & Solutions

### Assignment 12 (Mongoose Product CRUD)
1. **Filter products by category using Mongoose `find({ category })`.**
   ```js
   const products = await Product.find(req.query.category ? { category: req.query.category } : {});
   ```
2. **Search products with case-insensitive regex (`$regex`).**
   ```js
   const products = await Product.find({ name: { $regex: req.query.q, $options: 'i' } });
   ```
3. **Find low-stock products (`quantity < 5`) using `$lt`.**
   ```js
   const lowStock = await Product.find({ quantity: { $lt: 5 } });
   ```
4. **Update only quantity using `$inc` operator.**
   ```js
   await Product.findOneAndUpdate({ id }, { $inc: { quantity: -1 } }, { new: true });
   ```
5. **Sort products by price descending (`sort({ price: -1 })`).**
   ```js
   const sorted = await Product.find().sort({ price: -1 });
   ```
6. **Paginate MongoDB results using `.skip()` and `.limit()`.**
   ```js
   const products = await Product.find().skip((page - 1) * limit).limit(limit);
   ```
7. **Aggregate total inventory value per category using `$group`.**
   ```js
   const stats = await Product.aggregate([{ $group: { _id: '$category', totalQty: { $sum: '$quantity' } } }]);
   ```
8. **Update multiple products in a category (`Product.updateMany`).**
   ```js
   await Product.updateMany({ category: 'Accessories' }, { $inc: { price: 50 } });
   ```
9. **Check if any product is out of stock (`quantity === 0`).**
   ```js
   const outOfStock = await Product.find({ quantity: 0 });
   ```
10. **Return only `name` and `price` fields using projection.**
    ```js
    const list = await Product.find({}, 'name price -_id');
    ```

### Assignment 13 (Student Schema & Validation)
1. **Use `enum` validation on `course` (e.g. `['MCA', 'BCA', 'BTech']`).**
   ```js
   course: { type: String, required: true, enum: ['MCA', 'BCA', 'BTech'] }
   ```
2. **Set default value for `semester` (`default: 1`).**
   ```js
   semester: { type: Number, default: 1, min: 1, max: 8 }
   ```
3. **Add `minlength` and `maxlength` on `studentName`.**
   ```js
   studentName: { type: String, required: true, minlength: 3, maxlength: 50 }
   ```
4. **Return clean Mongoose validation error messages array.**
   ```js
   if (err.name === 'ValidationError') {
     return res.status(400).json({ errors: Object.values(err.errors).map(e => e.message) });
   }
   ```
5. **Query students by course and semester (`GET /api/students?course=MCA&semester=2`).**
   ```js
   const students = await Student.find(req.query);
   ```
6. **Update student details by email (`findOneAndUpdate({ email }, ...)`).**
   ```js
   const updated = await Student.findOneAndUpdate({ email: req.params.email }, req.body, { new: true, runValidators: true });
   ```
7. **Exclude `__v` from API responses using `.select('-__v')`.**
   ```js
   const students = await Student.find().select('-__v');
   ```
8. **Delete a student record by email (`DELETE /api/students/:email`).**
   ```js
   await Student.findOneAndDelete({ email: req.params.email });
   ```
9. **Count total students per course using `aggregate`.**
   ```js
   const counts = await Student.aggregate([{ $group: { _id: '$course', total: { $sum: 1 } } }]);
   ```
10. **Find students older than 20 using `$gt` (`Student.find({ age: { $gt: 20 } })`).**
    ```js
    const older = await Student.find({ age: { $gt: 20 } });
    ```
