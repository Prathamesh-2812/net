// Assignment 5: Employee Management REST API
const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let employees = [
  { id: 1, name: 'Aarav Sharma', department: 'IT', salary: 50000 },
  { id: 2, name: 'Priya Patel', department: 'HR', salary: 42000 },
  { id: 3, name: 'Rohan Verma', department: 'Finance', salary: 48000 },
  { id: 4, name: 'Sneha Joshi', department: 'Marketing', salary: 45000 },
  { id: 5, name: 'Vikram Nair', department: 'IT', salary: 60000 },
];

// GET all employees
app.get('/api/employees', (req, res) => {
  res.status(200).json(employees);
});

// GET single employee by ID
app.get('/api/employees/:id', (req, res) => {
  const id = Number(req.params.id);
  const employee = employees.find((e) => e.id === id);
  if (!employee) {
    return res.status(404).json({ message: 'Employee not found' });
  }
  res.status(200).json(employee);
});

// POST add a new employee
app.post('/api/employees', (req, res) => {
  const { id, name, department, salary } = req.body;
  const newEmployee = {
    id: id !== undefined ? Number(id) : employees.length ? employees[employees.length - 1].id + 1 : 1,
    name,
    department,
    salary,
  };
  employees.push(newEmployee);
  res.status(201).json({ message: 'Employee added', employee: newEmployee });
});

// PUT replace/update an existing employee
app.put('/api/employees/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = employees.findIndex((e) => e.id === id);
  if (index === -1) {
    return res.status(404).json({ message: 'Employee not found' });
  }
  const { name, department, salary } = req.body;
  employees[index] = { id, name, department, salary };
  res.status(200).json({ message: 'Employee replaced', employee: employees[index] });
});

// PATCH partially update an existing employee
app.patch('/api/employees/:id', (req, res) => {
  const id = Number(req.params.id);
  const employee = employees.find((e) => e.id === id);
  if (!employee) {
    return res.status(404).json({ message: 'Employee not found' });
  }
  if (req.body.name !== undefined) employee.name = req.body.name;
  if (req.body.department !== undefined) employee.department = req.body.department;
  if (req.body.salary !== undefined) employee.salary = req.body.salary;
  res.status(200).json({ message: 'Employee updated', employee });
});

// DELETE an employee
app.delete('/api/employees/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = employees.findIndex((e) => e.id === id);
  if (index === -1) {
    return res.status(404).json({ message: 'Employee not found' });
  }
  const deleted = employees.splice(index, 1)[0];
  res.status(200).json({ message: 'Employee deleted', employee: deleted });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
