// Assignment 9: Employee Management System (Validation + Error Handling Middleware + HTML)
const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let employees = [
  { id: 1, name: 'Neha Kulkarni', department: 'Engineering', salary: 65000 },
  { id: 2, name: 'Siddharth Rao', department: 'HR', salary: 45000 },
];

class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}

function validateEmployee(req, res, next) {
  const { name, department, salary } = req.body;
  if (!name || typeof name !== 'string' || !name.trim()) {
    return next(new AppError('Employee name is required', 400));
  }
  if (!department || typeof department !== 'string' || !department.trim()) {
    return next(new AppError('Employee department is required', 400));
  }
  if (salary === undefined || isNaN(Number(salary)) || Number(salary) < 0) {
    return next(new AppError('Salary must be a non-negative number', 400));
  }
  next();
}

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'employee.html'));
});

app.get('/api/employees', (req, res) => {
  res.status(200).json({ message: 'Employees fetched', data: employees });
});

app.get('/api/employees/:id', (req, res, next) => {
  const id = Number(req.params.id);
  if (isNaN(id)) return next(new AppError('Invalid employee ID', 400));
  const emp = employees.find((e) => e.id === id);
  if (!emp) return next(new AppError('Employee not found', 404));
  res.status(200).json({ message: 'Employee fetched', data: emp });
});

app.post('/api/employees', validateEmployee, (req, res) => {
  const { id, name, department, salary } = req.body;
  const newEmp = {
    id: id !== undefined ? Number(id) : employees.length ? employees[employees.length - 1].id + 1 : 1,
    name: name.trim(),
    department: department.trim(),
    salary: Number(salary),
  };
  employees.push(newEmp);
  res.status(201).json({ message: 'Employee created', data: newEmp });
});

app.put('/api/employees/:id', validateEmployee, (req, res, next) => {
  const id = Number(req.params.id);
  if (isNaN(id)) return next(new AppError('Invalid employee ID', 400));
  const index = employees.findIndex((e) => e.id === id);
  if (index === -1) return next(new AppError('Employee not found', 404));
  employees[index] = {
    id,
    name: req.body.name.trim(),
    department: req.body.department.trim(),
    salary: Number(req.body.salary),
  };
  res.status(200).json({ message: 'Employee replaced', data: employees[index] });
});

app.patch('/api/employees/:id', (req, res, next) => {
  const id = Number(req.params.id);
  if (isNaN(id)) return next(new AppError('Invalid employee ID', 400));
  const emp = employees.find((e) => e.id === id);
  if (!emp) return next(new AppError('Employee not found', 404));

  if (req.body.salary !== undefined && (isNaN(Number(req.body.salary)) || Number(req.body.salary) < 0)) {
    return next(new AppError('Salary must be a non-negative number', 400));
  }
  if (req.body.name !== undefined) emp.name = String(req.body.name).trim();
  if (req.body.department !== undefined) emp.department = String(req.body.department).trim();
  if (req.body.salary !== undefined) emp.salary = Number(req.body.salary);
  res.status(200).json({ message: 'Employee updated', data: emp });
});

app.delete('/api/employees/:id', (req, res, next) => {
  const id = Number(req.params.id);
  if (isNaN(id)) return next(new AppError('Invalid employee ID', 400));
  const index = employees.findIndex((e) => e.id === id);
  if (index === -1) return next(new AppError('Employee not found', 404));
  const deleted = employees.splice(index, 1)[0];
  res.status(200).json({ message: 'Employee deleted', data: deleted });
});

app.use((req, res, next) => {
  next(new AppError(`Route ${req.originalUrl} not found`, 404));
});

// Global Error Handling Middleware
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    statusCode,
    message: err.message || 'Internal Server Error',
  });
});

app.listen(PORT, () => {
  console.log(`Employee Server (with validation & error middleware) running on port ${PORT}`);
});
