# Category 02: In-Memory REST APIs (Assignments 4 & 5)

## Setup & Run Instructions

```bash
cd 02-in-memory-rest-apis
npm install
```

- **Run Assignment 4 (`products.js`)**: `node products.js`
- **Run Assignment 5 (`employees.js`)**: `node employees.js`

---

## Postman Testing Commands

### Assignment 4: `/api/products`
- **GET All**: `GET http://localhost:3000/api/products`
- **GET By ID**: `GET http://localhost:3000/api/products/1`
- **POST Create**: `POST http://localhost:3000/api/products`
  - Headers: `Content-Type: application/json`
  - Body (raw JSON):
    ```json
    { "name": "Monitor", "category": "Electronics", "price": 12000 }
    ```
- **PUT Replace**: `PUT http://localhost:3000/api/products/1`
  - Body (raw JSON):
    ```json
    { "name": "Gaming Laptop", "category": "Electronics", "price": 85000 }
    ```
- **PATCH Partial Update**: `PATCH http://localhost:3000/api/products/1`
  - Body (raw JSON):
    ```json
    { "price": 80000 }
    ```
- **DELETE**: `DELETE http://localhost:3000/api/products/1`

### Assignment 5: `/api/employees`
- **GET All**: `GET http://localhost:3000/api/employees`
- **GET By ID**: `GET http://localhost:3000/api/employees/1`
- **POST Create**: `POST http://localhost:3000/api/employees`
  - Body (raw JSON):
    ```json
    { "name": "Kiran Mehta", "department": "Sales", "salary": 47000 }
    ```
- **PUT Replace**: `PUT http://localhost:3000/api/employees/1`
  - Body (raw JSON):
    ```json
    { "name": "Aarav Sharma", "department": "Cloud", "salary": 65000 }
    ```
- **PATCH Partial Update**: `PATCH http://localhost:3000/api/employees/1`
  - Body (raw JSON):
    ```json
    { "salary": 70000 }
    ```
- **DELETE**: `DELETE http://localhost:3000/api/employees/1`

---

## Database Details
- In-memory JavaScript arrays (`products` and `employees`) — no external database required.

---

## 10 Related Exam Questions & Solutions — Assignment 4 (Products)

1. **Filter products by category using query string (`GET /api/products?category=Electronics`).**
   ```js
   app.get('/api/products', (req, res) => {
     const { category } = req.query;
     const result = category ? products.filter(p => p.category.toLowerCase() === category.toLowerCase()) : products;
     res.json(result);
   });
   ```
2. **Search products by name (`GET /api/products/search?q=lap`).**
   ```js
   app.get('/api/products/search', (req, res) => {
     const q = (req.query.q || '').toLowerCase();
     res.json(products.filter(p => p.name.toLowerCase().includes(q)));
   });
   ```
3. **Sort products by price ascending or descending (`?sort=asc` or `?sort=desc`).**
   ```js
   const sorted = [...products].sort((a, b) => req.query.sort === 'desc' ? b.price - a.price : a.price - b.price);
   ```
4. **Filter products within a price range (`?min=500&max=2000`).**
   ```js
   const min = Number(req.query.min) || 0;
   const max = Number(req.query.max) || Infinity;
   res.json(products.filter(p => p.price >= min && p.price <= max));
   ```
5. **Return total count and total inventory value (`GET /api/products/stats`).**
   ```js
   app.get('/api/products/stats', (req, res) => {
     const totalValue = products.reduce((sum, p) => sum + p.price, 0);
     res.json({ count: products.length, totalValue });
   });
   ```
6. **Prevent duplicate product IDs on `POST /api/products` (return `409 Conflict`).**
   ```js
   if (products.some(p => p.id === Number(req.body.id))) {
     return res.status(409).json({ message: 'Product ID already exists' });
   }
   ```
7. **Bulk insert multiple products in one `POST /api/products/bulk` request.**
   ```js
   app.post('/api/products/bulk', (req, res) => {
     if (!Array.isArray(req.body)) return res.status(400).json({ message: 'Array expected' });
     products.push(...req.body);
     res.status(201).json({ added: req.body.length, products });
   });
   ```
8. **Paginate products using `page` and `limit` query params (`?page=1&limit=2`).**
   ```js
   const page = Number(req.query.page) || 1;
   const limit = Number(req.query.limit) || 2;
   res.json(products.slice((page - 1) * limit, page * limit));
   ```
9. **Apply a percentage discount to a single product (`PATCH /api/products/:id/discount`).**
   ```js
   product.price = Math.round(product.price * (1 - req.body.percent / 100));
   ```
10. **Get distinct product categories (`GET /api/products/categories`).**
    ```js
    res.json([...new Set(products.map(p => p.category))]);
    ```

---

## 10 Related Exam Questions & Solutions — Assignment 5 (Employees)

1. **Filter employees by department (`GET /api/employees?department=IT`).**
   ```js
   const { department } = req.query;
   const list = department ? employees.filter(e => e.department.toLowerCase() === department.toLowerCase()) : employees;
   res.json(list);
   ```
2. **Find the highest-paid employee (`GET /api/employees/highest-salary`).**
   ```js
   app.get('/api/employees/highest-salary', (req, res) => {
     const top = employees.reduce((max, e) => (e.salary > max.salary ? e : max), employees[0]);
     res.json(top);
   });
   ```
3. **Calculate average salary per department.**
   ```js
   const dept = req.params.dept.toLowerCase();
   const deptEmps = employees.filter(e => e.department.toLowerCase() === dept);
   const avg = deptEmps.reduce((s, e) => s + e.salary, 0) / (deptEmps.length || 1);
   res.json({ department: dept, averageSalary: avg });
   ```
4. **Give a percentage salary hike to all employees (`POST /api/employees/hike`).**
   ```js
   app.post('/api/employees/hike', (req, res) => {
     const percent = Number(req.body.percent) || 10;
     employees = employees.map(e => ({ ...e, salary: Math.round(e.salary * (1 + percent / 100)) }));
     res.json({ message: `${percent}% hike applied`, employees });
   });
   ```
5. **Sort employees by salary or name (`?sortBy=salary&order=desc`).**
   ```js
   const list = [...employees].sort((a, b) => b.salary - a.salary);
   ```
6. **Paginate employees (`GET /api/employees?page=1&limit=2`).**
   ```js
   const page = Number(req.query.page) || 1;
   const limit = Number(req.query.limit) || 2;
   const start = (page - 1) * limit;
   res.json(employees.slice(start, start + limit));
   ```
7. **Delete all employees of a specific department (`DELETE /api/employees/department/:dept`).**
   ```js
   app.delete('/api/employees/department/:dept', (req, res) => {
     const dept = req.params.dept.toLowerCase();
     employees = employees.filter(e => e.department.toLowerCase() !== dept);
     res.json({ message: `Deleted employees from ${req.params.dept}`, remaining: employees });
   });
   ```
8. **Search employees by partial name (`GET /api/employees/search?name=aar`).**
   ```js
   const q = (req.query.name || '').toLowerCase();
   res.json(employees.filter(e => e.name.toLowerCase().includes(q)));
   ```
9. **Filter employees earning above a threshold (`?minSalary=50000`).**
   ```js
   res.json(employees.filter(e => e.salary >= Number(req.query.minSalary)));
   ```
10. **Count employees per department (`GET /api/employees/dept-count`).**
    ```js
    const counts = employees.reduce((acc, e) => { acc[e.department] = (acc[e.department] || 0) + 1; return acc; }, {});
    res.json(counts);
    ```
